# 画一轮满月，存成 vendor/sky/moon.webp（带透明）。暗的月海、亮的环形山都按真月亮的位置摆，能认出玉兔。
# 用法：python3 tools/sky/moon.py [输出]    要 numpy、pillow，约二十秒
import sys, os
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', '..', 'vendor', 'sky', 'moon.webp')
N = 1200; R = 0.952; rng = np.random.default_rng(815)
rad = np.pi / 180; v3 = lambda lon, lat: np.array([np.cos(lat * rad) * np.sin(lon * rad), np.sin(lat * rad), np.cos(lat * rad) * np.cos(lon * rad)], np.float32)
y, x = np.mgrid[0:N, 0:N].astype(np.float32); x = ((x + .5) / N * 2 - 1) / R; y = -((y + .5) / N * 2 - 1) / R
roll = -26 * rad; X, Y = x * np.cos(roll) - y * np.sin(roll), x * np.sin(roll) + y * np.cos(roll)     # 刚升起来的月亮是歪着的
r2 = X * X + Y * Y; Z = np.sqrt(np.clip(1 - r2, 0, 1)); P = np.stack([X, Y, Z], -1)
ss = lambda a, b, t: (lambda k: k * k * (3 - 2 * k))(np.clip((t - a) / (b - a), 0, 1))

# 三维噪声
G = rng.random((64, 64, 64), np.float32)
def vn(p):
    i = np.floor(p).astype(np.int32); f = p - i; f = f * f * (3 - 2 * f); i &= 63; j = (i + 1) & 63; a = lambda p, q, r: G[p[..., 0], q[..., 1], r[..., 2]]
    l = lambda a, b, t: a + (b - a) * t; fx, fy, fz = f[..., 0], f[..., 1], f[..., 2]
    return l(l(l(a(i, i, i), a(j, i, i), fx), l(a(i, j, i), a(j, j, i), fx), fy), l(l(a(i, i, j), a(j, i, j), fx), l(a(i, j, j), a(j, j, j), fx), fy), fz)
def fbm(s, o, n=5):
    t = np.zeros(X.shape, np.float32); k = .5; w = 0; q = P * s + np.float32(o)
    for _ in range(n): t += vn(q) * k; w += k; q = q * 2.03 + 7.7; k *= .5
    return t / w
warp = np.stack([fbm(5, 11), fbm(5, 23), fbm(5, 37)], -1) - .5; warp2 = np.stack([fbm(17, 13, 3), fbm(17, 29, 3), fbm(17, 41, 3)], -1) - .5; PW = P + warp * .27 + warp2 * .085; PW /= np.linalg.norm(PW, axis=-1, keepdims=True) + 1e-6
dist = lambda Q, c: np.arccos(np.clip(Q @ c, -1, 1)) / rad

# 月海：[经度, 纬度, 半宽, 半高, 多深]
MARE = [(-16, 34, 19, 16, 1), (18, 28, 11, 10, 1), (31, 8, 14, 11, 1.05), (59, 17, 7.5, 6, 1.05), (51, -8, 9, 12, .9), (34, -15, 6.5, 6, .9), (-17, -20, 12, 9, .9), (-39, -24, 7.5, 7, 1), (-23, -10, 8, 6, .85), (-57, 20, 13, 24, 1),
        (-48, 0, 13, 14, .95), (-32, 6, 10, 8, .8), (4, 13, 6, 5, .8), (1, 2, 6, 3.4, .55), (-31, 44, 6, 4.5, 1), (-28, 56, 20, 3.6, .7), (6, 57, 22, 3.6, .7), (33, 53, 11, 3.4, .55), (-60, 42, 9, 10, .75), (-68, -5, 3.4, 3.6, 1), (86, -3, 5, 9, .5), (84, 14, 4, 8, .5), (40, 25, 5, 4, .5),
        (24, 18, 7, 7, .95), (41, 0, 8, 7, .9), (32, -5, 6, 8, .8), (-41, 31, 10, 9, .9), (-37, 19, 9, 7, .8), (-43, -15, 8, 6, .85), (-30, -17, 7, 5, .7), (-12, -8, 6, 5, .45), (22, 38, 7, 4, .6)]
