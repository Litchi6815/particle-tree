"""叶簇图：远一些的树和草不再用几片放大的叶子凑，而是一小簇一小簇地长，每簇几十片叶。
一格 256，4×4 格，灰度是明暗（颜色由模型给），透明的地方看得穿。用法：python3 tools/blender/clumps.py vendor/room/clumps.webp"""
import sys, math, random
import numpy as np
from PIL import Image, ImageDraw
CELL, SS = 256, 4; W = CELL * SS; TAU = math.tau; GA = 2.39996
OVAL = [(0, 0), (-.20, .22), (-.27, .46), (-.18, .76), (0, 1), (.18, .76), (.27, .46), (.20, .22)]
LONG = [(0, 0), (-.10, .25), (-.13, .50), (-.08, .80), (0, 1), (.08, .80), (.13, .50), (.10, .25)]
ROUND = [(0, 0), (-.24, .14), (-.38, .42), (-.33, .74), (-.14, .95), (0, 1), (.14, .95), (.33, .74), (.38, .42), (.24, .14)]
FAN = [(0, 0), (-.30, .36), (-.54, .62), (-.42, .84), (-.20, .96), (-.03, .84), (.03, .84), (.20, .96), (.42, .84), (.54, .62), (.30, .36)]
MAPLE = [(0, 0), (-.14, .17), (-.46, .10), (-.38, .30), (-.58, .52), (-.36, .52), (-.40, .80), (-.17, .64), (0, 1.02), (.17, .64), (.40, .80), (.36, .52), (.58, .52), (.38, .30), (.46, .10), (.14, .17)]
PETAL = [(0, 0), (-.22, .30), (-.33, .66), (-.18, .96), (0, .86), (.18, .96), (.33, .66), (.22, .30)]


