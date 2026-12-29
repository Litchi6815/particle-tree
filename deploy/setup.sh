#!/bin/bash
# 一键部署四季粒子树（Ubuntu / Debian，国内外服务器都能用，不需要 Docker、GitHub、npm）。
#
#   sudo bash deploy/setup.sh            先用 http://服务器IP 访问（域名还没备案/解析时用这个）
#   sudo bash deploy/setup.sh 你的域名     域名备案通过、解析生效后再运行一次，自动开启 https
#
# 可以重复运行：更新版本、改域名都只要再跑一次，照片和邀请码不会丢。
set -euo pipefail
[ "$(id -u)" = 0 ] || { echo "请用 sudo 运行：sudo bash deploy/setup.sh"; exit 1; }

SRC="$(cd "$(dirname "$0")/.." && pwd)"
APP=/opt/particle-tree            # 程序
DATA=/var/lib/particle-tree       # 照片（更新、重装都不会动这里）
ENVF=/etc/particle-tree.env       # 邀请码、管理码等设置
NODE_VER=v22.12.0
DOMAIN="${1:-}"

for f in index.html server/server.mjs vendor/three/build/three.module.js; do
  [ -e "$SRC/$f" ] || { echo "缺少文件 $f：请在解压出来的 particle-tree 文件夹里运行本脚本"; exit 1; }
done

case "$(uname -m)" in
  x86_64) ARCH=x64; CARCH=amd64 ;;
  aarch64|arm64) ARCH=arm64; CARCH=arm64 ;;
  *) echo "不支持的 CPU 架构：$(uname -m)"; exit 1 ;;
esac

export DEBIAN_FRONTEND=noninteractive
step() { echo; echo "== $* =="; }

# 下载：依次尝试多个地址，第一个是国内镜像
fetch() { local out="$1"; shift; for u in "$@"; do echo "  下载 $u"; curl -fL --retry 2 --connect-timeout 15 -o "$out" "$u" && return 0; done; return 1; }

step "1/5 安装基础工具（走系统软件源，阿里云服务器默认就是阿里云镜像）"
apt-get update -qq || echo "  （apt-get update 有报错，继续）"
apt-get install -y -qq curl ca-certificates xz-utils >/dev/null

