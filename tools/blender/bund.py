"""外滩的老楼：海关大楼（钟楼）、汇丰银行（圆顶）、和平饭店（绿铜尖顶）、中国银行（攒尖顶）、几栋石头和红砖的洋楼、百老汇大厦；身后的弄堂和公寓。
每栋四面都有窗，前面朝 +z，原点在地面中心。用法：python3 tools/blender/bund.py /tmp/bund.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arch import *

CREAM, GREY, BUFF, WHITE, BRICK, PINK, PATINA = '#f2dcc0', '#dcd0cc', '#e8c8a4', '#f6e8d8', '#c87860', '#ecc0b0', '#5fb09c'
F = lambda h, w, a, t, **k: dict(h=h, w=w, a=a, t=t, **k)


def rooftop(A, W, D, y, seed, cz=0, cx=0, n=3):
    """屋顶上的机房、水箱、烟囱、管子"""
    R = random.Random(seed)
    for i in range(n):
        x, z = cx + R.uniform(-.32, .32) * W, cz + R.uniform(-.30, .30) * D; w, d, h = R.uniform(1.4, 3.0), R.uniform(1.3, 2.4), R.uniform(1.1, 2.2); c = R.choice(['#e4ccbc', '#d8b8a8', '#c8b4b8']); A.box(x - w / 2, x + w / 2, y, y + h, z - d / 2, z + d / 2, dim(c, .85), c, skip='d'); A.box(x - w / 2 - .12, x + w / 2 + .12, y + h, y + h + .12, z - d / 2 - .12, z + d / 2 + .12, dim(c, 1.06)); A.rect(x - .32, x + .32, y + .05, y + min(h - .2, 1.0), z + d / 2 + .02, '#6a78a0', '#8894b8')
    for i in range(3): x, z = cx + R.uniform(-.4, .4) * W, cz + R.uniform(-.4, .4) * D; A.box(x - .28, x + .28, y, y + 1.5, z - .28, z + .28, '#b87868', '#d89880', skip='d'); A.box(x - .36, x + .36, y + 1.5, y + 1.64, z - .36, z + .36, '#e8c8b4')


def clock(A, r, z, h, m):
    """钟面：白面、罗马数字的刻度、两根指针"""
    A.put(tint(lathe([(0, .05), (r * .9, .05), (r * .92, .0)], MATS_['paper'](), 32, (0, 0, z), (math.pi / 2, 0, 0), cap=False), lambda c: mix(lin('#fffdf0'), lin('#ffe8b8'), V((c.x, c.y, 0)).length / r)))
    A.put(tint(lathe([(r * .9, .02), (r * .9, .14), (r * 1.02, .16), (r * 1.10, .10), (r * 1.12, 0)], MATS_['masonry'](), 32, (0, 0, z), (math.pi / 2, 0, 0), cap=False), lambda c: L('#c89a58')))
    M0 = A.M; K = '#3a3450'
    for i in range(12): A.M = M0 @ Matrix.Rotation(-i / 12 * TAU, 4, 'Z'); w = .055 if i % 3 else .09; A.rect(-w * r, w * r, r * (.66 if i % 3 else .60), r * .84, z + .065, K)
    for a, l, w in ((-(h % 12 + m / 60) / 12 * TAU, .50, .075), (-m / 60 * TAU, .78, .050)): A.M = M0 @ Matrix.Rotation(a, 4, 'Z'); A.poly([(-w * r, -.12 * r, z + .09), (w * r, -.12 * r, z + .09), (w * r * .9, l * r * .8, z + .09), (0, l * r, z + .09), (-w * r * .9, l * r * .8, z + .09)], K)
    A.M = M0; A.put(tint(ball(r * .07, MATS_['brass'](), (0, 0, z + .10), seg=8), lambda c: L('#e0b060')))


def customs():
    """江海关大楼：多立克柱门廊，一层层收上去的钟楼"""
    A = Arch(3); S = CREAM; W, D = 15.5, 14
    y = A.round4(W, D, [F(3.6, .46, .0, 2.0, arch=1, rust=7, bars=(2, 3), sill=False, trim=.14)], 5, S); A.cornice(W, D, y, S, .8, dent=.30, close=False)
    y2 = A.round4(W, D, [F(3.0, .40, .75, 1.75, hood='ped', trim=.12), F(2.7, .38, .65, 1.6, trim=.10), F(2.5, .38, .60, 1.45, trim=.10)], 7, S, y); A.quoins(W, D, y + .1, y2 - .4, dim(S, 1.03)); A.cornice(W, D, y2, S, 1.25, dent=.34); A.parapet(W - .4, D - .4, y2 + .12, .9, S, holes=.36); A.roof(W - .8, D - .8, y2 + .14, '#c8b0a8')
    A.at(0, 0, D / 2)      # 门廊
    for x in (-3.3, -1.15, 1.15, 3.3): A.column(x, .95, 0, 3.3, .30, dim(S, 1.03))
    A.box(-4.1, 4.1, 3.3, 3.9, 0, 1.55, dim(S, .92), dim(S, 1.04), skip='b'); A.box(-4.4, 4.4, 3.9, 4.05, 0, 1.8, dim(S, 1.05), skip='b'); [A.box(-4.4 + .0, 4.4, -.02 + i * .14, .12 + i * .14, 0, 2.6 - i * .32, dim(S, .92), dim(S, 1.0), skip='bd') for i in range(3)]
    A.at(0, 0, 1.0); t = y2 + .12      # 钟楼
    for w, h, fl, nb in ((8.4, 3.0, [F(3.0, .42, .7, 1.6, arch=1, trim=.12)], 3), (6.6, 4.2, [F(4.2, .40, .7, 2.6, arch=1, trim=.13, bars=(2, 5))], 3), (5.6, 4.3, [F(4.3, 0, 0, 0)], 1)):
        t2 = A.round4(w, w, fl, nb, S, t); A.cornice(w, w, t2, S, .95, dent=.30)
        for sx in (-1, 1):
            for sz in (-1, 1): A.box(sx * w / 2 - .34, sx * w / 2 + .34, t, t2 - .2, sz * w / 2 - .34, sz * w / 2 + .34, dim(S, .94), dim(S, 1.06), skip='d'); A.box(sx * w / 2 - .22, sx * w / 2 + .22, t2 + .1, t2 + .95, sz * w / 2 - .22, sz * w / 2 + .22, S, dim(S, 1.06), skip='d'); A.put(tint(ball(.26, MATS_['masonry'](), (sx * w / 2, t2 + 1.12, sz * w / 2), seg=10), lambda c: L(S)))
        if nb == 1:
            M0 = A.M
            for i in range(4): A.M = M0 @ Matrix.Rotation(i * math.pi / 2, 4, 'Y') @ Matrix.Translation((0, t + 2.05, w / 2)); clock(A, 1.55, .02, 6, 53)
            A.M = M0
        t = t2 + .1
    for w, h in ((4.2, 1.5), (3.0, 1.2)):
        t2 = A.round4(w, w, [F(h, .34, .25, h * .55, trim=.06, sill=False)], 3, S, t); A.cornice(w, w, t2, S, .6); t = t2 + .06
    A.put(tint(lathe([(1.25, 0), (1.15, .5), (.8, 1.0), (.32, 1.4), (.2, 1.9), (0, 2.3)], MATS_['masonry'](), 8, (0, t, 0), (0, math.pi / 8, 0)), lambda c: mix(L('#4f9c90'), L('#8ad0b8'), (c.y - t) / 2))); A.put(tint(cyl(.03, .05, 3.0, MATS_['iron'](), 6, (0, t + 3.4, 0)), lambda c: L('#d8b068'))); A.put(tint(ball(.16, MATS_['brass'](), (0, t + 4.9, 0), seg=10), lambda c: L('#f0c060')))
    A.at(); rooftop(A, W, D * .4, y2 + .14, 5, -D * .30); return A.done('customs')


def domebank():
    """汇丰银行：三个拱门，六根通高的柱子，正中一只大圆顶"""
    A = Arch(7); S = WHITE; W, D = 23, 15
    y = A.round4(W, D, [F(3.7, .44, .8, 1.5, arch=1, rust=8, trim=.14, nb=None or 9)], 9, S, only=None); A.cornice(W, D, y, S, .7, close=False)
    y2 = A.round4(W, D, [F(2.9, .40, .6, 1.7, hood='flat', trim=.12), F(2.6, .40, .55, 1.55, trim=.10), F(2.3, .40, .5, 1.3, trim=.10)], 9, S, y); A.cornice(W, D, y2, S, 1.2, dent=.32); A.parapet(W - .4, D - .4, y2 + .12, .85, S, holes=.36); A.roof(W - .8, D - .8, y2 + .14, '#ccb8b0'); A.quoins(W, D, y + .1, y2 - .4, dim(S, 1.02))
    z = D / 2; A.at(0, 0, z); A.box(-5.6, 5.6, 0, y, 0, 1.3, dim(S, .86), dim(S, 1.0), skip='b')      # 门廊凸出来的一块
    A.at(0, 0, z + 1.32)
    for i in (-1, 0, 1): A.window(i * 3.3 - .95, i * 3.3 + .95, .05, 1.75, 0, True, (2, 3), .3, S, '#8a6a48', .22, False, None, 1.0)
    A.at(0, 0, z)
    for x in (-4.9, -3.2, -1.1, 1.1, 3.2, 4.9): A.column(x, .78, y + .1, y2 - .75, .36, dim(S, 1.03), 14)
    A.box(-5.7, 5.7, y2 - .75, y2 + .1, 0, 1.45, dim(S, .94), dim(S, 1.03), skip='b'); A.box(-6.0, 6.0, y2 + .1, y2 + .28, 0, 1.7, dim(S, 1.06), skip='b'); A.poly([(-6.0, y2 + .28, 1.5), (6.0, y2 + .28, 1.5), (0, y2 + 2.0, 1.5)], dim(S, .97)); [A.q(a, b, c, d, dim(S, 1.08)) for a, b, c, d in (((-6.2, y2 + .28, 1.75), (0, y2 + 2.1, 1.75), (0, y2 + 2.1, -1.5), (-6.2, y2 + .28, -1.5)), ((0, y2 + 2.1, 1.75), (6.2, y2 + .28, 1.75), (6.2, y2 + .28, -1.5), (0, y2 + 2.1, -1.5)))]; A.poly([(-6.2, y2 + .28, 1.75), (-5.6, y2 + .28, 1.75), (0, y2 + 1.95, 1.75), (0, y2 + 2.12, 1.75)], dim(S, 1.08)); A.poly([(5.6, y2 + .28, 1.75), (6.2, y2 + .28, 1.75), (0, y2 + 2.12, 1.75), (0, y2 + 1.95, 1.75)], dim(S, 1.08))
    A.at(0, 0, 1.2); b = y2 + .14; A.box(-4.2, 4.2, b, b + 1.7, -4.2, 4.2, dim(S, .92), S, skip='d'); A.cornice(8.4, 8.4, b + 1.7, S, .6); b += 1.75      # 鼓座和圆顶
    A.put(tint(lathe([(3.45, 0), (3.45, .25), (3.2, .3), (3.2, 2.5), (3.4, 2.6), (3.6, 2.75), (3.6, 2.95), (3.3, 3.0)], MATS_['masonry'](), 40, (0, b, 0)), lambda c: dim(S, .9 + .05 * (c.y - b)))); M0 = A.M
    for i in range(12): A.M = M0 @ Matrix.Rotation((i + .5) / 12 * TAU, 4, 'Y'); A.window(-.36, .36, b + .7, b + 1.75, 3.24, True, (2, 2), .10, S, trim=.09, lit=.3); A.M = M0 @ Matrix.Rotation(i / 12 * TAU, 4, 'Y'); A.column(0, 3.36, b + .3, b + 2.55, .15, dim(S, 1.05), 8, False)
    A.M = M0; o = lathe([(3.35, 0), (3.42, .5), (3.36, 1.1), (3.1, 1.8), (2.6, 2.5), (1.85, 3.1), (1.0, 3.5), (.55, 3.62)], MATS_['masonry'](), 48, (0, b + 2.95, 0), smooth_angle=1.2, wob=lambda a, y: 1 + .022 * abs(math.cos(a * 8)) ** 6); A.put(tint(o, lambda c: mix(L('#4a9a8c'), L('#9adcc0'), sst(b + 2.9, b + 6.4, c.y) * .8 + .25 * noise.noise(c * 2.2))))
    A.put(tint(lathe([(.62, 0), (.62, .15), (.5, .2), (.5, 1.1), (.68, 1.2), (.6, 1.35), (.3, 1.7), (.08, 2.0), (.05, 3.0), (0, 3.05)], MATS_['masonry'](), 12, (0, b + 6.5, 0)), lambda c: mix(L(S), L('#8ad0b8'), sst(b + 7.6, b + 7.9, c.y)))); A.at(); rooftop(A, W, D * .4, y2 + .14, 11, -D * .3, n=4); return A.done('domebank')


def peace():
    """和平饭店：直线条的装饰艺术大楼，顶上一座墨绿铜皮的金字塔"""
    A = Arch(5); S = BUFF; W, D = 11, 17
    y = A.round4(W, D, [F(3.9, .52, 0, 2.3, arch=1, rust=7, sill=False, trim=.14)], 3, S); A.cornice(W, D, y, S, .6, close=False)
    fl = [F(2.35, .42, .55, 1.4, trim=.0, bars=(2, 3)) for _ in range(5)]; y2 = A.round4(W, D, fl, 5, S, y)
    M0 = A.M
    for w, d, ry, n in ((W, D, 0, 5), (D, W, math.pi / 2, 8), (W, D, math.pi, 5), (D, W, -math.pi / 2, 8)):      # 通高的竖线条
        A.M = M0 @ Matrix.Rotation(ry, 4, 'Y')
        for i in range(n + 1): x = -w / 2 + i * w / n; k = .30 if i in (0, n) else .15; A.box(x - k, x + k, y, y2 + .5, d / 2, d / 2 + .16, dim(S, .90), dim(S, 1.08), skip='bd'); A.box(x - k * .7, x + k * .7, y2 + .5, y2 + .95, d / 2 - .1, d / 2 + .12, dim(S, 1.08), skip='d')
        for f_ in range(5): A.box(-w / 2, w / 2, y + 2.35 * f_ + .05, y + 2.35 * f_ + .32, d / 2, d / 2 + .06, dim(S, .84), dim(S, .92), skip='bd')
    A.M = M0; A.cornice(W, D, y2, S, .7, dent=.34); A.roof(W - .2, D - .2, y2 + .13, '#c8a898'); A.parapet(W, D, y2 + .1, .6, S)
    A.at(0, 0, D / 2 - 5.6); t = y2 + .1; t2 = A.round4(8.6, 8.6, [F(2.6, .40, .5, 1.6, trim=.08)], 5, S, t); A.cornice(8.6, 8.6, t2, S, .7, dent=.3); t = t2 + .1
    N = 9; hh = 7.2; w0 = 4.15; prof = lambda k: w0 * (1 - k) ** .92 + .34 * k      # 铜皮屋面：一条条竖着的棱
    for i in range(4):
        A.at(0, 0, D / 2 - 5.6, i * math.pi / 2)
        for a in range(6):
            k0, k1 = a / 6, (a + 1) / 6; r0, r1 = prof(k0), prof(k1)
            for j in range(N): u0, u1 = -1 + 2 * j / N, -1 + 2 * (j + 1) / N; c = A.R.uniform(.92, 1.08); A.q((u0 * r0, t + hh * k0, r0), (u1 * r0, t + hh * k0, r0), (u1 * r1, t + hh * k1, r1), (u0 * r1, t + hh * k1, r1), mix(L(dim('#3f8f80', c)), L('#7cc8b0'), k0), mix(L(dim('#3f8f80', c)), L('#84d0b4'), k1))
            for j in range(N + 1): u = -1 + 2 * j / N; A.box(u * r0 - .04, u * r0 + .04, t + hh * k0, t + hh * k0 + .01, r0, r0 + .02, '#8ad4bc') if 0 else A.q((u * r0 - .05, t + hh * k0, r0 + .07), (u * r0 + .05, t + hh * k0, r0 + .07), (u * r1 + .05, t + hh * k1, r1 + .07), (u * r1 - .05, t + hh * k1, r1 + .07), '#62b09c', '#9adcc4')
        for x in (-1.6, 1.6): A.box(x - .5, x + .5, t + .35, t + 1.7, w0 - .9, w0 + .02, dim(S, .9), S, skip='bd'); A.rect(x - .32, x + .32, t + .55, t + 1.35, w0 + .04, '#5a6898', '#98a4cc', 'glaze'); A.poly([(x - .6, t + 1.7, w0 + .06), (x + .6, t + 1.7, w0 + .06), (x, t + 2.15, w0 + .06)], '#6ab8a4'); A.q((x - .6, t + 1.7, w0 + .06), (x, t + 2.15, w0 + .06), (x, t + 2.15, w0 - 1.3), (x - .6, t + 1.7, w0 - 1.3), '#58a894'); A.q((x, t + 2.15, w0 + .06), (x + .6, t + 1.7, w0 + .06), (x + .6, t + 1.7, w0 - 1.3), (x, t + 2.15, w0 - 1.3), '#7cc8b0')
    A.at(0, 0, D / 2 - 5.6); A.box(-.42, .42, t + hh - .1, t + hh + .9, -.42, .42, '#5aa894', '#8ad4bc'); A.box(-.55, .55, t + hh + .9, t + hh + 1.05, -.55, .55, '#9adcc4'); A.put(tint(cyl(.03, .06, 3.2, MATS_['iron'](), 6, (0, t + hh + 2.6, 0)), lambda c: L('#d8b068'))); A.at(); rooftop(A, W, D * .5, y2 + .13, 8, -D * .24); return A.done('peace')


def chinabank():
    """中国银行：花岗石的方楼，蓝琉璃的四角攒尖顶，檐角翘起来"""
    A = Arch(9); S = GREY; W, D = 12, 13
    y = A.round4(W, D, [F(3.8, .50, 0, 2.6, rust=6, sill=False, trim=.14)], 3, S); A.cornice(W, D, y, S, .55, close=False); y2 = A.round4(W, D, [F(2.4, .44, .6, 1.35, trim=.08) for _ in range(5)], 5, S, y)
    M0 = A.M
    for w, d, ry in ((W, D, 0), (D, W, math.pi / 2), (W, D, math.pi), (D, W, -math.pi / 2)):
        A.M = M0 @ Matrix.Rotation(ry, 4, 'Y')
        for s in (-1, 1): A.box(s * w / 2 - .55, s * w / 2 + .55, y, y2 + .2, d / 2, d / 2 + .22, dim(S, .92), dim(S, 1.06), skip='bd')
        for i in range(1, 5): x = -w / 2 + i * w / 5; A.box(x - .16, x + .16, y, y2, d / 2, d / 2 + .13, dim(S, .92), dim(S, 1.05), skip='bd')
    A.M = M0; A.cornice(W, D, y2, S, .6, dent=.4); t = y2 + .1; w = 9.6; t2 = A.round4(w, w, [F(2.4, .42, .5, 1.4, trim=.08)], 5, S, t); A.roof(W, D, t, '#c0b0b0')
    for i in range(36): a = i / 36 * TAU; m = max(abs(math.cos(a)), abs(math.sin(a))); x, z = math.sin(a) / m * (w / 2 + .15), math.cos(a) / m * (w / 2 + .15); A.box(x - .13, x + .13, t2 - .5, t2 + .05, z - .13, z + .13, '#8a6a88', '#c89aa0')      # 斗拱
    n, m = 12, 10; e, hh = w / 2 + 1.35, 4.4; g = lambda u, k: (e * (1 - k) ** 1.25 + .05) * u; yy = lambda u, k: t2 + hh * k ** .92 * 1.0 + .75 * abs(u) ** 4 * (1 - k) ** 3 - .1
    for i in range(4):
        A.at(0, 0, 0, i * math.pi / 2)
        for a in range(m):
            for j in range(n):
                u0, u1, k0, k1 = -1 + 2 * j / n, -1 + 2 * (j + 1) / n, a / m, (a + 1) / m; r = lambda k: e * (1 - k) ** 1.25 + .05; c = .94 + .12 * (j % 2); A.q((g(u0, k0), yy(u0, k0), r(k0)), (g(u1, k0), yy(u1, k0), r(k0)), (g(u1, k1), yy(u1, k1), r(k1)), (g(u0, k1), yy(u0, k1), r(k1)), mix(L(dim('#2f6f9c', c)), L('#64b0c8'), k0), mix(L(dim('#2f6f9c', c)), L('#64b0c8'), k1))
        for j in range(n): u0, u1 = -1 + 2 * j / n, -1 + 2 * (j + 1) / n; A.q((g(u0, 0), yy(u0, 0) - .22, e + .05), (g(u1, 0), yy(u1, 0) - .22, e + .05), (g(u1, 0), yy(u1, 0) + .02, e + .05), (g(u0, 0), yy(u0, 0) + .02, e + .05), '#d89a58', '#f0c078'); A.q((g(u1, 0), yy(u1, 0) - .22, e + .05), (g(u0, 0), yy(u0, 0) - .22, e + .05), (w / 2 * u0, t2 + .02, w / 2), (w / 2 * u1, t2 + .02, w / 2), '#7a5a80')
        A.put(tint(tube([(g(1, k), yy(1, k) + .06, e * (1 - k) ** 1.25 + .05) for k in [q / 9 for q in range(10)]], .12, MATS_['masonry'](), 6, 16), lambda c: L('#5a9cb8')))
    A.at(); A.put(tint(lathe([(.5, 0), (.62, .25), (.3, .5), (.42, .8), (.2, 1.1), (.24, 1.3), (0, 1.8)], MATS_['brass'](), 14, (0, t2 + hh - .15, 0)), lambda c: L('#f0c060'))); return A.done('chinabank')


def palace(name, W, D, S, T, seed, fl, nb, style):
    """普通的洋楼：石头或者红砖白带"""
    A = Arch(seed); y = A.round4(W, D, [F(3.4, .46, .5 if style == 'b' else 0, 1.7, arch=1, rust=6, trim=.12, sill=style == 'b')], nb, T); A.cornice(W, D, y, T, .55, close=False); f = []
    for i in range(fl): f.append(F([2.7, 2.5, 2.3, 2.2][min(i, 3)], .42, .55, [1.6, 1.5, 1.35, 1.2][min(i, 3)], hood=[('ped' if style != 'c' else None), 'flat' if style == 'a' else None, None, None][min(i, 3)], trim=.11, arch=style == 'c' and i == fl - 1))
    y2 = A.round4(W, D, f, nb, S, y); yy = y
    for g in f:      # 每层一道腰线
        A.ring(W, D, [(0, -.12), (.10, -.12), (.10, .06), (0, .08)], T, y=yy + g['h'], close=False); yy += g['h']
    A.quoins(W, D, y + .1, y2 - .35, T); A.cornice(W, D, y2, T, 1.05, dent=.32); A.roof(W - .3, D - .3, y2 + .13, '#c4a49c')
    if style == 'a':
        A.parapet(W - .4, D - .4, y2 + .12, .8, T, holes=.36)
        for s in (-1, 1):      # 两个转角小塔
            x, z = s * (W / 2 - 1.5), D / 2 - 1.5; A.at(x, 0, z); t2 = A.round4(2.7, 2.7, [F(2.1, .42, .4, 1.0, arch=1, trim=.09)], 1, S, y2 + .1); A.cornice(2.7, 2.7, t2, T, .55, dent=.3); A.put(tint(lathe([(1.45, 0), (1.42, .35), (1.15, .95), (.65, 1.45), (.22, 1.7), (.16, 2.3), (0, 2.6)], MATS_['masonry'](), 20, (0, t2 + .06, 0), smooth_angle=1.2), lambda c: mix(L('#4a9a8c'), L('#9adcc0'), (c.y - t2) / 2.2)))
    elif style == 'b':
        A.parapet(W - .4, D - .4, y2 + .12, .75, T, holes=.36); z = D / 2 + .02; A.at(0, 0, 0); w = W * .36; A.box(-w / 2, w / 2, y2 + .1, y2 + 1.5, z - .5, z + .12, dim(S, .95), S, skip='bd'); A.poly([(-w / 2 - .2, y2 + 1.5, z + .16), (w / 2 + .2, y2 + 1.5, z + .16), (0, y2 + 2.7, z + .16)], dim(T, 1.0)); [A.q(*p, dim(T, 1.1)) for p in (((-w / 2 - .3, y2 + 1.48, z + .26), (0, y2 + 2.84, z + .26), (0, y2 + 2.84, z - .6), (-w / 2 - .3, y2 + 1.48, z - .6)), ((0, y2 + 2.84, z + .26), (w / 2 + .3, y2 + 1.48, z + .26), (w / 2 + .3, y2 + 1.48, z - .6), (0, y2 + 2.84, z - .6)))]; A.put(tint(lathe([(0, .06), (.48, .06), (.52, 0)], MATS_['masonry'](), 20, (0, y2 + 1.0, z + .12), (math.pi / 2, 0, 0)), lambda c: L('#c8a070')))
    else:      # 坡顶带老虎窗
        h = 2.9; a, b = W / 2 + .1, D / 2 + .1; r = .56; [A.q(p0, p1, p2, p3, '#b8685c', '#d8887a') for p0, p1, p2, p3 in (((-a, y2 + .1, b), (a, y2 + .1, b), (a * r, y2 + h, b * .35), (-a * r, y2 + h, b * .35)), ((a, y2 + .1, -b), (-a, y2 + .1, -b), (-a * r, y2 + h, -b * .35), (a * r, y2 + h, -b * .35)), ((a, y2 + .1, b), (a, y2 + .1, -b), (a * r, y2 + h, -b * .35), (a * r, y2 + h, b * .35)), ((-a, y2 + .1, -b), (-a, y2 + .1, b), (-a * r, y2 + h, b * .35), (-a * r, y2 + h, -b * .35)))]; A.roof(a * r * 2, b * .7, y2 + h, '#c8887c'); A.parapet(a * r * 2, b * .7, y2 + h, .3, '#8a98a8', .08)
        for sz in (1, -1):
            A.at(0, 0, 0, 0 if sz > 0 else math.pi)
            for i in range(3): x = (i - 1) * W * .27; z = b - .35; A.box(x - .55, x + .55, y2 + .35, y2 + 1.7, z - 1.6, z - .1, dim(T, .95), T, skip='bd'); A.window(x - .34, x + .34, y2 + .55, y2 + 1.15, z - .09, True, (2, 2), .1, T, trim=.08, sill=False, lit=.25); A.q((x - .7, y2 + 1.68, z), (x, y2 + 2.05, z), (x, y2 + 2.05, z - 2.2), (x - .7, y2 + 1.68, z - 1.8), '#c07468'); A.q((x, y2 + 2.05, z), (x + .7, y2 + 1.68, z), (x + .7, y2 + 1.68, z - 1.8), (x, y2 + 2.05, z - 2.2), '#dc9486'); A.poly([(x - .7, y2 + 1.68, z), (x + .7, y2 + 1.68, z), (x, y2 + 2.05, z)], T)
    A.at(); rooftop(A, W * .7, D * .7, y2 + (.13 if style != 'c' else 2.9), seed + 3, n=2 if style != 'c' else 0); return A.done(name)


def manor():
    """百老汇大厦：一层层往后退的褐色大楼，中间最高"""
    A = Arch(13); S = '#cc9078'; T = '#f0dcc8'; y = A.round4(30, 11, [F(3.4, .5, 0, 2.4, rust=5, sill=False, trim=.1)], 12, T); A.cornice(30, 11, y, T, .5, close=False)
    for W, D, n, k in ((30, 11, 5, 14), (22, 10, 4, 10), (13, 9, 4, 6), (8, 7.6, 2, 4)):
        y2 = A.round4(W, D, [F(2.3, .50, .6, 1.25, trim=0, bars=(2, 1), sill=False) for _ in range(n)], k, S, y); M0 = A.M
        for w, d, ry in ((W, D, 0), (D, W, math.pi / 2), (W, D, math.pi), (D, W, -math.pi / 2)): A.M = M0 @ Matrix.Rotation(ry, 4, 'Y'); [A.box(x - .2, x + .2, y, y2 + .4, d / 2, d / 2 + .14, dim(S, .92), dim(S, 1.12), skip='bd') for x in [-w / 2 + .2 + i * (w - .4) / max(1, round(w / 4.3)) for i in range(max(1, round(w / 4.3)) + 1)]]
        A.M = M0; A.ring(W, D, [(0, -.3), (.16, -.3), (.16, .5), (0, .55)], T, y=y2, close=False); A.roof(W, D, y2 + .3, '#c0988c'); y = y2 + .3
    A.box(-1.2, 1.2, y, y + 1.8, -1.2, 1.2, '#b88474', '#d8a490'); A.put(tint(cyl(.05, .09, 4.5, MATS_['iron'](), 6, (0, y + 4.0, 0)), lambda c: L('#d8b068'))); return A.done('manor')


def lilong():
    """石库门弄堂：一排六户，黑漆大门、石头门框、二楼木窗，红瓦坡顶上开着老虎窗"""
    A = Arch(17); W, D, n = 19.2, 7.6, 6; bw = W / n; S = '#c8806c'; T = '#f0dcc8'; H = 5.6
    for side in (0, 1):
        A.at(0, 0, 0, side * math.pi); z = D / 2
        for i in range(n):
            x = -W / 2 + (i + .5) * bw; c = dim(S, A.R.uniform(.92, 1.08))
            for f in range(2):
                y0 = f * 2.8; hole = [(x - .55, x + .55, .05, 2.05)] if f == 0 and not side else [(x - .62, x + .62, y0 + .8, y0 + 2.1)]
                for a, b, u, v in hole: A.rect(x - bw / 2, a, y0, y0 + 2.8, z, dim(c, .86), c); A.rect(b, x + bw / 2, y0, y0 + 2.8, z, dim(c, .86), c); A.rect(a, b, v, y0 + 2.8, z, c); (u > y0 + .1) and A.rect(a, b, y0, u, z, dim(c, .86), c)
                if f == 0 and not side:      # 石库门
                    A.rect(x - .55, x + .55, .05, 2.05, z - .12, '#3a3040', '#54485c'); A.rect(x - .02, x + .02, .05, 2.05, z - .11, '#1e1a28'); [A.rect(x + s * .14 - .05, x + s * .14 + .05, 1.0, 1.1, z - .10, '#e0b060') for s in (-1, 1)]; [A.box(x + s * .68 - .13, x + s * .68 + .13, 0, 2.2, z, z + .12, dim(T, .9), T, skip='bd') for s in (-1, 1)]; A.box(x - .95, x + .95, 2.1, 2.35, z, z + .2, T, dim(T, 1.05), skip='b'); A.poly([(x + .85 * math.cos(t), 2.35 + .5 * math.sin(t), z + .12) for t in [k / 8 * math.pi for k in range(9)]], dim(T, .98))
                else: A.window(x - .62, x + .62, y0 + .8, y0 + 2.1, z, False, (4, 2), .12, T, '#a05848', .08, True, None, .18)
            A.box(x - bw / 2 - .12, x - bw / 2 + .12, 0, H, z, z + .1, dim(T, .88), T, skip='bd')
        A.box(-W / 2 - .05, W / 2 + .05, 2.7, 2.9, z, z + .1, T, skip='b'); A.box(-W / 2 - .1, W / 2 + .1, H - .12, H + .05, z - .1, z + .35, dim(T, .95), T)
    A.at(); R = 2.5; a, b = W / 2 + .15, D / 2 + .45
    for s in (0, 1):
        A.at(0, 0, 0, s * math.pi); m = 48
        for j in range(m): x0, x1 = -a + 2 * a * j / m, -a + 2 * a * (j + 1) / m; k = .90 + .16 * (j % 2); A.q((x0, H, b), (x1, H, b), (x1, H + R, 0), (x0, H + R, 0), dim('#b86454', k), dim('#dc8a74', k))
        for i in range(3):
            x = (i - 1) * 6.2 + (1.4 if s else 0); y0, zz = H + .55, b - 1.0; A.box(x - .75, x + .75, y0, y0 + 1.25, zz - 1.7, zz, dim(T, .92), T, skip='bd'); A.window(x - .5, x + .5, y0 + .28, y0 + 1.0, zz + .01, False, (3, 1), .08, T, '#a05848', .06, False, None, .4); A.q((x - .95, y0 + 1.18, zz + .2), (x, y0 + 1.65, zz + .2), (x, y0 + 1.65, zz - 2.7), (x - .95, y0 + 1.18, zz - 2.0), '#b05c4e'); A.q((x, y0 + 1.65, zz + .2), (x + .95, y0 + 1.18, zz + .2), (x + .95, y0 + 1.18, zz - 2.0), (x, y0 + 1.65, zz - 2.7), '#d8866f'); A.poly([(x - .95, y0 + 1.18, zz + .18), (x + .95, y0 + 1.18, zz + .18), (x, y0 + 1.65, zz + .18)], T)
    A.at(); A.box(-a, a, H + R - .06, H + R + .12, -.16, .16, '#a85a4c', '#e09a84')
    for s in (-1, 1):
        A.poly([(s * W / 2, 0, s * D / 2), (s * W / 2, 0, -s * D / 2), (s * W / 2, H, -s * D / 2), (s * W / 2, H + R - .2, 0), (s * W / 2, H, s * D / 2)], dim(S, .92)); A.box(s * W / 2 - .2, s * W / 2 + .2, H + R - .9, H + R + .9, -.5, .5, '#b87060', '#d89480')
    for x in (-6.4, 0.2, 6.6): A.box(x - .35, x + .35, H + R - .6, H + R + 1.0, -1.2, -.5, '#b06a5a', '#d48c78'); A.box(x - .42, x + .42, H + R + 1.0, H + R + 1.12, -1.27, -.43, T)
    return A.done('lilong')


def flats():
    """三十年代的公寓：圆角阳台，一层一条"""
    A = Arch(19); S = '#f0cdb4'; T = '#f8ecdc'; W, D = 15, 10; y = A.round4(W, D, [F(3.2, .56, 0, 2.3, sill=False, trim=.1, rust=4)], 5, T); A.cornice(W, D, y, T, .4, close=False); n = 6; y2 = A.round4(W, D, [F(2.5, .50, .5, 1.5, trim=.05, bars=(3, 2)) for _ in range(n)], 6, S, y)
    for s in (0, 1):
        A.at(0, 0, 0, s * math.pi)
        for f in range(n):
            yy = y + f * 2.5
            for x in (-3.75, 3.75):
                P = [(x + 1.9 * math.sin(t) * (1 if abs(math.sin(t)) < .99 else 1), D / 2 + 1.05 * max(0, math.cos(t)) ** .5) for t in [-math.pi / 2 + k / 10 * math.pi for k in range(11)]]
                for (ax, az), (bx, bz) in zip(P, P[1:]): A.q((ax, yy + .30, az), (bx, yy + .30, bz), (bx, yy + 1.0, bz), (ax, yy + 1.0, az), dim(T, .92), T); i_ = lambda px, pz: (x + (px - x) * .94, pz - .07); A.q((i_(bx, bz)[0], yy + .30, i_(bx, bz)[1]), (i_(ax, az)[0], yy + .30, i_(ax, az)[1]), (i_(ax, az)[0], yy + 1.0, i_(ax, az)[1]), (i_(bx, bz)[0], yy + 1.0, i_(bx, bz)[1]), dim(T, .7), dim(T, .8)); A.q((ax, yy + 1.0, az), (bx, yy + 1.0, bz), (i_(bx, bz)[0], yy + 1.0, i_(bx, bz)[1]), (i_(ax, az)[0], yy + 1.0, i_(ax, az)[1]), T)
                A.poly([(px, yy + .36, pz) for px, pz in P], '#d8b8a8'); A.poly([(px, yy + .30, pz) for px, pz in reversed(P)], dim(T, .62))
            A.box(-W / 2 - .02, W / 2 + .02, yy + .22, yy + .34, D / 2, D / 2 + .1, T, skip='b')
    A.at(); A.cornice(W, D, y2, T, .5); A.parapet(W, D, y2 + .1, .7, S); A.roof(W, D, y2 + .13, '#c8a498'); rooftop(A, W, D, y2 + .13, 4, n=4); t = y2 + .13; A.put(paint(cyl(1.15, 1.15, 2.0, MATS_['masonry'](), 20, (4.6, t + 2.6, -2.2)), '#c07868', '#e0a088', 1, t, t + 3.4)); A.put(tint(cyl(.05, 1.3, .8, MATS_['masonry'](), 20, (4.6, t + 4.0, -2.2)), lambda c: L('#8a98b8'))); [A.box(4.6 + a - .07, 4.6 + a + .07, t, t + 1.7, -2.2 + b - .07, -2.2 + b + .07, '#7a7898') for a in (-.7, .7) for b in (-.7, .7)]; return A.done('flats')


ALL = dict(customs=customs, domebank=domebank, peace=peace, chinabank=chinabank, palaceA=lambda: palace('palaceA', 14, 12, BRICK, WHITE, 21, 3, 5, 'a'), palaceB=lambda: palace('palaceB', 15, 12, PINK, CREAM, 23, 3, 5, 'b'), palaceC=lambda: palace('palaceC', 13, 11, CREAM, WHITE, 25, 3, 5, 'c'), manor=manor, lilong=lilong, flats=flats)
if __name__ == '__main__':
    reset(); out, only = sys.argv[1], sys.argv[2:]; export(out, [f() for n, f in ALL.items() if not only or n in only])
