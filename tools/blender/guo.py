"""国庆：长城的一截墙、敌楼、烽火台，几只热气球（灯笼、柿子、条纹、祥云），明信片摊、热气球藤篮。
用法：python3 tools/blender/guo.py /tmp/guo.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cn import *
from kit import _obj
import bmesh
from feng import tubes, posy, hs, flat, shingles, T, RX, RY, RZ, MT, WD
from hai import cylz, cylx, cyly
from plants import Grow, FIVE
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a)))); N0 = lambda *a: .5 + .5 * noise.noise(V(a))
CC = dict(SHAN, wall='#cbb298', wood='#8c2c2c', wood2='#cc5444', tile='#54647c', tile2='#8c9cb0', rim='#c8a870', stone='#a08c80', stone2='#e4d4bc', door='#8c2c2c', snow=0)
GA_ = math.pi * (3 - 5 ** .5)
B1, B2 = '#8e8078', '#d6ccbc'      # 砖：背光、受光
SM = '#5c5058'


def bricks(s, P, w, h, nx, ny, k0=0, big=0):
    """把一面墙铺成一块块深浅不一的砖。P(u, v) 给出位置，u、v 都是 0~1；下面 big 行是大条石"""
    for j in range(ny):
        n = nx if j >= big else max(1, nx * 2 // 3); off = .5 if j % 2 else 0
        for i in range(n + (1 if off else 0)):
            a, b = max(0, (i - off) / n), min(1, (i + 1 - off) / n)
            if b - a < 1e-4: continue
            r = hs(i * 3 + k0, j * 7 + k0 * 5); c = mix(L(B1), L(B2), .25 + .75 * r) if j >= big else mix(L('#8c8078'), L('#c8bcae'), r); g = .82 + .18 * (j + 1) / ny; s.q(P(a, j / ny), P(b, j / ny), P(b, (j + 1) / ny), P(a, (j + 1) / ny), tuple(x * g * .94 for x in c[:3]), tuple(x * g for x in c[:3]))


GAP, BK1, BK2, ST1, ST2 = '#83766e', '#ab9d90', '#e0d2bc', '#a49c98', '#d6cec2'


def course(s, F, X0, X1, rows, seed=0, holes=(), moss=0, miss=.012, back=True, link=False):
    """一层层砌起来的墙面，每块砖都真的凸出来一点：正面、上沿、下沿三个面。F(x, y, 凸出多少) 给出位置；rows = [(y0, y1, 砖长, 是不是条石)…]；holes = [(x, y, 半宽, 半圆起拱的高)…] 是门窗洞"""
    ins = lambda x, y, m: any(abs(x - hx) < r + m and hy - .02 < y < hy + hh + (max(0, (r + m) ** 2 - (x - hx) ** 2) ** .5) for hx, hy, r, hh in holes)
    if back:
        ys = [rows[0][0], rows[-1][1]]; g = L(GAP); s.q(F(X0, ys[0], 0), F(X1, ys[0], 0), F(X1, ys[1], 0), F(X0, ys[1], 0), dim(GAP, .86), GAP)
    for j, (y0, y1, bl, st) in enumerate(rows):
        n = max(1, round((X1 - X0) / bl)); w = (X1 - X0) / n; off = .5 if j % 2 else 0; xs = [X0 + (i - off) * w for i in range(n + 2)]
        run = link and off      # 一截接一截的墙：单数层往后探出半块，接缝就咬在一起，看不出一节一节的
        if run: xs = [X0 + (i + .5) * w for i in range(n + 1)]
        if st: xs = [x + (hs(i * 5 + seed, j * 3 + 1) - .5) * w * .42 if X0 + w * .6 < x < X1 - w * .1 else x for i, x in enumerate(xs)]
        for i in range(n if run else n + 1):
            a, b = (xs[i], xs[i + 1]) if run else (max(X0, xs[i]), min(X1, xs[i + 1]))
            if b - a < .05: continue
            if ins((a + b) / 2, (y0 + y1) / 2, .10) or ins(a + .04, (y0 + y1) / 2, 0) or ins(b - .04, (y0 + y1) / 2, 0): continue
            r, r2 = hs(i * 3 + seed, j * 7 + seed * 5), hs(i * 11 + seed * 3, j * 5 + 2)
            if r2 < miss and not st: continue
            q = .026 if st else .016; lo_, hi_ = (-9, 9) if run else (X0 + 1e-3, X1 - 1e-3); k = .058 if st else .030; d = (.075 if st else .040) + (.050 if st else .034) * r2; lo, hi = (ST1, ST2) if st else (BK1, BK2); c = mix(L(lo), L(hi), .18 + .78 * r); t = hs(i * 7 + 2, j * 13 + seed)
            if t < .10: c = mix(c, L('#9c9cb0'), .42)
            elif t > .90: c = mix(c, L('#d8a880'), .40)
            v = (j + .5) / len(rows); c = tuple(x * (.86 + .16 * v) for x in c[:3])
            if moss and v < moss: c = mix(c, L('#8c9c60'), .55 * (1 - v / moss) * (.4 + .6 * r))
            x0, x1, z0, z1 = a + (q if a > lo_ or link else 0), b - (q if b < hi_ or link else 0), y0 + q, y1 - q; kk = min(k, (z1 - z0) * .3); c1, c2 = tuple(x * .93 for x in c[:3]), tuple(min(1, x * 1.05) for x in c[:3]); up, dn = tuple(min(1, x * 1.24) for x in c[:3]), tuple(x * .60 for x in c[:3])
            s.q(F(x0, z0 + kk, d), F(x1, z0 + kk, d), F(x1, z1 - kk, d), F(x0, z1 - kk, d), c1, c2); s.q(F(x0, z1 - kk, d), F(x1, z1 - kk, d), F(x1, z1, 0), F(x0, z1, 0), up, up); s.q(F(x0, z0, 0), F(x1, z0, 0), F(x1, z0 + kk, d), F(x0, z0 + kk, d), dn, dn)


def lines(y0, stones, bricks_, top, sh=.44, bl=.62, sl=.98):
    """从 y0 往上：几层条石，再砌砖到 top"""
    R = []; y = y0
    for _ in range(stones): R.append((y, y + sh, sl, 1)); y += sh
    n = max(1, round((top - y) / bricks_)); h = (top - y) / n; R += [(y + h * i, y + h * (i + 1), bl, 0) for i in range(n)]; return R


def cap(s, x0, x1, y, z0, z1, c1='#b4a89c', c2='#f4ecdc', h=.13):
    """墙顶的压面砖：两面坡，挑出来一点"""
    m = (x0 + x1) / 2; s.box(x0, x1, y, y + .07, z0, z1, dim(c1, .8), c1); s.q((x0, y + .07, z0), (x0, y + .07, z1), (m, y + .07 + h, z1), (m, y + .07 + h, z0), c1, c2); s.q((x1, y + .07, z1), (x1, y + .07, z0), (m, y + .07 + h, z0), (m, y + .07 + h, z1), c1, c2); s.poly([(x0, y + .07, z1), (x1, y + .07, z1), (m, y + .07 + h, z1)], c1); s.poly([(x1, y + .07, z0), (x0, y + .07, z0), (m, y + .07 + h, z0)], c1)


def qiang(name='qiang', lod=0, kind=0):
    """一截城墙，顺着 z 长 2.4，走道 y=0，外侧（+x）垛口、内侧（−x）矮墙。下面几层条石、上面砌砖，每块都凸出来；kind 1 带排水的石嘴，2 是风化缺角的"""
    s = Cn(71, CC, lod); D = 1.2; W, H = 2.1, 3.7; bt = .30; T = .20
    if lod:
        for e in (-1, 1):
            f = lambda u, v, e=e: (e * (W + bt * (1 - v)), -5.0 + 5.0 * v, (D - 2 * D * u) * e)
            for j in range(9):
                v0, v1 = j / 9, (j + 1) / 9; n = 2 if j < 5 else 3; o = .5 if j % 2 else 0
                for i in range(n + (1 if o else 0)): a, b = max(0, (i - o) / n), min(1, (i + 1 - o) / n); r = hs(i * 3 + e, j * 7); c = mix(L(ST1 if j < 5 else BK1), L(ST2 if j < 5 else BK2), .30 + .45 * r); s.q(f(a, v0), f(b, v0), f(b, v1 - .012), f(a, v1 - .012), tuple(x * .90 for x in c[:3]), c)
                s.q(f(0, v1 - .012), f(1, v1 - .012), f(1, v1), f(0, v1), dim(GAP, .92), dim(GAP, .92))
            y1 = .80 if e > 0 else .98; s.box(e * W - T, e * W + T, -.1, y1, -D, D, BK1, BK2, skip='b'); s.box(e * W - .27, e * W + .27, -.16, -.02, -D, D, '#94887e', '#dcd2c2')
            if e > 0: s.box(W - T, W + T, y1, 1.84, -.80, .80, BK1, BK2, skip='b'); s.box(W - .27, W + .27, 1.84, 1.98, -.88, .88, '#b4a89c', '#f4ecdc'); s.box(W - .26, W + .26, y1, y1 + .06, -D, D, '#b4a89c', '#e8dece')
            else: s.box(-W - .27, -W + .27, y1, y1 + .12, -D, D, '#b4a89c', '#f4ecdc')
        s.q((-W, 0, D), (W, 0, D), (W, 0, -D), (-W, 0, -D), '#c4b8a8', '#c4b8a8'); return s.done(name)
    for e in (-1, 1):
        F = lambda x, y, d, e=e: (e * (W + bt * (-y / H) + d), y, -x * e); course(s, F, -D, D, lines(-H, 4, .235, -.16), 3 + e + kind * 7, moss=.40, link=True)
        s.q(*[(e * (W + bt + (.25 if yy < -H else 0)), yy, zz * e) for yy, zz in ((-5.4, D), (-5.4, -D), (-H, -D), (-H, D))], dim(ST1, .7), dim(ST1, .9))
        # 拔檐：两道挑出来的砖线，中间一排菱角砖
        s.box(e * (W + .02) - .22, e * (W + .02) + .22, -.17, -.10, -D, D, '#94887e', '#d4c8b8'); s.box(e * (W + .04) - .24, e * (W + .04) + .24, .02, .10, -D, D, '#a89c90', '#ece2d2')
        for i in range(10): z = -D + (i + .5) * .24; x = e * (W + .16); s.q((x, -.10, z - .12), (x + e * .09, -.10, z), (x + e * .09, .02, z), (x, .02, z - .12), '#b0a294', '#dccfba') if e < 0 else s.q((x + e * .09, -.10, z), (x, -.10, z - .12), (x, .02, z - .12), (x + e * .09, .02, z), '#b0a294', '#dccfba'); (s.q((x + e * .09, -.10, z), (x, -.10, z + .12), (x, .02, z + .12), (x + e * .09, .02, z), '#7c7068', '#94867c') if e < 0 else s.q((x, -.10, z + .12), (x + e * .09, -.10, z), (x + e * .09, .02, z), (x, .02, z + .12), '#7c7068', '#94867c'))
        y1 = .82 if e > 0 else .98
        for o in (-1, 1):      # 垛墙里外两面
            Fo = lambda x, y, d, e=e, o=o: (e * W + o * (T + d), y, -x * o); course(s, Fo, -D, D, lines(.10, 0, .24, y1, bl=.60), 11 + o + e * 3 + kind * 5, link=True)
        if e > 0:
            m0, m1 = -.80, .80; top = 1.86 if kind != 2 else 1.62; s.q((W - T, y1, -D), (W - T, y1, D), (W + T, y1, D), (W + T, y1, -D), '#d4c8b4', '#d4c8b4')
            for o in (-1, 1): Fo = lambda x, y, d, o=o: (W + o * (T + d), y, -x * o); course(s, Fo, m0, m1, lines(y1, 0, .235, top, bl=.54), 23 + o + kind * 3, holes=[(0, y1 + .30, .13, .20)])
            for o in (-1, 1): Fz = lambda x, y, d, o=o: (W + x * o, y, o * (.80 + d)); course(s, Fz, -T, T, lines(y1, 0, .235, top, bl=.40), 31 + o)
            [s.q(*[(W + d * (T + .012), yy, zz * d) for yy, zz in ((y1 + .30, .13), (y1 + .30, -.13), (y1 + .60, -.13), (y1 + .60, .13))], SM, dim(SM, .8)) for d in (1, -1)]; cap(s, W - .29, W + .29, top, m0 - .08, m1 + .08)
            [s.q((W + d * (T + .02), .30, .11 * d), (W + d * (T + .02), .30, -.11 * d), (W + d * (T + .02), .52, -.11 * d), (W + d * (T + .02), .52, .11 * d), SM, dim(SM, .8)) for d in (1, -1)]
            s.box(W - T - .04, W + T + .04, y1 - .02, y1 + .05, -D, -.80, '#a89c90', '#ece2d2'); s.box(W - T - .04, W + T + .04, y1 - .02, y1 + .05, .80, D, '#a89c90', '#ece2d2')
        else: cap(s, -W - .29, -W + .29, y1, -D, D)
        if kind == 1 and e < 0: s.box(-W - .95, -W - .1, -.40, -.18, -.16, .16, '#8c8078', '#dccfc0'); s.q((-W - .95, -.24, .09), (-W - .95, -.24, -.09), (-W - .1, -.20, -.09), (-W - .1, -.20, .09), '#6c6058', '#6c6058')
    n = 6      # 走道：一行行条砖，每行高出一线，斜着上去的时候就是台阶
    for i in range(n):
        z0, z1 = D - i * 2 * D / n, D - (i + 1) * 2 * D / n; y = .035 * (i % 2); X = -W + T; o = .5 if i % 2 else 0; m = 5; w = (2 * W - 2 * T) / m
        for j in range(m + 1):
            a, b = max(X, X + (j - o) * w), min(-X, X + (j + 1 - o) * w)
            if b - a > .05: k = mix(L('#a89a8c'), L('#dccdb6'), hs(i + kind * 9, j + 9)); s.q((a + .012, y, z0 - .012), (b - .012, y, z0 - .012), (b - .012, y, z1 + .012), (a + .012, y, z1 + .012), k, tuple(x * 1.04 for x in k[:3]))
        s.q((X, y, z0), (-X, y, z0), (-X, y, z1), (X, y, z1), '#84786e', '#84786e') if 0 else None
    s.q((-W + T, -.03, D), (W - T, -.03, D), (W - T, -.03, -D), (-W + T, -.03, -D), '#7c7068', '#7c7068'); return s.done(name)


def arch(s, x, y, w, h, z, dark=SM, ring=True):
    """券洞：朝 +z 的一面上，暗的洞口加一圈券砖"""
    r = w / 2; n = 10; pts = [(x + r, y, z + .012), (x + r, y + h, z + .012)] + [(x + math.cos(math.pi * k / n) * r, y + h + math.sin(math.pi * k / n) * r, z + .012) for k in range(1, n)] + [(x - r, y + h, z + .012), (x - r, y, z + .012)]; s.poly(pts, dark)
    if ring:
        for k in range(n):
            a0, a1 = math.pi * k / n, math.pi * (k + 1) / n; P = lambda a, q, zz: (x + math.cos(a) * q, y + h + math.sin(a) * q, zz); c = dim('#dcd4c8', .88 + .16 * (k % 2)); s.q(P(a0, r, z + .07), P(a0, r + .20, z + .07), P(a1, r + .20, z + .07), P(a1, r, z + .07), c, c); s.q(P(a1, r, z), P(a0, r, z), P(a0, r, z + .07), P(a1, r, z + .07), '#7c685c', '#7c685c'); s.q(P(a0, r + .2, z), P(a1, r + .2, z), P(a1, r + .2, z + .07), P(a0, r + .2, z + .07), '#e8d8c0', '#e8d8c0')
        [s.box(x + e * (r + .1) - .1, x + e * (r + .1) + .1, y, y + h, z, z + .07, '#a89c94', '#dcd4c8', skip='b') for e in (-1, 1)]


def crown(s, R, y, n, z, lod, seed, hole=1):
    """墩台顶上的一圈垛口（朝 +z 的一面）：拔檐、矮墙、垛子、压面砖"""
    s.box(-R - .10, R + .10, y - .40, y - .30, R - .2, z + .10, '#94887e', '#dcd0be'); s.box(-R - .16, R + .16, y - .14, y - .02, R - .2, z + .17, '#a89c90', '#f0e6d6'); w = 2 * R / n; T = .17
    if not lod:
        k = round(2 * R / .30)
        for i in range(k): x = -R + (i + .5) * 2 * R / k; h = R / k; s.q((x - h, y - .30, z), (x, y - .30, z + .13), (x, y - .14, z + .13), (x - h, y - .14, z), '#b0a294', '#dccfba'); s.q((x, y - .30, z + .13), (x + h, y - .30, z), (x + h, y - .14, z), (x, y - .14, z + .13), '#7c7068', '#94867c')
        for o in (1, -1): F = lambda x, yy, d, o=o: (x * o, yy, z - T + o * (T + d)); course(s, F, -R, R, lines(y - .02, 0, .24, y + .72, bl=.58), seed + o)
    else: s.box(-R, R, y - .02, y + .72, z - 2 * T, z, BK1, BK2, skip='b')
    s.box(-R, R, y + .70, y + .78, z - 2 * T - .05, z + .05, '#a89c90', '#ece2d2')
    for i in range(n):
        a, b = -R + i * w + .10, -R + (i + 1) * w - .32 + (.22 if i == n - 1 else 0); m = (a + b) / 2
        if lod: s.box(a, b, y + .78, y + 1.58, z - 2 * T, z, BK1, BK2, skip='b')
        else:
            for o in (1, -1): F = lambda x, yy, d, o=o: (m + (x - m) * o if 0 else x * o, yy, z - T + o * (T + d)); course(s, F, a * o if o > 0 else -b, b * o if o > 0 else -a, lines(y + .78, 0, .235, y + 1.58, bl=.42), seed + i * 3 + o, holes=[(m * o, y + 1.0, .11, .16)] if hole else ())
            for o in (1, -1): F = lambda x, yy, d, o=o: ((b if o > 0 else a) + o * d, yy, z - T - x * o); course(s, F, -T, T, lines(y + .78, 0, .235, y + 1.58, bl=.34), seed + i * 5 + o)
            [s.q((m - .11 * o, y + 1.0, z - T + o * (T + .012)), (m + .11 * o, y + 1.0, z - T + o * (T + .012)), (m + .11 * o, y + 1.26, z - T + o * (T + .012)), (m - .11 * o, y + 1.26, z - T + o * (T + .012)), SM, dim(SM, .8)) for o in (1, -1)]
        zz = z - T; s.box(a - .07, b + .07, y + 1.58, y + 1.65, zz - T - .08, zz + T + .08, '#94887e', '#dcd0be'); s.q((a - .07, y + 1.65, zz + T + .08), (b + .07, y + 1.65, zz + T + .08), (b + .07, y + 1.78, zz), (a - .07, y + 1.78, zz), '#c4b8a6', '#f4ecdc'); s.q((b + .07, y + 1.65, zz - T - .08), (a - .07, y + 1.65, zz - T - .08), (a - .07, y + 1.78, zz), (b + .07, y + 1.78, zz), '#c4b8a6', '#f4ecdc'); [s.poly([(q + o * .07, y + 1.65, zz + T + .08), (q + o * .07, y + 1.65, zz - T - .08), (q + o * .07, y + 1.78, zz)][::o], '#b4a89a') for q, o in ((b, 1), (a, -1))]


def deep(s, x, y, w, h, z, ring=True, sill=True):
    """真的凹进去的券洞：两层券砖、门洞侧壁、里面暗；窗洞下面一块石窗台"""
    r = w / 2; n = 10; A = [math.pi * k / n for k in range(n + 1)]; dk = L('#4a4048'); md = L('#8c7c72')
    s.poly([(x + r, y, z + .015), (x + r, y + h, z + .015)] + [(x + math.cos(a) * r, y + h + math.sin(a) * r, z + .015) for a in A[1:-1]] + [(x - r, y + h, z + .015), (x - r, y, z + .015)], dk)
    e = .10 if ring else .05      # 里壁：左边受光、右边暗，看得出厚度
    s.poly([(x - r, y, z + .02), (x - r + w * .20, y, z + .02), (x - r + w * .20, y + h, z + .02)] + [(x + math.cos(a) * r * (.60 if a > math.pi / 2 else 1), y + h + math.sin(a) * r * .92, z + .02) for a in A[5:-1]] + [(x - r, y + h, z + .02)], md)
    for t, (r0, r1, d) in enumerate(((r, r + .19, .13), (r + .19, r + .33, .08))[:2 if ring else 1]):
        m = 13 if ring else 9
        for k in range(m):
            a0, a1 = math.pi * (k + .04) / m, math.pi * (k + .96) / m; P = lambda a, q, zz: (x + math.cos(a) * q, y + h + math.sin(a) * q, zz); c = mix(L('#b8a896'), L('#f0e2ca'), .25 + .7 * hs(k + t * 5, int(x * 10) + 7)); s.q(P(a0, r0, z + d), P(a0, r1, z + d), P(a1, r1, z + d), P(a1, r0, z + d), c, c); s.q(P(a1, r0, z), P(a0, r0, z), P(a0, r0, z + d), P(a1, r0, z + d), '#6c5c54', '#7c6c60'); s.q(P(a0, r1, z), P(a1, r1, z), P(a1, r1, z + d), P(a0, r1, z + d), '#f4ecdc', '#f4ecdc') if ring else None
    m = max(2, round(h / .24)); H = h / m
    for o in (-1, 1):
        for j in range(m): b = .24 if j % 2 else .34; xa, xb = (x + r, x + r + b) if o > 0 else (x - r - b, x - r); k = .90 + .18 * hs(j, int(x * 7) + o + 3); s.box(xa, xb, y + j * H + .012, y + (j + 1) * H - .012, z - .02, z + .11, dim('#b0a292', k), dim('#ece0ca', k), skip='b')
    if sill: s.box(x - r - .22, x + r + .22, y - .15, y, z - .02, z + .17, '#9c9088', '#ece4d6')


def dilou(name='dilou', lod=0):
    """敌楼：条石墩台、一块块砖砌的方楼，前后各一个券门，两侧三个箭窗，拔檐带一排菱角砖，顶上垛口、一座小铺房，门口挂灯笼。走道 y=0，墙沿 z 走"""
    s = Cn(72, CC, lod); R, H, D = 3.0, 6.2, 3.9; bt = .30
    for k in range(4):
        s.M = RY(k * math.pi / 2); O = lambda y: R + bt * (1 - (y + D) / (D + H)); door = k % 2 == 0
        hl = [(0, 0, .75, 1.75), (-1.75, 3.55, .38, .70), (0, 3.95, .38, .70), (1.75, 3.55, .38, .70)] if door else [(-1.75, 1.35, .42, .90), (0, 1.35, .42, .90), (1.75, 1.35, .42, .90), (-1.75, 3.95, .30, .48), (0, 3.95, .30, .48), (1.75, 3.95, .30, .48)]
        F = lambda x, y, d: (x * O(y) / R, y, O(y) + d)
        if not lod: course(s, F, -R, R, lines(-D, 7, .24, H - .36, sh=.46), k * 3, holes=[(x, y, r + .10, h) for x, y, r, h in hl], moss=.22)
        else:
            for j in range(20):
                y0, y1 = -D - 1.2 + j * (D + H + 1.2) / 20, -D - 1.2 + (j + 1) * (D + H + 1.2) / 20; n = 6 if j > 7 else 5; o = .5 if j % 2 else 0
                for i in range(n + (1 if o else 0)): a, b = -R + 2 * R * max(0, (i - o) / n), -R + 2 * R * min(1, (i + 1 - o) / n); r = hs(i * 3 + k, j * 7); c = mix(L(ST1 if j < 8 else BK1), L(ST2 if j < 8 else BK2), .30 + .45 * r); s.q(F(a, y0, 0), F(b, y0, 0), F(b, y1 - .05, 0), F(a, y1 - .05, 0), tuple(x * .92 for x in c[:3]), c)
                s.q(F(-R, y1 - .05, 0), F(R, y1 - .05, 0), F(R, y1, 0), F(-R, y1, 0), GAP, GAP)
        if not lod: s.q(F(-R, -7.0, .3), F(R, -7.0, .3), F(R, -D, 0), F(-R, -D, 0), dim(ST1, .7), dim(ST1, .9))
        for x, y, r, h in hl: deep(s, x, y, r * 2, h, O(y + h * .5) + (.05 if not lod else .01), ring=not lod, sill=not (door and y == 0))
        if not lod:      # 墙角一路的角柱石
            for j in range(11): y = -D + j * .92; b = .46 if j % 2 else .72; g = mix(L(ST1), L(ST2), .5 + .4 * hs(j, k)); zz = O(y + .4); s.box(R + bt * .5 - b + (O(y) - R - bt * .5), O(y) + .13, y + .03, min(H - .42, y + .89), zz - .2, zz + .14, tuple(x * .88 for x in g[:3]), g)
        crown(s, R, H, 5, R + .02, lod, 40 + k)
    s.M = Matrix(); s.q((-R, H, R), (R, H, R), (R, H, -R), (-R, H, -R), '#c4b8a8', '#c4b8a8')
    w, d, h = 1.55, 1.15, 1.75; s.box(-w, w, H, H + h, -d, d, '#c89c80', '#ecd4b4', skip='b')
    for e in (-1, 1):
        s.M = RY(0 if e > 0 else math.pi); [s.box(x - .07, x + .07, H, H + h, d, d + .10, CC['wood'], CC['wood2']) for x in (-w + .07, -.55, .55, w - .07)]; s.box(-w, w, H + h - .2, H + h, d, d + .12, CC['wood'], CC['wood2'])
        if not lod: s.box(-.48, .48, H, H + 1.5, d, d + .04, '#6c2424', '#a43c34'); [s.lattice(a, a + .84, H + .62, H + 1.42, d + .04) for a in (-1.44, .60)]
        s.lamp(-1.25, 2.75, R + .62, .24); s.lamp(1.25, 2.75, R + .62, .24); [s.box(x - .03, x + .03, 2.70, 2.78, R + .06, R + .66, CC['wood']) for x in (-1.25, 1.25)]
        if not lod: s.box(-.95, .95, 2.78, 3.32, R + .10, R + .20, '#8c8078', '#d8ccba'); s.box(-.80, .80, 2.86, 3.24, R + .20, R + .23, '#5c6474', '#7c8898')      # 门上的石匾
    s.M = Matrix(); roof(s, w + .55, d + .55, H + h - .02, 1.12, lod); return s.done(name)


def roof(s, w, d, y, h, lod):
    """小歇山顶：四面瓦坡，一根正脊，四条戗脊"""
    r = w * .62; T1, T2 = CC['tile'], CC['tile2']; n = 13 if not lod else 1
    for e in (-1, 1):
        for i in range(n):
            u0, u1 = -1 + 2 * i / n, -1 + 2 * (i + 1) / n; k = .92 + .16 * (i % 2); m = 4 if not lod else 1; pr = lambda v: v ** 1.35
            for j in range(m): v0, v1 = j / m, (j + 1) / m; X = lambda u, v: u * (w + (r - w) * v); Z = lambda v: d * (1 - v); U = lambda u, v: .18 * abs(u) ** 3 * (1 - v) ** 2; s.q((X(u0, v0) * e, y + h * pr(v0) + U(u0, v0), Z(v0) * e), (X(u1, v0) * e, y + h * pr(v0) + U(u1, v0), Z(v0) * e), (X(u1, v1) * e, y + h * pr(v1) + U(u1, v1), Z(v1) * e), (X(u0, v1) * e, y + h * pr(v1) + U(u0, v1), Z(v1) * e), dim(T1, k), dim(T2, k), 'glaze')
        m = 7 if not lod else 1
        for i in range(m):
            u0, u1 = -1 + 2 * i / m, -1 + 2 * (i + 1) / m; k = .90 + .16 * (i % 2); n2 = 4 if not lod else 1
            for j in range(n2): v0, v1 = j / n2, (j + 1) / n2; Z = lambda u, v: u * d * (1 - v); X = lambda v: w + (r - w) * v; pr = lambda v: v ** 1.35; U = lambda u, v: .18 * abs(u) ** 3 * (1 - v) ** 2; s.q((e * X(v0), y + h * pr(v0) + U(u0, v0), -e * Z(u0, v0)), (e * X(v0), y + h * pr(v0) + U(u1, v0), -e * Z(u1, v0)), (e * X(v1), y + h * pr(v1) + U(u1, v1), -e * Z(u1, v1)), (e * X(v1), y + h * pr(v1) + U(u0, v1), -e * Z(u0, v1)), dim(T1, k), dim(T2, k), 'glaze')
    s.box(-r - .08, r + .08, y + h - .04, y + h + .16, -.09, .09, '#4c5870', '#a8b4c4')
    if not lod:
        for ex in (-1, 1):
            for ez in (-1, 1): s.spine([(ex * (w + (r - w) * v), y + h * v ** 1.35 + .18 * (1 - v) ** 2 + .03, ez * d * (1 - v)) for v in (0, .2, .5, .8, 1)], .10, .13)
            s.put(flat(ball(.12, MT(), (ex * (r + .04), y + h + .22, 0), (1, 1.3, .7), 10), '#a8b4c4'))
    s.box(-w + .1, w - .1, y - .02, y + .03, -d + .1, d - .1, '#7c3430')


def tai(name='tai', lod=0):
    """烽火台：四面往里收的砖台，条石脚、一块块砖，顶上垛口和一只烧烽火的铁盆，侧面一架木梯"""
    s = Cn(73, CC, 0); H, D, a, b = 5.2, 2.6, 2.75, 2.1; O = lambda y: a + (b - a) * (y + D) / (D + H)
    for k in range(4):
        s.M = RY(k * math.pi / 2); F = lambda x, y, d: (x * O(y) / b, y, O(y) + d); hl = [(0, .5, .52, 1.25)] if k == 0 else []; hl += [(0, 3.3, .26, .42)]
        course(s, F, -b, b, lines(-D, 5, .24, H - .36, sh=.46), k * 3 + 50, holes=[(x, y, r + .10, h) for x, y, r, h in hl], moss=.26); s.q(F(-b, -5.4, .4), F(b, -5.4, .4), F(b, -D, 0), F(-b, -D, 0), dim(ST1, .7), dim(ST1, .9))
        for x, y, r, h in hl: deep(s, x, y, r * 2, h, O(y + h * .5) + .05, sill=y > 1)
        for j in range(8): y = -D + j * .92; q = .42 if j % 2 else .64; g = mix(L(ST1), L(ST2), .5 + .4 * hs(j, k)); zz = O(y + .4); s.box(O(y) - q, O(y) + .11, y + .03, min(H - .42, y + .89), zz - .2, zz + .12, tuple(x * .88 for x in g[:3]), g)
        crown(s, b, H, 4, b + .02, 0, 60 + k, hole=0)
    s.M = Matrix(); s.q((-b, H, b), (b, H, b), (b, H, -b), (-b, H, -b), '#c4b8a8', '#c4b8a8'); s.put(tint(lathe([(.35, 0), (.42, .1), (.30, .3), (.34, .5), (.72, .78), (.80, .95), (.74, .96), (.3, .72), (0, .70)], MT(), 22, (0, H + .5, 0)), lambda c: mix(L('#3c3438'), L('#7c6c68'), (c.y - H - .5) / .95))); [s.put(flat(tube([(math.cos(q) * .5, H + 1.36, math.sin(q) * .5), (-math.cos(q) * .2, H + 1.60, -math.sin(q) * .3)], .07, MT()), '#8c5c3c')) for q in (0, 1.1, 2.3, 3.6, 5.0)]; s.box(-.5, .5, H, H + .5, -.5, .5, BK1, BK2, skip='b')
    return s.done(name)


def shell(A, T_, pt, col):
    """一张球面网：A 是角度表、T_ 是高度表，颜色按 col(a, t)，法线是圆滑的"""
    bm = bmesh.new(); V_ = [[bm.verts.new(pt(a, t)) for a in A] for t in T_]; cs = {}
    bm.verts.index_update()
    for i, t in enumerate(T_):
        for j, a in enumerate(A): cs[V_[i][j].index] = col(a, t)
    n = len(A)
    for i in range(len(T_) - 1):
        for j in range(n): k = (j + 1) % n; bm.faces.new((V_[i][j], V_[i][k], V_[i + 1][k], V_[i + 1][j]))
    o = _obj(bm, MT()); at = o.data.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for i in range(len(o.data.vertices)): at.data[i].color = (*cs[i][:3], 1)
    return o


def balloon(name, kind):
    """热气球：球囊底口在 y=2.35，藤篮底在 y=0，整只高约 8"""
    s = Arch(74 + kind); RD, GD, WH = L('#e8281e'), L('#ffc23c'), L('#fff2dc'); y0, H = 2.35, 5.9; e = .004
    prof = [(.42, 0), (.95, .10), (1.62, .22), (2.22, .36), (2.58, .50), (2.66, .62), (2.46, .75), (1.94, .87), (1.10, .96), (.02, 1.0)]
    if kind == 1: prof = [(.62, 0), (.66, .05), (1.60, .10), (2.45, .24), (2.86, .42), (2.92, .55), (2.62, .74), (1.75, .90), (.72, .95), (.66, .995), (.02, 1.0)]
    if kind == 2: prof = [(.45, 0), (1.05, .06), (2.05, .16), (2.85, .32), (3.08, .48), (2.98, .64), (2.45, .80), (1.55, .90), (.7, .935), (.02, .925)]
    ts = [p[1] for p in prof]
    def at(t):
        for (r0, a), (r1, b) in zip(prof, prof[1:]):
            if t <= b or b == ts[-1]: u = min(1, max(0, (t - a) / max(1e-6, b - a))); return r0 + (r1 - r0) * u
    rad = lambda t: (at(max(0, t - .02)) + 2 * at(t) + at(min(1, t + .02))) / 4 if .03 < t < .97 else at(t)
    g = {0: 12, 1: 16, 2: 12, 3: 12, 4: 20}[kind]; A = []
    for k in range(g):
        a0, w = k * TAU / g, TAU / g
        if kind == 1: A += [a0 + e, a0 + w * .12 - e, a0 + w * .12 + e, a0 + w * .5, a0 + w - e]
        elif kind == 2: A += [a0, a0 + w / 3, a0 + w * 2 / 3]
        else: A += [a0 + e, a0 + w / 2, a0 + w - e]
    bd = {0: [.43, .47, .55, .59, .93], 1: [.085, .925], 2: [], 3: [.46, .54, .93], 4: [k / 15 for k in range(1, 15)]}[kind]; T_ = sorted(set([i / 18 for i in range(19)] + [x + q for x in bd for q in (-.002, .002)]))
    def col(a, t):
        k = int((a % TAU) / (TAU / g)); u = (a % TAU) / (TAU / g) - k; sh = .90 + .12 * t
        if kind == 0: c = GD if t > .93 or .43 < t < .47 or .55 < t < .59 else WH if .47 < t < .55 else (RD if k % 2 else WH)
        elif kind == 1: c = GD if t < .085 or t > .925 or u < .12 else mix(RD, L('#ff5a34'), math.sin(math.pi * t) * .7)
        elif kind == 2: c = mix(L('#ee6414'), L('#ffa42c'), min(1, max(0, t * .95 + .10 * math.sin(a * 4))))
        elif kind == 3: c = GD if t > .93 or .46 < t < .54 else (L('#2a74dc') if k % 2 else WH)
        else: c = [L('#e03224'), L('#ff6c28'), L('#ffac2c'), L('#ffe264'), L('#fff4d8')][(k + int(t * 15)) % 5]
        return tuple(x * sh for x in c[:3])
    amp, lob = ((.055, 4) if kind == 2 else (.022, g)); pt = lambda a, t: ((lambda r: (math.sin(a) * r, y0 + H * t, math.cos(a) * r))(rad(t) * (1 - amp * (abs(math.cos(a * lob / 2)) ** 6 if kind != 2 else .5 + .5 * math.cos(a * 4)))))
    s.put(shell(A, T_, pt, col)); s.put(shell([k * TAU / 20 for k in range(20)][::-1], [0, .06, .12], lambda a, t: (math.sin(a) * rad(0) * (.96 + t), y0 + H * t, math.cos(a) * rad(0) * (.96 + t)), lambda a, t: L('#7c3c28')))
    if kind == 2:
        for q in range(4):
            b = q * TAU / 4 + TAU / 8
            bm = bmesh.new(); G_ = [[bm.verts.new((lambda P: (P[0] * 1.022, P[1] + .05 + .12 * (abs(w)) * (1 - u), P[2] * 1.022))(pt(b + w * .62 * math.sin(math.pi * min(1, .16 + u * .84)) ** .8 * (1.0 - .25 * u), .935 - u * .17))) for w in (-1, -.5, 0, .5, 1)] for u in [k / 8 for k in range(9)]]
            for i in range(8):
                for j in range(4): bm.faces.new((G_[i][j], G_[i + 1][j], G_[i + 1][j + 1], G_[i][j + 1]))
            s.put(tint(_obj(bm, MT()), lambda c: mix(L('#4c7c34'), L('#8cb84c'), .5 + .3 * math.sin(c.x * 3) + .2 * math.cos(c.z * 4))))
        s.put(tint(tube([(0, y0 + H * .90, 0), (.05, y0 + H * .97, .02), (.02, y0 + H * 1.04, 0)], .13, MT(), 8, 6), lambda c: L('#7c5434')))
    if kind == 1: [s.put(flat(tube([(math.sin(a) * .64, y0, math.cos(a) * .64), (math.sin(a) * .70, y0 - .55, math.cos(a) * .70)], .032, MT(), 5, 3), '#ffc23c')) for a in [k * TAU / 18 for k in range(18)]]
    basket(s, 0, 0, 0, .62, n=20, m=6); [tubes(s, [(x * .52, .86, z * .52), (x * .36, y0 - .02, z * .36)], .018, '#8c6c50', MT(), n=4, k=5) for x in (-1, 1) for z in (-1, 1)]; [s.box(-.42, .42, 1.60, 1.63, z - .015, z + .015, '#a8a8b0') for z in (-.42, .42)]; [s.box(x - .015, x + .015, 1.60, 1.63, -.42, .42, '#a8a8b0') for x in (-.42, 0, .42)]; s.put(tint(lathe([(.10, 0), (.13, .05), (.11, .22), (.05, .26), (0, .24)], MT(), 12, (0, 1.60, 0)), lambda c: L('#b8bcc8')))
    return s.done(name)


def basket(s, x, y, z, r, open_=0, n=44, m=13):
    """藤编篮子：方的，圆角，一圈圈编纹，皮边"""
    h = .92; sq = lambda a: (abs(math.cos(a)) ** 5 + abs(math.sin(a)) ** 5) ** (-1 / 5)
    for i in range(m):
        for j in range(n):
            a0, a1 = j * TAU / n, (j + 1) * TAU / n; up = (i + j) % 2; f = lambda a, v: (x + math.sin(a) * sq(a) * r * (.90 + .10 * v) * (1.012 if up else .996), y + h * v, z + math.cos(a) * sq(a) * r * (.90 + .10 * v) * (1.012 if up else .996)); c = mix(L('#b07c40'), L('#d8a864'), hs(j // 2, i)) if up else L('#9c6a34'); s.q(f(a0, i / m), f(a1, i / m), f(a1, (i + 1) / m), f(a0, (i + 1) / m), tuple(k * .86 for k in c[:3]), c)
    K = 28; ring = [(x + math.sin(a) * sq(a) * r, y + h, z + math.cos(a) * sq(a) * r) for a in [k * TAU / K for k in range(K)]]; s.put(flat(tube(ring, .045, MT(), 7, K, True), '#7c3c24')); s.put(flat(tube([(x + (p[0] - x) * .915, y + .03, z + (p[2] - z) * .915) for p in ring], .035, MT(), 6, K, True), '#7c3c24')); f = lambda a, v, q=.93: (x + math.sin(a) * sq(a) * r * (.90 + .10 * v) * q, y + h * v, z + math.cos(a) * sq(a) * r * (.90 + .10 * v) * q); v0 = (open_ or .12) / h
    s.poly([f(k * TAU / K, v0) for k in range(K)], '#6c4428')
    for j in range(K): a0, a1 = j * TAU / K, (j + 1) * TAU / K; s.q(f(a0, .02, .975), f(a1, .02, .975), f(a1, .98, .975), f(a0, .98, .975), '#7c4c24', '#8c5c30')
    for j in range(K): a0, a1 = j * TAU / K, (j + 1) * TAU / K; s.q(f(a1, v0), f(a0, v0), f(a0, 1), f(a1, 1), '#6c4428', '#a47844')


def lan():
    """落在草地上的热气球藤篮：里面装着柿子、水壶、毛毯，前面别照片（照片在网页里放）；旁边两只沙袋"""
    s = Arch(80); basket(s, 0, 0, 0, .66, .62); f = lambda c: mix(L('#e0601c'), L('#ffa03c'), .5 + (c.y - .9) * 3)
    for i, (x, z, y) in enumerate(((-.36, .18, .80), (-.12, .30, .82), (.14, .26, .80), (-.24, -.06, .86), (.04, .04, .90), (-.06, .16, 1.02))): s.put(tint(ball(.145, MT(), (x, y, z), (1, .80, 1), 16), f)); [s.put(flat(ball(1, MT(), (x + math.cos(b) * .05, y + .108, z + math.sin(b) * .05), (.058, .012, .034), 8, (0, 0, 0)), '#6c8c3c')) for b in (.4, 1.97, 3.54, 5.1)]
    s.put(tint(lathe([(.12, 0), (.125, .34), (.10, .40), (.06, .43), (.06, .50), (.075, .51), (.07, .60), (0, .61)], MT(), 18, (.36, .74, -.14)), lambda c: L('#d83c30') if c.y < 1.16 else L('#e8ecf0')))
    for i in range(8): u = i / 7; tubes(s, [(-.62 + .02 * i, .96, -.42 + u * .30), (-.70, .84, -.42 + u * .30), (-.73, .50, -.44 + u * .34)], .030, ('#e83c30', '#fff0d0', '#ffb83c', '#fff0d0')[i % 4], MT(), n=7, k=6)
    for x, z, a in ((-.86, .34, .3), (.88, .20, -.4)): s.put(tint(lathe([(.02, 0), (.17, .04), (.21, .16), (.18, .30), (.08, .38), (.06, .42), (.10, .47), (0, .46)], MT(), 16, (x, 0, z)), lambda c: mix(L('#b88c54'), L('#ecd09c'), c.y / .45))); s.put(flat(tube([(x + math.cos(b) * .07, .40, z + math.sin(b) * .07) for b in [k * TAU / 10 for k in range(10)]], .014, MT(), 5, 10, True), '#8c3428'))
    return s.done('lan')


def tan():
    """明信片摊：斜面木架，两排插明信片（照片在网页里放），顶上小雨棚"""
    s = Cn(81, CC, 0); W1, W2 = '#8c5438', '#d09468'; w = .74
    for e in (-1, 1): s.box(e * w - .035, e * w + .035, 0, 2.02, -.30, -.23, W1, W2); s.box(e * w - .035, e * w + .035, 0, .80, .24, .31, W1, W2); s.box(e * w - .03, e * w + .03, .16, .22, -.25, .26, W1, W2)
    s.M = T(0, .78, .30) @ RX(-math.atan2(.52, .62)); Ln = math.hypot(.52, .62); [s.box(-w + .035, w - .035, a, a + Ln / 5 - .01, -.02, .0, dim(W1, 1.02), dim(W2, .92 + .1 * (i % 2))) for i, a in enumerate([k * Ln / 5 for k in range(5)])]; [s.box(-w, w, a, a + .05, 0, .07, W1, '#e4b080') for a in (.02, .42)]; s.M = Matrix()
    s.box(-w - .04, w + .04, .72, .78, -.30, .32, W1, W2); s.box(-w, w, .30, .34, -.28, .28, W1, W2)
    for i in range(7): u = -.6 + i * .2; s.box(u - .085, u + .085, .34, .50 + .05 * (i % 3), -.18, .16, ('#d8443c', '#f0b43c', '#4c8cc8', '#f4ecd8', '#e8783c', '#5ca86c', '#d8443c')[i], '#fff4e0')
    n = 8
    for i in range(n):
        x0, x1 = -w - .16 + i * (2 * w + .32) / n, -w - .16 + (i + 1) * (2 * w + .32) / n; c = '#e03a30' if i % 2 == 0 else '#fff4e0'; P = [(-.42, 2.22), (-.10, 2.20), (.26, 2.08), (.52, 1.90)]
        for (z0, a), (z1, b) in zip(P, P[1:]): s.q((x0, b, z1), (x1, b, z1), (x1, a, z0), (x0, a, z0), dim(c, .92), c); s.q((x1, b - .015, z1), (x0, b - .015, z1), (x0, a - .015, z0), (x1, a - .015, z0), dim(c, .6), dim(c, .6))
        xm = (x0 + x1) / 2; s.poly([(x0, 1.90, .521), (x0, 1.83, .53), (x0 + (x1 - x0) * .2, 1.78, .53), (xm, 1.76, .53), (x0 + (x1 - x0) * .8, 1.78, .53), (x1, 1.83, .53), (x1, 1.90, .521)], c); s.poly([(x1, 1.90, .519), (x1, 1.83, .528), (xm, 1.76, .528), (x0, 1.83, .528), (x0, 1.90, .519)], dim(c, .7))
    return s.done('tan')


def hulu():
    """一把插满糖葫芦的草靶子"""
    s = Cn(82, CC, 0)
    X, Z = 0, 0; s.put(flat(tube([(X, 0, Z), (X, 1.9, Z)], .032, MT(), 8, 2), '#a87848')); s.put(flat(lathe([(.26, 0), (.26, .05), (.05, .09), (0, .09)], MT(), 18, (X, 0, Z)), '#8c5438')); o = lathe([(.10, 1.02), (.15, 1.06), (.165, 1.35), (.155, 1.66), (.09, 1.72), (0, 1.74)], MT(), 18, (X, 0, Z)); s.put(tint(o, lambda c: dim('#e8c878', .86 + .16 * hs(round(math.atan2(c.x - X, c.z - Z) * 6), round(c.y * 18))))); [s.put(flat(tube([(X + math.cos(b) * .168, yy, Z + math.sin(b) * .168) for b in [k * TAU / 14 for k in range(14)]], .010, MT(), 5, 14, True), '#a8743c')) for yy in (1.12, 1.36, 1.60)]
    for i in range(15):
        a = i * GA_; yy = 1.12 + .036 * i; d = V((math.cos(a) * .80, .60, math.sin(a) * .80)); p = V((X + math.cos(a) * .13, yy, Z + math.sin(a) * .13)); s.put(flat(tube([tuple(p), tuple(p + d * .46)], .007, MT(), 4, 2), '#e8d0a0')); [s.put(tint(ball(.040, MT(), tuple(p + d * (.13 + k * .072)), seg=9), lambda c: mix(L('#c01820'), L('#ff5040'), .5 + .5 * hs(i, k)))) for k in range(5)]
    return s.done('hulu')


ALL = dict(qiang=qiang, qiangb=lambda: qiang('qiangb', 0, 1), qiangc=lambda: qiang('qiangc', 0, 2), qiang2=lambda: qiang('qiang2', 1), dilou=dilou, dilou2=lambda: dilou('dilou2', 1), tai=tai, qiu0=lambda: balloon('qiu0', 0), qiu1=lambda: balloon('qiu1', 1), qiu2=lambda: balloon('qiu2', 2), qiu3=lambda: balloon('qiu3', 3), qiu4=lambda: balloon('qiu4', 4), lan=lan, tan=tan, hulu=hulu)
if __name__ == '__main__':
    O = sys.argv[1]; ONLY = sys.argv[2:]; bpy.ops.wm.read_factory_settings(use_empty=True); out = []
    for k, f in ALL.items():
        if ONLY and k not in ONLY: continue
        o = f(); o.name = k; out.append(o); print(f'{k:<12}{len(o.data.polygons):>7} 面')
    export(O, out)
