#!/bin/bash
# 在同一台服务器上给每个人开一棵独立的记忆树（照片、邀请码、管理码、链接全部分开）。
# 现有那棵树（deploy/setup.sh 装的那棵）不受影响：它的程序、照片、网址都不变。
#
#   sudo bash deploy/multi/tree.sh add 名字 [--password]   开一棵新树（--password：再加一道看树密码）
#   sudo bash deploy/multi/tree.sh list                    列出所有新树
#   sudo bash deploy/multi/tree.sh info 名字               再看一次某棵树的链接、邀请码、管理码
#   sudo bash deploy/multi/tree.sh password 名字 on|off    给某棵树加上 / 去掉看树密码（on 会生成新密码）
#   sudo bash deploy/multi/tree.sh backup 名字             把某棵树的照片打包到当前目录
#   sudo bash deploy/multi/tree.sh remove 名字             停掉某棵树（照片挪到回收目录，不直接删）
#   sudo bash deploy/multi/tree.sh update [域名]           更新网站程序：代替 deploy/update.sh 用，所有树一起更新
#   sudo bash deploy/multi/tree.sh sync                    修复新树的网址（如果有人直接跑了 deploy/update.sh）
#
# 名字只给你自己看（小写字母、数字、横线，例如 xiaoming），链接里用的是另一串随机字符，别人猜不到。
set -euo pipefail

SRC="$(cd "$(dirname "$0")/../.." && pwd)"
# 下面这些位置都可以用环境变量改，只是为了在测试环境里跑；正式服务器上不用管
APP="${PT_APP:-/opt/particle-tree}"                       # 程序（deploy/setup.sh 装的，所有树共用）
MAIN_ENV="${PT_MAIN_ENV:-/etc/particle-tree.env}"         # 现有那棵树的设置（这里只读它的域名）
ETC="${PT_TREES_ETC:-/etc/particle-tree-trees}"           # 每棵新树的设置：名字.env
DATA="${PT_TREES_DATA:-/var/lib/particle-tree-trees}"     # 每棵新树的照片：名字/
CADDYFILE="${PT_CADDYFILE:-/etc/caddy/Caddyfile}"
ROUTES="${PT_CADDY_ROUTES:-/etc/caddy/trees}"             # 每棵新树一个网址规则：名字.caddy
UNIT_DIR="${PT_UNIT_DIR:-/etc/systemd/system}"
SYSTEMCTL="${PT_SYSTEMCTL:-systemctl}"
NO_USERS="${PT_NO_USERS:-0}"                              # 测试用：1 = 不建系统用户
FIRST_PORT=8101
UNIT=particle-tree-tree

say() { echo "$*"; }
die() { echo "出错：$*" >&2; exit 1; }
[ "$(id -u)" = 0 ] || die "请用 sudo 运行：sudo bash deploy/multi/tree.sh $*"
gen() { head -c 512 /dev/urandom | LC_ALL=C tr -dc 'a-z2-9' | cut -c1-"$1"; }
getv() { grep "^$2=" "$1" 2>/dev/null | head -1 | cut -d= -f2- || true; }
check_name() {
  [[ "${1:-}" =~ ^[a-z][a-z0-9-]{1,23}$ ]] || die "名字只能用小写字母、数字和横线，以字母开头，2~24 个字符（例如 xiaoming）"
}
need_tree() { check_name "$1"; [ -f "$ETC/$1.env" ] || die "没有叫 $1 的树（sudo bash deploy/multi/tree.sh list 看看有哪些）"; }

base_url() {
  local d; d="$(getv "$MAIN_ENV" DOMAIN)"
  if [ -n "$d" ]; then echo "https://$d"; return; fi
  local ip
  ip="$(curl -fsS -m 3 http://100.100.100.200/latest/meta-data/eipv4 2>/dev/null || curl -fsS -m 3 http://100.100.100.200/latest/meta-data/public-ipv4 2>/dev/null || hostname -I 2>/dev/null | awk '{print $1}')"
  echo "http://${ip:-服务器IP}"
}

