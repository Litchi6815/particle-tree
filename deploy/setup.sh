#!/bin/bash
# 在一台全新的 Ubuntu / Debian 服务器上一键部署四季粒子树。
# 用法（在 particle-tree 文件夹里运行）：sudo bash deploy/setup.sh 你的域名
set -euo pipefail
cd "$(dirname "$0")"

DOMAIN="${1:-}"
if [ -z "$DOMAIN" ] && [ -f .env ]; then DOMAIN="$(grep '^DOMAIN=' .env | cut -d= -f2-)"; fi
if [ -z "$DOMAIN" ]; then read -rp "请输入你的域名（例如 tree.example.com）：" DOMAIN; fi
[ -n "$DOMAIN" ] || { echo "需要一个域名"; exit 1; }

if ! command -v docker >/dev/null 2>&1; then
  echo "== 安装 Docker =="
  curl -fsSL https://get.docker.com | sh
fi

if [ ! -f .env ]; then
  gen() { head -c 512 /dev/urandom | LC_ALL=C tr -dc 'a-z2-9' | cut -c1-"$1"; }
  cat > .env <<ENV
DOMAIN=$DOMAIN
INVITE_CODE=$(gen 8)
ADMIN_CODE=$(gen 16)
MAX_PHOTOS=0
MIN_FREE_MB=1024
ENV
  chmod 600 .env
else
  sed -i "s/^DOMAIN=.*/DOMAIN=$DOMAIN/" .env
fi

echo "== 启动 =="
docker compose up -d --build

IP="$(curl -fsS https://api.ipify.org 2>/dev/null || hostname -I | awk '{print $1}')"
echo ""
echo "部署完成。"
echo "  网址：      https://$DOMAIN"
echo "  邀请码：    $(grep '^INVITE_CODE=' .env | cut -d= -f2-)   （发给家人朋友，用来上传照片）"
echo "  管理码：    $(grep '^ADMIN_CODE=' .env | cut -d= -f2-)   （只留给自己，用来删除照片）"
echo ""
echo "如果网址打不开，检查：域名的 A 记录是否指向 $IP；云服务器防火墙是否放行了 80 和 443 端口。"
echo "第一次访问时会自动申请 https 证书，可能要等半分钟。"
