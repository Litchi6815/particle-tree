"""七夕的星海小站：从银河开下来的蒸汽列车、鹊桥站、站牌、路灯、打开的皮箱、望远镜、同心锁栏杆，还有隔海相望的两座小岛（牛郎的草庐、织女的织楼）。
用法：python3 tools/blender/xing.py /tmp/xing.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cn import *
from kit import _obj
import bmesh
from feng import tubes, posy, wheel, hs, flat, shingles, T, RX, RY, RZ, MT, WD
from hai import cylz, cylx, cyly
from plants import Grow, FIVE
NV, NV2 = '#1c2c6c', '#3a56b0'; BR, BR2 = '#c08c34', '#ffe08c'; DK, DK2 = '#1c2238', '#3c4668'; CR = '#f4ead0'; QI = {**QING} if 'QING' in globals() else None
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a)))); N0 = lambda *a: .5 + .5 * noise.noise(V(a))
GOLD = lambda: MT()
GLOW = lambda: MATS_['paper']()


def spoke(s, x, y, z, r, n=12, w=.10, col='#b8343c', col2='#e8605c'):
    """带辐条的大铁轮，轴朝 z"""
    M0 = s.M.copy(); o = lathe([(r * .80, -w / 2), (r, -w / 2), (r * 1.0, w / 2), (r * .80, w / 2), (r * .80, -w / 2)], MT(), 22); o.data.transform(T(x, y, z) @ RX(math.pi / 2)); s.put(flat(o, col))
    o = lathe([(r * 1.0, -w / 2 - .03), (r * 1.10, -w / 2 - .03), (r * 1.10, -w / 2 + .02), (r, -w / 2 + .02)], MT(), 22); o.data.transform(T(x, y, z) @ RX(math.pi / 2)); s.put(flat(o, '#b8c4d4'))
    for i in range(n): s.M = M0 @ T(x, y, z) @ RZ(i / n * TAU); s.box(.08, r * .84, -.022 * r / .5, .022 * r / .5, -w * .28, w * .28, col, col2)
    s.M = M0; cylz(s, x, y, z, r * .22, w * 1.35, '#e8c468', 12)


def tou():
    """蒸汽机车：车头朝 +x，长 8.4，轨面 y=0。藏青锅炉、黄铜箍、大红轮子"""
    s = Arch(3); Y = 2.02
    # 锅炉：前头烟箱，中间三道铜箍
    prof = [(0, 3.62), (.52, 3.62), (.70, 3.54), (.78, 3.40), (.78, 2.30), (.80, 2.28), (.80, -1.25), (0, -1.25)]; o = lathe([(r, y) for r, y in prof], MT(), 28); o.data.transform(T(0, Y, 0) @ RZ(-math.pi / 2)); s.put(tint(o, lambda c: mix(L(DK), L(DK2), min(1, max(0, (c.y - 1.3) / 1.4))) if c.x > 2.29 else mix(L(NV), L(NV2), min(1, max(0, (c.y - 1.3) / 1.4)))))
    for x in (2.28, 1.10, -.10, -1.18): o = lathe([(.795, -.045), (.835, -.045), (.835, .045), (.795, .045)], GOLD(), 28); o.data.transform(T(x, Y, 0) @ RZ(-math.pi / 2)); s.put(flat(o, '#f0c860'))
    # 烟箱门、把手、头灯
    o = lathe([(0, .16), (.20, .15), (.46, .08), (.56, 0), (.56, -.04)], MT(), 24); o.data.transform(T(3.62, Y, 0) @ RZ(-math.pi / 2)); s.put(flat(o, '#2c3858')); cylx(s, 3.80, Y, 0, .07, .10, '#ffd870', 10); [s.box(3.64, 3.72, Y + a - .02, Y + a + .02, -.42, .12, '#d8a848', '#ffe08c') for a in (-.20, .20)]
    cylx(s, 3.50, Y + 1.02, 0, .27, .46, '#c89438', 18); o = lathe([(0, .03), (.22, .02), (.23, -.05)], GLOW(), 18); o.data.transform(T(3.72, Y + 1.02, 0) @ RZ(-math.pi / 2)); s.put(flat(o, '#fff8dc')); s.box(3.36, 3.64, Y + .74, Y + .82, -.14, .14, '#8c6428', '#d8a848')
    # 烟囱、沙箱、汽包（铜顶）、安全阀、汽笛
    s.put(tint(lathe([(.20, 0), (.22, .10), (.20, .60), (.27, .72), (.36, .86), (.37, .94), (.30, .95), (.24, .80), (0, .70)], MT(), 20, (2.90, Y + .72, 0)), lambda c: L('#f0c860') if c.y > Y + 1.50 else mix(L(DK), L(DK2), (c.y - Y - .7) / .9)))
    for x, r, h, cu in ((1.62, .30, .42, 1), (.42, .36, .52, 1)): s.put(flat(lathe([(r * 1.18, 0), (r * 1.02, .08), (r, h * .55), (r * .80, h * .85), (r * .40, h), (0, h * 1.03)], GOLD() if cu else MT(), 20, (x, Y + .72, 0)), '#f4cc68' if cu else NV))
    for x, z in ((-.55, .10), (-.55, -.10)): cyly(s, x, Y + .76, z, .045, .34, '#e8bc58', 8)
    cyly(s, -.85, Y + .76, 0, .06, .26, '#ffe08c', 10)
    # 走台、扶手、水泵、管子
    for e in (-1, 1):
        s.box(-1.3, 3.25, 1.36, 1.44, e * .84 - (.40 if e < 0 else 0), e * .84 + (.40 if e > 0 else 0), '#2c3858', '#5868a0'); s.box(-1.3, 3.25, 1.30, 1.37, e * 1.225 - .02, e * 1.225 + .02, '#d8a848', '#ffe08c'); tubes(s, [(-1.2, Y + .42, e * .74), (3.3, Y + .42, e * .74)], .022, '#ffe08c', n=5); [s.put(flat(ball(.035, MT(), (x, Y + .42, e * .74), (1, 1, 1), 6), '#d8a848')) for x in (-1.0, .2, 1.4, 2.6, 3.2)]
        cylx(s, .9, 1.74, e * 1.02, .20, 1.0, '#c89438', 14); tubes(s, [(1.45, 1.74, e * 1.02), (2.0, 1.76, e * 1.04), (2.3, 2.1, e * .92), (2.42, 2.5, e * .66)], .04, '#d89c48', n=6)
        cylx(s, 2.88, .74, e * 1.04, .26, .92, '#24305c', 16); cylx(s, 3.36, .74, e * 1.04, .20, .08, '#f0c860', 14); cylx(s, 2.40, .74, e * 1.04, .27, .05, '#f0c860', 16)
        # 轮子和连杆
        [spoke(s, x, .62, e * .80, .56, 12, .12) for x in (1.62, .36, -.90)]; [spoke(s, x, .36, e * .78, .32, 8, .10) for x in (2.96,)]
        s.box(-.98, 1.70, .52, .62, e * .97 - .03, e * .97 + .03, '#b8c4d8', '#eef4ff'); s.box(.30, 2.44, .69, .77, e * 1.05 - .03, e * 1.05 + .03, '#c8d0e0', '#ffffff'); [cylz(s, x, .57, e * 1.0, .07, .12, '#ffe08c', 10) for x in (-.90, .36, 1.62)]
    # 车架、排障器、缓冲梁
    s.box(-2.95, 3.55, .84, 1.10, -.62, .62, DK, DK2); s.box(3.50, 3.74, .78, 1.18, -1.20, 1.20, '#a82c34', '#e0524c'); [cylx(s, 3.86, .98, z, .15, .16, '#c8d0e0', 14) for z in (-.78, .78)]; [s.q((3.74, .72, z0), (4.22, .12, z1), (4.22, .12, z1 + .09), (3.74, .72, z0 + .09), '#7c2430', '#e0524c') for z0, z1 in [(-1.0 + i * .22, -.62 + i * .137) for i in range(10)]]; s.box(4.16, 4.26, .08, .17, -.66, .72, '#d8a848', '#ffe08c')
    # 驾驶室：弧顶、亮着灯的窗
    X0, X1 = -3.05, -1.22; W = 1.24
    for e in (-1, 1): z0, z1 = (e * W - .05, e * W + .05); s.box(X0, X1, 1.10, 1.96, z0, z1, NV, NV2); [s.box(a, b, 1.96, 2.86, z0, z1, NV, NV2) for a, b in ((X0, X0 + .14), (X1 - .14, X1), (-2.20, -2.07))]; s.box(X0, X1, 2.86, 3.02, z0, z1, NV, NV2); s.box(X0 + .1, X1 - .1, 1.92, 1.99, e * W - .08, e * W + .08, '#d8a848', '#ffe08c'); s.box(X0 + .22, X1 - .22, 1.30, 1.34, e * W - .06, e * W + .062, '#d8a848', '#ffe08c'); s.box(X0 + .22, X1 - .22, 1.72, 1.76, e * W - .06, e * W + .062, '#d8a848', '#ffe08c')
    for x in (X1 - .04,): s.box(x - .04, x + .04, 1.10, 3.02, -W, W, NV, NV2)
    s.box(X0, X1, 1.08, 1.16, -W, W, '#6c4428', '#a8743c')
    for z in (-.86, .86): s.q((X1 + .012, 2.24, z + .26), (X1 + .012, 2.24, z - .26), (X1 + .012, 2.84, z - .26), (X1 + .012, 2.84, z + .26), '#ffdc90', '#fff4d0', 'paper')
    n = 12; R_ = 1.42
    for i in range(n): a0, a1 = [math.pi * (.10 + .80 * k / n) for k in (i, i + 1)]; f = lambda a, r: (math.cos(a) * r, 3.0 - .42 + math.sin(a) * r * .62); (z0, y0), (z1, y1) = f(a0, R_), f(a1, R_); s.q((X1 + .22, y0, z0), (X0 - .30, y0, z0), (X0 - .30, y1, z1), (X1 + .22, y1, z1), '#24305c', '#4c64a8'); (u0, v0), (u1, v1) = f(a0, R_ - .07), f(a1, R_ - .07); s.q((X0 - .30, v0, u0), (X1 + .22, v0, u0), (X1 + .22, v1, u1), (X0 - .30, v1, u1), '#6c4428', '#8c5c34'); [s.q(*(((X, y0, z0), (X, y1, z1), (X, v1, u1), (X, v0, u0))[::d]), '#f0c860', '#ffe08c') for X, d in ((X1 + .22, 1), (X0 - .30, -1))]
    # 星徽
    for e in (-1, 1): st = [(math.cos(math.pi / 2 + i * math.pi / 5) * (.17 if i % 2 == 0 else .075) - 2.13, 1.54 + math.sin(math.pi / 2 + i * math.pi / 5) * (.17 if i % 2 == 0 else .075), e * (W + .068)) for i in range(10)]; s.poly(st if e > 0 else st[::-1], '#ffe08c')
    # 煤水车的一小截：装着星星
    s.box(-4.35, -3.25, .90, 2.05, -1.16, 1.16, NV, NV2); s.box(-4.42, -3.18, 2.03, 2.12, -1.22, 1.22, '#d8a848', '#ffe08c'); s.box(-4.38, -3.22, .84, .92, -1.20, 1.20, '#d8a848', '#ffe08c'); [spoke(s, x, .36, e * .78, .32, 8, .10) for x in (-3.98, -3.46) for e in (-1, 1)]; rd = random.Random(4); [s.put(flat(ball(rd.uniform(.14, .22), GLOW(), (-3.8 + rd.uniform(-.40, .40), 2.10 + rd.uniform(0, .20), rd.uniform(-.85, .85)), (1, .85, 1), 7), rd.choice(['#fff0b0', '#c8e4ff', '#ffd0f0']))) for _ in range(16)]
    return s.done('tou')


def che(lod=0):
    """客车厢：藏青车身、奶油窗带、黄铜腰线，一排暖黄的窗；长 9，居中，轨面 y=0"""
    s = Arch(5); Lh, W, Y0, Y1, Y2 = 4.35, 1.30, .92, 1.72, 2.84
    s.box(-Lh, Lh, Y0 - .20, Y0, -W + .1, W - .1, DK, DK2)
    for e in (-1, 1):
        s.M = Matrix() if e > 0 else RY(math.pi); s.box(-Lh, Lh, Y0, Y1, W - .08, W, NV, NV2); s.box(-Lh, Lh, Y1 - .04, Y1 + .03, W, W + .045, '#d8a848', '#ffe08c'); s.box(-Lh, Lh, Y0 + .10, Y0 + .14, W, W + .025, '#d8a848', '#ffe08c'); s.box(-Lh, Lh, Y2, Y2 + .16, W - .08, W + .03, '#d8a848', '#ffe08c')
        xs = [-2.70 + i * 1.08 for i in range(6)]; ed = [-Lh] + sum([[x - .36, x + .36] for x in xs], []) + [Lh]
        for a, b in zip(ed[::2], ed[1::2]): s.box(a, b, Y1 + .03, Y2, W - .08, W, '#e8dcb8', '#fff6dc')
        for x in xs:
            s.rect(x - .36, x + .36, Y1 + .14, Y2 - .10, W - .05, '#ffc878', '#fff0c4', 'paper'); s.box(x - .36, x + .36, Y1 + .03, Y1 + .14, W - .08, W, '#e8dcb8', '#fff6dc'); s.box(x - .36, x + .36, Y2 - .10, Y2, W - .08, W, '#e8dcb8', '#fff6dc'); s.box(x - .39, x + .39, Y1 + .10, Y1 + .15, W - .02, W + .05, '#b07c30', '#ffe08c'); s.box(x - .015, x + .015, Y1 + .14, Y2 - .10, W - .06, W - .02, '#8c6428', '#c89848')
            [s.poly([(x + d * .36, Y2 - .10, W - .04), (x + d * .36, Y1 + .62, W - .04), (x + d * .20, Y2 - .32, W - .04), (x + d * .04, Y2 - .10, W - .04)][::d], '#b8406c') for d in (-1, 1)]
        for x in (-3.80, 3.80): s.box(x - .34, x + .34, Y0 + .02, Y2 - .06, W - .02, W + .03, '#6c2c40', '#a84c5c'); s.rect(x - .20, x + .20, Y1 + .12, Y2 - .24, W + .036, '#ffd488', '#fff4d0', 'paper'); s.box(x + .22, x + .27, 1.50, 1.90, W + .03, W + .07, '#e8bc58', '#ffe9a0'); [s.box(x - .34, x + .34, Y0 - .30 - k * .26, Y0 - .25 - k * .26, W - .15 + k * .12, W + .14 + k * .12, DK, DK2) for k in (0, 1)]
        s.M = Matrix()
        for bx in (-2.9, 2.9): s.box(bx - .95, bx + .95, .42, .60, e * .92 - .05, e * .92 + .05, DK, DK2); [spoke(s, bx + d, .36, e * .78, .32, 8, .10) for d in (-.58, .58)]
    n = 10
    for i in range(n): f = lambda a, r: (math.cos(a) * r, Y2 + .10 + math.sin(a) * r * .42); a0, a1 = [math.pi * k / n for k in (i, i + 1)]; (z0, y0), (z1, y1) = f(a0, W + .10), f(a1, W + .10); s.q((Lh + .12, y0, z0), (-Lh - .12, y0, z0), (-Lh - .12, y1, z1), (Lh + .12, y1, z1), '#24305c', '#4c64a8'); [s.poly([(X, Y2 + .10, 0), (X, y0, z0), (X, y1, z1)][::d], '#1c2c6c') for X, d in ((Lh + .10, 1), (-Lh - .10, -1))]
    [cyly(s, x, Y2 + .58, 0, .13, .16, '#f0c860', 10) for x in (-3.0, -1.0, 1.0, 3.0)]
    for d in (-1, 1): s.box(min(d * Lh, d * (Lh - .06)), max(d * Lh, d * (Lh - .06)), Y0, Y2 + .10, -W, W, NV, NV2); s.M = RY(d * math.pi / 2); s.rect(-.30, .30, 1.40, 2.60, Lh + .005, '#ffd488', '#fff4d0', 'paper'); s.M = Matrix(); s.box(min(d * Lh, d * (Lh + .32)), max(d * Lh, d * (Lh + .32)), .74, .86, -.12, .12, DK, DK2)
    return s.done('che')


XQ = dict(SHAN, wall='#f4e8dc', wood='#8a3c44', wood2='#c8706a', tile='#2c3f94', tile2='#7690e8', rim='#f0c868', stone='#9a9cc0', stone2='#dcdcf0', door='#7c3440', snow=0)


def ting():
    """鹊桥站：架在水上的木站台，蓝瓦金脊的候车亭，长椅、挂钟、灯笼；站台面 y=0，轨道在 -z 那边，台阶在 +z 那边"""
    s = Cn(31, XQ, 0); W = 14.0; C, C2 = '#7c5444', '#d8a880'
    for i in range(35): x = -W / 2 + i * .4; k = .92 + .14 * hs(i, 1); s.box(x + .012, x + .388, -.10, .0 - .006 * hs(i, 3), -1.62, 1.62, dim('#a87858', k), dim('#e0b48c', k))
    s.box(-W / 2, W / 2, -.12, -.09, -1.55, 1.55, '#3c2c38'); [s.box(-W / 2, W / 2, -.40, -.12, z - .10, z + .10, dim(C, .8), C) for z in (-1.35, 1.35)]; [s.box(x - .11, x + .11, -2.8, -.14, z - .11, z + .11, dim(C, .55), C) for x in [-6.6 + i * 2.2 for i in range(7)] for z in (-1.3, 1.3)]; s.box(-W / 2, W / 2, .0, .014, -1.36, -1.24, '#f4c860', '#ffe8a0')
    [s.box(3.0, 5.4, -.17 - k * .17, -.10 - k * .17, 1.62 + k * .34, 1.98 + k * .34, '#a87858', '#e0b48c') for k in range(4)]; [s.box(x - .05, x + .05, -.75, -.10, 1.64, 2.95, C, C2) for x in (3.1, 5.3)]
    M0 = T(-1.9, 0, .10); s.M = M0; w, d = 7.2, 2.3; s.posts(w, d, 0, 2.75, 4, 1, .10); s.eave(w, d, 2.62, .32, .55, .30) if False else None; s.hip(w, d, 2.80, 1.25, .95, .62)
    for e in (-1, 1): s.M = M0 @ T(0, 0, 0); s.box(-w / 2, w / 2, 2.52, 2.70, e * d / 2 - .06, e * d / 2 + .06, XQ['wood'], XQ['wood2']); s.box(-w / 2, w / 2, 2.40, 2.45, e * d / 2 - .03, e * d / 2 + .03, '#e8bc58', '#ffe08c')
    s.M = M0; n = 4
    for i in range(n): x0, x1 = -w / 2 + w * i / n, -w / 2 + w * (i + 1) / n; s.rail(x0, x1, 0, d / 2, .82); [s.box(x0 + .1 + j * (x1 - x0 - .2) / 9 - .012, x0 + .1 + j * (x1 - x0 - .2) / 9 + .012, 2.12, 2.42, e * d / 2 - .012, e * d / 2 + .012, XQ['wood'], XQ['wood2']) for j in range(10) for e in (-1, 1)]; [s.box(x0, x1, 2.10, 2.14, e * d / 2 - .02, e * d / 2 + .02, XQ['wood'], XQ['wood2']) for e in (-1, 1)]
    s.box(-2.9, 2.9, .40, .46, .46, .92, '#a86c54', '#e4a884'); s.box(-2.9, 2.9, .62, .90, .94, .98, '#a86c54', '#e4a884'); [s.box(x - .04, x + .04, 0, .42, .52, .88, XQ['wood'], XQ['wood2']) for x in (-2.6, 0, 2.6)]
    [s.lamp(x, 2.28, -.62, .21) for x in (-2.7, -.9, .9, 2.7)]
    # 挂钟：檐下双面圆钟，指着七点七分
    s.M = M0 @ T(w / 2 + .62, 2.02, 0) @ RY(math.pi / 2); tubes(s, [(0, .74, 0), (0, .36, 0)], .022, '#d8a848')
    for f in (0, 1): s.M = M0 @ T(w / 2 + .62, 2.02, 0) @ RY(math.pi / 2 + f * math.pi); s.poly([(math.cos(a) * .30, math.sin(a) * .30, .075) for a in [i / 24 * TAU for i in range(24)]], '#fff6dc', 'paper'); s.M = s.M @ T(0, 0, .085); [s.put(flat(tube([(0, 0, 0), (math.sin(a) * l, math.cos(a) * l, 0)], r, MT(), 5, 3), '#2c2850')) for a, l, r in ((7.12 / 12 * TAU, .15, .016), (7 / 60 * TAU, .23, .011))]; [s.box(-.012, .012, .22, .26, -.004, .006, '#2c2850') if False else None for _ in range(1)]
    s.M = M0 @ T(w / 2 + .62, 2.02, 0) @ RY(math.pi / 2); o = lathe([(.30, -.07), (.36, -.07), (.36, .07), (.30, .07)], MT(), 26); o.data.transform(RX(math.pi / 2)); s.put(flat(o, '#f0c45c')); s.M = Matrix()
    # 站台尽头的小花箱、系船桩
    [(s.box(x - .62, x + .62, 0, .34, 1.16, 1.52, '#8a4c44', '#c47c68')) for x in (-6.2, 6.3)]; [s.put(flat(lathe([(.10, 0), (.10, .5), (.13, .52), (.13, .60), (0, .64)], WD(), 10, (x, 0, -1.48)), '#b07c60')) for x in (-6.8, 6.8)]
    return s.done('ting')


def pai():
    """站牌：两根木柱、小瓦檐、白底牌面（字在网页里贴），牌面朝 +z，中心高 1.55"""
    s = Cn(32, XQ, 0); C, C2 = XQ['wood'], XQ['wood2']; [s.box(x - .07, x + .07, 0, 2.25, -.07, .07, C, C2) for x in (-1.22, 1.22)]; s.box(-1.22, 1.22, 1.02, 2.06, -.045, .045, '#e4dcec', '#ffffff'); [s.box(-1.24, 1.24, y, y + .06, -.06, .06, C, C2) for y in (.98, 2.05)]; s.gable(2.5, .34, 2.22, .26, (.16, .20), .10); [s.put(flat(lathe([(.20, 0), (.22, .10), (.13, .16)], MT(), 12, (x, -.02, 0)), '#a8a4c8')) for x in (-1.22, 1.22)]; return s.done('pai')


def xiang():
    """旅行皮箱：一只打开着靠在另外两只上，箱盖里衬着奶油色的布（照片在网页里插），边上一卷星图、一顶帽子"""
    s = Arch(33); A, A2, B, B2 = '#8a4c34', '#d08858', '#2c4c84', '#6c94d0'; G, G2 = '#d8a848', '#ffe08c'
    def case(x0, x1, y0, y1, z0, z1, c, c2): s.box(x0, x1, y0, y1, z0, z1, c, c2); [s.box(x - .035, x + .035, y0 - .008, y1 + .008, z0 - .012, z1 + .012, dim(c, .62), dim(c2, .74)) for x in (x0 + .20, x1 - .20)]; [s.box(a, b, c_, d, e, f, G, G2) for a, b, c_, d, e, f in [(x, x + .07, y, y + .07, z, z + .03) for x in (x0 - .01, x1 - .06) for y in (y0 - .01, y1 - .06) for z in (z1 - .012,)]]; s.put(flat(tube([((x0 + x1) / 2 - .13, (y0 + y1) / 2, z1), ((x0 + x1) / 2 - .10, (y0 + y1) / 2, z1 + .08), ((x0 + x1) / 2 + .10, (y0 + y1) / 2, z1 + .08), ((x0 + x1) / 2 + .13, (y0 + y1) / 2, z1)], .018, WD(), 6, 14), dim(c, .7)))
    case(-.62, .62, 0, .30, -.42, .40, B, B2)
    # 打开的那只：箱底平放在蓝箱子上，箱盖往后仰
    Y = .30; s.box(-.56, .56, Y, Y + .03, -.40, .36, A, A2); [s.box(a, b, Y, Y + .22, c, d, A, A2) for a, b, c, d in ((-.56, .56, .33, .36), (-.56, .56, -.40, -.37), (-.56, -.53, -.40, .36), (.53, .56, -.40, .36))]; s.rect(-.53, .53, Y + .02, Y + .21, .331, '#e8d8b8') if False else None; s.poly([(-.53, Y + .035, .33), (.53, Y + .035, .33), (.53, Y + .035, -.37), (-.53, Y + .035, -.37)], '#f4e6c8'); [s.box(x - .035, x + .035, Y - .005, Y + .225, .35, .372, dim(A, .6), dim(A2, .7)) for x in (-.34, .34)]; s.box(-.06, .06, Y + .10, Y + .22, .355, .385, G, G2)
    s.M = T(0, Y + .22, -.385) @ RX(-.30); s.box(-.56, .56, 0, .72, -.10, -.07, A, A2); [s.box(a, b, c, d, -.10, .02, A, A2) for a, b, c, d in ((-.56, .56, .69, .72), (-.56, -.53, 0, .72), (.53, .56, 0, .72), (-.56, .56, 0, .03))]; s.poly([(-.53, .03, -.066), (.53, .03, -.066), (.53, .69, -.066), (-.53, .69, -.066)], '#fff4dc'); [s.box(-.53, .53, y, y + .02, -.064, -.056, '#c85c6c', '#f08c98') for y in (.36,)]; [s.box(x - .035, x + .035, 0, .73, -.118, -.098, dim(A, .6), dim(A2, .7)) for x in (-.34, .34)]; s.M = Matrix()
    # 旁边立着的小箱子、星图卷、帽子
    s.M = T(.98, 0, -.06) @ RY(-.35); case(-.20, .20, 0, .52, -.34, .34, '#a83c4c', '#e87c84'); s.M = Matrix(); s.put(flat(lathe([(.23, 0), (.24, .012), (.13, .03), (.125, .13), (.09, .165), (0, .17)], MT(), 24, (.98, .525, -.06)), '#f0dcb0')); s.put(flat(lathe([(.128, .032), (.131, .034), (.129, .062), (.125, .062)], MT(), 24, (.98, .525, -.06)), '#3c5cb0'))
    [tubes(s, [(-.40 + d, Y + .24, .20 + d * .3), (.30 + d, Y + .27, .26)], .038, c, n=8) for d, c in ((0, '#fff2d4'), (.05, '#e4ecff'))]
    return s.done('xiang')


def wang():
    """黄铜望远镜，三脚架；镜筒朝 +x 斜着指向天"""
    s = Arch(34); [tubes(s, [(0, 1.18, 0), (math.cos(a) * .52, 0, math.sin(a) * .52)], .030, '#a8684c') for a in (.5, 2.6, 4.7)]; [tubes(s, [(math.cos(a) * .24, .60, math.sin(a) * .24), (math.cos(b) * .24, .60, math.sin(b) * .24)], .012, '#e8bc58', n=5) for a, b in ((.5, 2.6), (2.6, 4.7), (4.7, .5))]; cyly(s, 0, 1.14, 0, .09, .14, '#e8bc58', 14); s.put(flat(ball(.10, MT(), (0, 1.32, 0), (1, 1, 1), 14), '#f4d070'))
    s.M = T(0, 1.40, 0) @ RZ(.62); cylx(s, .10, .02, 0, .105, 1.10, NV2, 20); [cylx(s, x, .02, 0, r, .07, '#f0c860', 20) for x, r in ((-.45, .118), (.20, .116), (.64, .135))]; cylx(s, .82, .02, 0, .128, .32, '#d8a848', 20); cylx(s, -.66, .02, 0, .062, .36, '#f0c860', 16); cylx(s, -.86, .02, 0, .078, .06, '#2c2850', 16); cylx(s, .985, .02, 0, .105, .02, '#bcdcff', 20); cylx(s, -.20, .17, 0, .030, .42, '#f0c860', 10); return s.done('wang')


def suo():
    """同心锁栏杆：一段铁艺矮栏，挂满小锁和红绸；沿 x 长 2.6"""
    s = Arch(35); rd = random.Random(8); [tubes(s, [(x, 0, 0), (x, 1.02, 0)], .035, '#5c5890', n=8) for x in (-1.3, 0, 1.3)]; [s.put(flat(ball(.06, MT(), (x, 1.06, 0), (1, 1, 1), 10), '#f0c860')) for x in (-1.3, 0, 1.3)]; [tubes(s, [(-1.3, y, 0), (1.3, y, 0)], .022, '#6c68a4', n=6) for y in (.22, .92)]
    for i in range(12): x = -1.2 + i * .2 + (.1 if i >= 6 else 0) * 0; tubes(s, [(x, .22, 0), (x, .92, 0)], .010, '#7c78b4', n=4); tubes(s, [(x + math.cos(a) * .075, .56 + math.sin(a) * .16, 0) for a in [k / 10 * TAU for k in range(11)]], .008, '#7c78b4', n=3, k=12)
    for i in range(20):
        x, y, z = rd.uniform(-1.2, 1.2), rd.choice((.92, .92, .92, .50)), rd.choice((-1, 1)) * .035; c = rd.choice(('#f0c04c', '#e85c6c', '#f4a8c0', '#6cb4e8', '#f0d890', '#c8d0e8')); a = rd.uniform(-.25, .25); s.M = T(x, y, z) @ RZ(a); tubes(s, [(-.032, -.09, 0), (-.032, -.03, 0), (0, .012, 0), (.032, -.03, 0), (.032, -.09, 0)], .008, '#d8dcec', n=4, k=8); hrt = [(16 * math.sin(t) ** 3 * .0048, (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) * .0048 - .15) for t in [k / 16 * TAU for k in range(16)]] if i % 2 else [(math.cos(t) * .068, math.sin(t) * .058 - .145) for t in [k / 12 * TAU for k in range(12)]]
        for zz, d in ((.022, 1), (-.022, -1)): P = [(u, v, zz) for u, v in (hrt[::-1] if (i % 2) else hrt)]; s.poly(P if d > 0 else P[::-1], c)
        n = len(hrt); [s.q((u0, v0, -.022), (u1, v1, -.022), (u1, v1, .022), (u0, v0, .022), dim(c, .75)) for (u0, v0), (u1, v1) in zip((hrt[::-1] if i % 2 else hrt), (hrt[::-1] if i % 2 else hrt)[1:] + (hrt[::-1] if i % 2 else hrt)[:1])]
    s.M = Matrix()
    for x in (-1.02, -.35, .52, 1.12): [s.put(flat(ribbon([(x, .93, .04), (x + d * .04, .74, .08), (x + d * .10, .52 - .06 * d, .05), (x + d * .07, .34, .09)], .055, MT()), '#e83c4c')) for d in (-1, 1)]; s.put(flat(ball(.045, MT(), (x, .92, .05), (1.3, 1, .8), 8), '#ff6c6c'))
    return s.done('suo')


def deng():
    """站台灯：弯头铁柱，挂一盏五角星灯；灯心高 2.55"""
    s = Arch(36); s.put(flat(lathe([(.17, 0), (.17, .08), (.09, .16), (.05, .40), (.045, 2.5), (.06, 2.55), (0, 2.6)], MT(), 14), '#4c4884')); tubes(s, [(0, 2.5, 0), (0, 2.95, 0), (.18, 3.12, 0), (.40, 3.08, 0), (.46, 2.96, 0)], .028, '#5c58a0', n=8, k=18); tubes(s, [(.46, 2.96, 0), (.46, 2.80, 0)], .010, '#ffe08c', n=4); s.put(flat(ball(.055, MT(), (0, 1.35, 0), (1, .6, 1), 10), '#f0c860'))
    P = [(math.cos(math.pi / 2 + i * math.pi / 5) * (.30 if i % 2 == 0 else .125), math.sin(math.pi / 2 + i * math.pi / 5) * (.30 if i % 2 == 0 else .125)) for i in range(10)]
    for i in range(10): (a, b), (c, d) = P[i], P[(i + 1) % 10]; s.poly([(.46, 2.55, .10), (.46 + a, 2.55 + b, 0), (.46 + c, 2.55 + d, 0)], '#fff0b8' if i % 2 else '#ffd878', 'paper'); s.poly([(.46, 2.55, -.10), (.46 + c, 2.55 + d, 0), (.46 + a, 2.55 + b, 0)], '#fff0b8' if i % 2 else '#ffd878', 'paper')
    return s.done('deng')


def mound(name, seed, R, H, n=40, m=12):
    """水里冒出来的小岛：石头裙边、草顶"""
    f = [hs(seed, i) * 6 for i in range(3)]; vs, fs = [], []
    def P(a, t): k = 1 + .10 * math.sin(2 * a + f[0]) + .07 * math.sin(3 * a + f[1]) + .05 * math.sin(5 * a + f[2]); r = R * k * (1.05 if t < .3 else math.cos((t - .3) / .7 * math.pi / 2) ** .75); y = -1.6 + 1.9 * ss(0, .42, t) + (H - .3) * ss(.30, 1, t) ** .8; r += .35 * (N0(math.cos(a) * 3, y * 1.4, math.sin(a) * 3 + seed) - .5) * (1 - ss(.35, .6, t)); return (math.cos(a) * r, y, math.sin(a) * r)
    for j in range(m + 1): [vs.append(P(i / n * TAU, j / m)) for i in range(n)]
    for j in range(m): [fs.append((j * n + i, (j + 1) * n + i, (j + 1) * n + (i + 1) % n, j * n + (i + 1) % n)) for i in range(n)]
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update(); [setattr(p, 'use_smooth', True) for p in me.polygons]; o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); me.materials.append(MT())
    return tint(o, lambda c: mix(mix(L('#5c6494'), L('#b0b0dc'), ss(-.2, .5, c.y) * (.6 + .6 * N0(c.x * 2, c.y * 3, c.z * 2))), mix(L('#2c8478'), L('#7cd89c'), N0(c.x * .8, 1, c.z * .8)), ss(.42, .62, c.y + .2 * (N0(c.x * 2, 0, c.z * 2) - .5))))


def niu():
    """牵牛岛：茅草屋亮着灯，草垛、牛车、竹篱笆"""
    s = Cn(41, XQ, 0); s.put(mound('m1', 3, 5.6, 1.5)); Y = 1.42; s.M = T(-.6, Y, -.6) @ RY(.25); w, d = 3.4, 2.6; s.box(-w / 2, w / 2, -.5, 1.9, -d / 2, d / 2, '#c8a888', '#f0d8b4'); [s.box(x - .07, x + .07, -.4, 1.95, z - .07, z + .07, '#6c4434', '#a87458') for x in (-w / 2, w / 2) for z in (-d / 2, d / 2)]
    s.box(-.42, .42, 0, 1.55, d / 2, d / 2 + .05, '#6c4030', '#a06c4c'); [(s.rect(x - .38, x + .38, .75, 1.45, d / 2 + .03, '#ffc060', '#ffecb0', 'paper'), [s.box(x - .38 + k * .19 - .015, x - .38 + k * .19 + .015, .75, 1.45, d / 2 + .02, d / 2 + .06, '#6c4434') for k in range(5)], s.box(x - .44, x + .44, .69, .75, d / 2, d / 2 + .10, '#6c4434', '#a87458')) for x in (-1.08, 1.08)]
    for e in (-1, 1): a, b, c, f = (-w / 2 - .45, 1.62, e * (d / 2 + .55)), (w / 2 + .45, 1.62, e * (d / 2 + .55)), (w / 2 + .30, 3.10, 0), (-w / 2 - .30, 3.10, 0); shingles(s, *((a, b, c, f) if e > 0 else (b, a, f, c)), 7, 26, ('#a88448', '#f0d088'), 5, .10); s.poly([(p[0], p[1] - .06, p[2]) for p in ((b, a, f, c) if e > 0 else (a, b, c, f))], '#7c5c34')
    [s.poly([(e * w / 2, 1.88, d / 2), (e * w / 2, 1.88, -d / 2), (e * w / 2, 2.98, 0)][::e], '#dcc098') for e in (1, -1)]; tubes(s, [(-w / 2 - .4, 3.16, 0), (w / 2 + .4, 3.16, 0)], .13, '#c8a058', n=8); s.lamp(.72, 1.42, d / 2 + .34, .15)
    s.M = Matrix(); s.put(tint(lathe([(.95, 0), (1.05, .30), (.92, .95), (.55, 1.45), (.12, 1.80), (0, 1.9)], MT(), 18, (2.6, Y - .35, .9)), lambda c: mix(L('#b88c3c'), L('#ffe08c'), .3 + .7 * N0(c.x * 6, c.y * 9, c.z * 6)))); tubes(s, [(2.6, Y + 1.3, .9), (2.62, Y + 1.85, .9)], .03, '#7c5438')
    P = [(math.cos(a) * 4.3, Y - .62, math.sin(a) * 4.3) for a in [.5 + i * .19 for i in range(15)]]; [tubes(s, [(x, y - .3, z), (x, y + .78, z)], .035, '#a87c50', n=5) for x, y, z in P]; [tubes(s, [(x, y + h, z) for x, y, z in P], .022, '#c89c68', n=4, k=40) for h in (.28, .58)]; return s.done('niu')


def zhi():
    """织女岛：两层小楼，廊上晾着一匹匹彩霞似的绸子"""
    s = Cn(42, XQ, 0); s.put(mound('m2', 7, 5.4, 1.5)); Y = 1.42; M0 = T(.3, Y, -.4) @ RY(-.3); s.M = M0; s.box(-2.1, 2.1, -.6, .12, -1.8, 1.8, XQ['stone'], XQ['stone2']); s.M = M0 @ T(0, .12, 0); s.body(3.0, 2.4, 0, 2.1, .05); s.posts(3.6, 3.0, 0, 2.2, 3, 2, .08); [s.lattice(a, b, .7, 1.8, 1.22, 1) for a, b in ((-1.35, -.55), (.55, 1.35))]; s.door(-.42, .42, .05, 1.85, 1.22, 2, 1); s.eave(3.6, 3.0, 2.15, .62, .75, .45); s.body(2.3, 1.8, 2.6, 4.3, .05); s.posts(2.8, 2.3, 2.7, 4.35, 2, 1, .07); [s.rail(a, b, 2.74, 1.15, .5) for a, b in ((-1.4, 0), (0, 1.4))]; [s.lattice(a, b, 3.2, 4.0, .92, 1) for a, b in ((-.95, -.1), (.1, .95))]; s.hip(2.8, 2.3, 4.35, 1.05, .80, .62); [s.lamp(x, 1.88, 1.72, .15) for x in (-1.5, 1.5)]
    s.M = Matrix(); cols = ('#ff8cb4', '#ffc87c', '#8cd0ff', '#c89cff', '#9cf0d0')
    for i, c in enumerate(cols): x = -2.9 + i * .52; z = 2.4 + .25 * math.sin(i * 1.3); s.put(tint(ribbon([(x, Y + 1.75, z), (x + .05, Y + 1.2, z + .16), (x - .02, Y + .6, z + .02), (x + .08, Y - .05, z + .22)], .44, MT()), lambda p, c=c: mix(L(c), L('#ffffff'), .38 * ss(Y, Y + 1.7, p.y))))
    [tubes(s, [(x, Y - .8, z), (x, Y + 1.85, z)], .045, '#8a4c44', n=7) for x, z in ((-3.25, 2.4), (-.5, 2.4))]; tubes(s, [(-3.35, Y + 1.78, 2.4), (-.4, Y + 1.78, 2.4)], .035, '#a8644c', n=7); return s.done('zhi')


def gui():
    """水面上的一段铁轨：两根钢轨、三根枕木，沿 x 长 2，轨面 y=0"""
    s = Arch(37); [s.box(-1.03, 1.03, -.13, 0, z - .06, z + .06, '#c89850', '#fff0c4') for z in (-.72, .72)]; [s.box(x - .13, x + .13, -.40, -.13, -1.25, 1.25, '#6c5474', '#b89cb4') for x in (-.67, 0, .67)]; return s.done('gui')


def gui2():
    """天上的一段铁轨：两条粗粗的金轨，一根长枕木，枕木两头包金（星灯在网页里点），沿 x 长 2，轨面 y=0。从底下看是一架通到天边的梯子"""
    s = Arch(38); R1, R2 = '#e8b050', '#fff2c0'
    for z in (-.72, .72):
        s.box(-1.03, 1.03, -.07, 0, z - .12, z + .12, R1, R2); s.box(-1.03, 1.03, -.20, -.07, z - .055, z + .055, '#a87440', '#e0b468'); s.box(-1.03, 1.03, -.26, -.20, z - .17, z + .17, '#c08c48', '#f4d088')
    s.box(-.40, .40, -.46, -.26, -2.25, 2.25, '#8c78d8', '#f0e8ff'); s.box(-.28, .28, -.52, -.46, -2.05, 2.05, '#7c68cc', '#c8b8f8')
    for e in (-1, 1): s.box(-.46, .46, -.53, -.22, e * 2.25 - .13, e * 2.25 + .13, '#d89840', '#ffe49c'); s.box(-.44, .44, -.27, -.23, e * .72 - .30, e * .72 + .30, '#c88c40', '#ffdc90')
    return s.done('gui2')


if __name__ == '__main__':
    import time; O = sys.argv[1]; ONLY = sys.argv[2:]; bpy.ops.wm.read_factory_settings(use_empty=True)
    ALL = {k: v for k, v in list(globals().items()) if k in ('tou', 'che', 'ting', 'pai', 'xiang', 'wang', 'suo', 'deng', 'niu', 'zhi', 'gui', 'gui2')}; out = []
    for k, f in ALL.items():
        if ONLY and k not in ONLY: continue
        o = f(); o.name = k; out.append(o); print(f'{k:<12}{len(o.data.polygons):>7} 面')
    export(O, out)
