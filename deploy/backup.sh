#!/bin/bash
# 把所有照片打包备份到当前目录：sudo bash deploy/backup.sh
set -euo pipefail
name="photos-backup-$(date +%Y%m%d-%H%M).tar.gz"
tar czf "$name" -C /var/lib/particle-tree .
echo "已备份到 $(pwd)/$name"
