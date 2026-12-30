#!/bin/bash
# 重画圣诞那一幕的天空和雪山：bash tools/sky/xmas.sh（要 gcc、python3 的 numpy 和 pillow，约一分钟）
# 出三张：shengdan.webp（电脑）、shengdan-s.webp（手机）、peaks.webp（雪山，带透明）
set -e; cd "$(dirname "$0")"; T=$(mktemp -d); for f in clouds peaks; do gcc -O3 -march=native -ffast-math -fopenmp $f.c -lm -o "$T/$f"; "$T/$f" > "$T/$f.raw"; done
python3 - "$T" ../../vendor/sky/ <<'P'
import sys, numpy as np
from PIL import Image
T, O = sys.argv[1:]; im = Image.fromarray(np.fromfile(T + '/clouds.raw', np.uint8).reshape(1540, 8192, 3))
im.save(O + 'shengdan.webp', quality=93, method=6); im.resize((6144, 1155), 3).save(O + 'shengdan-s.webp', quality=92, method=6)
p = np.fromfile(T + '/peaks.raw', np.uint8).reshape(768, 8192, 4).copy(); top = (p[..., 3] > 200).argmax(0); edge = p[np.minimum(top + 1, 767), np.arange(8192), :3]     # 透明的地方填上山顶的颜色，山脊才没有黑边
for y in range(768): m = y < top + 1; p[y, m, :3] = edge[m]
Image.fromarray(p, 'RGBA').save(O + 'peaks.webp', quality=82, alpha_quality=90, method=5, exact=True)
P
rm -r "$T"