sea = np.zeros(X.shape, np.float32)
for lon, lat, a, b, k in MARE:
    c = v3(lon, lat); e = np.array([np.cos(lon * rad), 0, -np.sin(lon * rad)], np.float32); n = np.cross(c, e); u, v = np.arcsin(np.clip(PW @ e, -1, 1)) / rad / a, np.arcsin(np.clip(PW @ n, -1, 1)) / rad / b; d = np.sqrt(u * u + v * v) + (PW @ c < 0) * 9
    sea = np.maximum(sea, k * ss(1.14, .80, d))
fine = fbm(9, 3, 5); sea = np.clip(sea * (.50 + .95 * fbm(6, 71, 5)) * (.86 + .34 * fine), 0, 1)

# 环形山：大的按真名真姓，小的随手撒，高地密、月海稀
H = np.zeros(X.shape, np.float32); A = np.zeros(X.shape, np.float32)
def crater(lon, lat, r, depth=1., bright=.0, dark=0., peak=True):
    c = v3(lon, lat)
    if c[2] < .03: return
    s = r * rad * 2.6 / R; px = lambda t: int((t * R + 1) / 2 * N); cx = c[0] * np.cos(-roll) - c[1] * np.sin(-roll); cy = c[0] * np.sin(-roll) + c[1] * np.cos(-roll)
    x0, x1, y0, y1 = max(0, px(cx - s)), min(N, px(cx + s) + 2), max(0, px(-cy - s)), min(N, px(-cy + s) + 2)
    if x1 <= x0 or y1 <= y0: return
    w = (slice(y0, y1), slice(x0, x1)); d = dist(P[w], c) / r; d = d * (1 + .16 * (fine[w] - .5)); bowl = np.where(d < 1, (d * d - 1) * .62, 0); rim = np.exp(-((d - 1.02) / .16) ** 2) * .46 + np.where(d > 1, np.exp(-(d - 1) * 3.2) * .22, .22 * np.clip(d, 0, 1) ** 6)
    h = bowl + rim
    if r > 1.1 and peak: h = np.maximum(h, -.42 + 0 * d); h += .34 * np.exp(-(d / .16) ** 2)
    H[w] = H[w] * (1 - .55 * ss(1.05, .8, d)) + h * r * depth; A[w] += bright * ss(1.5, .75, d) - dark * ss(1.0, .84, d)
for _ in range(4300):
    a, b = rng.uniform(-1, 1), rng.uniform(0, 1) * 2 * np.pi; lat = np.arcsin(a) / rad; lon = (rng.random() - .5) * 180; r = .22 * (1 - rng.random()) ** (-1 / 1.62)
    if r > 3.1: continue
    c = v3(lon, lat); cx, cy = c[0] * np.cos(-roll) - c[1] * np.sin(-roll), c[0] * np.sin(-roll) + c[1] * np.cos(-roll); s = sea[min(N - 1, int((1 - cy * R) / 2 * N)), min(N - 1, int((cx * R + 1) / 2 * N))]
    if rng.random() < s * (.86 if r < 1 else .985): continue
    crater(lon, lat, r, rng.uniform(.5, 1.0), rng.uniform(0, .10) if rng.random() < .82 else .22)