# Caddy 新旧版本里“基本认证”指令的名字不一样（2.8 起叫 basic_auth）
auth_directive() {
  local v; v="$(caddy version 2>/dev/null | grep -oE '^v?[0-9]+\.[0-9]+' | tr -d v)"
  local major="${v%%.*}" minor="${v#*.}"
  if [ -n "$v" ] && { [ "$major" -gt 2 ] || { [ "$major" = 2 ] && [ "$minor" -ge 8 ]; }; }; then echo basic_auth; else echo basicauth; fi
}

# 写某棵树的网址规则。第 2 个参数是看树密码的哈希（空 = 不要密码）
write_route() {
  local name="$1" hash="${2:-}" tok port
  tok="$(getv "$ETC/$name.env" TREE_TOKEN)"; port="$(getv "$ETC/$name.env" PORT)"
  mkdir -p "$ROUTES"
  {
    echo "# 树 $name（由 deploy/multi/tree.sh 生成，请用脚本修改）"
    echo "redir /t/$tok /t/$tok/ 308"
    echo "handle_path /t/$tok/* {"
    if [ -n "$hash" ]; then
      echo "	$(auth_directive) {"
      echo "		$(getv "$ETC/$name.env" VIEW_USER) $hash"
      echo "	}"
    fi
    echo "	reverse_proxy 127.0.0.1:$port"
    echo "}"
  } > "$ROUTES/$name.caddy.new"
  mv "$ROUTES/$name.caddy.new" "$ROUTES/$name.caddy"
}

