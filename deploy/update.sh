#!/bin/bash
# 上传了新版本的文件后，运行这个脚本重新构建并重启（照片不会丢）。
set -euo pipefail
cd "$(dirname "$0")"
docker compose up -d --build
docker image prune -f >/dev/null
echo "已更新。"