BIG = [(-11, -43, 1.9, 1.2, .5, 0), (-20, 10, 2.0, 1.1, .4, 0), (-38, 8, 1.2, 1, .45, 0), (-47, 24, 1.1, 1, .7, 0), (47, 16, .9, 1, .5, 0), (61, -9, 2.4, 1, .16, 0), (-9, 51.6, 1.9, .8, 0, .34), (-14, -58, 4.0, .75, .05, 0), (-2, -9, 2.9, .6, 0, .02), (-3, -13.5, 2.1, .7, .02, 0), (-2, -18.5, 1.8, .8, .03, 0), (26, -11, 1.9, 1, .12, 0), (24, -14, 1.8, .8, .05, 0), (60, -25, 2.9, .9, .08, 0), (-11, 14.5, 1.2, 1, .12, 0), (-4, 30, 1.5, .8, 0, .12), (30, 32, 1.8, .8, .04, 0), (17, 50, 1.6, 1, .1, 0), (16, 44, 1.3, 1, .08, 0), (-33, -36, 2.0, .7, 0, .05), (-21, -51, 2.6, .8, .04, 0), (14, -42, 2.2, .8, .05, 0), (-40, -17.5, 1.9, .8, .04, 0), (39, -30, 2.4, .8, .03, 0), (57, 46, 1.6, .8, 0, .28), (-5, -43, 1.6, .8, .04, 0), (4, -50, 2.2, .8, .03, 0)]
for c in BIG: crater(*c)
# 从第谷、哥白尼、开普勒射出去的亮纹
ray = np.zeros(X.shape, np.float32)
for lon, lat, L, k, n, sd in [(-11, -43, 62, 1, 15, 1), (-20, 10, 15, .8, 17, 2), (-38, 8, 10, .7, 13, 3), (-47, 24, 8, .7, 9, 4), (47, 16, 8, .5, 6, 5)]:
    c = v3(lon, lat); e = np.array([np.cos(lon * rad), 0, -np.sin(lon * rad)], np.float32); n1 = np.cross(c, e); d = dist(P, c); th = np.arctan2(PW @ n1, PW @ e); g = np.random.default_rng(sd); t = np.zeros(X.shape, np.float32)
    for i in range(n): a = (i + g.uniform(-.34, .34)) / n * 2 * np.pi; ln = L * g.uniform(.35, 1.0); w = g.uniform(.022, .060); q = np.abs((th - a + np.pi) % (2 * np.pi) - np.pi); t = np.maximum(t, np.exp(-(q / (w * (1 + 3 / (d + 1)))) ** 2) * ss(ln, ln * .25, d) * g.uniform(.5, 1))
    ray = np.maximum(ray, k * t * (.35 + 1.0 * fbm(16, 40 + sd, 4)) + k * .55 * np.exp(-(d / (L * .10 + 1.2)) ** 2))

# 起伏加一层细碎的，再照光：满月是正面的光，这里从右上方斜一点，坑坑洼洼才看得出来
H = H * rad * 1.5 + (fbm(14, 9, 6) - .5) * .030 * (1 - .72 * sea) - sea * .010
gy, gx = np.gradient(H, 2 / N / R); shade = np.clip((gx * -.60 + gy * .74) * -1, -1.4, 1.4); Hs = H
lit = np.tanh(shade * 1.05); alb = 1 - .47 * sea * (.80 + .40 * fbm(22, 5, 4)) + A * .30 + ray * .36 * (.5 + .7 * sea) + (fbm(7, 60, 5) - .5) * .20 * (1 - .4 * sea); alb = np.clip(alb, .30, 1.16)
v = alb * (1 + .30 * lit * (1 - .30 * sea)) * (1 - .15 * ss(.72, 1.0, np.sqrt(r2)) ** 2); v = np.clip(v, .18, 1.12)
def ramp(t, st):
    o = np.zeros(t.shape + (3,), np.float32); h = [(a, np.array([int(c[i:i + 2], 16) for i in (0, 2, 4)], np.float32)) for a, c in st]; o[:] = h[0][1]
    for (a, ca), (b, cb) in zip(h, h[1:]): k = np.clip((t - a) / (b - a), 0, 1)[..., None]; o = np.where((t >= a)[..., None], ca + (cb - ca) * k, o)
    return o
col = ramp(v, [(.18, '6c5d55'), (.42, 'a48a68'), (.60, 'd0b078'), (.78, 'f2d898'), (.94, 'fdf0c4'), (1.12, 'fffcea')])
cool = ss(.25, .9, sea)[..., None] * .20; col = col * (1 - cool) + np.array([150, 148, 158], np.float32) * (v / .62).clip(.6, 1.25)[..., None] * cool     # 月海带一点冷灰
edge = ss(.90, .995, np.sqrt(r2))[..., None]; col = col * (1 - .42 * edge) + np.array([255, 246, 214], np.float32) * .42 * edge
al = np.clip((1 - np.sqrt(r2)) * N * R / 2 / 1.6 + .5, 0, 1)
im = Image.fromarray(np.concatenate([col.clip(0, 255), al[..., None] * 255], -1).astype(np.uint8), 'RGBA').resize((1024, 1024), 1); a = np.asarray(im).copy(); m = a[..., 3] == 0; a[m, :3] = (253, 240, 200); Image.fromarray(a, 'RGBA').save(OUT, quality=86, alpha_quality=95, method=6, exact=True); print('月亮', os.path.getsize(OUT) // 1024, 'KB')