# 在 Caddyfile 的每个网站块开头加一行 import，把新树的网址规则引进来。
# deploy/setup.sh 每次运行都会重写 Caddyfile，所以更新之后要再加一次（update 命令会自动做）。
sync_caddy() {
  [ -f "$CADDYFILE" ] || die "找不到 $CADDYFILE：请先用 deploy/setup.sh 装好现有那棵树"
  mkdir -p "$ROUTES"
  local line="	import $ROUTES/*.caddy"
  awk -v imp="$line" '
    $0 == imp { next }
    { print }
    /^[^#[:space:]{][^{]*\{[[:space:]]*$/ { print imp }
  ' "$CADDYFILE" > "$CADDYFILE.new"
  # 有校验失败就不替换，避免把现有那棵树也弄挂
  if ! caddy validate --config "$CADDYFILE.new" --adapter caddyfile >/dev/null 2>&1; then
    caddy validate --config "$CADDYFILE.new" --adapter caddyfile || true
    rm -f "$CADDYFILE.new"
    die "网址规则校验没通过，Caddyfile 没有改动，现有的树不受影响"
  fi
  cmp -s "$CADDYFILE" "$CADDYFILE.new" && rm -f "$CADDYFILE.new" || mv "$CADDYFILE.new" "$CADDYFILE"
  # reload 是平滑重载：正在看树的人不会断开
  $SYSTEMCTL reload caddy
}

write_unit() {
  local node; node="$(command -v node)" || die "找不到 Node.js：请先用 deploy/setup.sh 装好现有那棵树"
  [ -f "$APP/server/server.mjs" ] || die "找不到 $APP/server/server.mjs：请先用 deploy/setup.sh 装好现有那棵树"
  local userline="User=pt-%i"
  [ "$NO_USERS" = 1 ] && userline="# User=pt-%i（测试环境不建用户）"
  mkdir -p "$UNIT_DIR"
  cat > "$UNIT_DIR/$UNIT@.service" <<UNIT
# 由 deploy/multi/tree.sh 生成：每棵新树一个进程，%i 是树的名字
[Unit]
Description=四季粒子树（独立树 %i）
After=network.target
[Service]
$userline
Environment=DATA_DIR=$DATA/%i WEB_DIR=$APP/public NODE_ENV=production
EnvironmentFile=$ETC/%i.env
ExecStart=$node $APP/server/server.mjs
Restart=always
RestartSec=2
# 每棵树只能写自己的照片目录，看不到别的树
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
ReadWritePaths=$DATA/%i
[Install]
WantedBy=multi-user.target
UNIT
  $SYSTEMCTL daemon-reload
}

next_port() {
  local max=$((FIRST_PORT - 1)) p f
  for f in "$ETC"/*.env "$ETC"/.removed/*.env; do
    [ -f "$f" ] || continue
    p="$(getv "$f" PORT)"; [[ "$p" =~ ^[0-9]+$ ]] && [ "$p" -gt "$max" ] && max="$p"
  done
  p=$((max + 1))
  while (exec 3<>"/dev/tcp/127.0.0.1/$p") 2>/dev/null; do p=$((p + 1)); done
  echo "$p"
}

wait_up() {
  local port="$1" i
  for i in $(seq 1 20); do
    curl -fsS -o /dev/null "http://127.0.0.1:$port/api/photos" 2>/dev/null && return 0
    sleep 0.5
  done
  return 1
}

show() {
  local name="$1" f="$ETC/$1.env"
  say "  链接：    $(base_url)/t/$(getv "$f" TREE_TOKEN)/"
  say "  邀请码：  $(getv "$f" INVITE_CODE)   （上传照片、改说明用，交给这棵树的主人）"
  say "  管理码：  $(getv "$f" ADMIN_CODE)   （删除照片用，交给这棵树的主人）"
  if [ "${2:-}" != quiet ] && [ -f "$ROUTES/$name.caddy" ] && grep -qE 'basic_?auth' "$ROUTES/$name.caddy"; then
    say "  看树密码：已开启，用户名 $(getv "$f" VIEW_USER)（密码只在设置时显示一次，忘了用 password $name on 重设）"
  fi
}

set_password() {
  local name="$1" pass hash
  pass="$(gen 10)"
  hash="$(caddy hash-password --plaintext "$pass")" || die "生成密码失败"
  write_route "$name" "$hash"
  echo "$pass"
}

cmd_add() {
  local name="${1:-}" pw=0; shift || true
  [ "${1:-}" = --password ] && pw=1
  check_name "$name"
  [ -f "$ETC/$name.env" ] && die "已经有叫 $name 的树了"
  [ -e "$DATA/$name" ] && die "$DATA/$name 已存在，换个名字"
  mkdir -p "$ETC" "$DATA"; chmod 700 "$ETC"; chmod 711 "$DATA"
  local port; port="$(next_port)"
  local invite admin
  invite="$(gen 8)"; admin="$(gen 16)"
  umask 077
  cat > "$ETC/$name.env" <<ENV
# 树 $name 的设置（由 deploy/multi/tree.sh 生成）
INVITE_CODE=$invite
ADMIN_CODE=$admin
PORT=$port
HOST=127.0.0.1
MAX_PHOTOS=0
MIN_FREE_MB=1024
MAX_UPLOAD_MB=500
TREE_TOKEN=$(gen 10)
VIEW_USER=$name
CREATED=$(date +%F)
ENV
  umask 022
  mkdir -p "$DATA/$name"
  if [ "$NO_USERS" != 1 ]; then
    id "pt-$name" >/dev/null 2>&1 || useradd --system --no-create-home --shell /usr/sbin/nologin "pt-$name"
    chown -R "pt-$name:pt-$name" "$DATA/$name"
  fi
  chmod 700 "$DATA/$name"
  write_unit
  local pass=""
  if [ "$pw" = 1 ]; then pass="$(set_password "$name")"; else write_route "$name"; fi
  $SYSTEMCTL enable "$UNIT@$name" >/dev/null 2>&1 || true
  $SYSTEMCTL restart "$UNIT@$name"
  wait_up "$port" || { journalctl -u "$UNIT@$name" -n 30 --no-pager 2>/dev/null || true; die "树 $name 没有正常启动"; }
  sync_caddy
  say "新树 $name 开好了："
  show "$name" quiet
  [ -n "$pass" ] && say "  看树密码：用户名 $name，密码 $pass（只显示这一次）"
  say "  照片保存在 $DATA/$name"
}

cmd_list() {
  local f n any=0
  for f in "$ETC"/*.env; do
    [ -f "$f" ] || continue; any=1
    n="$(basename "$f" .env)"
    local cnt size state
    cnt="$(node -e 'try{const p=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"));console.log(p.filter(x=>!x.pending).length)}catch{console.log(0)}' "$DATA/$n/photos.json")"
    size="$(du -sh "$DATA/$n" 2>/dev/null | cut -f1)"
    state="$($SYSTEMCTL is-active "$UNIT@$n" 2>/dev/null || true)"
    printf '%-14s %-8s %5s 张  %6s  端口 %s  /t/%s/\n' "$n" "${state:-?}" "$cnt" "$size" "$(getv "$f" PORT)" "$(getv "$f" TREE_TOKEN)"
  done
  [ "$any" = 1 ] || say "还没有新树。开一棵：sudo bash deploy/multi/tree.sh add 名字"
}

cmd_password() {
  local name="${1:-}" mode="${2:-}"
  need_tree "$name"
  case "$mode" in
    on) local pass; pass="$(set_password "$name")"; sync_caddy
        say "树 $name 的看树密码已开启：用户名 $name，密码 $pass（只显示这一次）" ;;
    off) write_route "$name"; sync_caddy; say "树 $name 的看树密码已去掉，知道链接就能看" ;;
    *) die "用法：tree.sh password 名字 on|off" ;;
  esac
}

cmd_backup() {
  local name="${1:-}"; need_tree "$name"
  local out; out="tree-$name-$(date +%Y%m%d-%H%M).tar.gz"
  tar czf "$out" -C "$DATA/$name" .
  say "已备份到 $(pwd)/$out"
}

cmd_remove() {
  local name="${1:-}"; need_tree "$name"
  local stamp; stamp="$(date +%Y%m%d-%H%M%S)"
  rm -f "$ROUTES/$name.caddy"
  sync_caddy
  $SYSTEMCTL disable "$UNIT@$name" >/dev/null 2>&1 || true
  $SYSTEMCTL stop "$UNIT@$name" || true
  mkdir -p "$DATA/.removed" "$ETC/.removed"
  mv "$DATA/$name" "$DATA/.removed/$name-$stamp"
  mv "$ETC/$name.env" "$ETC/.removed/$name-$stamp.env"
  say "树 $name 已停掉，链接失效。照片挪到了 $DATA/.removed/$name-$stamp（确认不要了再手动删）"
}

cmd_update() {
  bash "$SRC/deploy/update.sh" "$@"
  cmd_sync
}

cmd_sync() {
  local f n
  if compgen -G "$ETC/*.env" >/dev/null; then write_unit; fi
  sync_caddy
  for f in "$ETC"/*.env; do
    [ -f "$f" ] || continue
    n="$(basename "$f" .env)"
    $SYSTEMCTL restart "$UNIT@$n"
  done
  say "新树的网址已接回，所有新树已重启。"
}

case "${1:-}" in
  add) shift; cmd_add "$@" ;;
  list) cmd_list ;;
  info) need_tree "${2:-}"; say "树 $2："; show "$2" ;;
  password) shift; cmd_password "$@" ;;
  backup) shift; cmd_backup "$@" ;;
  remove) shift; cmd_remove "$@" ;;
  update) shift; cmd_update "$@" ;;
  sync) cmd_sync ;;
  *) sed -n '2,15p' "$0" | sed 's/^# \{0,1\}//'; exit 1 ;;
esac