step "2/5 安装 Node.js"
node_ok() { command -v node >/dev/null 2>&1 && node -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(a>18||(a===18&&b>=15)?0:1)'; }
if ! node_ok; then apt-get install -y -qq nodejs >/dev/null 2>&1 || true; fi
if ! node_ok; then
  echo "  系统软件源里的 Node.js 太旧或没有，改从镜像下载 $NODE_VER"
  T="node-$NODE_VER-linux-$ARCH"
  fetch /tmp/node.tar.xz \
    "https://registry.npmmirror.com/-/binary/node/$NODE_VER/$T.tar.xz" \
    "https://cdn.npmmirror.com/binaries/node/$NODE_VER/$T.tar.xz" \
    "https://mirrors.aliyun.com/nodejs-release/$NODE_VER/$T.tar.xz" \
    "https://nodejs.org/dist/$NODE_VER/$T.tar.xz"
  mkdir -p /usr/local/lib/nodejs
  tar -xJf /tmp/node.tar.xz -C /usr/local/lib/nodejs
  ln -sf "/usr/local/lib/nodejs/$T/bin/node" /usr/local/bin/node
  hash -r
fi
node_ok || { echo "Node.js 安装失败"; exit 1; }
NODE="$(command -v node)"
echo "  Node.js $(node -v)：$NODE"

step "3/5 安装 Caddy（网页服务器，负责 https 证书）"
if ! command -v caddy >/dev/null 2>&1; then apt-get install -y -qq caddy >/dev/null 2>&1 || true; fi
if ! command -v caddy >/dev/null 2>&1; then
  echo "  系统软件源里没有 Caddy，尝试从官网下载"
  if fetch /tmp/caddy "https://caddyserver.com/api/download?os=linux&arch=$CARCH"; then
    install -m 755 /tmp/caddy /usr/local/bin/caddy
    id caddy >/dev/null 2>&1 || useradd --system --home /var/lib/caddy --create-home --shell /usr/sbin/nologin caddy
    cat > /etc/systemd/system/caddy.service <<UNIT
[Unit]
Description=Caddy
After=network-online.target
[Service]
User=caddy
ExecStart=/usr/local/bin/caddy run --environ --config /etc/caddy/Caddyfile
ExecReload=/usr/local/bin/caddy reload --config /etc/caddy/Caddyfile --force
AmbientCapabilities=CAP_NET_BIND_SERVICE
Restart=on-failure
[Install]
WantedBy=multi-user.target
UNIT
  fi
fi
if command -v caddy >/dev/null 2>&1; then USE_CADDY=1; echo "  $(caddy version | head -1)"; else
  USE_CADDY=0; echo "  Caddy 装不上，先让网站直接用 80 端口（只有 http，没有 https）。以后可以再运行本脚本重试。"
fi

step "4/5 安装网站程序"
id particle-tree >/dev/null 2>&1 || useradd --system --no-create-home --shell /usr/sbin/nologin particle-tree
mkdir -p "$APP/server" "$DATA"
rm -rf "$APP/public.new" && mkdir -p "$APP/public.new"
cp "$SRC/index.html" "$APP/public.new/"
cp -r "$SRC/vendor" "$APP/public.new/vendor"
rm -rf "$APP/public" && mv "$APP/public.new" "$APP/public"
cp -r "$SRC/server/." "$APP/server/"
chown -R particle-tree:particle-tree "$DATA"

# 设置文件：第一次自动生成邀请码和管理码，以后保留
gen() { head -c 512 /dev/urandom | LC_ALL=C tr -dc 'a-z2-9' | cut -c1-"$1"; }
if [ ! -f "$ENVF" ]; then
  if [ -f "$SRC/deploy/.env" ]; then cp "$SRC/deploy/.env" "$ENVF"; else
    cat > "$ENVF" <<ENV
INVITE_CODE=$(gen 8)
ADMIN_CODE=$(gen 16)
MAX_PHOTOS=0
MIN_FREE_MB=1024
MAX_UPLOAD_MB=500
ENV
  fi
fi
setv() { if grep -q "^$1=" "$ENVF"; then sed -i "s|^$1=.*|$1=$2|" "$ENVF"; else echo "$1=$2" >> "$ENVF"; fi; }
[ -n "$DOMAIN" ] && setv DOMAIN "$DOMAIN"
DOMAIN="$(grep '^DOMAIN=' "$ENVF" | cut -d= -f2- || true)"
if [ "$USE_CADDY" = 1 ]; then setv PORT 8080; setv HOST 127.0.0.1; else setv PORT 80; setv HOST 0.0.0.0; fi
chmod 600 "$ENVF"

cat > /etc/systemd/system/particle-tree.service <<UNIT
[Unit]
Description=四季粒子树
After=network.target
[Service]
User=particle-tree
Environment=DATA_DIR=$DATA WEB_DIR=$APP/public NODE_ENV=production
EnvironmentFile=$ENVF
ExecStart=$NODE $APP/server/server.mjs
AmbientCapabilities=CAP_NET_BIND_SERVICE
Restart=always
RestartSec=2
[Install]
WantedBy=multi-user.target
UNIT

step "5/5 启动"
SITE='	# 默认只压缩文字类文件，这里把 3D 模型也加进来，模型的下载量少四成左右
	encode {
		zstd
		gzip
		match {
			header Content-Type text/*
			header Content-Type application/json*
			header Content-Type application/javascript*
			header Content-Type application/wasm*
			header Content-Type image/svg+xml*
			header Content-Type model/*
		}
	}
	request_body {
		max_size 600MB
	}
	reverse_proxy 127.0.0.1:8080'
if [ "$USE_CADDY" = 1 ]; then
  mkdir -p /etc/caddy
  {
    echo "# 由 deploy/setup.sh 生成"
    echo "# 用 IP 访问：http://服务器IP（域名备案、解析生效之前先用这个）"
    echo ":80 {"; echo "$SITE"; echo "}"
    if [ -n "$DOMAIN" ]; then
      echo; echo "# 用域名访问：自动申请和续期 https 证书"
      echo "$DOMAIN {"; echo "$SITE"; echo '	header Strict-Transport-Security "max-age=31536000"'; echo "}"
    fi
  } > /etc/caddy/Caddyfile
  caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null 2>&1 || { caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile; exit 1; }
fi
# 停掉以前用 Docker 部署的版本（如果有），避免抢 80/443 端口；照片在 Docker 数据卷里不会被删
if command -v docker >/dev/null 2>&1 && [ -f "$SRC/deploy/docker-compose.yml" ]; then
  (cd "$SRC/deploy" && docker compose down >/dev/null 2>&1) || true
fi
systemctl daemon-reload
systemctl enable particle-tree >/dev/null 2>&1
systemctl restart particle-tree
if [ "$USE_CADDY" = 1 ]; then systemctl enable caddy >/dev/null 2>&1; systemctl restart caddy; fi

# 检查是否真的跑起来了
sleep 2
PORT_NOW=$([ "$USE_CADDY" = 1 ] && echo 8080 || echo 80)
if curl -fsS -o /dev/null "http://127.0.0.1:$PORT_NOW/api/photos"; then OK=1; else OK=0; fi
if [ "$USE_CADDY" = 1 ] && ! curl -fsS -o /dev/null "http://127.0.0.1/"; then OK=0; fi

IP="$(curl -fsS -m 5 http://100.100.100.200/latest/meta-data/eipv4 2>/dev/null || curl -fsS -m 5 http://100.100.100.200/latest/meta-data/public-ipv4 2>/dev/null || curl -fsS -m 5 https://ifconfig.me 2>/dev/null || hostname -I | awk '{print $1}')"
echo
if [ "$OK" = 1 ]; then echo "部署完成。"; else
  echo "网站没有正常启动，请把下面的日志发给我："
  journalctl -u particle-tree -n 30 --no-pager || true
  [ "$USE_CADDY" = 1 ] && journalctl -u caddy -n 30 --no-pager || true
  exit 1
fi
echo "  现在就能打开：  http://$IP"
[ -n "$DOMAIN" ] && [ "$USE_CADDY" = 1 ] && echo "  域名：          https://$DOMAIN   （需要备案通过、解析生效；第一次打开会自动申请证书，可能要等一分钟）"
echo "  邀请码：        $(grep '^INVITE_CODE=' "$ENVF" | cut -d= -f2-)   （发给家人朋友，用来上传照片）"
echo "  管理码：        $(grep '^ADMIN_CODE=' "$ENVF" | cut -d= -f2-)   （只留给自己，用来删除照片）"
echo
echo "打不开的话，检查云服务器“安全组”是否放行了 80 和 443 端口。"
echo "照片保存在 $DATA，设置在 $ENVF。"
