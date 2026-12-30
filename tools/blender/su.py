"""姑苏水乡的房子和桥：枕河楼、马头墙人家、观音兜小楼、听雨茶馆、廊棚、月洞门花墙、漏窗墙、石拱桥、平桥、驳岸、河埠头、北寺塔。名字后面带 2 的是远看的简化版。
用法：python3 tools/blender/su.py /tmp/su.glb [只做这几件…]；灯笼位置写进 src/cnlamps.js"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cn import *
from shan import base, bay, floor_, spots
J = dict(JIANG, wood='#8e5a48', wood2='#c89070', door='#a4644c', stone='#7f8a98', stone2='#c4ccd0', tile='#28344c', tile2='#56668a', rim='#93a4ba')
m_ = lambda: MATS_['masonry']()
hs = lambda *a: (math.sin(sum(v * k for v, k in zip(a, (12.9898, 78.233, 37.719)))) * 43758.5453) % 1      # 固定的随机数


def courses(s, x0, x1, y0, y1, z, bw=.95, bh=.36, seed=0, a=None, b=None, back=.2):
    """条石墙：一皮一皮错开，进出、深浅各不相同"""
    a, b = a or s.st['stone'], b or s.st['stone2']; n = max(1, round((y1 - y0) / bh)); s.rect(x0, x1, y0, y1, z - .03, dim(a, .42))
    for j in range(n):
        ya, yb = y0 + (y1 - y0) * j / n, y0 + (y1 - y0) * (j + 1) / n; x = x0 - bw * hs(j, seed); k = 0
        while x < x1:
            w = bw * (.72 + .66 * hs(j, k, seed + 1)); xa, xb = max(x0, x), min(x1, x + w); x += w; k += 1
            if xb - xa < .07: continue
            t = mix(L(a), L(b), .1 + .8 * hs(j, k, seed + 2)); g = .78 + .30 * hs(k, j, seed + 3); e = .035 * hs(j, k, seed + 4); s.box(xa + .014, xb - .014, ya + .014, yb - .014, z - back, z + e, dim(t, g * .84), dim(t, g), skip='bd')


def foot_(s, W, D, y=.14, deep=-2.6, front=True):
    """房子的石脚：临水一面一直砌到水下"""
    a, b = s.st['stone'], s.st['stone2']; s.box(-W / 2 - .12, W / 2 + .12, deep, y, -D / 2 - .12, D / 2 + .06, dim(a, .7), b, skip='d')
    if s.lod == 0 and front: courses(s, -W / 2 - .12, W / 2 + .12, deep, y - .16, D / 2 + .12); s.box(-W / 2 - .20, W / 2 + .20, y - .16, y + .02, D / 2 - .2, D / 2 + .20, b, dim(b, 1.12), skip='b')


def eyebrow(s, x0, x1, y, z, out=.34, h=.26):
    """窗和门上面的一小截瓦檐"""
    n = max(2, round((x1 - x0) / .2)); a, b = s.st['tile'], s.st['tile2']; s.q((x0 - .08, y, z + out), (x1 + .08, y, z + out), (x1 + .08, y + h, z), (x0 - .08, y + h, z), dim(a, .8), a); s.q((x0 - .08, y - .05, z), (x1 + .08, y - .05, z), (x1 + .08, y - .05, z + out), (x0 - .08, y - .05, z + out), s.st['wood'], s.st['wood2']); s.box(x0 - .08, x1 + .08, y - .05, y, z + out - .02, z + out, s.st['wood2'], s.st['rim'], skip='b')
    if s.lod == 0:
        for i in range(n): x = x0 + (x1 - x0) * (i + .5) / n; r = .055; [s.q((x + d0, y + e0, z + out + .01), (x + d1, y + e1, z + out + .01), (x + d1, y + h + e1, z), (x + d0, y + h + e0, z), dim(b, .75 + e0 * 3), dim(b, .8 + e1 * 3)) for (d0, e0), (d1, e1) in (((-r, 0), (-r * .5, .07)), ((-r * .5, .07), (r * .5, .07)), ((r * .5, .07), (r, 0)))]; s.poly([(x + math.cos(t) * r, y + .03 + math.sin(t) * r, z + out + .025) for t in [e / 6 * TAU for e in range(6)]], s.st['rim'])
    s.box(x0 - .12, x1 + .12, y + h - .01, y + h + .09, z, z + .10, a, s.st['rim'], skip='b')
    for e in (0, 1): X = (x0 - .08, x1 + .08)[e]; q = [(X, y - .05, z), (X, y - .05, z + out), (X, y, z + out), (X, y + h, z)]; s.poly(q if not e else q[::-1], s.st['wood2'])


def swin(s, x0, x1, y0, y1, z, lit=1, kind=0, eb=True):
    """白墙上的木格窗：石窗台、瓦窗檐"""
    s.lattice(x0, x1, y0, y1, z + .02, lit, kind); s.box(x0 - .12, x1 + .12, y0 - .14, y0 - .05, z - .02, z + .12, s.st['stone'], s.st['stone2'], skip='b')
    if eb: eyebrow(s, x0 - .06, x1 + .06, y1 + .10, z)


def stain(s, x0, x1, y0, y1, z, seed=0):
    """粉墙上淡淡的水渍：贴着墙的几块浅灰"""
    if s.lod: return
    for i in range(round((x1 - x0) * .9)): x = x0 + (x1 - x0) * hs(i, seed); w = .15 + .4 * hs(i, seed, 2); h = .3 + 1.0 * hs(i, seed, 3); s.q((max(x0, x - w), y0, z), (min(x1, x + w), y0, z), (min(x1, x + w * .7), y0 + h, z), (max(x0, x - w * .8), y0 + h, z), dim(s.st['wall'], .70 + .1 * hs(i, 9)), s.st['wall'])


def sides(s, W, D, y0, y1, seed=0, z0=0):
    """两侧白墙上零星的小窗"""
    M0 = s.M
    for ry in (math.pi / 2, -math.pi / 2):
        s.M = M0 @ Matrix.Rotation(ry, 4, 'Y')
        for i in range(2): x = (-.24 + .48 * i) * D + (hs(i, ry, seed) - .5) * .5; hs(i, ry, seed + 4) > .3 and swin(s, x - .36, x + .36, y0 + 1.0, y0 + 1.95, W / 2 - .04, 1 if hs(ry, i, seed) > .45 else .3, 1)
        stain(s, -D / 2 + .1, D / 2 - .1, y0, y1, W / 2 - .035, seed + ry)
    s.M = M0


def s1(lod=0, seed=11):
    """枕河楼：石脚立在水里，楼上木头的一层挑出来，一排花格窗；右边水门下去几级石阶"""
    s = Cn(seed, J, lod); W, D = 6.8, 5.6; C, C2 = J['wood'], J['wood2']; foot_(s, W, D); y = .14; H = 2.55; s.body(W, D, y, y + H); stain(s, -W / 2 + .1, W / 2 - .1, y, y + H, D / 2 - .04, 3)
    for a, b, l in ((-2.9, -1.9, 1), (-1.55, -.55, 1), (-.20, .80, .3)): s.lattice(a, b, y + .95, y + 2.1, D / 2 - .02, l, 1); s.box(a - .1, b + .1, y + .80, y + .90, D / 2 - .06, D / 2 + .10, J['stone'], J['stone2'], skip='b')
    s.leaf2(1.55, 2.75, y, y + 2.05, D / 2 + .0, '#7a4a40')
    if lod == 0:      # 水门外的小码头：一块平台，顺着墙往左下去六级
        s.box(1.25, 3.2, -2.6, .06, D / 2, D / 2 + 1.15, dim(J['stone'], .8), J['stone2'], skip='bd'); [s.box(1.25 - (i + 1) * .34, 1.25 - i * .34, -2.6, -.10 - i * .20, D / 2, D / 2 + 1.05, dim(J['stone'], .8), dim(J['stone2'], .96 - .03 * i), skip='bd') for i in range(8)]
    y1 = y + H; F = .62; M0 = s.M; s.box(-W / 2 - .14, W / 2 + .14, y1, y1 + .17, -D / 2, D / 2 + F + .06, C, C2); y2 = y1 + .17
    for i in range(5): x = -W / 2 + .12 + (W - .24) * i / 4; s.box(x - .09, x + .09, y1 - .16, y1, D / 2 - .1, D / 2 + F, dim(C, .8), C); lod == 0 and s.poly([(x - .05, y1 - .16, D / 2 + F - .06), (x + .05, y1 - .16, D / 2 + F - .06), (x + .05, y1 - .75, D / 2), (x - .05, y1 - .75, D / 2)], dim(C, .9))
    s.M = M0 @ Matrix.Translation((0, 0, F / 2)); Dn = D + F; H2 = 2.35; s.body(W, Dn, y2, y2 + H2); s.posts(W, Dn, y2, y2 + H2, 4, 2, .085)
    for i in range(4):
        a, b = -W / 2 + W * i / 4 + .09, -W / 2 + W * (i + 1) / 4 - .09; z = Dn / 2 - .02; s.box(a, b, y2, y2 + .72, z - .02, z + .04, C, C2, skip='b'); w = (b - a) / 2
        if lod == 0: [s.box(a + k * w + .07, a + k * w + w - .07, y2 + .12, y2 + .60, z + .04, z + .065, C2, dim(C2, 1.25), skip='b') for k in range(2)]
        for k in range(2 if lod == 0 else 1): s.lattice(a + k * w + .03, a + (k * w + w if lod == 0 else 2 * w) - .03, y2 + .78, y2 + H2 - .22, z, 1 if (i + k) % 5 else .3, k % 2)
    s.box(-W / 2 - .05, W / 2 + .05, y2 + .70, y2 + .78, Dn / 2 - .02, Dn / 2 + .12, C2, dim(C2, 1.3), skip='b'); sides(s, W, Dn, y2 - .3, y2 + H2, 2); s.gable(W, Dn, y2 + H2, 1.95, (.32, .72), .16); s.M = M0
    for x in (-2.55, -.85, .85, 2.55): s.lamp(x, y1 - .02, D / 2 + F - .12, .20)
    return s.done('s1' + ('2' if lod else ''))


def s2(lod=0, seed=12):
    """马头墙人家：两头白墙一级级高出屋面，底下一排木板门开着，楼上三扇花格窗"""
    s = Cn(seed, J, lod); W, D = 7.8, 6.2; foot_(s, W, D, .22); y = .22; H = 2.75; Wi = W - .34; s.body(W, D, y, y + H + .1); C, C2 = J['wood'], J['wood2']
    s.box(-Wi / 2, Wi / 2, y + H - .26, y + H, D / 2 - .1, D / 2 + .08, C, C2); n = 4
    for i in range(n + 1): x = -Wi / 2 + .12 + (Wi - .24) * i / n; s.box(x - .09, x + .09, y, y + H, D / 2 - .1, D / 2 + .08, dim(C, .85), C, skip='td')
    for i in range(n): a, b = -Wi / 2 + .12 + (Wi - .24) * i / n + .10, -Wi / 2 + .12 + (Wi - .24) * (i + 1) / n - .10; s.leaf2(a + .10, b - .10, y, y + 2.15, D / 2 - .02, '#6a3f38') if i == 1 else s.door(a, b, y, y + H - .30, D / 2 - .02, 3 if lod == 0 else 2, 1 if i != 3 else .3)
    s.eave(W - .3, D, y + H - .02, .46, .85, .10, 'f') ; y1 = y + H + .46; H2 = 2.3; s.body(W, D, y + H, y1 + H2); stain(s, -W / 2 + .2, W / 2 - .2, y1, y1 + H2, D / 2 - .035, 7)
    for i, x in enumerate((-2.3, 0, 2.3)): swin(s, x - .62, x + .62, y1 + .55, y1 + 1.80, D / 2 - .04, 1 if i != 2 else .3, i % 2, lod == 0)
    sides(s, W + .30, D, y1 - .6, y1 + H2, 5); s.gable(Wi, D, y1 + H2, 1.85, (.02, .62), .02)
    for x in (-W / 2, W / 2): s.horse(x, D - .5, y1 + H2, 1.80, 2, .30)
    for x in (-2.75, -.95, .95, 2.75): s.lamp(x, y + H - .06, D / 2 + .62, .22)
    return s.done('s2' + ('2' if lod else ''))


def s4(lod=0, seed=14):
    """观音兜小楼：山墙朝外，顶上一道圆圆的弧"""
    s = Cn(seed, J, lod); W, D, H = 5.6, 7.4, 5.0; foot_(s, W, D); y = .14; s.body(W, D, y, y + H); M0 = s.M; s.M = M0 @ Matrix.Rotation(math.pi / 2, 4, 'Y'); s.gable(D - .3, W, y + H, 1.75, (.02, .55), .06); s.M = M0; n = 28 if lod == 0 else 12; X = W / 2 + .26
    top = lambda x: y + H + .10 + 2.42 * (1 / (1 + (abs(x) / (W * .235)) ** 3.4)) ** .9 + .16 * (abs(x) / X) ** 6
    for sz in (-1, 1):
        z0, z1 = sz * (D / 2 - .10), sz * (D / 2 + .16)
        for i in range(n):
            a, b = -X + 2 * X * i / n, -X + 2 * X * (i + 1) / n
            for z, f in ((z0, -1), (z1, 1)): q = [(a, y + H - .6, z), (b, y + H - .6, z), (b, top(b), z), (a, top(a), z)]; s.q(*(q if f * sz > 0 else [q[1], q[0], q[3], q[2]]), dim(J['wall'], .92), J['wall'])
            lo = [(a, top(a) - .02, z0 - sz * .16), (b, top(b) - .02, z0 - sz * .16), (b, top(b) - .02, z1 + sz * .16), (a, top(a) - .02, z1 + sz * .16)]; hi = [(p[0], p[1] + .15, p[2]) for p in lo]; rd = [(a, top(a) + .32, (z0 + z1) / 2), (b, top(b) + .32, (z0 + z1) / 2)]; T, T2, R_ = J['tile'], J['tile2'], J['rim']
            for q, c0, c1 in (([lo[3], lo[2], hi[2], hi[3]], R_, R_), ([lo[1], lo[0], hi[0], hi[1]], R_, R_), ([hi[3], hi[2], rd[1], rd[0]], T, T2), ([hi[1], hi[0], rd[0], rd[1]], T, T2)): s.q(*(q if sz > 0 else [q[1], q[0], q[3], q[2]]), c0, c1)
            s.q(*[lo[0], lo[1], lo[2], lo[3]][::sz], dim(T, .8), T)
        s.box(-X, X, y + H - .75, y + H - .6, min(z0, z1), max(z0, z1), J['wall'], J['wall'])
        for x in (-X, X): e = 1 if x > 0 else -1; q = [(x, y + H - .6, z0), (x, y + H - .6, z1), (x, top(x), z1), (x, top(x), z0)]; s.poly(q if e * sz < 0 else q[::-1], J['wall'])
    z = D / 2 + .16; s.box(-X, X, y, y + H - .6, D / 2 - .1, z, dim(J['wall'], .84), J['wall'], skip='td'); stain(s, -X + .1, X - .1, y, y + H, z + .006, 9)
    if lod == 0:
        s.box(-.95, .95, y - .02, y + 2.55, z, z + .10, J['stone'], J['stone2'], skip='b'); s.box(-.68, .68, y, y + 2.18, z + .02, z + .12, '#3a2c34', '#4a3438', skip='b'); s.leaf2(-.62, .62, y, y + 2.08, z + .14, '#5a3a38'); eyebrow(s, -1.0, 1.0, y + 2.62, z, .42)
    else: s.box(-.7, .7, y, y + 2.2, z, z + .05, '#4a3438', '#6a4a44', skip='b')
    for x in (-1.65, 1.65): swin(s, x - .40, x + .40, y + 1.15, y + 2.0, z, .3 if x < 0 else 1, 1, lod == 0)
    for x in (-1.35, 1.35): swin(s, x - .52, x + .52, y + 3.25, y + 4.35, z, 1, 0, lod == 0)
    if lod == 0: s.put(tint(lathe([(.34, 0), (.34, .05), (.26, .07), (.26, 0)], m_(), 20, (0, y + H + .95, z - .01), (math.pi / 2, 0, 0)), lambda c: L(J['rim']))); s.poly([(math.sin(-t) * .27, y + H + .95 + math.cos(t) * .27, z + .012) for t in [i / 16 * TAU for i in range(16)]], '#3a4660')
    sides(s, W, D, y + 2.4, y + H, 6); [s.lamp(x, y + 2.52, z + .36, .20) for x in (-.98, .98)]; return s.done('s4' + ('2' if lod else ''))


def tea(lod=0, seed=15):
    """听雨茶馆：楼下敞着，看得见柜台、茶罐、方桌长凳；楼上一圈美人靠，歇山顶翼角高高翘起"""
    s = Cn(seed, J, lod); W, D = 9.4, 6.6; C, C2 = J['wood'], J['wood2']; foot_(s, W + .5, D + .5, .30, -.8, False); y = .30; H = 2.95; s.box(-W / 2, W / 2, y - .02, y + .02, -D / 2, D / 2, '#6a4a44', '#8c6656'); s.posts(W, D, y, y + H, 4, 2, .12)
    s.box(-W / 2 + .05, W / 2 - .05, y, y + H, -D / 2 + .05, -D / 2 + .20, dim(J['wall'], .8), J['wall']); [s.box(e * (W / 2 - .12) - .08, e * (W / 2 - .12) + .08, y, y + H, -D / 2 + .1, D / 2 - 1.7, dim(J['wall'], .82), J['wall']) for e in (-1, 1)]
    if lod == 0:
        zb = -D / 2 + .22
        for a, b in ((-4.2, -2.2), (2.2, 4.2)): s.lattice(a, b, y + 1.0, y + 2.4, zb, 1, 0)
        for j in range(4): yy = y + .75 + j * .52; s.box(-1.7, 1.7, yy, yy + .05, zb, zb + .42, C2, dim(C2, 1.3)); [(lambda x, k: (s.box(x - .13, x + .13, yy + .05, yy + .33, zb + .06, zb + .32, dim(k, .75), k), s.box(x - .08, x + .08, yy + .33, yy + .39, zb + .11, zb + .27, '#d8b070', '#ffe0a0')))(-1.45 + i * .415, ['#3f6a7c', '#c8b08a', '#7c9a8a', '#a85a48', '#e4dccc'][int(hs(i, j) * 5)]) for i in range(8)]
        s.box(-1.9, 1.9, y, y + .98, -1.75, -1.15, C, C2); s.box(-2.0, 2.0, y + .98, y + 1.07, -1.85, -1.05, '#a87458', '#d8a07c'); [s.box(-1.8 + i * .6 + .05, -1.8 + i * .6 + .55, y + .15, y + .85, -1.15, -1.12, C2, dim(C2, 1.25), skip='b') for i in range(6)]
        for i, k in enumerate(('#e8e4dc', '#6a9a94', '#e8e4dc', '#c86a50')): x = -1.3 + i * .82; s.put(tint(lathe([(.02, 0), (.13, .01), (.17, .10), (.13, .20), (.06, .22), (.06, .25), (.02, .28)], m_(), 10, (x, y + 1.07, -1.45)), lambda c, k=k: mix(L(dim(k, .7)), L(k), (c.y - y - 1.07) / .2)))
        for tx in (-3.0, 3.0):      # 方桌和四条长凳
            tz = .7; s.box(tx - .58, tx + .58, y + .76, y + .84, tz - .58, tz + .58, '#a06a50', '#d0967a'); [s.box(tx + a * .5 - .05, tx + a * .5 + .05, y, y + .76, tz + b * .5 - .05, tz + b * .5 + .05, C, C2, skip='td') for a in (-1, 1) for b in (-1, 1)]; s.box(tx - .5, tx + .5, y + .60, y + .70, tz + .46, tz + .52, C2); s.box(tx - .5, tx + .5, y + .60, y + .70, tz - .52, tz - .46, C2)
            for a, b, w, d in ((0, .98, .52, .14), (0, -.98, .52, .14), (.98, 0, .14, .52), (-.98, 0, .14, .52)): s.box(tx + a - w, tx + a + w, y + .42, y + .49, tz + b - d, tz + b + d, '#8c5a48', '#bc866c'); [s.box(tx + a + e * (w - .08) - .04, tx + a + e * (w - .08) + .04, y, y + .42, tz + b + f * (d - .08) - .04, tz + b + f * (d - .08) + .04, C, C2, skip='td') for e in (-1, 1) for f in (-1, 1)]
            s.put(tint(lathe([(.02, 0), (.11, .01), (.15, .09), (.11, .17), (.05, .19), (.05, .21), (.02, .24)], m_(), 10, (tx + .1, y + .84, tz - .1)), lambda c: L('#e8efec'))); [s.put(tint(lathe([(.03, 0), (.055, .06), (.05, .06), (.02, .02)], m_(), 8, (tx + math.cos(t) * .36, y + .84, tz + math.sin(t) * .36)), lambda c: L('#dfeae6'))) for t in (.6, 2.2, 3.9, 5.3)]
        for i in range(4): a = -W / 2 + W * i / 4 + .12; b = a + W / 4 - .24; [s.box(p, q, y + H - .78, y + H - .20, D / 2 - .03, D / 2 + .01, dim(C2, 1.1)) for p, q in [(a + (b - a) * k / 7 - .012, a + (b - a) * k / 7 + .012) for k in range(1, 7)]]; s.box(a, b, y + H - .80, y + H - .74, D / 2 - .05, D / 2 + .03, C2, dim(C2, 1.3)); s.box(a, b, y + H - .50, y + H - .46, D / 2 - .04, D / 2 + .02, C2, dim(C2, 1.3))
        for e in (-1, 1): s.door(e * 3.52 - .98, e * 3.52 + .98, y, y + H - .82, D / 2 - .02, 4, 1) if e < 0 else None
    else: s.rect(-W / 2 + .2, W / 2 - .2, y + .2, y + H - .3, -D / 2 + .3, '#ffb458', '#ffe6a0', 'paper')
    s.eave(W, D, y + H - .04, .62, 1.05, .46); y1 = y + H + .52; W2, D2 = W - 1.0, D - 1.0; H2 = 2.35; s.body(W2, D2, y1, y1 + H2); s.posts(W2, D2, y1, y1 + H2, 4, 2, .10); M0 = s.M
    for ry, w, d, n in ((0, W2, D2, 4), (math.pi / 2, D2, W2, 2), (-math.pi / 2, D2, W2, 2), (math.pi, W2, D2, 4)):
        s.M = M0 @ Matrix.Rotation(ry, 4, 'Y')
        for i in range(n): a, b = -w / 2 + w * i / n + .10, -w / 2 + w * (i + 1) / n - .10; s.door(a, b, y1 + .02, y1 + H2 - .20, d / 2 - .02, 3 if lod == 0 else 2, 1 if hs(i, ry) > .2 else .3)
        z = d / 2 + .50; x0, x1 = -w / 2 - .50, w / 2 + .50; k = round((x1 - x0) / .15) if lod == 0 else 8; s.box(x0, x1, y1 + .30, y1 + .36, z - .34, z + .02, C2, dim(C2, 1.25)); s.box(x0, x1, y1 - .06, y1 + .30, z - .03, z + .02, C, C2)      # 美人靠：靠背往外弯
        for i in range(k + 1): x = x0 + (x1 - x0) * i / k; P = [(y1 + .36, z), (y1 + .56, z + .10), (y1 + .76, z + .13), (y1 + .88, z + .24)]; [s.q((x - .018, a[0], a[1] + .01), (x + .018, a[0], a[1] + .01), (x + .018, b[0], b[1] + .01), (x - .018, b[0], b[1] + .01), C2, dim(C2, 1.2)) for a, b in zip(P, P[1:])]
        s.box(x0 - .24, x1 + .24, y1 + .86, y1 + .94, z + .19, z + .28, C2, dim(C2, 1.35))
    s.M = M0; s.hip(W2, D2, y1 + H2, 2.35, 1.0, .95, gab=.44); s.box(-1.45, 1.45, y + H + .30, y + H + 1.02, D / 2 + .78, D / 2 + .88, '#241c2c', '#30263a'); s.box(-1.54, 1.54, y + H + .21, y + H + 1.11, D / 2 + .74, D / 2 + .82, '#c88a3c', '#ffd880', skip='b')
    for x in (-4.3, -2.35, 2.35, 4.3): s.lamp(x, y + H - .06, D / 2 + .82, .27)
    for x in (-3.0, 0, 3.0): lod == 0 and s.lamp(x, y + H - .1, .5, .22)
    for x in (-3.6, -1.2, 1.2, 3.6): s.lamp(x, y1 + H2 - .02, D2 / 2 + .72, .24)
    return s.done('tea' + ('2' if lod else ''))


def corr(lod=0):
    """廊棚的一间：靠水一排柱子和美人靠，顶上两坡瓦。长 3.2，首尾相接"""
    s = Cn(16, J, lod); w = 1.6; C, C2 = J['wood'], J['wood2']; y1 = 2.55
    for z in (-1.15, 1.15): s.box(-w - .08, -w + .08, .12, y1, z - .08, z + .08, dim(C, .85), C, skip='td'); s.box(-w - .16, -w + .16, 0, .14, z - .16, z + .16, J['stone'], J['stone2'], skip='d'); s.box(-w, w, y1 - .20, y1, z - .06, z + .06, C, C2)
    s.box(-w - .06, -w + .06, y1 - .16, y1, -1.15, 1.15, C, C2); s.box(-w - .05, -w + .05, y1, y1 + .62, -.05, .05, C, C2)
    for e in (-1, 1): s.box(-w + (.08 if e > 0 else 0), -w + .5, y1 - .42, y1 - .36, e * 1.15 - .02, e * 1.15 + .02, C2) if lod == 0 else None
    n = 20 if lod == 0 else 5; z = 1.05; s.box(-w, w, .42, .48, z - .36, z + .04, C2, dim(C2, 1.25)); s.box(-w, w, .10, .42, z - .02, z + .03, C, C2)
    for i in range(n): x = -w + 2 * w * (i + .5) / n; P = [(.48, z), (.70, z + .10), (.90, z + .13), (1.02, z + .24)]; [(s.q((x - .02, a[0], a[1] + .02), (x + .02, a[0], a[1] + .02), (x + .02, b[0], b[1] + .02), (x - .02, b[0], b[1] + .02), C2, dim(C2, 1.2)), s.q((x + .02, a[0], a[1]), (x - .02, a[0], a[1]), (x - .02, b[0], b[1]), (x + .02, b[0], b[1]), C, C2)) for a, b in zip(P, P[1:])]
    s.box(-w, w, 1.00, 1.08, z + .19, z + .28, C2, dim(C2, 1.35)); M0 = s.M
    for e in (0, math.pi): s.M = M0 @ Matrix.Rotation(e, 4, 'Y'); s.slope(lambda v: w, lambda v: 1.75 * (1 - v), y1 - .08, .88, 0)
    s.M = M0; s.spine([(-w, y1 + .78, 0), (w, y1 + .78, 0)], .18, .20); s.lamp(0, y1 - .16, 1.15, .22); return s.done('corr' + ('2' if lod else ''))


def clip(P, a, b):
    """线段夹在凸多边形里的那一截"""
    t0, t1 = 0, 1; d = (b[0] - a[0], b[1] - a[1]); n = len(P)
    for i in range(n):
        p, q = P[i], P[(i + 1) % n]; nx, ny = -(q[1] - p[1]), q[0] - p[0]; f = (a[0] - p[0]) * nx + (a[1] - p[1]) * ny; g = d[0] * nx + d[1] * ny
        if abs(g) < 1e-9:
            if f < 0: return None
            continue
        t = -f / g
        if g > 0: t0 = max(t0, t)
        else: t1 = min(t1, t)
    return None if t1 - t0 < .02 else ((a[0] + d[0] * t0, a[1] + d[1] * t0), (a[0] + d[0] * t1, a[1] + d[1] * t1))


def garden(name, LEN, H, hole, frame, top=lambda x: 0, th=.17, bars=None):
    """花墙：中间一个洞（月洞门、漏窗），顶上压瓦。hole 是逆时针一圈点"""
    s = Cn(18, J); c = J['wall']; cx = sum(p[0] for p in hole) / len(hole); cy = sum(p[1] for p in hole) / len(hole); X = LEN / 2; T = lambda x: H + top(x)
    an = [math.atan2(p[1] - cy, p[0] - cx) for p in hole]; P = [(a, p) for a, p in zip(an, hole)] ; cor = [math.atan2(y - cy, x - cx) for x, y in ((-X, 0), (X, 0), (X, T(X)), (-X, T(-X)))]
    def on(a):      # 洞边上这个角度的点
        n = len(hole); best = None
        for i in range(n):
            p, q = hole[i], hole[(i + 1) % n]; d = (math.cos(a), math.sin(a)); ex, ey = q[0] - p[0], q[1] - p[1]; det = d[0] * ey - d[1] * ex
            if abs(det) < 1e-9: continue
            t = ((p[0] - cx) * ey - (p[1] - cy) * ex) / det; u = ((p[0] - cx) * d[1] - (p[1] - cy) * d[0]) / det
            if t > 0 and -1e-6 <= u <= 1 + 1e-6: best = (cx + d[0] * t, cy + d[1] * t)
        return best or hole[0]
    def out(a):      # 墙外框上这个角度的点
        d = (math.cos(a), math.sin(a)); t = 1e9
        if d[0] > 1e-9: t = min(t, (X - cx) / d[0])
        if d[0] < -1e-9: t = min(t, (-X - cx) / d[0])
        if d[1] < -1e-9: t = min(t, -cy / d[1])
        if d[1] > 1e-9:
            t2 = (H - cy) / d[1]
            for _ in range(8): t2 = (T(max(-X, min(X, cx + d[0] * t2))) - cy) / d[1]
            t = min(t, t2)
        return (cx + d[0] * t, cy + d[1] * t)
    A_ = sorted(set([round(a, 5) for a in an + cor + [i / 56 * TAU - math.pi for i in range(56)]])); 
    for a, b in zip(A_, A_[1:] + [A_[0] + TAU]):
        p, q, r, t = on(a), on(b), out(b), out(a); k = lambda v: dim(c, .80 + .20 * min(1, v[1] / 1.4))
        for e in (1, -1):
            v = [(p[0], p[1], e * th), (t[0], t[1], e * th), (r[0], r[1], e * th), (q[0], q[1], e * th)]; cs = [k(p), k(t), k(r), k(q)]; v, cs = (v, cs) if e > 0 else (v[::-1], cs[::-1]); s.shell('masonry').add([s.M @ V(w) for w in v], cs)
        s.poly([(q[0], q[1], th), (q[0], q[1], -th), (p[0], p[1], -th), (p[0], p[1], th)], frame)
    # 洞口一圈砖细边框
    n = len(hole); f = .09
    for e in (1, -1):
        for i in range(n):
            p, q = hole[i], hole[(i + 1) % n]; g = lambda w, k: (cx + (w[0] - cx) * k, cy + (w[1] - cy) * k); R_ = math.hypot(p[0] - cx, p[1] - cy); k1 = 1 + f / R_; a, b = g(p, k1), g(q, k1); z = e * (th + .035); v = [(p[0], p[1], z), (a[0], a[1], z), (b[0], b[1], z), (q[0], q[1], z)]; s.poly(v if e > 0 else v[::-1], frame); v = [(a[0], a[1], z), (a[0], a[1], e * th), (b[0], b[1], e * th), (b[0], b[1], z)]; s.poly(v if e > 0 else v[::-1], dim(frame, .8))
    for a, b in bars or []:
        w = clip(hole, a, b)
        if w: (x0, y0), (x1, y1) = w; l = math.hypot(x1 - x0, y1 - y0); o = box(l, .035, .07, m_(), ((x0 + x1) / 2, (y0 + y1) / 2, 0), (0, 0, math.atan2(y1 - y0, x1 - x0)), r=0); s.put(tint(o, lambda c: L('#eef0f0')))
    # 墙顶的瓦
    m = 16; q_ = max(4, round(LEN / .24))
    for i in range(m):
        a, b = -X + LEN * i / m, -X + LEN * (i + 1) / m; ya, yb = T(a), T(b)
        for e in (1, -1):
            for v, c0, c1 in (([(a, ya - .04, e * (th + .02)), (b, yb - .04, e * (th + .02)), (b, yb, e * (th + .26)), (a, ya, e * (th + .26))], '#c8d0d4', J['rim']), ([(a, ya, e * (th + .26)), (b, yb, e * (th + .26)), (b, yb + .07, e * (th + .26)), (a, ya + .07, e * (th + .26))], J['rim'], J['rim']), ([(a, ya + .07, e * (th + .26)), (b, yb + .07, e * (th + .26)), (b, yb + .34, 0), (a, ya + .34, 0)], dim(J['tile'], .8), J['tile'])): s.q(*(v if e > 0 else [v[1], v[0], v[3], v[2]]), c0, c1)
        v = [(a, ya + .32, .07), (b, yb + .32, .07), (b, yb + .46, .05), (a, ya + .46, .05)]; s.q(*v, J['tile'], J['rim']); s.q(*[(p[0], p[1], -p[2]) for p in (v[1], v[0], v[3], v[2])], J['tile'], J['rim']); s.q((a, ya + .46, .05), (b, yb + .46, .05), (b, yb + .46, -.05), (a, ya + .46, -.05), J['rim'])
    for i in range(q_):
        x = -X + LEN * (i + .5) / q_; y = T(x)
        for e in (1, -1): r = .06; z0 = e * (th + .275); [s.q(*(v if e > 0 else [v[1], v[0], v[3], v[2]]), dim(J['tile2'], .8 + e0 * 2), dim(J['tile2'], .9 + e1 * 2)) for (d0, e0), (d1, e1) in (((-r, 0), (-r * .5, .07)), ((-r * .5, .07), (r * .5, .07)), ((r * .5, .07), (r, 0))) for v in ([(x + d0, y + .07 + e0, z0), (x + d1, y + .07 + e1, z0), (x + d1, y + .33 + e1, e * .03), (x + d0, y + .33 + e0, e * .03)],)]; w = [(x + math.cos(t) * r, y + .10 + math.sin(t) * r, z0 + e * .012) for t in [j / 6 * TAU for j in range(6)]]; s.poly(w if e > 0 else w[::-1], J['rim'])
    for e in (1, -1): s.box(-X, X, 0, .34, min(e * th, e * (th + .05)), max(e * th, e * (th + .05)), dim(J['stone'], .85), J['stone'], skip='d')      # 墙脚
    return s


def moon(lod=0):
    N = 44; R = 1.42; cy = 1.50; h = [(math.cos(i / N * TAU) * R, cy + math.sin(i / N * TAU) * R) for i in range(N)]; s = garden('moon', 6.4, 3.0, h, '#8a94a4', lambda x: .50 * math.cos(x / 6.4 * math.pi) ** 2)
    s.box(-.95, .95, 0, .10, -.62, .62, J['stone'], J['stone2'], skip='d'); s.box(-.62, .62, 3.02, 3.36, .17, .23, '#2c3448', '#3a4460'); s.box(-.68, .68, 2.96, 3.42, .15, .205, '#8a94a4', '#c8d0d8', skip='b'); return s.done('moon')


def win(k):
    """漏窗墙：六角冰裂纹、扇形、海棠"""
    R = random.Random(k); H = lambda x: .24 * math.sin((x / 4.8 + .5) * math.pi) ** 2; cy = 1.72
    if k == 1: h = [(math.cos(t) * .78, cy + math.sin(t) * .62) for t in [i / 6 * TAU for i in range(6)]]; b = [((x0 + -1.2, cy - .9), (x0 + 1.2 - .0, cy + 1.2)) for x0 in (-.9, -.45, 0, .45)] + [((x0 + 1.2, cy - .9), (x0 - 1.2, cy + 1.2)) for x0 in (-.45, 0, .45, .9)] + [((-1, cy + y), (1, cy + y)) for y in (-.3, 0, .3)]
    if k == 2: h = [(math.sin(t) * 1.30, cy - .95 + math.cos(t) * 1.30) for t in [.66 - i / 12 * 1.32 for i in range(13)]] + [(math.sin(t) * .62, cy - .95 + math.cos(t) * .62) for t in (-.62, .62)]; b = [((math.sin(t) * .5, cy - .95 + math.cos(t) * .5), (math.sin(t) * 1.4, cy - .95 + math.cos(t) * 1.4)) for t in (-.44, -.22, 0, .22, .44)] + [((-1, cy + y), (1, cy + y)) for y in (-.12, .12)]
    if k == 3: h = [(math.cos(t) * .70 * (1 + .0 * math.cos(4 * t)), cy + math.sin(t) * .70) for t in [i / 8 * TAU + TAU / 16 for i in range(8)]]; b = [((-.9, cy + y), (.9, cy + y)) for y in (-.42, -.14, .14, .42)] + [((x, cy - .9), (x, cy + .9)) for x in (-.42, -.14, .14, .42)]
    if k != 2: h = h
    s = garden(f'win{k}', 4.8, 2.85, h, '#98a2b0', H, bars=b); return s.done(f'win{k}')


def pave_(s, x0, y0, x1, y1, lo, hi, z0, z1, c, c2):
    """顺着坡走的一条石头：两头竖直，上下跟着坡"""
    p = lambda x, y, z: (x, y, z); a = [p(x0, y0 + lo, z1), p(x1, y1 + lo, z1), p(x1, y1 + hi, z1), p(x0, y0 + hi, z1)]; b = [(x, y, z0) for x, y, _ in a]; s.q(*a, c, c2); s.q(b[1], b[0], b[3], b[2], c, c2); s.q(a[3], a[2], b[2], b[3], c2, c2); s.poly([a[0], a[3], b[3], b[0]], c); s.poly([a[1], b[1], b[2], a[2]], c)


def qiao(lod=0):
    """单孔石拱桥，沿 x 走：两边各十七级台阶，半圆的桥洞连着倒影正好是一个圆；栏板望柱，拱顶一块圆雕"""
    s = Cn(17, J, lod); R = 3.6; wy = -1.75; top = 2.56; Wd = 1.85; fl = 1.05; ns = 17; tr = .385; HL = fl + ns * tr; a_, b_ = '#8a94a0', '#d4d8d8'; T = lambda x: top if abs(x) <= fl else max(0, top - (abs(x) - fl) / tr * (top / ns)); bot = lambda x: wy + math.sqrt(R * R - x * x) if abs(x) < R else -2.7
    N = 60; xs = sorted(set([round(-HL + 2 * HL * i / N, 3) for i in range(N + 1)] + [-R, R])); rows = [-2.7 + .36 * j for j in range(16)]
    for sz in (1, -1):
        for a, b in zip(xs, xs[1:]):
            for j, y0 in enumerate(rows):
                y1 = y0 + .36; v = [(a, max(y0, bot(a))), (b, max(y0, bot(b))), (b, min(y1, T(b))), (a, min(y1, T(a)))]
                if v[3][1] - v[0][1] < .004 and v[2][1] - v[1][1] < .004: continue
                v = [v[0], v[1], (v[2][0], max(v[2][1], v[1][1])), (v[3][0], max(v[3][1], v[0][1]))]; k = math.floor(((a + b) / 2 + 20 + hs(j) * .9) / (.86 + .2 * hs(j, 3))); t = mix(L(a_), L(b_), .15 + .7 * hs(j, k)); g = (.70 + .30 * hs(k, j, 5)) * (.82 + .18 * min(1, (y0 + 2.7) / 3)); z = sz * Wd; w = [(p[0], p[1], z) for p in v]; s.q(*(w if sz > 0 else [w[1], w[0], w[3], w[2]]), dim(t, g), dim(t, g * 1.06))
        for i in range(23):      # 拱圈的券石
            t0, t1 = [math.pi * (i + e) / 23 for e in (.04, .96)]; r0, r1 = R - .02, R + .44; z = sz * (Wd + .07); q = [(math.cos(t0) * r0, wy + math.sin(t0) * r0, z), (math.cos(t0) * r1, wy + math.sin(t0) * r1, z), (math.cos(t1) * r1, wy + math.sin(t1) * r1, z), (math.cos(t1) * r0, wy + math.sin(t1) * r0, z)]; c = dim(mix(L(a_), L(b_), .45 + .5 * hs(i, 7)), .9); s.poly(q if sz > 0 else q[::-1], c); e = [(q[1][0], q[1][1], sz * Wd), (q[2][0], q[2][1], sz * Wd)]; v = [q[1], e[0], e[1], q[2]]; s.poly(v if sz > 0 else v[::-1], dim(c, .7)); v = [(q[0][0], q[0][1], sz * Wd), q[0], q[3], (q[3][0], q[3][1], sz * Wd)]; s.poly(v if sz > 0 else v[::-1], dim(c, .6))
        if lod == 0:
            o = lathe([(0, .10), (.12, .10), (.16, .05), (.27, .05), (.30, .09), (.36, .07), (.38, 0)], m_(), 20, rot=(math.pi / 2 * sz, 0, 0)); o.data.transform(Matrix.Translation((0, wy + R + .62, sz * (Wd + .0)))); s.put(tint(o, lambda c: L('#c8d0d4')))
            for x in (-2.15, 2.15): pass
    for i in range(24):      # 桥洞里面
        t0, t1 = math.pi * i / 24, math.pi * (i + 1) / 24; c = dim(mix(L(a_), L(b_), hs(i, 11)), .50); s.poly([(math.cos(t0) * R, wy + math.sin(t0) * R, Wd), (math.cos(t1) * R, wy + math.sin(t1) * R, Wd), (math.cos(t1) * R, wy + math.sin(t1) * R, -Wd), (math.cos(t0) * R, wy + math.sin(t0) * R, -Wd)], c)
    s.box(-fl, fl, top - .02, top + .02, -Wd, Wd, b_, dim(b_, 1.05)); h = top / ns
    for e in (-1, 1):
        for i in range(ns): xa, xb = sorted((e * (fl + i * tr), e * (fl + (i + 1) * tr))); y = top - (i + 1) * h; g = .92 + .14 * hs(i, e); s.box(xa - (.05 if e < 0 else 0), xb + (.05 if e > 0 else 0), y - .3, y + .02 + h * .0, -Wd + .1, Wd - .1, dim(a_, .8), dim(b_, g), skip='d')
    P = [-HL + .05, *[-HL + .05 + (HL - .05 - .78) * i / 4 for i in range(1, 5)], .78, *[.78 + (HL - .05 - .78) * i / 4 for i in range(1, 5)]]; P = sorted(set(round(p, 3) for p in P))
    for sz in (-1, 1):
        z = sz * (Wd - .10); 
        for a, b in zip(P, P[1:]):
            m = 1 if (a >= fl or b <= -fl or (abs(a) < fl + .01 and abs(b) < fl + .01)) else 1; pave_(s, a, T(a), b, T(b), -.16, .06, z - .17, z + .19 if sz > 0 else z + .17, dim(a_, .95), b_) if sz > 0 else pave_(s, a, T(a), b, T(b), -.16, .06, z - .19, z + .17, dim(a_, .95), b_); pave_(s, a + .1, T(a + .1), b - .1, T(b - .1), .16, .50, z - .055, z + .055, dim(b_, .82), dim(b_, .95)); pave_(s, a, T(a), b, T(b), .54, .68, z - .09, z + .09, dim(b_, .9), dim(b_, 1.06)); n = 3
            if lod == 0: [s.box(a + (b - a) * (i + .5) / n - .06, a + (b - a) * (i + .5) / n + .06, T(a + (b - a) * (i + .5) / n) + .06, T(a + (b - a) * (i + .5) / n) + .17, z - .05, z + .05, a_, b_, skip='d') for i in range(n)]
        for i, x in enumerate(P):
            y = T(x); s.box(x - .115, x + .115, y, y + .84, z - .115, z + .115, dim(b_, .84), b_, skip='d'); s.box(x - .15, x + .15, y + .84, y + .90, z - .15, z + .15, b_, dim(b_, 1.08))
            if lod == 0: s.put(tint(lathe([(.12, 0), (.15, .06), (.10, .11), (.14, .19), (.12, .27), (.05, .34), (0, .36)], m_(), 9, (x, y + .90, z)), lambda c, y=y: mix(L('#9aa4ae'), L('#f0f2ee'), (c.y - y - .9) / .36)))
    return s.done('qiao' + ('2' if lod else ''))


def an(lod=0):
    """驳岸：长 3，一皮皮条石，顶上压阑石，一块系船的牛鼻石"""
    s = Cn(19, J, lod); courses(s, -1.5, 1.5, -2.6, -.20, 0, .92, .34, 3); b = J['stone2']
    for i, (x0, x1) in enumerate(((-1.5, -.42), (-.42, .55), (.55, 1.5))): s.box(x0 + .012, x1 - .012, -.20, .035, -.46, .12, dim(J['stone'], .9), dim(b, .95 + .1 * hs(i, 4)), skip='d')
    s.put(tint(lathe([(.10, -.05), (.17, 0), (.17, .05), (.10, .09), (.05, .05), (.05, -.05)], m_(), 12, (.9, -.78, .05), (math.pi / 2, 0, 0)), lambda c: L('#a8b2bc'))); return s.done('an')


def bu(lod=0):
    """河埠头：宽 3.4，从街面往水里下去十级，两边条石护坡"""
    s = Cn(20, J, lod); a, b = J['stone'], J['stone2']
    for i in range(11): y = -.02 - i * .205; s.box(-1.7, 1.7, -2.7, y, i * .33 - .1, (i + 1) * .33, dim(a, .78), dim(b, .98 - .035 * i), skip='bd')
    for e in (-1, 1): x0, x1 = sorted((e * 1.7, e * 2.04)); s.box(x0, x1, -2.7, .10, -.12, 1.0, dim(a, .8), b, skip='d'); q = [(1.0, .10), (3.75, -1.62)]; v = [(x0, .10, 1.0), (x1, .10, 1.0), (x1, -1.62, 3.75), (x0, -1.62, 3.75)]; s.poly(v[::-1], dim(b, 1.02)); X = x1 if e > 0 else x0; w = [(X, -2.7, 1.0), (X, -2.7, 3.75), (X, -1.62, 3.75), (X, .10, 1.0)]; s.poly(w[::-1] if e > 0 else w, dim(a, .9)); X = x0 if e > 0 else x1; w = [(X, -2.7, 1.0), (X, -2.7, 3.75), (X, -1.62, 3.75), (X, .10, 1.0)]; s.poly(w if e > 0 else w[::-1], dim(a, .7)); s.rect(x0, x1, -2.7, -1.62, 3.75, dim(a, .8), a); s.box(x0 - .02, x1 + .02, .10, .52, -.02, .36, dim(b, .9), dim(b, 1.05))
    return s.done('bu')


def ping(lod=0):
    """三跨平桥：条石桥面，低低的石栏"""
    s = Cn(21, J, 1); a, b = J['stone'], J['stone2']; L_ = 5.2
    for x in (-1.75, 1.75): s.box(x - .16, x + .16, -2.7, .16, -.95, .95, dim(a, .7), a, skip='td'); s.box(x - .30, x + .30, .10, .28, -1.12, 1.12, a, b)
    for i in range(4): z = -.88 + i * .44; s.box(-L_, L_, .28, .46, z + .01, z + .43, dim(a, .85), dim(b, .94 + .1 * hs(i)), skip='')
    for e in (-1, 1):
        for z in (-.86, .86): s.box(-L_, L_, .66, .80, z - .08, z + .08, dim(b, .9), dim(b, 1.05)); [s.box(x - .09, x + .09, .46, .92, z - .09, z + .09, a, b, skip='d') for x in [-L_ + .1 + (2 * L_ - .2) * i / 7 for i in range(8)]]
        for i in range(2): s.box(*sorted((e * (L_ + i * .34), e * (L_ + (i + 1) * .34 + .02))), -1, .46 - (i + 1) * .155, -.88, .88, a, b, skip='d')
    return s.done('ping')


def ta(lod=1):
    """北寺塔：八角九层，层层飞檐和栏杆，顶上长长的塔刹"""
    s = Cn(22, dict(J, wall='#f4d8b4', wood='#8c4434', wood2='#c06a48'), 1); R = 4.5; a, b = J['stone'], J['stone2']; s.put(tint(lathe([(R + 1.9, -2), (R + 1.8, .9), (R + 2.0, 1.0), (R + 2.0, 1.2), (R + .6, 1.25)], m_(), 8, rot=(0, math.pi / 8, 0), smooth_angle=.2), lambda c: mix(L(a), L(b), (c.y + 1) / 2.4))); y = 1.2; M0 = s.M; C = s.st['wood']
    for i in range(9):
        r = R * (1 - .062 * i); h = 2.05 - .07 * i; t = math.tan(math.pi / 8) * r; rn = R * (1 - .062 * (i + 1))
        for k in range(8):
            s.M = M0 @ Matrix.Rotation(k * TAU / 8, 4, 'Y'); s.rect(-t, t, y, y + h, r, dim(s.st['wall'], .82), s.st['wall']); s.box(-t - .09, -t + .11, y, y + h, r - .1, r + .1, dim(C, .85), C, skip='td'); s.box(-t, t, y + h - .28, y + h, r - .05, r + .09, C, s.st['wood2'], skip='b')
            if k % 2 == 0: s.box(-.50, .50, y + .10, y + h - .42, r, r + .05, C, s.st['wood2'], skip='b'); s.rect(-.38, .38, y + .12, y + h - .52, r + .06, '#ffb458', '#ffe6a0', 'paper')
            else: s.lattice(-.42, .42, y + .55, y + h - .50, r + .02, 1 if hs(i, k) > .25 else .3)
            if i: tr = math.tan(math.pi / 8) * (r + .55); s.rail(-tr, tr, y - .02, r + .55, .58, '#a85a44')
        s.M = M0; y += h
        if i < 8: s.ngon(8, r, y - .10, .72, 1.25, .55, inner=rn + .02)
        else: s.ngon(8, r, y - .10, 2.7, 1.35, .75)
        for k in range(0, 8): q = (k + .5) * TAU / 8; e = (r + 1.25) / math.cos(math.pi / 8) - .12; s.M = M0 @ Matrix.Translation((math.sin(q) * e, 0, math.cos(q) * e)); s.lamp(0, y + .22, 0, .20, False)
        s.M = M0; y += .56 if i < 8 else 0
    y += 2.5; g = lambda c: mix(L('#a8702c'), L('#ffe08c'), .5 + .5 * math.sin(c.y * 6)); s.put(tint(lathe([(.34, 0), (.5, .2), (.22, .55), (.16, .9)] + [q for k in range(7) for q in ((.16, 1.0 + k * .42), (.42 - k * .035, 1.10 + k * .42), (.42 - k * .035, 1.22 + k * .42), (.15, 1.32 + k * .42))] + [(.10, 4.1), (.30, 4.4), (.24, 4.8), (.06, 5.2), (0, 5.8)], m_(), 10, (0, y, 0)), g)); return s.done('ta')


ALL = dict(s1=s1, s2=s2, s4=s4, tea=tea, corr=corr, moon=moon, win1=lambda: win(1), win2=lambda: win(2), win3=lambda: win(3), qiao=qiao, an=an, bu=bu, ping=ping, ta=ta, s12=lambda: s1(1), s22=lambda: s2(1), s42=lambda: s4(1), tea2=lambda: tea(1), corr2=lambda: corr(1), qiao2=lambda: qiao(1))
if __name__ == '__main__':
    reset(); out, only = sys.argv[1], sys.argv[2:]; export(out, [f() for n, f in ALL.items() if not only or n in only]); spots()
