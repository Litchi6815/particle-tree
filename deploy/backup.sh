#!/bin/bash
# 把所有照片打包备份到当前目录：photos-backup-日期.tar.gz
set -euo pipefail
cd "$(dirname "$0")"
name="photos-backup-$(date +%Y%m%d-%H%M).tar.gz"
docker compose exec -T app tar czf - -C /data . > "$name"
echo "已备份到 deploy/$name"
