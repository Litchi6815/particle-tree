#!/bin/bash
# 把圣诞邮局装到记忆树所在的那台服务器上，地址是 http://服务器IP/card/
#
#   sudo bash cards/deploy.sh          安装或更新（可以重复运行，卡片和管理码都会保留）
#   sudo bash cards/deploy.sh route    只补网址规则（跑过 deploy/setup.sh 或 deploy/update.sh 之后，它会重写 Caddyfile）
#   sudo bash cards/deploy.sh remove   停掉并撤下网址（卡片数据留着）
#
# 记忆树的程序、照片、设置都不碰，只在 Caddyfile 的网站块里加一行 import。哪一步不对就恢复原样。
set -euo pipefail

SRC="$(cd "$(dirname "$0")" && pwd)"
APP=/opt/xmas-cards; DATA=/var/lib/xmas-cards; ENVF=/etc/xmas-cards.env; UNIT=xmas-cards; RUNAS=xmas-cards
UNITF=/etc/systemd/system/$UNIT.service
CADDYFILE="${CARDS_CADDYFILE:-/etc/caddy/Caddyfile}"; ROUTE="$(dirname "$CADDYFILE")/xmas-cards.conf"
SITE="${CARDS_SITE:-http://127.0.0.1}"       # 本机访问记忆树的地址，测试时才改
IMPORT="	import $ROUTE"

die() { echo "出错：$*" >&2; exit 1; }
[ "$(id -u)" = 0 ] || die "请用 sudo 运行"
command -v caddy >/dev/null || die "没有找到 Caddy，请先装好记忆树"
[ -f "$CADDYFILE" ] || die "没有找到 $CADDYFILE，请先装好记忆树"
NODE="$(command -v node)" || die "没有找到 Node.js，请先装好记忆树"
getv() { grep "^$1=" "$ENVF" 2>/dev/null | head -1 | cut -d= -f2- || true; }
gen() { head -c 512 /dev/urandom | LC_ALL=C tr -dc 'a-z2-9' | cut -c1-"$1"; }
page() { curl -fsS -m 10 "$1" 2>/dev/null | sha256sum | cut -c1-16; }
answers() { local i; for i in $(seq 1 20); do curl -fsS -m 5 -o /dev/null "$1" 2>/dev/null && return 0; sleep 0.5; done; return 1; }

# 换上新的 Caddyfile：先校验，重载后记忆树的首页必须和之前一模一样，否则换回去。第 1 个参数：yes 加上贺卡网址，no 撤掉
caddy_apply() {
  local want="$1" before after bak; before="$(page "$SITE/")"
  answers "$SITE/" || die "记忆树现在就打不开，先不动网址。请把这句话发给 Claude"
  bak="$(mktemp)"; cp -p "$CADDYFILE" "$bak"
  awk -v imp="$IMPORT" -v want="$want" '$0 == imp { next } { print } want == "yes" && /^[^#[:space:]{(][^{]*\{[[:space:]]*$/ { print imp }' "$bak" > "$CADDYFILE.new"
  if ! caddy validate --config "$CADDYFILE.new" --adapter caddyfile >/tmp/xmas-cards-caddy.log 2>&1; then
    tail -5 /tmp/xmas-cards-caddy.log; rm -f "$CADDYFILE.new" "$bak"; die "网址规则没通过校验，什么都没改，记忆树不受影响"; fi
  cat "$CADDYFILE.new" > "$CADDYFILE"; rm -f "$CADDYFILE.new"
  local ok=1; systemctl reload caddy || ok=0
  [ $ok = 1 ] && [ "$want" = yes ] && { answers "$SITE/card/api/health" || ok=0; }
  after="$(page "$SITE/")"; [ "$before" = "$after" ] || ok=0
  if [ $ok = 0 ]; then cat "$bak" > "$CADDYFILE"; systemctl reload caddy || systemctl restart caddy; rm -f "$bak"; die "网址没有接好，已经恢复原样，记忆树不受影响"; fi
  rm -f "$bak"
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

case "${1:-install}" in
  route) [ -f "$ENVF" ] || die "还没有安装"; write_route; caddy_apply yes; echo "网址已经接回来了"; exit 0 ;;
  remove) caddy_apply no; systemctl disable --now $UNIT >/dev/null 2>&1 || true; echo "已经撤下。卡片还在 $DATA"; exit 0 ;;
  install) ;;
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
rm -rf "$APP.new"; mkdir -p "$APP.new/src"
cp "$SRC/server.mjs" "$APP.new/"; cp "$SRC/src/words.js" "$APP.new/src/"; cp -r "$SRC/public" "$APP.new/public"; echo '{"type":"module"}' > "$APP.new/package.json"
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
M=http://100.100.100.200/latest/meta-data
IP="$(curl -fsS -m 3 $M/eipv4 2>/dev/null || curl -fsS -m 3 $M/public-ipv4 2>/dev/null || echo 服务器IP)"
echo
echo "上线成功，记忆树没有变化。"
echo "发给朋友：    http://$IP/card/"
echo "你自己留着：  http://$IP/card/#guan=$(getv ADMIN_CODE)   （从这里进去，打开任何卡片都能拿掉）"
