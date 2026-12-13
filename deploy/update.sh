#!/bin/bash
# 传上新版本、解压覆盖以后运行：sudo bash deploy/update.sh（照片、邀请码、域名都会保留）
set -euo pipefail
exec bash "$(dirname "$0")/setup.sh" "$@"