class Cell:
    def __init__(s, seed): s.R = random.Random(seed); s.C = np.zeros((W, W, 3), np.float32); s.A = np.zeros((W, W), np.float32)
    def poly(s, pts, col, shadow=0, soft=True):
        """画一片：先在下面压一点影子，再上颜色。影子只落在已有的叶子上，不会把外形撑大"""
        xs = [p[0] for p in pts]; ys = [p[1] for p in pts]; x0, y0 = int(max(0, min(xs) - 12)), int(max(0, min(ys) - 12)); x1, y1 = int(min(W, max(xs) + 24)), int(min(W, max(ys) + 24))
        if x1 - x0 < 2 or y1 - y0 < 2: return
        im = Image.new('L', (x1 - x0, y1 - y0)); ImageDraw.Draw(im).polygon([(x - x0, y - y0) for x, y in pts], fill=255); m = np.asarray(im) > 127
        if shadow:
            for dx, dy, k in ((5, 9, .80), (2, 5, .84)): q = np.zeros_like(m); q[dy:, dx:] = m[:-dy, :-dx]; s.C[y0:y1, x0:x1][q] *= 1 - (1 - k) * shadow
        s.C[y0:y1, x0:x1][m] = col; s.A[y0:y1, x0:x1][m] = 1
    def leaf(s, shape, x, y, a, size, lum, tint=(1, 1, 1), fold=.10, w=1, shadow=1, vein=0):
        """叶子：左右两半一明一暗，像真的有一道折。a = 0 时叶尖朝上"""
        c, n = math.cos(a), math.sin(a); f = lambda p: (x + (p[0] * w * c + p[1] * n) * size, y + (p[0] * w * n - p[1] * c) * size); col = np.array(tint, np.float32) * lum
        s.poly([f(p) for p in shape], col * (1 - fold), shadow); half = [p for p in shape if p[0] <= .001]; s.poly([f(p) for p in half] , col * (1 + fold), 0)
        if vein: b = [f((-.012, .05)), f((-.008, .92)), f((.008, .92)), f((.012, .05))]; s.poly(b, col * 1.12, 0)
    def flower(s, x, y, size, lum=1., tint=(1, 1, 1), eye=(1, .86, .42), n=5, sq=1., roll=None, shadow=1):
        r = s.R.random() * TAU if roll is None else roll
        for i in range(n):
            a = r + i / n * TAU; c, t = math.cos(a), math.sin(a); k = 1 - .10 * (.5 + .5 * math.sin(a)); s.poly([(x + (p[0] * c + p[1] * t) * size, y + (p[0] * t - p[1] * c) * size * sq) for p in PETAL], np.array(tint, np.float32) * lum * k, shadow * .6)
        if eye: s.poly([(x + math.cos(i / 8 * TAU) * size * .20, y + math.sin(i / 8 * TAU) * size * .20 * sq) for i in range(8)], np.array(eye, np.float32) * lum, 0)
    def blade(s, x, y, h, lean, w, l0, l1, tint=(1, 1, 1), seg=6):
        """一根草：根上暗、尖上亮，弯着长"""
        L = []; N = []
        for i in range(seg + 1): t = i / seg; L.append((x + lean * t ** 1.8, y - h * (t - .12 * t * t * min(1, abs(lean) / h)))); N.append(w * (1 - t ** 1.7) + .4)
        for i in range(seg): t = (i + .5) / seg; (a, b), (c, d) = L[i], L[i + 1]; s.poly([(a - N[i], b), (a + N[i], b), (c + N[i + 1], d), (c - N[i + 1], d)], np.array(tint, np.float32) * (l0 + (l1 - l0) * t), .5 if i > seg // 2 else 0)
    def out(s):
        a = s.A.reshape(CELL, SS, CELL, SS).mean((1, 3)); c = (s.C * s.A[..., None]).reshape(CELL, SS, CELL, SS, 3).mean((1, 3)); return c, a


def cluster(shape, seed, n, size, w=1, out=.85, tint=.06, fill=.93, low=.52, droop=0, sq=1., extra=None):
    """一簇叶子：先画靠里、偏暗的，再一层层往外画亮的；叶尖朝外，边上参差"""
    s = Cell(seed); R = s.R; H = W / 2; Z = size * W; P = []
    for i in range(n): t = (i + .5) / n; r = math.sqrt(t) * (H * fill - Z * .62); a = i * GA + R.uniform(-.3, .3); P.append((R.random() * .75 + .25 * (1 - t), r, a, t))
    P.sort(); m = len(P)
    for j, (_, r, a, t) in enumerate(P):
        k = j / m; x, y = H + math.cos(a) * r, H + math.sin(a) * r * sq; d = math.atan2(math.cos(a) * out + R.uniform(-.7, .7), -math.sin(a) * out * sq + R.uniform(-.7, .7) - droop); q = R.uniform(-1, 1); g = Z * R.uniform(.80, 1.18) * (1 - .12 * t)
        s.leaf(shape, x - math.sin(d) * g * .35, y + math.cos(d) * g * .35, d, g, (low + (1 - low) * k ** .8) * R.uniform(.90, 1.06) * (1 - .10 * (y / W - .5)), (1 + q * tint, 1, 1 - q * tint * 1.6), w=w, vein=size > .1)
    if extra: extra(s)
    return s.out()


def blossoms(seed, n, size, pinks, leaves=0, fill=.93):
    s = Cell(seed); R = s.R; H = W / 2; Z = size * W; P = [(R.random(), math.sqrt((i + .5) / n) * (H * fill - Z), i * GA) for i in range(n)]; P.sort()
    for j, (_, r, a) in enumerate(P):
        k = j / n; x, y = H + math.cos(a) * r, H + math.sin(a) * r
        if leaves and R.random() < leaves: s.leaf(OVAL, x, y, R.random() * TAU, Z * 1.5, .62 + .2 * k, (.80, 1, .62)); continue
        s.flower(x, y, Z * R.uniform(.8, 1.15), .70 + .32 * k, R.choice(pinks), (.98, .80, .62) if k > .35 else None, sq=R.uniform(.72, 1))
    return s.out()


def needles(seed):
    """松针：一丛丛朝外炸开"""
    s = Cell(seed); R = s.R; H = W / 2; T = [(R.random(), math.sqrt((i + .5) / 26) * H * .66, i * GA) for i in range(26)]; T.sort()
    for j, (_, r, a) in enumerate(T):
        x, y = H + math.cos(a) * r, H + math.sin(a) * r * .86; k = j / 26; L_ = W * .20 * R.uniform(.85, 1.15); up = math.atan2(math.cos(a), -math.sin(a)) if r > H * .2 else 0
        for i in range(30): b = up + (i / 29 - .5) * TAU * .86 + R.uniform(-.06, .06); e = L_ * R.uniform(.8, 1.05); c, n = math.sin(b), -math.cos(b); w = W * .0052; s.poly([(x - n * w, y + c * w), (x + n * w, y - c * w), (x + c * e, y + n * e)], np.array((1, 1, .96), np.float32) * (.50 + .50 * k) * R.uniform(.82, 1.12), .35)
    return s.out()


def spray(seed, shape, n, size, w=1., stems=5):
    """竹叶：细枝上一把把朝下的长叶"""
    s = Cell(seed); R = s.R; H = W / 2; P = []
    for i in range(n): t = R.random(); a = R.random() * TAU; r = math.sqrt(t) * H * .62; P.append((R.random(), H + math.cos(a) * r, H * .82 + math.sin(a) * r * .86))
    P.sort()
    for j, (_, x, y) in enumerate(P):
        k = j / n
        for i in range(4): d = math.pi + R.uniform(-1.25, 1.25) + (H - x) / W * 1.0; s.leaf(shape, x, y, d, size * W * R.uniform(.8, 1.2), (.52 + .48 * k) * R.uniform(.9, 1.1), (1, 1, R.uniform(.82, 1.0)), w=w, shadow=.8)
    return s.out()


def strands(seed):
    """柳丝：一缕缕垂下来，叶子贴着枝条往下长"""
    s = Cell(seed); R = s.R; n = 13
    for j in R.sample(range(n), n):
        x = W * (.07 + .86 * (j + .5) / n) + R.uniform(-14, 14); L_ = W * R.uniform(.62, .97); k = R.random(); ph = R.random() * 6; m = int(L_ / 25); f = lambda t: x + math.sin(t * 3.2 + ph) * 15 * t
        for i in range(m): t = i / m; y = 6 + L_ * t; s.poly([(f(t) - 1.6, y), (f(t) + 1.6, y), (f(t + 1 / m) + 1.4, y + L_ / m), (f(t + 1 / m) - 1.4, y + L_ / m)], np.array((1, 1, .8), np.float32) * (.55 + .2 * k), 0); sgn = 1 if i % 2 else -1; s.leaf(LONG, f(t), y, math.pi - sgn * R.uniform(.25, .62), 66 * R.uniform(.8, 1.15) * (1 - .35 * t), (.58 + .30 * k + .16 * t) * R.uniform(.92, 1.08), (1, 1, R.uniform(.80, .98)), w=1.25, shadow=.6)
    return s.out()


def turf(seed, n, h, heads=0, tall=0, w=9):
    """一丛草：根在最下面，中间高两边低；heads 是草穗"""
    s = Cell(seed); R = s.R; P = [(R.random(), (i + .5) / n) for i in range(n)]; P.sort()
    for j, (_, u) in enumerate(P):
        k = j / n; e = 1 - abs(u * 2 - 1) ** 2.2; x = W * (.12 + .76 * u); H = W * h * (.42 + .58 * e) * R.uniform(.62, 1.05); lean = (u - .5) * W * .34 + R.uniform(-.11, .11) * W; g = R.uniform(-1, 1); s.blade(x, W + 4, H, lean, w * R.uniform(.8, 1.3), .36 + .12 * k, (.80 + .28 * k) * R.uniform(.92, 1.08), (1 + .05 * g, 1, 1 - .10 * g))
        if heads and R.random() < heads:
            tx, ty = x + lean, W + 4 - H * .90
            for q in range(9): s.leaf(LONG, tx + lean * .02 * q, ty + q * 13, R.uniform(-.7, .7) + lean / W * 2, 34, R.uniform(.95, 1.08), (1.0, .93, .70), shadow=.4)
    c, a = s.out(); N, M = a.shape; q = np.random.default_rng(seed); g = np.repeat(q.random(M // 4 + 2), 4)[:M] * .75 + np.repeat(q.random(M // 2 + 2), 2)[:M] * .25      # 根部一根根分开，不连成一片，坡上看不到一块块平板
    t = np.clip((np.arange(N) / N - .60) / .36, 0, 1) ** .8 * .80; return c, a * (g[None, :] > t[:, None])


def plumes(seed):
    s = Cell(seed); R = s.R; P = [(R.random(), (i + .5) / 9) for i in range(9)]; P.sort()
    for j in range(26): u = R.random(); s.blade(W * (.2 + .6 * u), W + 4, W * R.uniform(.35, .62), (u - .5) * W * .5 + R.uniform(-80, 80), 8, .34, .74, (.90, 1, .72))
    for j, (_, u) in enumerate(P):
        x = W * (.2 + .6 * u); H = W * R.uniform(.72, .95) * (1 - .22 * abs(u * 2 - 1)); lean = (u - .5) * W * .30 + R.uniform(-30, 60); s.blade(x, W + 4, H, lean, 5, .42, .86, (1, .96, .72))
        for q in range(46): t = q / 46; yy = W + 4 - H + t * W * .26; xx = x + lean * (1 - t * .28) + math.sin(t * 3) * 6; b = R.uniform(-1, 1); s.leaf(LONG, xx, yy, math.pi * .10 * b + (1.0 if b > 0 else -1.0) * R.uniform(.35, .9), 62 * (1 - .4 * abs(t - .4)), R.uniform(.86, 1.08), (1, .98, .92), shadow=.3)
    return s.out()


def dots(seed, n, size):
    """草面上的小花：一朵朵分开，近大远小"""
    s = Cell(seed); R = s.R; P = []
    for _ in range(4000):
        p = (R.uniform(.07, .93) * W, R.uniform(.08, .92) * W); d = math.hypot(p[0] / W - .5, p[1] / W - .5)
        if d < .46 and all(math.hypot(p[0] - q[0], p[1] - q[1]) > size * W * 1.25 for q in P): P.append(p)
        if len(P) >= n: break
    for x, y in sorted(P, key=lambda p: p[1]): s.flower(x, y, size * W * R.uniform(.72, 1.1), R.uniform(.92, 1.0), sq=.80, shadow=0)
    return s.out()


def litter(seed):
    s = Cell(seed); R = s.R
    for i in range(46): a = R.random() * TAU; r = math.sqrt(R.random()) * W * .42; k = R.random(); s.leaf(R.choice((MAPLE, MAPLE, OVAL)), W / 2 + math.cos(a) * r, W / 2 + math.sin(a) * r, R.random() * TAU, W * R.uniform(.07, .115), .72 + .30 * k, (1, R.uniform(.72, 1.0), R.uniform(.6, 1)), shadow=.8)
    return s.out()


CELLS = [
    lambda: cluster(OVAL, 1, 120, .135), lambda: cluster(ROUND, 2, 104, .130), lambda: cluster(MAPLE, 3, 84, .165, low=.60, tint=.05), lambda: cluster(FAN, 4, 100, .135, low=.62, tint=.03),
    lambda: blossoms(5, 84, .070, ((1, .97, .98), (1, .93, .95), (1, .99, 1))), lambda: needles(6), lambda: spray(7, LONG, 34, .235, 1.0), lambda: strands(8),
    lambda: cluster(LONG, 9, 130, .185, w=1.25), lambda: blossoms(10, 78, .072, ((1, .96, .97), (1, .92, .94)), .16), lambda: dots(11, 30, .050), lambda: litter(12),
    lambda: turf(13, 74, .92), lambda: turf(14, 58, .95, .34, w=7), lambda: plumes(15), lambda: cluster(OVAL, 16, 640, .054, low=.46, tint=.05, out=.6)]   # 最后一格是很细的叶子，给远处的林子和山用
if __name__ == '__main__':
    C = np.zeros((CELL * 4, CELL * 4, 3), np.float32); A = np.zeros((CELL * 4, CELL * 4), np.float32)
    for i, f in enumerate(CELLS): c, a = f(); y, x = i // 4 * CELL, i % 4 * CELL; C[y:y + CELL, x:x + CELL] = c; A[y:y + CELL, x:x + CELL] = a
    # 把颜色往透明的地方漫出去，缩小时边上才不会发黑
    lev = [(C, A)]
    while lev[-1][1].shape[0] > 4: c, a = lev[-1]; h = a.shape[0] // 2; lev.append((c.reshape(h, 2, h, 2, 3).mean((1, 3)), a.reshape(h, 2, h, 2).mean((1, 3))))
    big = lev[-1][0] / np.maximum(lev[-1][1], 1e-3)[..., None]
    for c, a in reversed(lev[:-1]): big = np.repeat(np.repeat(big, 2, 0), 2, 1); k = np.clip(a * 1.0, 0, 1)[..., None]; big = big * (1 - k) + c
    # 存的是屏幕上的亮度，网页里会换算回来
    im = np.dstack([np.clip(big, 0, 1) ** (1 / 1.35), A]); Image.fromarray((im * 255 + .5).astype(np.uint8), 'RGBA').save(sys.argv[1], quality=88, method=6, exact=True)
    print(sys.argv[1], im.shape, 'alpha', [round(float(A[i // 4 * CELL:(i // 4 + 1) * CELL, i % 4 * CELL:(i % 4 + 1) * CELL].mean()), 2) for i in range(16)])
