#!/bin/bash
# 在本机（不是服务器）模拟一台装好现有那棵树的服务器，验证 tree.sh：
# 老树 + 两棵新树互相看不到照片、码不能串用、看树密码有效、更新后网址能接回、删树后链接失效。
# 需要：root、node、caddy。用法：sudo bash deploy/multi/test/run-test.sh
set -uo pipefail
REPO="$(cd "$(dirname "$0")/../../.." && pwd)"
T="$(mktemp -d)"
export PT_APP="$T/opt" PT_MAIN_ENV="$T/main.env" PT_TREES_ETC="$T/etc-trees" PT_TREES_DATA="$T/data-trees"
export PT_CADDYFILE="$T/Caddyfile" PT_CADDY_ROUTES="$T/caddy-trees" PT_UNIT_DIR="$T/units" PT_NO_USERS=1
export PT_SYSTEMCTL="$T/fake-systemctl" FAKE_STATE="$T/pids"
mkdir -p "$PT_APP/server" "$PT_APP/public" "$FAKE_STATE" "$T/old-data"
cp "$REPO/server/server.mjs" "$PT_APP/server/"; cp "$REPO/index.html" "$PT_APP/public/"; cp -r "$REPO/vendor" "$PT_APP/public/"
PORT_WEB=18080

# 假的 systemctl：直接起停 node 进程和 caddy
cat > "$PT_SYSTEMCTL" <<'FAKE'
#!/bin/bash
cmd="$1"; unit="${2:-}"
start() { local n="${1#particle-tree-tree@}"
  ( set -a; . "$PT_TREES_ETC/$n.env"; set +a; export DATA_DIR="$PT_TREES_DATA/$n" WEB_DIR="$PT_APP/public"
    nohup node "$PT_APP/server/server.mjs" >"$FAKE_STATE/$n.log" 2>&1 & echo $! > "$FAKE_STATE/$n.pid" ); }
stop() { local n="${1#particle-tree-tree@}"; [ -f "$FAKE_STATE/$n.pid" ] && kill "$(cat "$FAKE_STATE/$n.pid")" 2>/dev/null; rm -f "$FAKE_STATE/$n.pid"; sleep 0.3; }
case "$cmd" in
  daemon-reload|enable|disable) ;;
  restart) stop "$unit"; start "$unit" ;;
  stop) stop "$unit" ;;
  reload) caddy reload --config "$PT_CADDYFILE" --adapter caddyfile --address localhost:12019 >/dev/null 2>&1 ;;
  is-active) n="${unit#particle-tree-tree@}"; [ -f "$FAKE_STATE/$n.pid" ] && kill -0 "$(cat "$FAKE_STATE/$n.pid")" 2>/dev/null && echo active || { echo inactive; exit 3; } ;;
esac
FAKE
chmod +x "$PT_SYSTEMCTL"

# 和 deploy/setup.sh 生成的一样的 Caddyfile（端口换成测试用的）
write_setup_caddyfile() {
  cat > "$PT_CADDYFILE" <<CF
{
	admin localhost:12019
}
# 由 deploy/setup.sh 生成
:$PORT_WEB {
	encode zstd gzip
	request_body {
		max_size 600MB
	}
	reverse_proxy 127.0.0.1:18090
}
CF
}
write_setup_caddyfile
echo "DOMAIN=" > "$PT_MAIN_ENV"

