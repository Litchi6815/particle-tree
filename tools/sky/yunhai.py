"""云海的凹凸图：一团团鼓起来的云，四边能接上。红绿 = 朝向，蓝 = 高低。
用法：python3 tools/sky/yunhai.py vendor/sky/yunhai.webp"""
import sys, numpy as np
from PIL import Image
N = 1024; R = np.random.RandomState(12)


def blur(a, s):      # 四边相接的模糊
    f = np.fft.fftfreq(N); g = np.exp(-2 * (np.pi * s) ** 2 * (f[:, None] ** 2 + f[None, :] ** 2)); return np.fft.ifft2(np.fft.fft2(a) * g).real


def puffs(H, n, r0, r1, sink, lim=0):      # 在现有的起伏上再鼓出 n 个圆包
    B = H.copy()
    for i in range(n):
        x, y = R.randint(0, N, 2); r = r0 + (r1 - r0) * R.rand() ** 1.6
        if B[y, x] < lim: continue
        k = int(r) + 1; ix = np.arange(x - k, x + k + 1) % N; iy = np.arange(y - k, y + k + 1) % N; d = (np.arange(-k, k + 1)[None, :] ** 2 + np.arange(-k, k + 1)[:, None] ** 2) / r ** 2
        c = np.where(d < 1, B[y, x] - sink * r + r * .86 * np.sqrt(np.maximum(0, 1 - d)), -1e9); H[np.ix_(iy, ix)] = np.maximum(H[np.ix_(iy, ix)], c)
    return H


base = blur(R.randn(N, N), 90); base = (base - base.min()) / np.ptp(base) * 90
H = puffs(base.copy(), 46, 70, 150, .30); H = blur(H, 3)
H = puffs(H, 380, 26, 66, .44, np.percentile(H, 25)); H = blur(H, 2.2)
H = puffs(H, 1500, 9, 26, .60, np.percentile(H, 45)); H = blur(H, 2.0)
gx = (np.roll(H, -1, 1) - np.roll(H, 1, 1)) / 2; gy = (np.roll(H, -1, 0) - np.roll(H, 1, 0)) / 2
n = np.stack([-gx, -gy, np.ones_like(H)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); h = (H - H.min()) / np.ptp(H)
im = np.stack([n[..., 0] * .5 + .5, n[..., 1] * .5 + .5, h], -1); im = im.reshape(N // 2, 2, N // 2, 2, 3).mean((1, 3))
Image.fromarray((im * 255 + .5).clip(0, 255).astype('uint8')).save(sys.argv[1], quality=90, method=6); print('起伏占比', round(float(np.ptp(H)) / N, 4))
l = np.array([-.55, -.45, .60]); l /= np.linalg.norm(l); s = (n @ l); t = np.clip((s - .35) / .25, 0, 1)[..., None]
if len(sys.argv) > 2: Image.fromarray((255 * (np.array([.56, .62, .78]) * (1 - t) + np.array([1, .95, .84]) * t) * (.8 + .2 * h[..., None])).clip(0, 255).astype('uint8')).resize((640, 640)).save(sys.argv[2])
