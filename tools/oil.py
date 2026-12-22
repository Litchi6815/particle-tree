"""把一张渲染图画成油画：从粗到细几遍笔触，沿着画面的走向走，最后按笔触厚度打一层侧光。
圣诞壁炉上方的 vendor/room/painting.jpg 就是用“冬”场景的木屋截图画出来的。
用法：pip install numpy pillow scipy && python3 tools/oil.py 截图.png 输出.jpg 左,上,右（取景框，按宽高的比例）"""
import sys, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter as G
src, out, box = sys.argv[1], sys.argv[2], [float(v) for v in sys.argv[3].split(',')]
im = Image.open(src).convert('RGB'); W0, H0 = im.size
im = im.crop([int(box[0] * W0), int(box[1] * H0), int(box[2] * W0), int(box[1] * H0 + (box[2] - box[0]) * W0 / 1.547)]).resize((1800, 1164), Image.LANCZOS)
A = np.asarray(im).astype(np.float32); H, W = A.shape[:2]; rng = np.random.default_rng(7)
A = np.clip((A - 128) * 1.06 + 132, 0, 255)
L = G(A.mean(2), 3); gy, gx = np.gradient(L); s = 9
Jxx, Jyy, Jxy = G(gx * gx, s), G(gy * gy, s), G(gx * gy, s); th = 0.5 * np.arctan2(2 * Jxy, Jxx - Jyy) + np.pi / 2; coh = np.sqrt((Jxx - Jyy) ** 2 + 4 * Jxy ** 2) / (Jxx + Jyy + 1e-3)
flat = np.where(np.arange(H)[:, None] < H * 0.45, 0.12, -0.05) + 0.25 * np.sin(np.arange(W)[None, :] / 160)   # 没有走向的地方横着扫
th = np.where(coh * np.sqrt(Jxx + Jyy) > 0.5, th, flat)
cv = Image.new('RGB', (W, H), (58, 44, 40)); hm = Image.new('L', (W, H), 128); dc, dh = ImageDraw.Draw(cv), ImageDraw.Draw(hm)
for w, ln, step, thr in [(34, 5, 20, -1), (18, 6, 11, 9), (10, 6, 6.5, 9), (6, 6, 4, 11), (3.4, 6, 2.7, 15)]:
    R = np.stack([G(A[..., i], w * 0.32) for i in range(3)], 2); now = np.asarray(cv).astype(np.float32); d = np.abs(R - now).sum(2); d = G(d, w * 0.4)
    ys, xs = np.mgrid[step / 2:H:step, step / 2:W:step]; P = np.stack([xs.ravel(), ys.ravel()], 1) + rng.uniform(-step / 2, step / 2, (xs.size, 2)); P = np.clip(P, 0, [W - 1, H - 1]); xi, yi = P[:, 0].astype(int), P[:, 1].astype(int); keep = d[yi, xi] > thr; P = P[keep]; rng.shuffle(P)
    print(w, len(P))
    for x, y in P:
        c0 = R[int(y), int(x)]; pts = [(x, y)]; a = th[int(y), int(x)] + rng.normal(0, 0.12); q = [x, y]
        for k in range(ln):
            q = [q[0] + np.cos(a) * w * 0.62, q[1] + np.sin(a) * w * 0.62]
            if not (0 <= q[0] < W and 0 <= q[1] < H) or np.abs(R[int(q[1]), int(q[0])] - c0).sum() > 62: break
            pts.append(tuple(q)); b = th[int(q[1]), int(q[0])]; b += np.pi * round((a - b) / np.pi); a = a * 0.45 + b * 0.55
        if len(pts) < 2: pts.append((x + np.cos(a) * w * 0.3, y + np.sin(a) * w * 0.3))
        c = np.clip(c0 * (1 + rng.normal(0, 0.045)) + rng.normal(0, 3.2, 3), 0, 255).astype(int); ww = max(2, int(w * rng.uniform(0.75, 1.1))); h = int(128 + rng.normal(0, 34))
        dc.line(pts, fill=tuple(c), width=ww, joint='curve'); dh.line(pts, fill=int(np.clip(h, 30, 225)), width=ww, joint='curve')
        if w > 5:   # 笔毛的痕
            n = (-np.sin(a), np.cos(a))
            for o in rng.uniform(-0.4, 0.4, 3): dh.line([(px + n[0] * o * w, py + n[1] * o * w) for px, py in pts], fill=int(np.clip(h + rng.normal(0, 40), 20, 235)), width=max(1, int(w * 0.1)))
C = np.asarray(cv).astype(np.float32); hgt = G(np.asarray(hm).astype(np.float32), 1.1); ey, ex = np.gradient(hgt); sh = np.clip((ex + ey) * -1.5, -26, 30)[..., None]
C = C + sh * (0.35 + C.mean(2, keepdims=True) / 255 * 0.65); C = C * np.array([1.03, 1.0, 0.93]) + np.array([5, 3, 0]); yy, xx = np.mgrid[-1:1:H * 1j, -1:1:W * 1j]; C *= (1 - 0.2 * np.clip(xx ** 2 + yy ** 2 - 0.55, 0, 1.4))[..., None]
Image.fromarray(np.clip(C, 0, 255).astype(np.uint8)).resize((960, 621), Image.LANCZOS).save(out, quality=80, optimize=True, progressive=True)
