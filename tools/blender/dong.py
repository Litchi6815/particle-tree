"""冬至：下雪的四合院。正房、厢房、饺子铺、院墙和大门、邻居的房子、白塔、鼓楼、柿子树、九九消寒图、饺子桌、长凳、灶台、白菜垛、水缸。
用法：python3 tools/blender/dong.py /tmp/dong.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cn import *
from kit import _obj
import bmesh
from feng import tubes, hs, flat, T, RX, RY, RZ, MT, WD
from hai import cylz, cylx, cyly
from plants import Grow, UP, SHAPE
from shan import base, bay, floor_
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a)))); N0 = lambda *a: .5 + .5 * noise.noise(V(a)); GA_ = math.pi * (3 - 5 ** .5)
DG = dict(SHAN, wall='#a4a0b4', wood='#9c3430', wood2='#e0685a', tile='#434c6c', tile2='#7480a8', rim='#98a0b8', stone='#9490a8', stone2='#e0dcea', door='#2c6c5c', snow=1)
K1, K2 = '#6a687e', '#b4b0c2'      # 青砖
SNW = lambda: MATS_['snow']()


def zhuan(s, x0, x1, y0, y1, z, seed=1, bw=.44, bh=.17):
    """一面青砖墙，朝 +z，错缝"""
    n, m = max(1, round((x1 - x0) / bw)), max(1, round((y1 - y0) / bh)); w, h = (x1 - x0) / n, (y1 - y0) / m; s.rect(x0, x1, y0, y1, z, '#7c7a8e', '#8c8a9c')
    for j in range(m):
        o = .5 if j % 2 else 0
        for i in range(n + (1 if o else 0)):
            a, b = max(x0, x0 + (i - o) * w), min(x1, x0 + (i + 1 - o) * w); c = mix(L(K1), L(K2), .15 + .85 * hs(i * 3 + seed, j * 7 + seed)); s.q((a + .012, y0 + j * h + .010, z + .012), (b - .012, y0 + j * h + .010, z + .012), (b - .012, y0 + (j + 1) * h - .010, z + .012), (a + .012, y0 + (j + 1) * h - .010, z + .012), tuple(k * .92 for k in c[:3]), c)


def xue(s, x0, x1, y, z0, z1, h=.09, r=.045):
    """一条积雪"""
    s.put(tint(box(x1 - x0, h, z1 - z0, SNW(), ((x0 + x1) / 2, y + h * .4, (z0 + z1) / 2), r=min(r, h * .48), cuts=1), lambda c: L('#ffffff')))


def yumi(s, x, y, z, n=9):
    """一串金黄的玉米"""
    for k in range(n): a = k * GA_; o = ball(1, MT(), (0, -.11, 0), (.035, .11, .035), seg=8); o.data.transform(T(x + math.cos(a) * .055, y - k * .085, z + math.sin(a) * .04) @ RZ(math.cos(a) * .5) @ RX(-math.sin(a) * .5)); s.put(tint(o, lambda c, k=k: mix(L('#d88c24'), L('#ffd860'), hs(k, 3) * .5 + .4)))
def lajiao(s, x, y, z, n=22):
    """一串红辣椒"""
    for k in range(n): a = k * GA_; tubes(s, [(x + math.cos(a) * .02, y - k * .036, z + math.sin(a) * .02), (x + math.cos(a) * .075, y - k * .036 - .05, z + math.sin(a) * .05), (x + math.cos(a) * .085, y - k * .036 - .13, z + math.sin(a) * .055)], .014, ('#d82c2c', '#f04838')[k % 2], n=4, k=3)


def fang(s, x, y, z, r=.13):
    """方灯：木框糊着纸，y 是挂钩的高度"""
    s.box(x - .008, x + .008, y - .14, y, z - .008, z + .008, '#5c3c38'); s.box(x - r, x + r, y - .14 - r * 2.7, y - .14, z - r, z + r, '#ffb45c', '#fff0b8', 'paper'); b = r + .015
    for e in (-1, 1): [s.box(x + e * b - .014, x + e * b + .014, y - .17 - r * 2.7, y - .12, z + f * b - .014, z + f * b + .014, '#7c3430', '#a84c44') for f in (-1, 1)]
    for yy in (y - .14, y - .14 - r * 2.7): s.box(x - b - .02, x + b + .02, yy - .02, yy + .02, z - b - .02, z + b + .02, '#7c3430', '#b45048')


def dou(s, x, y, z, ry, k=1.0):
    """一只饺子"""
    M = T(x, y, z) @ RY(ry); o = ball(1, MT(), (0, .026 * k, 0), (.060 * k, .028 * k, .034 * k), seg=10); o.data.transform(M); s.put(tint(o, lambda c: mix(L('#ecd8c0'), L('#fffaf0'), min(1, max(0, (c.y - y) / (.045 * k)))))); P = [M @ V((math.cos(a) * .064 * k, .030 * k + math.sin(a) * .026 * k, (.004 if i % 2 else -.004) * k)) for i, a in enumerate([math.pi * j / 9 for j in range(10)])]; tubes(s, P, .0085 * k, '#fff6e8', n=5, k=12)


def zheng():
    """正房：五开间，前面一道廊子，红柱绿格子窗，灯亮着；檐下挂玉米和辣椒。宽 12.5，脸朝 +z"""
    s = Cn(201, DG, 0); W, D, Y, H = 12.5, 5.6, .5, 3.34; F = D / 2 - 1.35; base(s, W, D, .5, .5, 0)
    for k in range(3): s.box(-1.5, 1.5, -.3, .5 - k * .16 - .02, D / 2 + .5 + k * .32, D / 2 + .82 + k * .32, '#9490a8', '#dcd8e8')
    for e in (-1, 1): xue(s, e * 3.95 - 2.4, e * 3.95 + 2.4, .5, D / 2 + .20, D / 2 + .50, .10); s.M = RY(e * math.pi / 2); zhuan(s, -D / 2 + .1, D / 2 - .1, Y, H + .1, W / 2 - .02, 3 + e); s.M = Matrix()
    s.box(-W / 2 + .05, W / 2 - .05, Y, H + .2, -D / 2 + .05, F - .04, '#7c7a90', '#a4a0b4', skip='d'); s.M = RY(math.pi); zhuan(s, -W / 2 + .1, W / 2 - .1, Y, H + .1, D / 2 - .06, 8); s.M = Matrix()
    for i in range(5):
        a, b = -W / 2 + W * i / 5 + .12, -W / 2 + W * (i + 1) / 5 - .12
        if i == 2: s.door(a + .05, b - .05, Y, 3.0, F, 4, 1); s.box(a - .02, b + .02, 3.0, H, F - .02, F + .05, DG['wood'], DG['wood2'])
        else: zhuan(s, a, b, Y, Y + .80, F, 20 + i); s.box(a - .03, b + .03, Y + .80, Y + .87, F - .02, F + .14, DG['stone2'], '#f4f0f8'); s.lattice(a + .10, (a + b) / 2 - .05, Y + .96, 2.92, F, 1, (0, 1)[i % 2], '#2c6c5c'); s.lattice((a + b) / 2 + .05, b - .10, Y + .96, 2.92, F, 1, (0, 1)[i % 2], '#2c6c5c'); s.box(a - .02, b + .02, 2.99, H, F - .02, F + .05, DG['wood'], DG['wood2'])
    for i in range(6):
        x = max(-W / 2 + .16, min(W / 2 - .16, -W / 2 + W * i / 5)); z = D / 2 - .14; s.put(tint(lathe([(.21, 0), (.22, .05), (.17, .14), (.135, .16), (.13, H - Y), (0, H - Y)], MT(), 14, (x, Y, z)), lambda c: L('#dcd8e8') if c.y < Y + .15 else mix(L(DG['wood']), L(DG['wood2']), (c.y - Y) / 2.9)))
        for e in (-1, 1):
            if (i > 0 or e > 0) and (i < 5 or e < 0): s.poly([(x + e * .13, 3.02, z + .05), (x + e * .13, 2.72, z + .05), (x + e * .30, 2.86, z + .05), (x + e * .52, 3.02, z + .05)][::e], '#3c8c78'); s.poly([(x + e * .13, 3.02, z - .05), (x + e * .13, 2.72, z - .05), (x + e * .30, 2.86, z - .05), (x + e * .52, 3.02, z - .05)][::-e], '#2c6c5c')
    z = D / 2 - .14; s.box(-W / 2, W / 2, 3.02, H, z - .09, z + .09, '#2c5c84', '#4c8cac')
    for i in range(5): m = -W / 2 + W * (i + .5) / 5; s.box(m - .52, m + .52, 3.06, H - .05, z + .09, z + .105, '#c03c34', '#f07458'); [s.box(m + e * .72 - .13, m + e * .72 + .13, 3.06, H - .05, z + .09, z + .105, '#3c8c78', '#7cc8a4') for e in (-1, 1)]; s.box(m - .30, m + .30, 3.13, H - .12, z + .105, z + .112, '#e8b84c', '#ffe08c')
    s.gable(W, D, H, 2.35, (.42, .75), .10); [fang(s, e * 1.25, 3.0, z + .02, .15) for e in (-1, 1)]
    yumi(s, -3.75, 2.86, z + .16); yumi(s, 3.75, 2.86, z + .16, 8); lajiao(s, -3.42, 2.92, z + .14); lajiao(s, 4.08, 2.92, z + .14, 18); lajiao(s, 3.42, 2.92, z + .14, 20); return s.done('zheng')


def xiang(name, kind, seed):
    """厢房：三开间。kind 1 是饺子铺：两间敞着，里面亮堂堂的，柜台上一摞摞碗，门口挂着画了饺子的布招子"""
    s = Cn(seed, DG, 0); W, D, Y, H = 8.4, 4.4, .34, 3.0; base(s, W, D, .34, .4, 1.8); F = D / 2 - .06
    for e in (-1, 1): s.M = RY(e * math.pi / 2); zhuan(s, -D / 2 + .1, D / 2 - .1, Y, H + .05, W / 2 - .02, seed + e); s.M = Matrix()
    s.M = RY(math.pi); zhuan(s, -W / 2 + .1, W / 2 - .1, Y, H + .05, D / 2 - .03, seed + 5); s.M = Matrix()
    if kind: s.box(-W / 2 + .05, W / 2 - .05, Y, H + .1, -D / 2 + .05, -D / 2 + .3, '#7c7a90', '#a4a0b4', skip='d'); s.rect(-W / 2 + .1, 1.4, Y, H, -D / 2 + .32, '#ff9c4c', '#ffe0a0', 'paper'); s.box(1.4, W / 2 - .05, Y, H + .1, -D / 2 + .3, F - .04, '#7c7a90', '#a4a0b4', skip='d'); s.box(-W / 2 + .05, -W / 2 + .2, Y, H + .1, -D / 2 + .3, F, '#c08c78', '#f0c8a4'); s.box(1.3, 1.42, Y, H + .1, -D / 2 + .3, F, '#c08c78', '#f0c8a4')
    else: s.box(-W / 2 + .05, W / 2 - .05, Y, H + .1, -D / 2 + .05, F - .04, '#7c7a90', '#a4a0b4', skip='d')
    for i in range(3):
        a, b = -W / 2 + W * i / 3 + .12, -W / 2 + W * (i + 1) / 3 - .12
        if kind and i < 2: continue
        if i == 1 or (kind and i == 2): s.door(a + .3, b - .3, Y, 2.72, F, 4, 1); [zhuan(s, *q, Y, H, F, 30 + i) for q in ((a, a + .28), (b - .28, b))]; s.box(a, b, 2.72, H, F - .02, F + .05, DG['wood'], DG['wood2'])
        else: zhuan(s, a, b, Y, Y + .78, F, 40 + i); s.box(a - .03, b + .03, Y + .78, Y + .85, F - .02, F + .13, DG['stone2'], '#f4f0f8'); xue(s, a, b, Y + .85, F + .02, F + .13, .05, .02); s.lattice(a + .10, (a + b) / 2 - .05, Y + .94, 2.72, F, 1, 1, '#2c6c5c'); s.lattice((a + b) / 2 + .05, b - .10, Y + .94, 2.72, F, 1, 1, '#2c6c5c'); s.box(a, b, 2.78, H, F - .02, F + .05, DG['wood'], DG['wood2'])
    for i in range(4): x = max(-W / 2 + .13, min(W / 2 - .13, -W / 2 + W * i / 3)); s.box(x - .11, x + .11, Y, H, F - .08, F + .10, DG['wood'], DG['wood2'])
    s.box(-W / 2, W / 2, H - .10, H + .08, F - .06, F + .12, '#2c5c84', '#4c8cac')
    if kind:
        X0, X1 = -W / 2 + .3, 1.2; zhuan(s, X0, X1, Y, Y + .82, F + .02, 60); s.box(X0 - .06, X1 + .06, Y + .82, Y + .90, F - .52, F + .16, '#8c5440', '#e0a880'); s.box(X0, X1, Y, Y + .82, F - .48, F, '#7c5c58', '#b08c80', skip='f')
        for y in (1.55, 2.10): s.box(X0 + .1, X1 - .1, y, y + .05, -D / 2 + .34, -D / 2 + .66, '#7c4438', '#b87458'); [s.put(tint(lathe([(.05, 0), (.10, .07), (.11, .10), (.09, .10), (0, .03)], MT(), 10, (x, y + .05 + k * .035, -D / 2 + .50)), lambda c: L('#f4f8ff'))) for x in [X0 + .4 + j * .42 for j in range(10)] for k in range(1 + (int(x * 7) % 3))]
        for x in (X0 + .55, X0 + 1.35): [s.put(tint(lathe([(.27, 0), (.28, .13), (.24, .13), (.24, .02), (0, .02)], MT(), 20, (x, Y + .90 + k * .125, F - .16)), lambda c: mix(L('#b07c48'), L('#f4d49c'), hs(int(c.y * 40), 1)))) for k in range(4 if x < X0 + 1 else 3)]; s.put(tint(lathe([(.29, 0), (.28, .05), (.12, .11), (.03, .13), (.03, .17), (0, .17)], MT(), 20, (x, Y + .90 + (4 if x < X0 + 1 else 3) * .125, F - .16)), lambda c: mix(L('#a06c3c'), L('#ecc88c'), .5 + .5 * math.sin(c.x * 60))))
        for px, r in ((X0 + 2.35, .24), (X0 + 3.05, .24)): s.put(tint(lathe([(0, 0), (r * .8, .01), (r, .05), (r * .96, .05), (0, .025)], MT(), 22, (px, Y + .90, F - .14)), lambda c: L('#f4f8ff'))); [dou(s, px + math.cos(k * GA_) * .16 * math.sqrt(k / 9), Y + .93 + (.03 if k > 6 else 0), F - .14 + math.sin(k * GA_) * .16 * math.sqrt(k / 9), k * 1.3, .95) for k in range(9)]
        for k in range(9): a = X0 + (X1 - X0) * k / 9; b = a + (X1 - X0) / 9; c1, c2 = ('#c83c34', '#f07058') if k % 2 else ('#f0dcc0', '#fff8e8'); s.q((a, H - .42, F + 1.20), (b, H - .42, F + 1.20), (b, H + .02, F + .12), (a, H + .02, F + .12), c1, c2); s.q((b, H - .45, F + 1.20), (a, H - .45, F + 1.20), (a, H - .01, F + .12), (b, H - .01, F + .12), dim(c1, .7), dim(c1, .8)); s.q((a, H - .62, F + 1.21), (b, H - .62, F + 1.21), (b, H - .42, F + 1.20), (a, H - .42, F + 1.20), c1, c2)
        for x in (X0 + .06, X1 - .06): tubes(s, [(x, H - .45, F + 1.16), (x, Y + 1.7, F + .10)], .022, '#7c4438', n=5, k=2)
        for x in (X0 + .7, X0 + 2.2, X0 + 3.7): fang(s, x, H - .12, F - .5, .12)
        s.M = T(W / 2 - .02, 0, F + .62) @ RY(math.pi / 2); s.box(-.62, .62, 2.66, 2.72, -.02, .02, '#7c4438', '#b87458'); s.box(-.36, .36, 1.62, 2.64, -.012, .012, '#f0dcc0', '#fffaec')
        for e in (0, math.pi): s.M = T(W / 2 - .02, 0, F + .62) @ RY(math.pi / 2 + e); s.poly([(math.cos(a) * .25, 2.02 + math.sin(a) * .20, .014) for a in [math.pi * k / 14 for k in range(15)]] + [(math.cos(a) * .25, 2.02 + math.sin(a) * .07, .014) for a in [-math.pi * k / 14 for k in range(1, 14)]], '#c83c34'); [s.poly([(math.cos(a - .05) * .20, 2.03 + math.sin(a - .05) * .155, .016), (math.cos(a + .05) * .20, 2.03 + math.sin(a + .05) * .155, .016), (math.cos(a + .02) * .13, 2.03 + math.sin(a + .02) * .09, .016)], '#fff4e0') for a in [math.pi * (k + 1) / 7 for k in range(6)]]
        s.M = Matrix()
    else: yumi(s, -1.15, H - .1, F + .22, 7); lajiao(s, 1.15, H - .06, F + .2, 18); [fang(s, e * .95, H - .1, F + .34, .12) for e in (-1, 1)]
    s.gable(W, D, H + .06, 1.95, (.40, .62), .10); return s.done(name)


def wu(name, seed, W, D, H, bays, lod=1, ch=1):
    """街坊的房子：灰墙灰瓦，窗户亮着，屋顶一层厚雪，烟囱"""
    s = Cn(seed, DG, lod); base(s, W, D, .3, .3, 1.4); floor_(s, W, D, .3, H, bays, (1, .5, 1), 'win', 1, 2); s.gable(W, D, H, D * .42, (.40, .62), .10)
    if ch: x = W * .28; s.box(x - .26, x + .26, H + .6, H + D * .42 + .75, -.9, -.4, '#6a687e', '#a8a4b8'); xue(s, x - .32, x + .32, H + D * .42 + .75, -.96, -.34, .14, .06)
    return s.done(name)


def qiang(name='qiang'):
    """院墙的一截，沿 x 宽 3：下面青砖、上面白灰，小瓦顶积着雪"""
    s = Cn(205, DG, 0); s.box(-1.5, 1.5, -.6, 1.95, -.15, .15, '#b8b4c8', '#e4e0ee', skip='lr'); zhuan(s, -1.5, 1.5, -.2, .62, .15, 4); s.M = RY(math.pi); zhuan(s, -1.5, 1.5, -.2, .62, .15, 5); s.M = Matrix(); s.box(-1.5, 1.5, 1.90, 2.02, -.24, .24, K1, K2, skip='lr')
    for e in (0, math.pi): s.M = RY(e); s.q((-1.5, 2.02, .40), (1.5, 2.02, .40), (1.5, 2.30, .05), (-1.5, 2.30, .05), DG['tile'], DG['tile2']); s.q((1.5, 2.00, .40), (-1.5, 2.00, .40), (-1.5, 2.02, .22), (1.5, 2.02, .22), '#3c4460', '#3c4460'); [cylz_(s, x, .40) for x in [-1.4 + k * .28 for k in range(11)]]
    s.M = Matrix(); o = box(3.02, .17, .62, SNW(), (0, 2.31, 0), r=.075, seg=3, cuts=3); [setattr(v, 'co', V((v.co.x, v.co.y - abs(v.co.z) * .55 + .03 * math.sin(v.co.x * 3.0) * (abs(v.co.x) < 1.45), v.co.z))) for v in o.data.vertices]; s.put(tint(o, lambda c: L('#ffffff'))); return s.done(name)
def cylz_(s, x, z): s.poly([(x + math.cos(a) * .055, 2.045 + math.sin(a) * .055, z + .004) for a in [k / 8 * TAU for k in range(8)]], '#8c98bc')


def men():
    """大门：一间门楼，两扇红门、两盏灯、一对抱鼓石。脸朝 +z"""
    s = Cn(206, DG, 0); W, D, H = 3.7, 2.6, 3.1; base(s, W, D, .42, .32, 0); [s.box(-1.0, 1.0, -.3, .42 - k * .15 - .02, D / 2 + .32 + k * .32, D / 2 + .64 + k * .32, '#9490a8', '#dcd8e8') for k in range(3)]
    for e in (-1, 1):
        s.box(e * W / 2 - (.75 if e > 0 else 0), e * W / 2 + (.75 if e < 0 else 0), .42, H + .1, -D / 2, D / 2, '#8c8a9c', '#b4b0c2', skip='d'); zhuan(s, *((-W / 2, -W / 2 + .75) if e < 0 else (W / 2 - .75, W / 2)), .42, H, D / 2, 70 + e); s.M = RY(e * math.pi / 2); zhuan(s, -D / 2, D / 2, .42, H, W / 2, 73 + e); s.M = RY(math.pi); zhuan(s, *((-W / 2, -W / 2 + .75) if e < 0 else (W / 2 - .75, W / 2)), .42, H, D / 2, 76 + e); s.M = Matrix()
        s.put(tint(lathe([(0, -.09), (.20, -.09), (.24, -.05), (.24, .05), (.20, .09), (0, .09)], MT(), 20, (0, 0, 0), (0, 0, 0)), lambda c: L('#dcd8e8'))).data.transform(T(e * .92, .92, D / 2 - .30) @ RZ(math.pi / 2)); s.box(e * .92 - .15, e * .92 + .15, .42, .72, D / 2 - .56, D / 2 - .04, '#8c8aa0', '#d4d0e0'); xue(s, e * .92 - .10, e * .92 + .10, 1.14, D / 2 - .40, D / 2 - .20, .06, .025); fang(s, e * .72, H - .02, D / 2 + .10, .17)
    s.leaf2(-.88, .88, .42, 2.55, D / 2 - .62, '#b83430'); s.box(-1.1, 1.1, 2.68, H + .05, D / 2 - .68, D / 2 - .56, DG['wood'], DG['wood2']); [s.box(x - .09, x + .09, 2.78, 2.96, D / 2 - .56, D / 2 - .44, '#e8b84c', '#ffe08c') for x in (-.6, -.2, .2, .6)]; s.box(-1.1, 1.1, .42, 2.7, -D / 2 + .5, -D / 2 + .56, '#7c3430', '#a84c44')
    s.box(-W / 2, W / 2, H - .14, H + .10, D / 2 - .10, D / 2 + .06, '#2c5c84', '#4c8cac'); s.gable(W, D, H + .1, 1.55, (.38, .60), .16); return s.done('men')


def ta():
    """白塔：方台、覆钵塔身、一圈圈相轮、铜伞盖和小塔刹。高 25"""
    s = Cn(207, DG, 1); W_ = lambda c: mix(L('#a4acd8'), L('#fffaf4'), min(1, max(0, .35 + c.y * .035 + .25 * (c.x < 0))))
    for w, a, b in ((13, 0, 1.6), (11.2, 1.6, 2.6), (9.8, 2.6, 3.4)): s.box(-w / 2, w / 2, a, b, -w / 2, w / 2, '#8c8cb0', '#e8e4f0'); xue(s, -w / 2 - .1, w / 2 + .1, b, w / 2 - .7, w / 2 + .1, .3, .1); xue(s, -w / 2 - .1, w / 2 + .1, b, -w / 2 - .1, -w / 2 + .7, .3, .1)
    s.put(tint(lathe([(4.4, 3.4), (4.5, 3.9), (4.1, 4.3), (3.9, 4.6), (4.3, 6.4), (4.7, 8.6), (4.6, 10.2), (3.9, 11.4), (2.4, 12.2), (1.7, 12.5), (1.7, 13.3), (1.5, 13.4)], MT(), 30), W_))
    for k in range(11): r = 1.40 - k * .085; y = 13.4 + k * .56; s.put(tint(lathe([(r * .82, y), (r, y + .10), (r, y + .36), (r * .82, y + .48)], MT(), 20), W_))
    s.put(tint(lathe([(.30, 19.5), (1.85, 19.7), (2.0, 19.95), (1.5, 20.25), (.5, 20.5), (.42, 21.2), (.60, 21.8), (.42, 22.4), (.16, 22.9), (.24, 23.3), (.10, 23.8), (0, 25)], MT(), 24), lambda c: mix(L('#a86c2c'), L('#ffd87c'), min(1, max(0, (c.y - 19.5) / 2.4))))); [tubes(s, [(math.cos(a) * 1.9, 19.8, math.sin(a) * 1.9), (math.cos(a) * 1.9, 19.2, math.sin(a) * 1.9)], .07, '#e0a84c', n=4, k=2) for a in [k / 14 * TAU for k in range(14)]]
    s.put(tint(lathe([(4.62, 9.0), (4.72, 9.1), (4.72, 9.5), (4.62, 9.6)], MT(), 30), lambda c: L('#e8b85c'))); s.rect(-.7, .7, 5.0, 7.4, 4.62, '#ff9c4c', '#ffe4a0', 'paper'); return s.done('ta')


def gulou():
    """鼓楼：红墙高台、三个券洞，上面两层飞檐，窗子都亮着。高 20"""
    s = Cn(208, dict(DG, wall='#b45048', tile='#3c5c5c', tile2='#6c9c94'), 1); H = 7.2
    for i in range(4): s.M = RY(i * math.pi / 2); w, d = (15, 9.6) if i % 2 == 0 else (9.6, 15); s.q((-w / 2 - .5, 0, d / 2 + .5), (w / 2 + .5, 0, d / 2 + .5), (w / 2, H, d / 2), (-w / 2, H, d / 2), '#8c3c40', '#d4685c')
    s.M = Matrix(); s.poly([(-7.5, H, 4.8), (7.5, H, 4.8), (7.5, H, -4.8), (-7.5, H, -4.8)], '#ffffff')
    for e in (0, math.pi):
        s.M = RY(e)
        for x, w, h in ((0, 1.5, 4.6), (-4.3, 1.1, 3.6), (4.3, 1.1, 3.6)): z = 5.32; s.poly([(x - w, 0, z), (x + w, 0, z), *[(x + math.cos(a) * w, h - w + math.sin(a) * w, z - (h - w + math.sin(a) * w) * .07 + .02) for a in [math.pi * k / 10 for k in range(11)]]], '#4c3048'); s.poly([(x - w * .8, 0, z + .02), (x + w * .8, 0, z + .02), *[(x + math.cos(a) * w * .8, h - w + math.sin(a) * w * .86, z - (h - w + math.sin(a) * w) * .07 + .05) for a in [math.pi * k / 10 for k in range(11)]]], '#ff9c54', 'paper')
    s.M = Matrix(); [s.box(a, b, H, H + .8, c, d, '#d4d0e4', '#f8f4ff') for a, b, c, d in ((-7.6, 7.6, 4.6, 4.85), (-7.6, 7.6, -4.85, -4.6), (-7.6, -7.35, -4.8, 4.8), (7.35, 7.6, -4.8, 4.8))]; W, D = 12.4, 6.8; s.M = T(0, H, 0); floor_(s, W, D, .2, 3.6, ('fan',) * 5, (1,), 'win', 1, 3); s.eave(W, D, 3.6, 1.0, 1.5, .5); floor_(s, W - 1.4, D - 1.4, 4.5, 6.3, ('win',) * 5, (1,), 'win', 1, 3); s.hip(W - 1.4, D - 1.4, 6.3, 3.4, 1.5, .8, .42, .9); return s.done('gulou')


PER = ((0, -.74), (.52, -.72), (.88, -.44), (1.0, .02), (.88, .42), (.52, .64), (0, .60))
def fruit(s, c, k, c0, c1, n=10):
    P, F, C, N = [], [], [], []; A, B = L(c0), L(c1)
    for j, (r, y) in enumerate(PER):
        for i in range(n):
            a = i / n * TAU; q = r * (1 + .055 * math.cos(a * 4)); d = V((math.cos(a) * q, y, math.sin(a) * q)); P.append(c + d * k); N.append(V((d.x, d.y * 1.35, d.z)).normalized() if r else V((0, 1 if y > 0 else -1, 0))); C.append(mix(A, B, .30 + .55 * max(0, math.sin(a + .6)) * r + .30 * max(0, y)))
    for j in range(len(PER) - 1):
        for i in range(n): u, v = j * n + i, j * n + (i + 1) % n; F.append((u, u + n, v + n, v))
    s.put(P, F, C, N, 'bark')


def shi(name='shi', lod=0):
    """柿子树：叶子落光了，黑黑的枝上积着雪，挂满红柿子"""
    s = Grow(209); R = s.R; tips = []; sg = ((9, 7, 5, 4, 3), (6, 4, 3, 3, 3))[lod]
    def grow(p, d, l, r, dep):
        n = (7, 6, 5, 4, 3)[dep] if not lod else (5, 4, 3, 3, 2)[dep]; j = V((R.uniform(-.14, .14), R.uniform(-.02, .10), R.uniform(-.14, .14))) * l; Q = s.limb([p, p + d * l * .5 + j, p + d * l], r, r * .64, '#3a3048', '#86748c', seg=sg[dep], n=n, knob=.14)
        if d.y < .93: s.limb([q + V((0, r * .62, 0)) for q in Q], r * .74, r * .50, '#dce2ff', '#ffffff', seg=(5, 4)[lod], n=n, knob=.10)
        if dep >= 2: tips.extend((q, r) for q in Q[1:])
        if dep == 4: return
        k0 = R.uniform(0, 6.28); m = (3, 3, 2, 2)[dep]
        for i in range(m): a = k0 + i / m * TAU + R.uniform(-.4, .4); x_ = d.orthogonal().normalized(); y_ = d.cross(x_); o = x_ * math.cos(a) + y_ * math.sin(a); d2 = (d * .62 + o * R.uniform(.55, .85) + UP * .14).normalized(); d2.y = max(-.12, d2.y); d2.normalize(); grow(Q[-1] if i else Q[max(1, len(Q) - 2)], d2, l * R.uniform(.62, .80), r * .60, dep + 1)
    grow(V((0, -.3, 0)), V((.08, 1, .04)).normalized(), 2.1, .24, 0); R.shuffle(tips); pts = []
    for q, r in tips:
        if len(pts) >= (74, 46)[lod]: break
        if any((q - w).length < .26 for w in pts): continue
        pts.append(q); k = R.uniform(.105, .135) * (1, 1.12)[lod]; c = q + V((R.uniform(-.05, .05), -r - k * .95, R.uniform(-.05, .05))); (s.blob(c, k, ('#ff7420', '#ff8c30', '#f86820')[len(pts) % 3], 1, .86) if lod else fruit(s, c, k * 1.04, ('#e84c10', '#f05c14', '#dc440c')[len(pts) % 3], ('#ff9430', '#ffa840', '#ff8428')[len(pts) % 3])); s.blob(c + V((0, k * .60, 0)), k * .74, '#ffffff', 1, .40)
        for i in range(4): a = i * math.pi / 2 + .5; s.leaf('long', c + V((0, k * .55, 0)), V((math.cos(a), -.25, math.sin(a))), UP, k * 1.1, '#5c6c4c', '#8c9c64', UP, 2.2)
    return s.done(name)


C9 = ((-.36, .40), (-.08, .54), (.22, .52), (.46, .34), (-.47, .03), (-.05, .12), (.33, .02), (-.27, -.27), (.09, -.32))      # 九朵梅花的花心，网页里照着这个点花瓣
def xh():
    """九九消寒图：木架子上一张大画，一枝老梅、九朵白梅，每朵九瓣（花瓣在网页里画）。下面一格搁着朱砂碟和毛笔。画心在 y=1.24"""
    s = Arch(210); W1, W2 = '#7c3430', '#c86454'; Y = 1.24
    for e in (-1, 1): s.box(e * .80 - .045, e * .80 + .045, 0, 2.20, -.045, .045, W1, W2); s.box(e * .80 - .05, e * .80 + .05, 0, .09, -.34, .34, W1, W2); tubes(s, [(e * .80, .42, 0), (e * .80, .10, .28)], .025, W1, n=5, k=2); tubes(s, [(e * .80, .42, 0), (e * .80, .10, -.28)], .025, W1, n=5, k=2); s.put(flat(ball(.062, MT(), (e * .80, 2.25, 0), seg=12), '#e8b84c'))
    s.box(-.80, .80, 2.06, 2.15, -.04, .04, W1, W2); s.box(-.80, .80, .34, .42, -.04, .04, W1, W2); s.box(-.755, .755, .42, 2.06, -.022, .0, '#8c4c40', '#b06c58'); s.box(-.72, .72, .45, 2.03, 0, .012, '#f0e2c4', '#fff8e6')
    for a, b, c, d in ((-.66, .66, .505, .515), (-.66, .66, 1.965, 1.975), (-.66, -.65, .505, 1.975), (.65, .66, .505, 1.975)): s.box(a, b, c, d, .012, .014, '#c84c40', '#c84c40', skip='blrtd')
    def zhi(P, r0, r1, z):      # 一笔墨枝
        Q = spline([V((x, y + Y, z)) for x, y in P], 16); m = len(Q)
        for i in range(m - 1):
            f = lambda j: (r0 + (r1 - r0) * j / (m - 1)) * (.85 + .3 * N0(j * .9, r0 * 50, 0)); n = lambda j: (lambda d: V((-d.y, d.x, 0)).normalized())(Q[min(j + 1, m - 1)] - Q[max(j - 1, 0)]); a, b = Q[i], Q[i + 1]; u, v = n(i) * f(i), n(i + 1) * f(i + 1); s.poly([tuple(a - u), tuple(a + u), tuple(b + v), tuple(b - v)][::-1], mix(L('#4c3844'), L('#8c7078'), N0(i * .8, r1 * 90, 3) * .7))
    zhi([(-.60, -.72), (-.42, -.44), (-.16, -.12), (.04, .22), (.32, .44), (.50, .66)], .038, .010, .016); zhi([(-.34, -.30), (-.48, -.06), (-.50, .24), (-.34, .56)], .018, .006, .017); zhi([(-.06, .02), (.14, -.02), (.38, .10), (.54, .28)], .016, .006, .018); zhi([(-.28, -.22), (-.06, -.36), (.20, -.34), (.34, -.24)], .015, .005, .019); zhi([(-.02, .16), (-.12, .36), (-.06, .62)], .012, .005, .017)
    s.box(.46, .58, .585, .705, .012, .015, '#d83c34', '#e85c4c'); s.box(-.60, .60, .38, .405, .0, .22, W1, W2); s.put(tint(lathe([(0, 0), (.055, .004), (.075, .022), (.068, .022), (0, .010)], MT(), 18, (.24, .405, .12)), lambda c: L('#f4f8ff') if c.y > .425 else L('#d83c34'))); s.poly([(.24 + math.cos(-a) * .058, .420, .12 + math.sin(-a) * .058) for a in [k / 14 * TAU for k in range(14)]], '#e8342c')
    tubes(s, [(-.16, .425, .15), (.10, .432, .11)], .010, '#c8a060', n=6, k=2); tubes(s, [(.10, .432, .11), (.165, .434, .10)], .014, '#5c2c30', n=6, k=3); s.put(tint(lathe([(0, 0), (.06, .003), (.066, .05), (.05, .055), (0, .035)], MT(), 14, (-.38, .405, .12)), lambda c: L('#6c98c4') if c.y < .44 else L('#f4f8ff'))); xue(s, -.86, .86, 2.15, -.05, .05, .07, .03); return s.done('xh')


def zhuo():
    """八仙桌：中间一只冒热气的铜火锅，三盘饺子、蘸碟、筷子。桌面 y=.76，边长 1.12"""
    s = Arch(211); W1, W2 = '#7c4438', '#d08c68'; [s.box(-.56, .56, .71, .76, -.56 + i * .224, -.56 + i * .224 + .218, dim(W1, .9), mix(L(W2), L('#e8ac84'), hs(i, 3))) for i in range(5)]; [s.box(x - .04, x + .04, 0, .71, z - .04, z + .04, dim(W1, .8), W2) for x in (-.48, .48) for z in (-.48, .48)]
    for a in range(4): s.M = RY(a * math.pi / 2); s.box(-.46, .46, .60, .70, .44, .50, W1, W2); s.box(-.46, .46, .16, .20, .46, .50, W1, W2)
    s.M = Matrix(); Y = .76; cu = lambda c: mix(L('#a8542c'), L('#ffc878'), min(1, max(0, .15 + (c.y - Y) * 2.0 + .18 * math.sin(math.atan2(c.x, c.z) * 3)))); s.put(tint(lathe([(.10, 0), (.17, .01), (.17, .03), (.09, .05), (.075, .11), (.17, .15), (.225, .21), (.23, .27), (.24, .275), (.225, .285), (.215, .27), (.205, .22), (.07, .20)], MT(), 32, (0, Y, 0)), cu)); s.put(tint(lathe([(.075, .18), (.065, .36), (.055, .44), (.045, .44), (.045, .40), (0, .40)], MT(), 20, (0, Y, 0)), cu)); s.poly([(math.cos(-a) * .046, Y + .435, math.sin(-a) * .046) for a in [k / 12 * TAU for k in range(12)]], '#ff9c44', 'paper')
    o = lathe([(.212, .255), (.066, .255)], MT(), 28, (0, Y, 0)); s.put(tint(o, lambda c: L('#f8e8d0'))); [s.put(flat(ball(1, MT(), (math.cos(k * GA_) * .14, Y + .262, math.sin(k * GA_) * .14), (.034, .016, .024), seg=7), ('#fff4e4', '#7cb45c', '#f0785c', '#a8d07c', '#c88c5c')[k % 5])) for k in range(20)]; [tubes(s, [(e * .232, Y + .22, -.04), (e * .275, Y + .23, -.03), (e * .275, Y + .23, .03), (e * .232, Y + .22, .04)], .010, '#c8743c', n=5, k=8) for e in (-1, 1)]
    for i, (x, z) in enumerate(((-.33, .26), (.34, .24), (.02, -.38))): s.put(tint(lathe([(0, .004), (.12, .006), (.155, .026), (.162, .026), (.12, 0)], MT(), 24, (x, Y, z)), lambda c: L('#6c98c4') if c.y > Y + .022 else L('#f8fcff'))); [dou(s, x + math.cos(k * GA_ + i) * .105 * math.sqrt(k / 7), Y + (.012 if k < 7 else .046), z + math.sin(k * GA_ + i) * .105 * math.sqrt(k / 7), k * 1.1 + i, .82) for k in range(9)]
    for x, z in ((-.40, -.12), (.42, -.10), (-.10, .42), (.14, .44)): s.put(tint(lathe([(.03, 0), (.05, .02), (.048, .02), (0, .008)], MT(), 14, (x, Y, z)), lambda c: L('#f4f8ff') if c.y > Y + .012 else L('#6c3438')))
    for x, z, r in ((-.47, .02, .1), (.50, .06, -.1), (.0, .50, 1.5)): [s.put(flat(tube([(x + math.cos(r) * e * .012 + math.sin(r) * d * .11, Y + .008, z + math.cos(r) * d * .11 - math.sin(r) * e * .012) for d in (-1, 1)], .0045, WD(), 4, 2), '#a8443c')) for e in (-1, 1)]
    return s.done('zhuo')


def deng():
    """长条凳：长 1.0，高 .45"""
    s = Arch(212); W1, W2 = '#7c4438', '#d8946c'; s.box(-.50, .50, .405, .45, -.13, .13, W1, W2); [tubes(s, [(x, .41, z), (x * 1.10, 0, z * 1.55)], .024, dim(W1, .9), n=5, k=2) for x in (-.40, .40) for z in (-.09, .09)]; [s.box(x - .012, x + .012, .17, .20, -.12, .12, W1, W2) for x in (-.43, .43)]; return s.done('deng')


def zao():
    """灶台：青砖砌的，一口大锅煮着饺子，旁边一摞蒸笼，灶膛里火光红红的，一堆劈柴"""
    s = Cn(213, DG, 0); s.box(-1.0, 1.0, 0, .86, -.46, .44, '#7c7a8e', '#a4a0b4', skip='d'); zhuan(s, -1.0, 1.0, 0, .82, .44, 4, .30, .13); [(setattr(s, 'M', RY(e * math.pi / 2)), zhuan(s, -.44, .46, 0, .82, 1.0, 6, .30, .13)) for e in (-1, 1)]; s.M = Matrix(); s.box(-1.05, 1.05, .82, .90, -.50, .50, '#a8a4b8', '#ece8f4')
    s.poly([(-.45 + math.cos(a) * .20, .22 + max(0, math.sin(a)) * .20 - (.14 if math.sin(a) < 0 else 0), .462) for a in [-.0 + k / 12 * math.pi for k in range(13)]] + [(-.65, .08, .462), (-.25, .08, .462)], '#4c2c38'); s.poly([(-.45 + math.cos(a) * .165, .21 + math.sin(a) * .165, .466) for a in [k / 12 * math.pi for k in range(13)]] + [(-.615, .10, .466), (-.285, .10, .466)], '#ff8c3c', 'paper')
    s.put(tint(lathe([(.42, .0), (.46, .10), (.47, .13), (.44, .13), (.41, .06)], MT(), 30, (-.45, .88, 0)), lambda c: mix(L('#3c3848'), L('#8c8498'), (c.y - .88) / .13))); s.poly([(-.45 + math.cos(-a) * .425, .965, math.sin(-a) * .425) for a in [k / 26 * TAU for k in range(26)]], '#fff0dc'); [dou(s, -.45 + math.cos(k * GA_) * .36 * math.sqrt((k + .5) / 15), .950, math.sin(k * GA_) * .36 * math.sqrt((k + .5) / 15), k * 1.4, 1.15) for k in range(15)]; tubes(s, [(-.20, .98, .18), (.02, 1.14, .30), (.18, 1.30, .38)], .014, '#c8a478', n=5, k=5)
    for k in range(4): s.put(tint(lathe([(.33, 0), (.34, .02), (.34, .13), (.33, .145), (.29, .145), (.29, .02), (0, .02)], MT(), 26, (.52, .90 + k * .14, 0)), lambda c, k=k: mix(L('#b07c48'), L('#f8dca4'), .3 + .7 * hs(int(c.y * 45), k))))
    s.put(tint(lathe([(.35, 0), (.34, .05), (.16, .12), (.035, .14), (.035, .19), (0, .19)], MT(), 26, (.52, 1.46, 0)), lambda c: mix(L('#a06c3c'), L('#f0cc90'), .5 + .5 * math.sin(math.hypot(c.x - .52, c.z) * 60))))
    for i in range(14): a = 1.28 + (i % 4) * .13 + (i // 4 % 2) * .06; y = .06 + (i // 4) * .11; s.put(tint(tube([(a, y, -.34 + .05 * hs(i, 1)), (a, y, .30 + .08 * hs(i, 2))], .058, WD(), 7, 2), lambda c, i=i: L('#f0cca0') if abs(c.z) > .27 else mix(L('#6c4840'), L('#a47c68'), hs(i, 4))))
    xue(s, 1.22, 1.78, .50, -.24, .22, .06, .028); s.box(-.98, -.78, .90, 2.3, -.44, -.24, '#7c7a8e', '#b4b0c2'); xue(s, -1.02, -.74, 2.3, -.48, -.20, .10, .045); return s.done('zao')


def cai():
    """冬天囤的大白菜：码得整整齐齐的一垛，盖着草帘子和雪"""
    s = Grow(214); b = Arch(214)
    for j, n in enumerate((6, 5, 4)):
        for i in range(n):
            for e in (0, 1): c = V(((i - (n - 1) / 2) * .235, .12 + j * .185, (e - .5) * .42)); s_ = 1 if e else -1; o = ball(1, MT(), tuple(c), (.108, .100, .215), seg=12); b.put(tint(o, lambda p, c=c, s_=s_: mix(L('#fffcf0'), mix(L('#8cc068'), L('#d8f0a0'), N0(p.x * 30, p.y * 30, 1)), ss(-.06, .12, (p.z - c.z) * s_)))); [s.leaf('long', c + V((math.cos(a) * .06, math.sin(a) * .05, s_ * .06)), V((math.cos(a) * .45, math.sin(a) * .4, s_ * 1.0)).normalized(), V((math.cos(a), math.sin(a), .2 * s_)).normalized(), .19, '#a8d880', '#ecfcc0', V((math.cos(a), math.sin(a) + .3, s_ * .5)).normalized(), 2.4) for a in [k / 5 * TAU + .4 * j for k in range(5)]]
    for k in range(13): x = -.60 + k * .10; b.box(x, x + .092, .61 - abs(k - 6) * .012, .635 - abs(k - 6) * .012, -.34, .30, '#a88c5c', mix(L('#d8b878'), L('#f4dca4'), hs(k, 1)))
    xue(b, -.56, .56, .62, -.30, .22, .12, .055); b.box(-.80, .80, 0, .03, -.48, .48, '#7c5c50', '#b08c74'); return join([b.done('b'), s.done('s')], 'cai')


def gang():
    """大水缸：结了冰，沿上落着雪，两枝枯荷"""
    s = Arch(215); s.put(tint(lathe([(.36, 0), (.42, .04), (.60, .36), (.64, .60), (.60, .70), (.66, .73), (.66, .78), (.58, .78), (.56, .66), (0, .66)], MT(), 34), lambda c: mix(L('#5c3438'), L('#b8785c'), min(1, max(0, .1 + c.y * .9 + .12 * math.sin(math.atan2(c.x, c.z) * 12) * (.3 < c.y < .5))))))
    s.poly([(math.cos(-a) * .565, .672, math.sin(-a) * .565) for a in [k / 28 * TAU for k in range(28)]], '#b4dcf8'); s.put(tint(tube([(math.cos(a) * .625, .80, math.sin(a) * .625) for a in [k / 22 * TAU for k in range(22)]], .058, SNW(), 7, 44, True), lambda c: L('#ffffff'))); s.put(tint(ball(1, SNW(), (.18, .66, -.12), (.30, .06, .24), seg=14), lambda c: L('#ffffff')))
    for x, z, h, r in ((-.12, .10, .62, .3), (.10, .18, .44, -.5)): tubes(s, [(x, .62, z), (x + r * .1, .66 + h * .6, z), (x + r * .5, .66 + h, z + .03), (x + r * .75, .66 + h * .80, z + .05)], .011, '#7c6054', n=5, k=9); s.put(tint(lathe([(0, .02), (.05, .0), (.055, .03), (.03, .06), (0, .06)], MT(), 12, (x + r * .75, .66 + h * .72, z + .05)), lambda c: mix(L('#6c5048'), L('#a88468'), (c.y - .9) * 3)))
    return s.done('gang')


PM = lambda: MATS_['paper']()
def _ice(y, h, a):      # 给网页里的冰面着色器用：红 = 这里透出多少灯光，蓝 = 冰有多白
    g = math.exp(-((y / h - .36) / .27) ** 2) * (.80 + .20 * math.sin(a * 3 + 1)) ; f = N0(math.cos(a) * 2.4, y * 9, math.sin(a) * 2.4); return V((min(1, g * (.72 + .5 * f)), 0, min(1, max(0, .15 + .9 * (y / h) ** 1.6 + .45 * (f - .5)))))


def bing():
    """冰灯：一只冰桶，冰里冻着红梅和松枝，里头一盏暖灯。高 .52"""
    s = Arch(216); h = .52; o = lathe([(0, 0), (.215, 0), (.235, .03), (.238, .10), (.236, .18), (.233, .26), (.229, .34), (.225, .42), (.221, .47), (.218, .50), (.205, h), (.178, h), (.166, .50), (.160, .40), (.152, .16), (0, .15)], PM(), 28)
    s.put(tint(o, lambda c: V((1, 0, 1)) if math.hypot(c.x, c.z) < .165 and c.y < .40 else V((.10, 0, 1)) if c.y > .455 else _ice(c.y, h, math.atan2(c.x, c.z))))
    return s.done('bing')


def bingh():
    """冻在冰灯里的红梅、松枝，和底下一圈雪"""
    s = Arch(216); g = Grow(216)
    for i in range(9):
        a = i * GA_; y = .12 + .30 * hs(i, 4); n = V((math.cos(a), 0, math.sin(a))); p = n * .238 + V((0, y, 0)); t = V((-math.sin(a), 0, math.cos(a)))
        for k in range(5): b = k / 5 * TAU + i; d = t * math.cos(b) + UP * math.sin(b); g.leaf('round' if 'round' in SHAPE else 'long', p, d, n, .050, '#f04860', '#ff90a0', n, 1.5)
        g.blob(p + n * .008, .010, '#ffe08c', 0, 1)
        for k in range(3): d = (t * (1 if k % 2 else -1) * R0_(i, k) + UP * (.5 - k * .4)).normalized(); g.leaf('long', p + d * .05, d, n, .085, '#2c8c6c', '#7cd0a0', n, 1.0)
    s.put(tint(tube([(math.cos(a) * .27, .012, math.sin(a) * .27) for a in [k / 18 * TAU for k in range(18)]], .055, SNW(), 6, 36, True), lambda c: L('#ffffff')))
    return join([s.done('b'), g.done('s')], 'bingh')
R0_ = lambda i, k: .6 + .5 * hs(i, k)


def bing2():
    """冰塔：三层小冰楼，每层八角，拱窗里亮着灯，檐角挂冰凌。高 1.75"""
    s = Arch(217); y = 0; ang = lambda k: (k + .5) / 8 * TAU
    ring = lambda r, y: [V((math.cos(ang(k)) * r, y, math.sin(ang(k)) * r)) for k in range(9)]
    def wall(r0, y0, r1, y1, c0, c1, m='ice'):
        A, B = ring(r0, y0), ring(r1, y1)
        for k in range(8): w = .90 + .16 * hs(k, int(y0 * 30)); s.q(tuple(A[k + 1]), tuple(A[k]), tuple(B[k]), tuple(B[k + 1]), dim(c0, w), dim(c1, w), *(() if m == 'ice' else (m,)))
    I0, I1, I2 = '#7cb8f0', '#b8e4ff', '#f0fbff'
    wall(.56, 0, .54, .16, I0, I1); wall(.54, .16, .44, .16, I2, I2); y = .16
    for t in range(3):
        r = .42 - t * .095; h = .40 - t * .05; wall(r, y, r * .96, y + h, I0, I1)
        for k in range(8):
            a = (k + 1) / 8 * TAU; n = V((math.cos(a), 0, math.sin(a))); u = V((-math.sin(a), 0, math.cos(a))); c = n * (r * .925 + .010); w = r * .20; hh = h * .62; P = [c - u * w + UP * (y + .05), c + u * w + UP * (y + .05), c + u * w + UP * (y + .05 + hh * .62)] + [c + u * w * math.cos(b) + UP * (y + .05 + hh * .62 + math.sin(b) * w) for b in [math.pi * j / 6 for j in range(1, 6)]] + [c - u * w + UP * (y + .05 + hh * .62)]; s.poly([tuple(p) for p in P][::-1], ('#ffc860', '#ff9cb8', '#ffe090')[(k + t) % 3], 'paper')
        y += h; e = r + .105; wall(r * .96, y - .01, e, y + .015, I0, I1); wall(e, y + .015, e - .01, y + .05, I1, I2); wall(e - .01, y + .05, r * .70, y + .15, I2, '#ffffff')
        for k in range(8): a = ang(k); q = V((math.cos(a) * e, y + .015, math.sin(a) * e)); L_ = .07 + .06 * hs(k, t); s.put(tint(lathe([(0, -L_), (.013, -.02), (.016, .01), (0, .012)], MT(), 5, tuple(q)), lambda c: L('#d8f4ff')))
        y += .11
    s.put(tint(lathe([(0, 0), (.10, 0), (.06, .05), (.085, .11), (.05, .17), (.02, .24), (0, .26)], PM(), 12, (0, y, 0)), lambda c: mix(L('#8cd0ff'), L('#fff0b8'), min(1, (c.y - y) * 5))))
    s.put(tint(tube([(math.cos(a) * .60, .02, math.sin(a) * .60) for a in [k / 20 * TAU for k in range(20)]], .09, SNW(), 6, 40, True), lambda c: L('#ffffff')))
    return s.done('bing2')


def xueren():
    """雪人：红围巾、红绒帽、胡萝卜鼻子，两根树枝胳膊戴着小手套。高 1.42，脸朝 +z"""
    s = Arch(218); W_ = lambda c: L('#ffffff')
    for y, r, q in ((.36, .42, .90), (.86, .305, .92), (1.19, .225, .95)): o = ball(1, SNW(), (0, y, 0), (r, r * q, r), seg=26); s.put(tint(o, lambda c: mix(L('#eef2ff'), L('#ffffff'), .5 + .5 * N0(c.x * 9, c.y * 9, c.z * 9))))
    s.put(tint(ball(1, SNW(), (0, .02, 0), (.56, .07, .54), seg=22), W_))
    for e in (-1, 1): s.put(flat(ball(1, MT(), (e * .082, 1.245, .196), (.026, .032, .018), seg=10), '#2c2438')); s.put(flat(ball(1, MT(), (e * .074, 1.257, .212), (.008, .009, .005), seg=6), '#ffffff')); s.put(flat(ball(1, MT(), (e * .135, 1.172, .176), (.036, .022, .012), seg=9), '#ffb0b4'))
    s.put(tint(cone_((0, 1.198, .20), (.02, 1.178, .44), .036), lambda c: mix(L('#ff7a28'), L('#ffa850'), .5 + .5 * math.sin(c.z * 90)))); tubes(s, [(math.sin(a) * .075, 1.135 - math.cos(a) * .028 + .012, .207 + .006 * math.cos(a)) for a in [-1.1 + k * .2444 for k in range(10)]], .007, '#4c2c3c', n=5, k=9)
    for y, z in ((1.00, .262), (.88, .304), (.76, .296)): s.put(flat(ball(1, MT(), (0, y, z), (.026, .026, .014), seg=9), '#c8343c'))
    n = 26; s.put(tint(tube([(math.cos(a) * .222, 1.035 + .012 * math.sin(a * 3), math.sin(a) * .222) for a in [k / n * TAU for k in range(n)]], .058, WD(), 8, n * 2, True), lambda c: mix(L('#b81c30'), L('#f0484c'), .5 + .5 * math.sin(math.atan2(c.x, c.z) * 26))))
    for x, a, l in ((.10, .16, .36), (.17, .34, .28)):
        for k in range(5): y0 = 1.02 - l * k / 5; y1 = y0 - l / 5; z0 = .245 + .055 * math.sin(k / 5 * 1.9); z1 = .245 + .055 * math.sin((k + 1) / 5 * 1.9); x0 = x + a * (1.02 - y0) * .5; x1 = x + a * (1.02 - y1) * .5; c = '#fff0dc' if k == 3 else '#d82c3c'; s.q((x0 - .045, y1, z1), (x0 + .045, y1, z1), (x0 + .045, y0, z0), (x0 - .045, y0, z0), c, c); s.q((x0 + .045, y1, z1 - .02), (x0 - .045, y1, z1 - .02), (x0 - .045, y0, z0 - .02), (x0 + .045, y0, z0 - .02), dim(c, .8), dim(c, .8))
    s.put(tint(lathe([(.236, 0), (.240, .03), (.225, .10), (.17, .19), (.08, .255), (0, .27)], WD(), 24, (0, 1.30, -.01)), lambda c: mix(L('#b81c30'), L('#f0484c'), .5 + .5 * math.sin(math.atan2(c.x, c.z) * 22)))); s.put(tint(tube([(math.cos(a) * .232, 1.315, math.sin(a) * .232 - .01) for a in [k / 20 * TAU for k in range(20)]], .040, SNW(), 7, 40, True), W_)); s.put(tint(ball(.066, SNW(), (0, 1.60, -.01), seg=12), W_))
    for e in (-1, 1): tubes(s, [(e * .27, .92, 0), (e * .46, 1.02, .03), (e * .60, 1.16, .05)], .016, '#5c3c3c', n=5, k=4); s.put(flat(ball(1, WD(), (e * .625, 1.195, .052), (.050, .062, .034), seg=11), '#d82c3c')); s.put(flat(ball(1, WD(), (e * .585, 1.200, .060), (.018, .030, .018), seg=8), '#d82c3c')); s.put(tint(tube([(e * .60 + math.cos(a) * .040, 1.150 + e * math.cos(a) * .014, .05 + math.sin(a) * .032) for a in [k / 10 * TAU for k in range(10)]], .014, SNW(), 5, 20, True), W_))
    return s.done('xueren')
def cone_(a, b, r):
    a, b = V(a), V(b); return lathe_dir(a, b, r)
def lathe_dir(a, b, r):
    d = (b - a); o = tube([tuple(a), tuple(a + d * .5), tuple(b)], r, MT(), 10, 6)
    for v in o.data.vertices: t = max(0, min(1, (v.co - a).dot(d) / d.length_squared)); c = a + d * t; v.co = c + (v.co - c) * (1 - t * .93)
    return o


def hong():
    """一盏大红灯笼，挂钩在 y=0"""
    s = Cn(219, DG, 0); s.lamp(0, 0, 0, .30); return s.done('hong')


def nan():
    """雪里的南天竹：一丛细杆，叶子半红半绿，一串串红果，顶上托着雪。高约 1"""
    s = Grow(220); R = s.R
    for i in range(9):
        a = i * GA_; r = .06 + .16 * math.sqrt(i / 9); h = R.uniform(.62, .92); p0 = V((math.cos(a) * r, 0, math.sin(a) * r)); tp = V((math.cos(a) * (r + .20), h, math.sin(a) * (r + .20))); Q = s.limb([p0, (p0 + tp) * .5 + V((0, .08, 0)), tp], .016, .008, '#6c4444', '#a87c6c', seg=4, n=4, knob=.05)
        for j in range(11):
            b = j * GA_ + i; el = R.uniform(-.25, .65); d = V((math.cos(b), el, math.sin(b))).normalized(); q = Q[-1] - V((0, R.uniform(0, h * .42), 0)); red = R.random() < .42
            for k in range(3): dd = (d + V((R.uniform(-.5, .5), R.uniform(-.25, .25), R.uniform(-.5, .5)))).normalized(); s.leaf('long', q + d * .05, dd, UP, R.uniform(.17, .25), *(('#a82c3c', '#f07060') if red else ('#2c6c5c', '#84b88c')), (d + UP * .8).normalized(), 1.5)
        if i % 3 != 2:
            c = Q[-1] + V((0, .05, 0)); d = V((math.cos(a) * .5, -.9, math.sin(a) * .5)).normalized()
            for k in range(17): b = k * GA_; w = .060 * math.sin((k + .5) / 17 * math.pi) + .016; s.blob(c + d * (k * .0125 - .02) + V((math.cos(b) * w, 0, math.sin(b) * w)), .019, ('#e8283c', '#ff4c48', '#c81c34')[k % 3], 0, 1)
        s.blob(Q[-1] + V((0, .085, 0)), R.uniform(.075, .115), '#ffffff', 1, .42)
    s.blob(V((0, .02, 0)), .40, '#ffffff', 2, .20); return s.done('nan')


def pali():
    """一架小雪橇：弯头的木滑杆，上面一筐橘子、一只红布包，长 1.2，头朝 +z"""
    s = Cn(221, DG, 0); W1, W2 = '#8c4c38', '#e0a070'
    for e in (-1, 1): tubes(s, [(e * .24, .045, -.58), (e * .24, .035, 0), (e * .24, .045, .46), (e * .24, .14, .62), (e * .24, .30, .64), (e * .24, .36, .54)], .022, '#c83c3c', n=7, k=18); [s.box(e * .24 - .016, e * .24 + .016, .05, .20, z - .022, z + .022, W1, W2) for z in (-.44, -.06, .32)]
    for i in range(5): x = -.26 + i * .108; s.box(x, x + .096, .20, .225, -.56, .44, W1, mix(L(W2), L('#f4c89c'), hs(i, 2)))
    tubes(s, [(-.24, .36, .54), (.24, .36, .54)], .015, W2, n=6, k=2); tubes(s, [(-.20, .36, .55), (-.10, .16, .86), (.06, .04, 1.05), (.22, .03, .95), (.18, .20, .72), (.20, .36, .55)], .009, '#f0dcb8', n=5, k=20)
    s.put(tint(lathe([(.14, 0), (.185, .06), (.20, .16), (.205, .18), (.185, .18), (.17, .10), (0, .09)], MT(), 24, (0, .225, -.26)), lambda c: mix(L('#a06c3c'), L('#f0c888'), .5 + .5 * math.sin(math.atan2(c.x, c.z + .26) * 18) * math.sin(c.y * 130))))
    for k in range(15): r = .145 * math.sqrt((k + .5) / 11) if k < 11 else .07; s.put(tint(ball(1, MT(), (math.cos(k * GA_) * r, .400 + (.0 if k < 11 else .066) + .02 * hs(k, 1), -.26 + math.sin(k * GA_) * r), (.050, .045, .050), seg=9), lambda c: mix(L('#f07818'), L('#ffb040'), .5 + .5 * N0(c.x * 30, c.y * 30, c.z * 30))))
    s.put(tint(ball(1, WD(), (0, .35, .16), (.20, .13, .17), seg=16), lambda c: mix(L('#b82438'), L('#f0545c'), .5 + .5 * N0(c.x * 12, c.y * 12, 3)))); [s.put(flat(ball(1, WD(), (e * .055, .505, .16), (.062, .038, .030), seg=9), '#ffcf70')) for e in (-1, 1)]; s.put(flat(ball(.026, WD(), (0, .495, .16), seg=8), '#f0a840'))
    xue(s, -.26, .26, .225, .30, .43, .035, .02); return s.done('pali')


def shizhuo():
    """院里的石桌石凳：桌面积着雪，上面蹲着三只雪兔子（叶子耳朵、红豆眼睛）"""
    s = Arch(222); g = Grow(222); st = lambda c: mix(L('#6c6884'), L('#d0ccdc'), min(1, max(0, .30 + .6 * N0(c.x * 9, c.y * 9, c.z * 9)))); s.put(tint(lathe([(.30, 0), (.32, .05), (.20, .12), (.16, .34), (.22, .58), (.30, .62), (0, .62)], MT(), 24), st)); s.put(tint(lathe([(0, .62), (.60, .62), (.64, .65), (.64, .72), (.61, .745), (0, .75)], MT(), 34), st)); s.put(tint(lathe([(.62, .742), (.60, .80), (.52, .845), (.30, .86), (0, .86)], SNW(), 34), lambda c: L('#ffffff')))
    for i in range(4): a = i / 4 * TAU + .5; c = (math.cos(a) * 1.02, 0, math.sin(a) * 1.02); s.put(tint(lathe([(.15, 0), (.20, .05), (.235, .20), (.21, .36), (.17, .41), (0, .41)], MT(), 20, c), st)); s.put(tint(lathe([(.18, .40), (.165, .45), (.11, .475), (0, .48)], SNW(), 18, c), lambda c: L('#ffffff')))
    for x, z, r, k in ((-.20, .08, .5, 1.0), (.17, .16, -.4, .82), (.06, -.22, 1.9, .70)):
        o = ball(1, SNW(), (x, .86 + .065 * k, z), (.10 * k, .085 * k, .135 * k), seg=16); o.data.transform(T(x, 0, z) @ RY(r) @ T(-x, 0, -z)); s.put(tint(o, lambda c: L('#ffffff'))); F = lambda X, Y, Z: V((x + X * math.cos(r) + Z * math.sin(r), .86 + Y, z - X * math.sin(r) + Z * math.cos(r)))
        for e in (-1, 1): g.blob(F(e * .055 * k, .085 * k, .108 * k), .013 * k, '#e02838', 1, 1); g.leaf('long', F(e * .030 * k, .135 * k, .035 * k), (F(e * .055, .10, -.10) - F(0, 0, 0)).normalized(), UP, .15 * k, '#2c7c54', '#8cc884', UP, 1.7)
    return join([s.done('b'), g.done('s')], 'shizhuo')


def dui():
    """扫起来的一堆雪，插着一把木锨，靠着一把大竹扫帚"""
    s = Arch(223); g = ball(1, SNW(), (0, .04, 0), (.80, .52, .62), seg=30)
    for v in g.data.vertices: v.co.y = max(-.02, v.co.y); k = .86 + .34 * N0(v.co.x * 2.6, v.co.y * 3 + 4, v.co.z * 2.6); v.co.x *= k; v.co.z *= k; v.co.y *= .8 + .4 * N0(v.co.x * 3 + 7, 2, v.co.z * 3)
    s.put(tint(g, lambda c: mix(L('#e4eaff'), L('#ffffff'), min(1, c.y * 3)))); tubes(s, [(.18, .30, .10), (.42, 1.30, .24)], .020, '#d09c68', n=7, k=2); s.M = T(.15, .16, .08) @ RZ(-.235) @ RX(.14); s.box(-.13, .13, -.10, .24, -.014, .014, '#b07848', '#e8b880'); s.M = Matrix()
    tubes(s, [(-.72, .52, .34), (-.42, 1.62, -.02)], .016, '#c8a060', n=6, k=2)
    for k in range(34): a = k * GA_; r = .15 * math.sqrt((k + .5) / 34); b = V((-.72, .54, .34)); s.put(tint(tube([tuple(b + V((math.cos(a) * .02, .06, math.sin(a) * .02))), tuple(b + V((-.10 + math.cos(a) * r, -.26, .10 + math.sin(a) * r))), tuple(b + V((-.17 + math.cos(a) * r * 1.5, -.53, .20 + math.sin(a) * r * 1.5)))], .0075, WD(), 4, 4), lambda c: mix(L('#8c6838'), L('#f0d088'), hs(int(c.x * 200), 3))))
    tubes(s, [(-.735 + math.cos(a) * .042, .50, .35 + math.sin(a) * .042) for a in [k / 8 * TAU for k in range(9)]], .012, '#a83c34', n=5, k=9); return s.done('dui')


ALL = dict(bing=bing, bingh=bingh, bing2=bing2, xueren=xueren, hong=hong, nan=nan, pali=pali, shizhuo=shizhuo, dui=dui, hulu=lambda: __import__('guo').hulu(), zheng=zheng, xiang=lambda: xiang('xiang', 0, 202), pu=lambda: xiang('pu', 1, 203), wu0=lambda: wu('wu0', 221, 7.2, 4.8, 3.1, ('win', 'fan', 'win')), wu1=lambda: wu('wu1', 222, 9.6, 5.0, 3.2, ('win', 'win', 'fan', 'win')), wu2=lambda: wu('wu2', 223, 5.6, 4.4, 5.2, ('twin', 'win'), 1, 0), qiang=qiang, men=men, ta=ta, gulou=gulou, shi=shi, shi2=lambda: shi('shi2', 1), xh=xh, zhuo=zhuo, deng=deng, zao=zao, cai=cai, gang=gang)
if __name__ == '__main__':
    O = sys.argv[1]; ONLY = sys.argv[2:]; bpy.ops.wm.read_factory_settings(use_empty=True); out = []
    for k, f in ALL.items():
        if ONLY and k not in ONLY: continue
        o = f(); o.name = k; out.append(o); print(f'{k:<12}{len(o.data.polygons):>7} 面')
    export(O, out)
