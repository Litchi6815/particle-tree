"""雪夜山城的房子：一层、两层带走廊、三层、吊脚楼、客栈、年货铺、五层高阁、牌坊、六角亭、风雨桥。名字后面带 2 的是远看的简化版。
用法：python3 tools/blender/shan.py /tmp/s.glb [只做这几件…]；灯笼位置写进 src/cnlamps.js"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cn import *
B = lambda s, *a, **k: s.box(*a, **k)


def base(s, W, D, h=.34, out=.35, steps=1.6):
    a, b = s.st['stone'], s.st['stone2']; s.box(-W / 2 - out, W / 2 + out, -.6, h, -D / 2 - out, D / 2 + out, dim(a, .8), b, skip='d')
    if steps: s.box(-steps / 2, steps / 2, -.4, h * .5, D / 2 + out, D / 2 + out + .34, a, b, skip='bd')
    if s.st['snow'] and s.lod == 0:      # 台基边上的雪
        for sx in (-1, 1): o = box(W / 2 - steps / 2 + out, .10, .26, MATS_['snow'](), (sx * (W / 4 + steps / 4 + out / 2), h + .03, D / 2 + out - .12), r=.045, cuts=1); s.put(tint(o, lambda c: L('#ffffff')))


def bay(s, x0, x1, y0, y1, z, kind, lit=1, pat=0):
    m = (x0 + x1) / 2; w = x1 - x0
    if kind == 'win': s.lattice(x0 + w * .16, x1 - w * .16, y0 + (y1 - y0) * .36, y1 - (y1 - y0) * .12, z, lit, pat)
    if kind == 'twin': [s.lattice(m + e * w * .22 - w * .16, m + e * w * .22 + w * .16, y0 + (y1 - y0) * .34, y1 - (y1 - y0) * .10, z, lit, pat) for e in (-1, 1)]
    if kind == 'door': s.leaf2(m - .72, m + .72, y0, y0 + (y1 - y0) * .82, z)
    if kind == 'fan': s.door(x0 + .12, x1 - .12, y0, y1 - .14, z, max(2, round(w / .52)), lit)


def floor_(s, W, D, y0, y1, bays, lit=(1, 1, 1), side='win', pat=0, nz=2, wall=True):
    """一层楼：柱、梁、白墙；bays 是正面每一间做什么"""
    s.body(W, D, y0, y1); n = len(bays); s.posts(W, D, y0, y1, n, nz); M0 = s.M
    for i, k in enumerate(bays): a, b = -W / 2 + W * i / n + .10, -W / 2 + W * (i + 1) / n - .10; bay(s, a, b, y0, y1 - .18, D / 2 - .02, k, lit[i % len(lit)], pat); s.lod == 0 and k in ('win', 'twin') and s.box(a, b, y0 + (y1 - y0) * .26, y0 + (y1 - y0) * .30, D / 2 - .05, D / 2 + .03, s.st['wood'], s.st['wood2'], skip='b')
    for ry, w, d in ((math.pi / 2, D, W), (-math.pi / 2, D, W), (math.pi, W, D)):
        s.M = M0 @ Matrix.Rotation(ry, 4, 'Y'); m = nz if ry != math.pi else max(1, n - 1)
        for i in range(m): a, b = -w / 2 + w * i / m + .1, -w / 2 + w * (i + 1) / m - .1; side and bay(s, a, b, y0, y1 - .18, d / 2 - .02, side, s.R.choice((1, 1, .3, 0)), pat)
    s.M = M0


def h1(lod=0, seed=1):
    s = Cn(seed, SHAN, lod); W, D, H = 7.0, 5.2, 2.9; base(s, W, D); y = .34; floor_(s, W, D, y, y + H, ['win', 'door', 'win'], (1, 1, 1)); s.gable(W, D, y + H, 2.0)
    for x in (-1.45, 1.45): s.lamp(x, y + H - .02, D / 2 + .50, .27)
    return s.done('h1' + ('2' if lod else ''))


def h2(lod=0, seed=2):
    s = Cn(seed, SHAN, lod); W, D = 7.8, 5.8; base(s, W, D); y = .34; floor_(s, W, D, y, y + 2.8, ['fan', 'door', 'fan'], (1, 1, 1), pat=1); y1 = y + 2.8; s.box(-W / 2 - .1, W / 2 + .1, y1, y1 + .16, -D / 2 - .1, D / 2 + 1.15, s.st['wood'], s.st['wood2']); y2 = y1 + .16
    for x in (-W / 2 + .1, -W / 6, W / 6, W / 2 - .1): s.box(x - .09, x + .09, y, y2 + 2.5, D / 2 + .98, D / 2 + 1.12, dim(s.st['wood'], .9), s.st['wood2'], skip='td')
    for i in range(3): a, b = [-W / 2 + .1, -W / 6, W / 6, W / 2 - .1][i:i + 2]; s.rail(a, b, y2, D / 2 + 1.05)
    floor_(s, W, D, y2, y2 + 2.5, ['twin', 'fan', 'twin'], (1, 1, 1)); M0 = s.M; s.M = M0 @ Matrix.Translation((0, 0, .55)); s.hip(W + .2, D + 1.1, y2 + 2.5, 2.3, gab=.45); s.M = M0
    for x in (-2.6, -1.0, 1.0, 2.6): s.lamp(x, y1 - .02, D / 2 + .86, .24)
    for x in (-1.3, 1.3): s.lamp(x, y2 + 2.44, D / 2 + 1.16, .24)
    return s.done('h2' + ('2' if lod else ''))


def h3(lod=0, seed=3):
    s = Cn(seed, SHAN, lod); W, D = 6.0, 5.4; base(s, W, D); y = .34
    for i, (h, b) in enumerate(((2.8, ['fan', 'fan']), (2.5, ['twin', 'twin']), (2.4, ['fan', 'fan']))):
        floor_(s, W - i * .35, D - i * .35, y, y + h, b, (1, 1 if i != 1 else .3), pat=i % 2); y += h
        if i < 2: s.eave(W - i * .35, D - i * .35, y - .05, .62, .80, .30, 'fblr'); y += .55
        for x in ((-1.9, 1.9) if i < 2 else (0,)): s.lamp(x, y - (.62 if i < 2 else .04), D / 2 + .62 - i * .17, .24)
    s.hip(W - .7, D - .7, y, 2.1, gab=.42); return s.done('h3' + ('2' if lod else ''))


def stilt(lod=0, seed=4):
    """吊脚楼：前半边悬空，粗木柱撑到下面的坡上；前面朝山下"""
    s = Cn(seed, SHAN, lod); W, D = 7.2, 5.6; C = s.st['wood']
    for i in range(4):
        x = -W / 2 + .15 + (W - .3) * i / 3
        for z, lo in ((D / 2 + .85, -7.0), (D / 2 - 1.6, -5.4), (-D / 2 + .9, -3.4)): s.box(x - .13, x + .13, lo, 0, z - .13, z + .13, dim(C, .7), C, skip='td'); s.lod == 0 and s.box(x - .24, x + .24, lo - .2, lo + .35, z - .24, z + .24, s.st['stone'], s.st['stone2'], skip='d')
        if lod == 0: p = tube([(x, -2.6, D / 2 - 1.6), (x, -.1, D / 2 + .8)], .08, MATS_['masonry'](), 6, 2); s.put(tint(p, lambda c: L(C)))
    for y in (-2.4, -4.6): s.box(-W / 2, W / 2, y - .09, y + .09, D / 2 + .76, D / 2 + .94, C, s.st['wood2'])
    s.box(-W / 2 - .1, W / 2 + .1, -.02, .20, -D / 2, D / 2 + 1.05, dim(C, .8), s.st['wood2']); y = .2
    for i in range(2):
        floor_(s, W, D, y, y + 2.5, ['fan', 'twin', 'fan'] if i == 0 else ['twin', 'fan', 'twin'], (1, 1, 1), pat=i)
        for j in range(3): a, b = -W / 2 + W * j / 3, -W / 2 + W * (j + 1) / 3; s.rail(a, b, y, D / 2 + .92)
        for x in (-W / 2 + .08, W / 2 - .08): s.box(x - .08, x + .08, y, y + 2.5, D / 2 + .84, D / 2 + 1.0, C, s.st['wood2'], skip='td')
        for x in (-2.4, 0, 2.4) if i == 0 else (-1.2, 1.2): s.lamp(x, y + 2.42, D / 2 + .84, .24)
        y += 2.5
        if i == 0: s.box(-W / 2 - .1, W / 2 + .1, y, y + .16, D / 2 - .1, D / 2 + 1.05, C, s.st['wood2']); y += .16
    M0 = s.M; s.M = M0 @ Matrix.Translation((0, 0, .45)); s.gable(W, D + .9, y, 2.1); s.M = M0; return s.done('stilt' + ('2' if lod else ''))


def inn(lod=0, seed=5):
    """客栈：三层大楼，整面花格门窗都亮着，两边各挂一长串灯笼"""
    s = Cn(seed, SHAN, lod); W, D = 11.4, 7.0; base(s, W, D, .45, .5, 3.0); y = .45
    for i, h in enumerate((3.1, 2.8, 2.6)):
        w, d = W - i * 1.0, D - i * .7; floor_(s, w, d, y, y + h, ['fan', 'fan', 'door' if i == 0 else 'fan', 'fan', 'fan'], (1,), pat=1 if i != 1 else 0, nz=3); 
        if i: s.rail(-w / 2 + .1, w / 2 - .1, y, d / 2 + .42, .6)
        y += h
        if i < 2: s.eave(w, d, y - .05, .80, 1.05, .42); y += .62
        for x in ([-4.2, -2.1, 2.1, 4.2] if i == 0 else [-3.2, 0, 3.2] if i == 1 else [-1.6, 1.6]): s.lamp(x, y - (.72 if i < 2 else .04), d / 2 + .80, .29)
    s.hip(W - 2, D - 1.4, y, 2.9, 1.1, .8, gab=.44)
    for x in (-W / 2 - .75, W / 2 + .75):
        for k in range(5): s.lamp(x, 7.0 - k * .82, D / 2 + .55, .25, k == 4)
        s.box(x - .05, x + .05, 7.0, 7.1, D / 2 - .3, D / 2 + .65, s.st['wood'], s.st['wood2']); s.box(x - .06, x + .06, 0, 7.3, D / 2 - .36, D / 2 - .24, dim(s.st['wood'], .8), s.st['wood'], skip='d')
    s.box(-1.5, 1.5, 3.95, 4.62, D / 2 + .98, D / 2 + 1.08, '#3a2a34', '#4a3440'); s.box(-1.58, 1.58, 3.87, 4.70, D / 2 + .94, D / 2 + 1.02, '#d89a3c', '#ffd880', skip='b'); return s.done('inn' + ('2' if lod else ''))


def shop(lod=0):
    """年货铺：前脸敞开，柜台上堆着干果和糖，梁上挂着腊肉、灯笼和红纸福字，红布遮阳"""
    s = Cn(6, SHAN, lod); W, D, H = 6.6, 4.8, 3.0; base(s, W, D, .30, .35, 0); y = .30; c = s.st['wall']; s.posts(W, D, y, y + H, 3, 2, .11); s.box(-W / 2 + .05, W / 2 - .05, y, y + H, -D / 2 + .05, -D / 2 + .16, dim(c, .8), c); [s.box(e * (W / 2 - .10) - .05, e * (W / 2 - .10) + .05, y, y + H, -D / 2, D / 2, dim(c, .8), c) for e in (-1, 1)]; s.rect(-W / 2, W / 2, y + H - .02, y + H, D / 2 - .1, '#4a3036')
    M0 = s.M; s.box(-W / 2 + .2, W / 2 - .2, y, y + .02, -D / 2, D / 2, '#8a5a48', '#b07a5c')
    for j in range(3):      # 后墙的货架
        yy = y + .55 + j * .72; s.box(-W / 2 + .3, W / 2 - .3, yy, yy + .06, -D / 2 + .2, -D / 2 + .75, s.st['wood2'], '#d8a07a')
        for i in range(13): x = -W / 2 + .55 + i * .46; h = .30 + .18 * s.R.random(); k = s.R.choice(['#d8402c', '#f0b040', '#f4e0c0', '#3f7c70', '#c85a70', '#4a6aa0', '#e87a3c']); s.box(x - .16, x + .16, yy + .06, yy + .06 + h, -D / 2 + .3, -D / 2 + .62, dim(k, .75), k); s.box(x - .10, x + .10, yy + .06 + h * .35, yy + .06 + h * .75, -D / 2 + .62, -D / 2 + .635, '#fff0d0', skip='b')
    s.box(-W / 2 + .45, W / 2 - 1.35, y, y + .92, D / 2 - .95, D / 2 - .25, s.st['wood'], s.st['wood2']); s.box(-W / 2 + .38, W / 2 - 1.28, y + .92, y + 1.0, D / 2 - 1.02, D / 2 - .18, '#c88a64', '#f0c098')
    for i in range(6):      # 柜台上的斗：花生、红枣、橘子、糖
        x = -W / 2 + .85 + i * .70; k = ['#e0a868', '#a83028', '#ff9a30', '#ff7a9a', '#7a4a30', '#f8e070'][i]; s.box(x - .30, x + .30, y + 1.0, y + 1.18, D / 2 - .92, D / 2 - .28, '#a87050', '#d09870'); r = s.R
        for a in range(22): px, pz = x + (r.random() - .5) * .5, D / 2 - .60 + (r.random() - .5) * .5; ph = y + 1.18 + .11 * (1 - 3.2 * ((px - x) ** 2 + (pz - D / 2 + .6) ** 2)); e = .052; s.box(px - e, px + e, ph - .02, ph + e * 1.3, pz - e, pz + e, dim(k, .8), dim(k, 1.1), skip='d')
    for i in range(8): x = -W / 2 + .7 + i * .62; k = ['#a83a30', '#c85040', '#8a3028'][i % 3]; s.box(x - .035, x + .035, y + H - .85, y + H - .18, .55, .68, k, dim(k, 1.25)); s.box(x + .14, x + .21, y + H - .70, y + H - .18, .57, .66, '#d88a50', '#f0b078')
    for i in range(9):      # 红布棚，一道一道
        x0, x1 = -W / 2 - .3 + (W + .6) * i / 9, -W / 2 - .3 + (W + .6) * (i + 1) / 9; k = '#d83a30' if i % 2 == 0 else '#fff0dc'; a, b = (y + H - .12, D / 2 + .05), (y + H - .72, D / 2 + 1.55); s.q((x0, b[0], b[1]), (x1, b[0], b[1]), (x1, a[0], a[1]), (x0, a[0], a[1]), k, dim(k, .92)); s.q((x0, a[0] - .03, a[1]), (x1, a[0] - .03, a[1]), (x1, b[0] - .03, b[1]), (x0, b[0] - .03, b[1]), dim(k, .55), dim(k, .7)); m = (x0 + x1) / 2; s.poly([(x0, b[0] - .26, b[1] + .01), (m, b[0] - .34, b[1] + .01), (x1, b[0] - .26, b[1] + .01), (x1, b[0], b[1]), (x0, b[0], b[1])], k); s.poly([(x0, b[0], b[1] - .01), (x1, b[0], b[1] - .01), (x1, b[0] - .26, b[1]), (m, b[0] - .34, b[1]), (x0, b[0] - .26, b[1])], dim(k, .7))
    for x in (-W / 2 + .1, W / 2 - .1): s.box(x - .05, x + .05, 0, y + H - .66, D / 2 + 1.42, D / 2 + 1.52, s.st['wood'], s.st['wood2'], skip='td')
    for x in (-2.5, -.85, .85, 2.5): s.lamp(x, y + H - .62, D / 2 + 1.30, .27)
    s.lamp(-1.2, y + H - .1, .2, .24); s.lamp(1.6, y + H - .1, .2, .24); s.gable(W, D, y + H, 1.9); return s.done('shop')


def tower(lod=1):
    """山顶的高阁：八角五层，层层飞檐，每个檐角一盏灯"""
    s = Cn(7, SHAN, lod); R = 6.4; y = 0; a, b = s.st['stone'], s.st['stone2']; s.put(tint(lathe([(R + 2.6, -3), (R + 2.4, 1.0), (R + 2.7, 1.1), (R + 2.7, 1.3), (R + 1.4, 1.35)], MATS_['masonry'](), 8, rot=(0, math.pi / 8, 0), smooth_angle=.2), lambda c: mix(L(a), L(b), (c.y + 1) / 2.4))); y = 1.3; M0 = s.M; C = s.st['wood']
    for i in range(5):
        r = R * (1 - .135 * i); h = 3.3 - .28 * i; t = math.tan(math.pi / 8) * r
        for k in range(8):
            s.M = M0 @ Matrix.Rotation(k * TAU / 8, 4, 'Y'); s.rect(-t, t, y, y + h, r, dim(s.st['wall'], .8), s.st['wall']); s.door(-t + .22, t - .22, y + .1, y + h - .45, r + .03, 4, 1, C); s.box(-t - .10, -t + .12, y, y + h, r - .1, r + .12, dim('#a83228', .8), '#c84a34', skip='td'); s.box(-t, t, y + h - .32, y + h, r - .05, r + .14, C, s.st['wood2'])
            if i: tr = math.tan(math.pi / 8) * (r + .62); s.rail(-tr, tr, y - .02, r + .62, .62, '#b84a38')
        s.M = M0; y += h; hh, out = (1.05, 1.75) if i < 4 else (3.8, 1.8)
        if i < 4: s.ngon(8, r, y - .10, hh, out, .62, inner=R * (1 - .135 * (i + 1)) + .02); 
        else: s.ngon(8, r, y - .10, hh, out, .75)
        for k in range(8): q = (k + .5) * TAU / 8; e = (r + out) / math.cos(math.pi / 8) - .1; s.M = M0 @ Matrix.Translation((math.sin(q) * e, 0, math.cos(q) * e)); s.lamp(0, y + .28, 0, .34, False)
        s.M = M0; y += hh * .80 if i < 4 else 0
    return s.done('tower')


def gate(lod=0):
    """牌坊：三间四柱，三重小屋顶，正中一块匾（字在网页里写）"""
    s = Cn(8, SHAN, lod); C = '#a83a30'; g = '#e8b04c'; X = (-4.6, -1.9, 1.9, 4.6); H = (4.6, 6.0, 6.0, 4.6)
    for x, h in zip(X, H): s.box(x - .42, x + .42, 0, .85, -.62, .62, s.st['stone'], s.st['stone2'], skip='d'); s.box(x - .34, x + .34, .85, .98, -.54, .54, s.st['stone2']); s.put(tint(cyl(.24, .26, h - .95, MATS_['masonry'](), 16, (x, .95 + (h - .95) / 2, 0)), lambda c: mix(L('#7c2424'), L('#c84a38'), c.y / 6)))
    for a, b, y in ((-4.6, -1.9, 3.5), (1.9, 4.6, 3.5), (-1.9, 1.9, 4.6)):
        s.box(a, b, y, y + .42, -.16, .16, C, '#d85a44'); s.box(a + .3, b - .3, y + .08, y + .34, .16, .20, '#2f6a78', '#4a9a9c'); s.box(a + .3, b - .3, y + .08, y + .34, -.20, -.16, '#2f6a78', '#4a9a9c'); s.box(a, b, y + .95, y + 1.25, -.14, .14, C, '#d85a44'); n = round((b - a) / .36)
        for i in range(n): x = a + (i + .5) * (b - a) / n; s.box(x - .09, x + .09, y + .44, y + .93, -.10, .10, '#3a7a78' if i % 2 else g, '#6ab0a0' if i % 2 else '#ffe08c')
        for e in (-1, 1): s.poly([(a if e < 0 else b, y - .02, .1), ((a if e < 0 else b) - e * .7, y - .02, .1), (a if e < 0 else b, y - .65, .1)][::-e], g); s.poly([(a if e < 0 else b, y - .02, -.1), ((a if e < 0 else b) - e * .7, y - .02, -.1), (a if e < 0 else b, y - .65, -.1)][::e], g)
    s.box(-1.25, 1.25, 5.92, 6.86, -.16, .16, '#7c2424', '#a83228'); s.box(-1.38, 1.38, 5.80, 6.98, -.10, .10, g, '#ffe08c'); s.box(-1.9, 1.9, 6.95, 7.15, -.16, .16, C, '#d85a44')
    M0 = s.M
    for x, y, w, h in ((-3.25, 4.75, 2.9, .95), (3.25, 4.75, 2.9, .95), (0, 7.15, 4.2, 1.25)): s.M = M0 @ Matrix.Translation((x, 0, 0)); s.hip(w, .7, y, h, .62, .55, ridge=.72)
    s.M = M0
    for x in (-3.25, 3.25): s.lamp(x, 3.5, 0, .36)
    for x in (-1.0, 1.0): s.lamp(x, 4.6, 0, .42)
    return s.done('gate')


def pav(lod=0):
    """六角亭"""
    s = Cn(9, SHAN, lod); R = 1.9; a, b = s.st['stone'], s.st['stone2']; s.put(tint(lathe([(2.5, -.5), (2.5, .28), (2.56, .32), (2.56, .42), (0, .42)], MATS_['masonry'](), 6, rot=(0, math.pi / 6, 0), smooth_angle=.2), lambda c: mix(L(a), L(b), c.y / .4))); y = .42; M0 = s.M; t = math.tan(math.pi / 6) * R
    for k in range(6):
        q = (k + .5) * TAU / 6; e = R / math.cos(math.pi / 6); s.put(tint(cyl(.10, .11, 2.6, MATS_['masonry'](), 12, (math.sin(q) * e, y + 1.3, math.cos(q) * e)), lambda c: mix(L('#8a2c28'), L('#c84a38'), c.y / 3))); s.M = M0 @ Matrix.Rotation(k * TAU / 6, 4, 'Y'); s.box(-t, t, y + 2.30, y + 2.6, R - .07, R + .07, s.st['wood'], s.st['wood2']); [s.box(-t + .1 + i * (2 * t - .2) / 9 - .012, -t + .1 + i * (2 * t - .2) / 9 + .012, y + 2.02, y + 2.30, R - .012, R + .012, s.st['wood2']) for i in range(10)]; s.box(-t, t, y + 2.0, y + 2.04, R - .02, R + .02, s.st['wood2'])
        if k: s.rail(-t + .1, t - .1, y, R, .5, '#b84a38'); s.box(-t + .1, t - .1, y + .36, y + .42, R - .42, R - .05, s.st['wood2'], '#d8a07a')
        s.M = M0
    s.ngon(6, R, y + 2.6, 1.7, .85, .7); s.lamp(0, y + 2.6, 0, .34); [s.lamp(math.sin((k + .5) * TAU / 6) * 3.1, y + 2.75, math.cos((k + .5) * TAU / 6) * 3.1, .20) for k in range(6)]; return s.done('pav')


def lbridge(lod=0):
    """风雨桥：石墩、长廊、三座桥亭。长 30，桥面在 y=0，墩子往下 9"""
    s = Cn(10, SHAN, 1); a, b = s.st['stone'], s.st['stone2']; LEN = 30; C = s.st['wood']; M0 = s.M
    for x in (-10, 0, 10):
        s.poly([(x - 1.1, -9, 2.4), (x, -9, 3.8), (x, -1.4, 3.4), (x - 1.0, -1.4, 2.2)], a); s.poly([(x, -9, 3.8), (x + 1.1, -9, 2.4), (x + 1.0, -1.4, 2.2), (x, -1.4, 3.4)], b); s.poly([(x + 1.1, -9, -2.4), (x, -9, -3.8), (x, -1.4, -3.4), (x + 1.0, -1.4, -2.2)], a); s.poly([(x, -9, -3.8), (x - 1.1, -9, -2.4), (x - 1.0, -1.4, -2.2), (x, -1.4, -3.4)], b); s.poly([(x - 1.1, -9, -2.4), (x - 1.1, -9, 2.4), (x - 1.0, -1.4, 2.2), (x - 1.0, -1.4, -2.2)], a); s.poly([(x + 1.1, -9, 2.4), (x + 1.1, -9, -2.4), (x + 1.0, -1.4, -2.2), (x + 1.0, -1.4, 2.2)], b); s.box(x - 1.3, x + 1.3, -1.4, -1.0, -3.4, 3.4, a, b)
        for k in range(3): w = 2.2 + k * 1.3; s.box(x - w, x + w, -1.0 + k * .28, -.76 + k * .28, -2.0, 2.0, dim(C, .8), C)
    s.box(-LEN / 2, LEN / 2, -.18, 0, -2.0, 2.0, C, s.st['wood2']); n = 18
    for i in range(n + 1):
        x = -LEN / 2 + LEN * i / n
        for z in (-1.8, 1.8): s.box(x - .09, x + .09, 0, 2.5, z - .09, z + .09, dim(C, .8), C, skip='td')
    for e in (0, math.pi):
        s.M = M0 @ Matrix.Rotation(e, 4, 'Y'); s.rail(-LEN / 2, LEN / 2, 0, 1.8, .75, '#b0523e'); s.box(-LEN / 2, LEN / 2, 2.3, 2.5, 1.68, 1.92, C, s.st['wood2']); s.box(-LEN / 2, LEN / 2, -.75, -.18, 1.95, 2.05, dim(C, .75), C, skip='b')
    s.M = M0; s.gable(LEN, 3.6, 2.5, 1.25, (.4, .65), .1)
    for x, k in ((-10, 1), (0, 1.35), (10, 1)):
        s.M = M0 @ Matrix.Translation((x, 0, 0)); s.box(-1.9 * k, 1.9 * k, 3.0, 4.6, -1.7 * k, 1.7 * k, dim(s.st['wall'], .8), s.st['wall']); [s.lattice(-1.5 * k + i * k, -.7 * k + i * k, 3.75, 4.4, z, 1) for i in range(3) for z in (1.7 * k + .02,)]; s.hip(3.8 * k, 3.4 * k, 4.6, 1.8 * k, .8, .6)
    s.M = M0
    for i in range(9): x = -13.4 + i * 3.35; s.lamp(x, 2.32, 2.1, .30); s.lamp(x, 2.32, -2.1, .30)
    return s.done('lbridge')


ALL = dict(h1=h1, h2=h2, h3=h3, stilt=stilt, inn=inn, shop=shop, tower=tower, gate=gate, pav=pav, lbridge=lbridge, h12=lambda: h1(1), h22=lambda: h2(1), h32=lambda: h3(1), stilt2=lambda: stilt(1), inn2=lambda: inn(1))


def spots():
    """灯笼的位置合进 src/cnlamps.js"""
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../src/cnlamps.js'); old = {}
    if os.path.exists(p): t = open(p).read(); old = json.loads(t[t.index('{'):t.rindex('}') + 1])
    old.update(LAMP); open(p, 'w').write('// 自动生成（tools/blender/shan.py、shui.py）：每种中式房子上灯笼的位置 [x, y, z, 半径]，放光晕用\nexport const CNLAMP = ' + json.dumps(old, separators=(',', ':')) + ';\n')
if __name__ == '__main__':
    reset(); out, only = sys.argv[1], sys.argv[2:]; export(out, [f() for n, f in ALL.items() if not only or n in only]); spots()
