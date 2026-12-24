#!/bin/bash
# 把圣诞邮局装到记忆树所在的那台服务器上，地址是 http://服务器IP/card/
#
#   sudo bash cards/deploy.sh          安装或更新（可以重复运行，卡片和管理码都会保留）
#   sudo bash cards/deploy.sh route    只补网址规则（跑过 deploy/setup.sh 或 deploy/update.sh 之后，它会重写 Caddyfile）
#   sudo bash cards/deploy.sh domain card.example.com
#                                      更新并接上子域名。先用 http 打开，证书申请下来后换成 https；域名没解析好就什么都不改
#   sudo bash cards/deploy.sh icp 沪ICP备0000000000号-1
#                                      更新并在页面底部放上备案号（也可以直接写在 domain 命令的末尾）
#   sudo bash cards/deploy.sh remove   停掉并撤下网址（卡片数据留着）
#
# 记忆树的程序、照片、设置都不碰，只在 Caddyfile 的网站块里加一行 import，接了域名再在末尾加一行。哪一步不对就恢复原样。
set -euo pipefail

SRC="$(cd "$(dirname "$0")" && pwd)"
APP=/opt/xmas-cards; DATA=/var/lib/xmas-cards; ENVF=/etc/xmas-cards.env; UNIT=xmas-cards; RUNAS=xmas-cards
UNITF=/etc/systemd/system/$UNIT.service
CADDYFILE="${CARDS_CADDYFILE:-/etc/caddy/Caddyfile}"; ROUTE="$(dirname "$CADDYFILE")/xmas-cards.conf"
SITE="${CARDS_SITE:-http://127.0.0.1}"       # 本机访问记忆树的地址，测试时才改
IMPORT="	import $ROUTE"
DOMAINF="$(dirname "$CADDYFILE")/xmas-cards-domain.conf"; IMPORT2="import $DOMAINF"      # 子域名自己的网站块，里面只有贺卡
UNDO=:                                       # 换网址失败时，恢复 Caddyfile 之前还要做的事

die() { echo "出错：$*" >&2; exit 1; }
[ "$(id -u)" = 0 ] || die "请用 sudo 运行"
command -v caddy >/dev/null || die "没有找到 Caddy，请先装好记忆树"
[ -f "$CADDYFILE" ] || die "没有找到 $CADDYFILE，请先装好记忆树"
NODE="$(command -v node)" || die "没有找到 Node.js，请先装好记忆树"
getv() { grep "^$1=" "$ENVF" 2>/dev/null | head -1 | cut -d= -f2- || true; }
setv() { local f; f="$(mktemp)"; { grep -v "^$1=" "$ENVF" || true; echo "$1=$2"; } > "$f"; cat "$f" > "$ENVF"; rm -f "$f"; }
gen() { head -c 512 /dev/urandom | LC_ALL=C tr -dc 'a-z2-9' | cut -c1-"$1"; }
page() { curl -fsS -m 10 "$1" 2>/dev/null | sha256sum | cut -c1-16; }
answers() { local i; for i in $(seq 1 20); do curl -fsS -m 5 -o /dev/null "$1" 2>/dev/null && return 0; sleep 0.5; done; return 1; }