cleanup() { for p in "$FAKE_STATE"/*.pid; do [ -f "$p" ] && kill "$(cat "$p")" 2>/dev/null; done; kill $OLD_PID 2>/dev/null; caddy stop --address localhost:12019 >/dev/null 2>&1; rm -rf "$T"; }
trap cleanup EXIT

# 老树
INVITE_CODE=oldinvite ADMIN_CODE=oldadmin12345678 PORT=18090 HOST=127.0.0.1 DATA_DIR="$T/old-data" WEB_DIR="$PT_APP/public" node "$PT_APP/server/server.mjs" >"$T/old.log" 2>&1 &
OLD_PID=$!
caddy start --config "$PT_CADDYFILE" --adapter caddyfile >/dev/null 2>&1 || { echo "caddy 起不来"; exit 1; }
sleep 1

PASS=0; FAIL=0
ok() { if [ "$1" = "$2" ]; then echo "  通过  $3"; PASS=$((PASS+1)); else echo "  失败  $3（期望 $2，实际 $1）"; FAIL=$((FAIL+1)); fi; }
code() { curl -s -o /dev/null -w '%{http_code}' "$@"; }
count() { curl -s "$@" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log(JSON.parse(s).photos.length)}catch{console.log("ERR")}})'; }
JPG="$(printf '\xff\xd8\xff\xe0\x00\x10JFIF\x00\x01\x01\x00\x00\x01\x00\x01\x00\x00\xff\xd9' | base64 -w0)"
upload() { curl -s -o /dev/null -w '%{http_code}' -X POST -H "x-invite-code: $2" -H 'content-type: application/json' \
  --data "{\"thumb\":\"$JPG\",\"full\":\"$JPG\",\"caption\":\"$3\"}" "$1/api/photos"; }
W="http://127.0.0.1:$PORT_WEB"
TS="bash $REPO/deploy/multi/tree.sh"

echo "== 老树先放一张照片 =="
ok "$(upload "$W" oldinvite old)" 201 "老树上传"
OLD_BEFORE="$(md5sum "$T/old-data/photos.json" | cut -d' ' -f1)"

echo "== 开两棵新树 =="
$TS add alice || { echo "add alice 失败"; exit 1; }
$TS add bob --password > "$T/bob.out" || { cat "$T/bob.out"; echo "add bob 失败"; exit 1; }
cat "$T/bob.out"
A_TOK="$(grep ^TREE_TOKEN= "$PT_TREES_ETC/alice.env" | cut -d= -f2)"; A_INV="$(grep ^INVITE_CODE= "$PT_TREES_ETC/alice.env" | cut -d= -f2)"
A_ADM="$(grep ^ADMIN_CODE= "$PT_TREES_ETC/alice.env" | cut -d= -f2)"
B_TOK="$(grep ^TREE_TOKEN= "$PT_TREES_ETC/bob.env" | cut -d= -f2)"; B_INV="$(grep ^INVITE_CODE= "$PT_TREES_ETC/bob.env" | cut -d= -f2)"
B_PASS="$(grep -o '密码 [a-z2-9]*' "$T/bob.out" | tail -1 | cut -d' ' -f2)"
A="$W/t/$A_TOK"; B="$W/t/$B_TOK"; BA=(-u "bob:$B_PASS")
ok "$([ "$A_TOK" != "$B_TOK" ] && echo diff)" diff "两棵树链接不同"
ok "$(grep -c "import $PT_CADDY_ROUTES" "$PT_CADDYFILE")" 1 "Caddyfile 里加了一行 import"

echo "== 网页能打开 =="
ok "$(code "$A")" 308 "不带斜杠的链接跳转到带斜杠"
ok "$(code "$A/")" 200 "alice 的网页"
ok "$(code "$A/vendor/three/build/three.module.js")" 200 "alice 的网页资源"
ok "$(code "$W/")" 200 "老树网页照常"

echo "== 数据隔离 =="
ok "$(upload "$A" "$A_INV" alice1)" 201 "alice 用自己的邀请码上传"
ok "$(count "$A/api/photos")" 1 "alice 看到 1 张"
ok "$(count "${BA[@]}" "$B/api/photos")" 0 "bob 看不到 alice 的照片"
ok "$(count "$W/api/photos")" 1 "老树还是只有自己那 1 张"
ok "$(curl -s "$W/api/photos" | grep -c alice1)" 0 "老树列表里没有 alice 的照片"
AID="$(curl -s "$A/api/photos" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).photos[0].id))')"
ok "$(code "$W/photos/$AID-thumb.jpg")" 404 "从老树地址拿不到 alice 的照片文件"
ok "$(code "${BA[@]}" "$B/photos/$AID-thumb.jpg")" 404 "从 bob 的地址拿不到 alice 的照片文件"
ok "$(code "$A/photos/$AID-thumb.jpg")" 200 "从 alice 自己的地址拿得到"
ok "$(upload "$B" "$A_INV" x)" 401 "alice 的邀请码在 bob 那里没用（还要过看树密码）"
ok "$(curl -s -o /dev/null -w '%{http_code}' "${BA[@]}" -X POST -H "x-invite-code: $A_INV" -H 'content-type: application/json' --data "{\"thumb\":\"$JPG\",\"full\":\"$JPG\"}" "$B/api/photos")" 401 "alice 的邀请码在 bob 的树上被拒"
ok "$(upload "$W" "$A_INV" x)" 401 "alice 的邀请码在老树上被拒"
ok "$(code -X DELETE -H "x-invite-code: $A_ADM" "$W/api/photos/$AID")" 401 "alice 的管理码在老树上被拒"
ok "$(upload "$A" oldinvite x)" 401 "老树的邀请码在 alice 那里没用"

echo "== 看树密码 =="
ok "$(code "$B/")" 401 "bob 的树不带密码打不开"
ok "$(code "$B/api/photos")" 401 "bob 的照片列表不带密码拿不到"
ok "$(code -u bob:wrong "$B/")" 401 "密码错打不开"
ok "$(code "${BA[@]}" "$B/")" 200 "密码对能打开"
ok "$(code "$A/")" 200 "alice 的树没开密码，照常"

echo "== 猜不存在的链接 =="
ok "$(code "$W/t/aaaaaaaaaa/api/photos")" 404 "随便编一个链接拿不到任何照片"

echo "== 模拟直接跑了 deploy/update.sh（Caddyfile 被重写）后用 sync 接回 =="
write_setup_caddyfile; caddy reload --config "$PT_CADDYFILE" --adapter caddyfile --address localhost:12019 >/dev/null 2>&1
ok "$(code "$A/api/photos")" 404 "重写后 alice 的链接暂时失效（不会串到老树的照片）"
$TS sync >/dev/null
sleep 1
ok "$(count "$A/api/photos")" 1 "sync 后 alice 的照片回来了"
ok "$(grep -c "import $PT_CADDY_ROUTES" "$PT_CADDYFILE")" 1 "多次 sync 不会重复加 import"
$TS sync >/dev/null; sleep 1
ok "$(grep -c "import $PT_CADDY_ROUTES" "$PT_CADDYFILE")" 1 "再 sync 一次还是一行"

echo "== 关掉 / 重开看树密码 =="
$TS password bob off >/dev/null
ok "$(code "$B/")" 200 "关掉后不用密码能看"
NEWP="$($TS password bob on | grep -o '密码 [a-z2-9]*' | cut -d' ' -f2)"
ok "$(code -u "bob:$NEWP" "$B/")" 200 "新密码能用"
ok "$(code "${BA[@]}" "$B/")" 401 "旧密码失效"

echo "== list / info / backup =="
$TS list
$TS info alice >/dev/null && ok 1 1 "info 正常"
(cd "$T" && $TS backup alice >/dev/null) && ok "$(ls "$T"/tree-alice-*.tar.gz | wc -l)" 1 "备份文件生成"

echo "== 删树 =="
$TS remove alice
sleep 1
ok "$(code "$A/api/photos")" 404 "删掉后 alice 的链接失效"
ok "$(ls "$PT_TREES_DATA/.removed/" | grep -c '^alice-')" 1 "照片挪进了回收目录，没有直接删"
ok "$(count "${BA[@]/$B_PASS/$NEWP}" "$B/api/photos")" 0 "bob 不受影响"

echo "== 老树从头到尾没被动过 =="
ok "$(md5sum "$T/old-data/photos.json" | cut -d' ' -f1)" "$OLD_BEFORE" "老树的数据文件没变"
ok "$(count "$W/api/photos")" 1 "老树照片还在"

echo
echo "通过 $PASS 项，失败 $FAIL 项"
[ "$FAIL" = 0 ]