# 换上新的 Caddyfile：先校验，重载后记忆树的首页必须和之前一模一样，否则换回去。第 1 个参数：yes 加上贺卡网址，no 撤掉
caddy_apply() {
  local want="$1" before after bak; before="$(page "$SITE/")"
  answers "$SITE/" || die "记忆树现在就打不开，先不动网址。请把这句话发给 Claude"
  bak="$(mktemp)"; cp -p "$CADDYFILE" "$bak"
  awk -v imp="$IMPORT" -v imp2="$IMPORT2" -v want="$want" '$0 == imp || $0 == imp2 { next } { print } want == "yes" && /^[^#[:space:]{(][^{]*\{[[:space:]]*$/ { print imp }' "$bak" > "$CADDYFILE.new"
  [ "$want" = yes ] && [ -s "$DOMAINF" ] && echo "$IMPORT2" >> "$CADDYFILE.new"
  if ! caddy validate --config "$CADDYFILE.new" --adapter caddyfile >/tmp/xmas-cards-caddy.log 2>&1; then
    tail -5 /tmp/xmas-cards-caddy.log; rm -f "$CADDYFILE.new" "$bak"; $UNDO; die "网址规则没通过校验，什么都没改，记忆树不受影响"; fi
  cat "$CADDYFILE.new" > "$CADDYFILE"; rm -f "$CADDYFILE.new"
  local ok=1; systemctl reload caddy || ok=0
  [ $ok = 1 ] && [ "$want" = yes ] && { answers "$SITE/card/api/health" || ok=0; }
  [ $ok = 1 ] && [ -n "${CHECK:-}" ] && { $CHECK || ok=2; }
  after="$(page "$SITE/")"; [ "$before" = "$after" ] || ok=0
  if [ $ok != 1 ]; then cat "$bak" > "$CADDYFILE"; $UNDO; systemctl reload caddy || systemctl restart caddy; rm -f "$bak"
    [ $ok = 2 ] && die "域名没有接好，已经恢复原样。http://$IP/card/ 照常能用。请把这句话发给 Claude"
    die "网址没有接好，已经恢复原样，记忆树不受影响"; fi
  rm -f "$bak"
}
# 域名是不是已经指到这台服务器：直接问公共 DNS，不用本机的缓存
points_here() {
  "$NODE" -e '
    const [name, ip, dns] = process.argv.slice(1), { Resolver } = require("node:dns").promises, r = new Resolver({ timeout: 4000, tries: 2 });
    r.setServers(dns.split(","));
    const ask = (k) => r[k](name).catch((e) => { if (["ENOTFOUND", "ENODATA"].includes(e.code)) return []; throw e; });
    Promise.all([ask("resolve4"), ask("resolve6")]).then(([a, b]) => {
      if (!a.length && !b.length) console.log(name + " 还没有解析记录。请在阿里云“云解析 DNS”里加一条 A 记录，指向 " + ip + "，等几分钟再运行一次");
      else if (b.length) console.log(name + " 多了一条 AAAA 记录，请删掉，只留指向 " + ip + " 的 A 记录");
      else if (a.length > 1 || a[0] !== ip) console.log(name + " 现在指向 " + a.join("、") + "，应该只指向 " + ip + "。改好以后等几分钟再运行一次");
      else process.exit(0);
      process.exit(1);
    }, (e) => { console.log("查不到域名解析（" + e.code + "），请过几分钟再运行一次"); process.exit(1); });' "$1" "$IP" "${CARDS_DNS:-223.5.5.5,119.29.29.29}"
}
icp_ok() { "$NODE" -e 'process.exit(/^\p{Script=Han}{1,2}ICP备\d{6,12}号(-\d+)?$/u.test(process.argv[1]) ? 0 : 1)' "$ICP" || die "备案号写得不对：$ICP"; }
# 第 2 个参数：http 表示证书还没有，先用 http 打开，Caddy 在后台一直申请；https 表示证书有了，http 自动跳到 https
write_domain() {
  local site="$1" rules; [ "$2" = https ] || site="https://$1"
  rules="	encode zstd gzip
	redir /card / 302
	redir /card/ / 302
	reverse_proxy 127.0.0.1:$(getv PORT)"
  {
    echo "# 圣诞邮局的子域名（由 cards/deploy.sh 生成）。这里只有贺卡，看不到记忆树"
    [ "$2" = https ] || printf 'http://%s {\n%s\n}\n' "$1" "$rules"
    printf '%s {\n%s%s\n}\n' "$site" "${CARDS_TLS:+	tls $CARDS_TLS
}" "$rules"
  } > "$DOMAINF"
  chmod 644 "$DOMAINF"
}
undo_domain() { if [ -s "$DOMAINF.bak" ]; then mv "$DOMAINF.bak" "$DOMAINF"; else rm -f "$DOMAINF" "$DOMAINF.bak"; fi; }
fetch() { curl -fsS -m 8 --noproxy '*' ${CARDS_CA:+--cacert "$CARDS_CA"} --resolve "$NAME:80:127.0.0.1" --resolve "$NAME:443:127.0.0.1" "$1://$NAME/api/health" 2>/dev/null | grep -q '"ok":1'; }
http_ready() { local i; for i in $(seq 1 10); do fetch http && return 0; sleep 0.5; done; return 1; }
https_ready() { local end=$((SECONDS + ${1:-10})); while :; do fetch https && return 0; [ $SECONDS -lt $end ] || return 1; sleep 3; done; }
# 接域名：http 先通，再等证书。证书没下来也不撤，Caddy 会一直重试
join_domain() {
  local since had=no; since="$(date '+%F %T')"
  [ -s "$DOMAINF" ] && [ "$(getv DOMAIN)" = "$NAME" ] && https_ready 0 && had=yes
  rm -f "$DOMAINF.bak"; [ ! -s "$DOMAINF" ] || cp "$DOMAINF" "$DOMAINF.bak"
  UNDO=undo_domain
  if [ $had = no ]; then
    write_domain "$NAME" http; CHECK=http_ready; caddy_apply yes
    setv DOMAIN "$NAME"; setv SCHEME http; cp "$DOMAINF" "$DOMAINF.bak"
    echo "http 已经接好，正在申请 https 证书，最多等一分半"
    if ! https_ready "${CARDS_WAIT:-90}"; then
      echo "https 证书还没下来，先用 http。服务器会在后台继续申请。目前的原因："
      { journalctl -u caddy --since "$since" --no-pager -o cat 2>/dev/null | grep '"level":"\(error\|warn\)"' | grep -o '"error":"[^}]*' || true; } | tail -n 3 | cut -c1-500
      rm -f "$DOMAINF.bak"; return 0
    fi
  fi
  write_domain "$NAME" https; CHECK=https_ready; caddy_apply yes
  setv DOMAIN "$NAME"; setv SCHEME https; rm -f "$DOMAINF.bak"
}
# 备案号填进页面
stamp() {
  local icp; icp="$(getv ICP)"; [ -n "$icp" ] || return 0
  sed -i -e "s|<body class=\"loading\">|<body class=\"loading filed\">|" -e "s|\(<a id=\"icp\"[^>]*\) hidden></a>|\1>$icp</a>|" "$1/index.html"
  grep -q ">$icp</a>" "$1/index.html" || die "备案号没有填进页面，什么都没改"
}
write_route() {
  cat > "$ROUTE" <<R
# 圣诞邮局（由 cards/deploy.sh 生成）
redir /card /card/ 302
handle_path /card/* {
	reverse_proxy 127.0.0.1:$(getv PORT)
}
R
  chmod 644 "$ROUTE"
}

M=http://100.100.100.200/latest/meta-data
IP="${CARDS_IP:-$(curl -fsS -m 3 $M/eipv4 2>/dev/null || curl -fsS -m 3 $M/public-ipv4 2>/dev/null || echo 服务器IP)}"
NAME=""; ICP=""

case "${1:-install}" in
  route) [ -f "$ENVF" ] || die "还没有安装"; write_route; caddy_apply yes; echo "网址已经接回来了"; exit 0 ;;
  remove) caddy_apply no; systemctl disable --now $UNIT >/dev/null 2>&1 || true; echo "已经撤下。卡片还在 $DATA"; exit 0 ;;
  install) ;;
  icp) ICP="${2:-}"; icp_ok ;;
  domain)
    NAME="$(printf %s "${2:-}" | tr 'A-Z' 'a-z')"; ICP="${3:-}"
    [[ "$NAME" =~ ^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$ ]] || die "域名写得不对：$NAME"
    [ -z "$ICP" ] || icp_ok
    [[ "$IP" =~ ^[0-9.]+$ ]] || die "没有查到这台服务器的公网 IP，请把这句话发给 Claude"
    WHY="$(points_here "$NAME")" || die "${WHY}。现在什么都没改，http://$IP/card/ 照常能用" ;;
  *) die "不认识的命令：$1" ;;
esac

for f in server.mjs src/words.js public/index.html public/app.js; do [ -s "$SRC/$f" ] || die "缺少文件 $f"; done

echo "== 1/3 放好程序 =="
id $RUNAS >/dev/null 2>&1 || useradd --system --no-create-home --shell /usr/sbin/nologin $RUNAS
mkdir -p "$DATA"; chown $RUNAS:$RUNAS "$DATA"; chmod 700 "$DATA"
if [ ! -f "$ENVF" ]; then
  PORT=8190; while (exec 3<>"/dev/tcp/127.0.0.1/$PORT") 2>/dev/null; do PORT=$((PORT + 1)); done
  (umask 077; printf 'HOST=127.0.0.1\nPORT=%s\nADMIN_CODE=%s\n' "$PORT" "$(gen 20)" > "$ENVF")
fi
PORT="$(getv PORT)"
[ -z "$ICP" ] || setv ICP "$ICP"
rm -rf "$APP.new"; mkdir -p "$APP.new/src"
cp "$SRC/server.mjs" "$APP.new/"; cp "$SRC/src/words.js" "$APP.new/src/"; cp -r "$SRC/public" "$APP.new/public"; echo '{"type":"module"}' > "$APP.new/package.json"
stamp "$APP.new/public"
chmod -R a+rX "$APP.new"
rm -rf "$APP.old"; [ ! -d "$APP" ] || mv "$APP" "$APP.old"; mv "$APP.new" "$APP"

echo "== 2/3 启动 =="
cat > "$UNITF" <<U
[Unit]
Description=圣诞邮局（贺卡网站）
After=network.target
[Service]
User=$RUNAS
Environment=DATA_DIR=$DATA WEB_DIR=$APP/public NODE_ENV=production
EnvironmentFile=$ENVF
ExecStart=$NODE $APP/server.mjs
Restart=always
RestartSec=2
# 只能写自己的数据目录；内存封顶，不会拖累记忆树
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
ReadWritePaths=$DATA
MemoryMax=400M
[Install]
WantedBy=multi-user.target
U
systemctl daemon-reload; systemctl enable $UNIT >/dev/null 2>&1 || true; systemctl restart $UNIT
if ! answers "http://127.0.0.1:$PORT/api/health"; then
  journalctl -u $UNIT -n 15 --no-pager 2>/dev/null || true
  if [ -d "$APP.old" ]; then rm -rf "$APP"; mv "$APP.old" "$APP"; systemctl restart $UNIT || true; die "新版没有启动起来，已经换回上一版"; fi
  systemctl disable --now $UNIT >/dev/null 2>&1 || true; die "贺卡网站没有启动起来，记忆树不受影响"
fi

echo "== 3/3 接上网址 =="
write_route; caddy_apply yes
if [ -n "$NAME" ]; then
  echo "== 接上域名 =="
  join_domain
fi
NAME="$(getv DOMAIN)"; HOME_URL="http://$IP/card/"; SCHEME="$(getv SCHEME)"; [ -z "$NAME" ] || HOME_URL="${SCHEME:-https}://$NAME/"
echo
echo "上线成功，记忆树没有变化。"
echo "发给朋友：    $HOME_URL"
[ -z "$NAME" ] || echo "旧地址照常能用：http://$IP/card/"
echo "你自己留着：  $HOME_URL#guan=$(getv ADMIN_CODE)   （从这里进去，打开任何卡片都能拿掉）"
