"""中秋：月亮桥（半圆的桥孔和倒影合成一轮满月）、望月亭、玉兔、石桌石凳上的月饼和茶、装照片的月饼铁盒。
用法：python3 tools/blender/yue.py /tmp/yue.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cn import *
from kit import _obj
import bmesh
from feng import tubes, posy, hs, flat, shingles, T, RX, RY, RZ, MT, WD
from hai import cylz, cylx, cyly
from plants import Grow, FIVE
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a)))); N0 = lambda *a: .5 + .5 * noise.noise(V(a))
YQ = dict(SHAN, wall='#f4e8d8', wood='#6c3440', wood2='#b46c64', tile='#2c4870', tile2='#7098c0', rim='#dcbc7c', stone='#8c98b4', stone2='#d8e0ee', door='#6c3440', snow=0)


def qiao():
    """月亮桥：沿 x 长 17，水面 y=0，桥孔半圆半径 3.4；石板台阶、望柱栏板"""
    s = Cn(61, YQ, 0); R, H, W = 3.4, 8.5, 1.35; top = lambda x: .62 + 4.0 * math.cos(math.pi * x / (2 * H)) ** 2; n = 50; xs = [-H + 2 * H * i / n for i in range(n + 1)]; S1, S2 = '#8894b0', '#dce4f0'
    low = lambda x: math.sqrt(max(0, R * R - x * x)) if abs(x) < R else -1.8
    for e in (-1, 1):
        for i in range(n):
            a, b = xs[i], xs[i + 1]; ya, yb, ta, tb = low(a), low(b), top(a) - .12, top(b) - .12; m = 9
            for j in range(m):
                f = lambda lo, hi, k: max(lo, hi - (m - k) * .62) if k < m else hi
                p, q, r, t = f(ya, ta, j), f(yb, tb, j), f(yb, tb, j + 1), f(ya, ta, j + 1)
                if j == 0: p, q = ya, yb
                if t - p < .01 and r - q < .01: continue
                k = .86 + .26 * hs((i + (j % 2)) // 2, j); c1, c2 = dim(S1, k), dim(S2, k); Q = [(a, p, e * W), (b, q, e * W), (b, r, e * W), (a, t, e * W)]; s.q(*(Q if e > 0 else Q[::-1]), c1, c2) if e > 0 else s.q(Q[1], Q[0], Q[3], Q[2], c1, c2)
        for i in range(25): a0, a1 = [math.pi * k / 25 for k in (i, i + 1)]; P = lambda a, r: (math.cos(a) * r, math.sin(a) * r, e * (W + .05)); c = dim('#e8ecf4', .86 + .14 * (i % 2)); Q = [P(a0, R), P(a0, R + .44), P(a1, R + .44), P(a1, R)]; s.q(*(Q if e > 0 else Q[::-1]), c, c)
    for i in range(25): a0, a1 = [math.pi * k / 25 for k in (i, i + 1)]; c = dim('#9ca8c4', .8 + .2 * (i % 2)); s.q((math.cos(a1) * R, math.sin(a1) * R, -W - .05), (math.cos(a0) * R, math.sin(a0) * R, -W - .05), (math.cos(a0) * R, math.sin(a0) * R, W + .05), (math.cos(a1) * R, math.sin(a1) * R, W + .05), c, c)
    x = -H
    while x < H - .01: x1 = min(H, x + .34); y = max(top(x), top(x1)) if abs(x) < .4 else top((x + x1) / 2); s.box(x, x1, y - .34, y, -W, W, S1, '#eef2f8'); x = x1
    ps = [-H + .15 + i * (2 * H - .3) / 14 for i in range(15)]
    for e in (-1, 1):
        for x in ps: y = top(x); s.box(x - .10, x + .10, y - .2, y + .92, e * W - .10, e * W + .10, S1, '#f4f6fa'); s.put(tint(lathe([(.07, 0), (.11, .06), (.10, .16), (.05, .24), (0, .27)], MT(), 10, (x, y + .92, e * W)), lambda c: L('#f4f6fa')))
        for a, b in zip(ps, ps[1:]):
            m = (a + b) / 2
            for u, v in ((a, m), (m, b)): ya, yb = top(u), top(v); [s.q(*[(p[0], p[1], e * W + d * .045) for p in ((u, ya + .06, 0), (v, yb + .06, 0), (v, yb + .52, 0), (u, ya + .52, 0))][::d], '#b4c0d8', '#f0f4fa') for d in (1, -1)]
            tubes(s, [(a, top(a) + .74, e * W), (m, top(m) + .74, e * W), (b, top(b) + .74, e * W)], .055, '#e8edf6', MT(), n=6)
    return s.done('qiao')


def ting():
    """望月亭：六角攒尖，檐角挑起，一圈美人靠，挂着小灯。石台面 y=0，台下到 −1.6"""
    s = Cn(62, YQ, 0); R = 2.4; n = 6
    o = lathe([(3.05, -1.6), (3.05, -.14), (3.18, -.12), (3.18, 0), (0, 0)], MT(), 6, (0, 0, 0)); o.data.transform(RY(math.pi / 6)); s.put(tint(o, lambda c: L('#e4eaf4') if c.y > -.13 else mix(L('#7c88a8'), L('#c4cee0'), .5 + .5 * math.sin(c.y * 9))))
    P = [(math.sin((i + .5) * TAU / n) * R, math.cos((i + .5) * TAU / n) * R) for i in range(n)]
    for x, z in P: s.put(tint(lathe([(.17, 0), (.18, .12), (.11, .20), (.105, 3.0), (0, 3.0)], MT(), 12, (x, 0, z)), lambda c: L('#d4dce8') if c.y < .19 else mix(L(YQ['wood']), L(YQ['wood2']), c.y / 3)))
    ap = R * math.cos(math.pi / n); hw = R * math.sin(math.pi / n)
    for i in range(n):
        s.M = RY(i * TAU / n); s.box(-hw, hw, 2.62, 2.86, ap - .06, ap + .06, YQ['wood'], YQ['wood2']); [s.box(-hw + .14 + k * (2 * hw - .28) / 8 - .012, -hw + .14 + k * (2 * hw - .28) / 8 + .012, 2.28, 2.62, ap - .012, ap + .012, YQ['wood'], YQ['wood2']) for k in range(9)]; s.box(-hw, hw, 2.26, 2.30, ap - .02, ap + .02, YQ['wood'], YQ['wood2']); s.lamp(0, 2.02, ap, .15)
        if i: s.box(-hw + .1, hw - .1, .40, .47, ap - .36, ap + .04, YQ['wood'], '#d08c7c'); [s.box(x - .03, x + .03, 0, .42, ap - .30, ap - .24, YQ['wood']) for x in (-.8, .8)]; [tubes(s, [(x, .46, ap + .02), (x, .70, ap + .14), (x, .96, ap + .20)], .016, '#a85c58', n=4, k=5) for x in [-hw + .18 + k * (2 * hw - .36) / 11 for k in range(12)]]; tubes(s, [(-hw + .1, .98, ap + .20), (hw - .1, .98, ap + .20)], .035, '#c47c70', n=6)
        else: [s.box(-.75, .75, -.20 - k * .2, -.02 - k * .2, 2.62 + k * .34, 3.02 + k * .34, '#8c98b4', '#e4eaf4') for k in range(5)]
    s.M = Matrix(); s.ngon(6, R * .92, 3.0, 2.0, 1.0, .75); return s.done('ting')


def tu(name, pose):
    """玉兔：圆身子、长耳朵；坐着、立起来望月、趴着三种。脸朝 +z"""
    s = Arch(63 + pose); Wt = lambda c, y0=.0, h=.5: mix(L('#ccd0ec'), L('#ffffff'), min(1, .35 + (c.y - y0) / h)); INK = mat('ink', '#ffffff', .2); b = lambda p, sc, col=None, seg=16, m=None, r=None: s.put((lambda o: tint(o, Wt) if col is None else flat(o, col))((lambda o: (o.data.transform(r) if r else None, move(o, p))[1])(ball(1, m or MT(), (0, 0, 0), sc, seg))))
    if pose == 0: b((0, .21, -.02), (.20, .20, .27), seg=22); b((0, .16, -.12), (.23, .17, .19), seg=18); hy, hz = .43, .20; [b((e * .15, .045, .02), (.062, .045, .14), seg=12) for e in (-1, 1)]; [b((e * .07, .07, .22), (.045, .08, .05), seg=10) for e in (-1, 1)]; b((0, .20, -.31), (.07, .07, .07), seg=12)
    elif pose == 1: b((0, .27, 0), (.17, .27, .17), seg=22); b((0, .16, -.03), (.21, .17, .20), seg=18); hy, hz = .64, .05; [b((e * .13, .045, .08), (.062, .045, .15), seg=12) for e in (-1, 1)]; [b((e * .075, .40, .15), (.036, .075, .040), seg=10) for e in (-1, 1)]; b((0, .13, -.24), (.07, .07, .07), seg=12)
    else: b((0, .16, -.03), (.20, .155, .30), seg=22); b((0, .17, -.15), (.21, .165, .19), seg=18); hy, hz = .27, .28; [b((e * .14, .04, -.05), (.06, .04, .13), seg=12) for e in (-1, 1)]; [b((e * .08, .035, .30), (.045, .035, .07), seg=10) for e in (-1, 1)]; b((0, .20, -.34), (.07, .07, .07), seg=12)
    b((0, hy, hz), (.135, .125, .145), seg=20); b((0, hy - .035, hz + .09), (.085, .065, .075), seg=14)
    for e in (-1, 1):
        R_ = RZ(-e * .16) @ RX(-.18 if pose < 2 else -.95); q = V((e * .055, hy + .10, hz - .03)); d = R_ @ V((0, .15, 0)); b(tuple(q + d), (.040, .165, .022), seg=14, r=R_); b(tuple(q + d + R_ @ V((0, -.01, .013))), (.022, .125, .014), '#ffb0c0', 10, r=R_)
        b((e * .088, hy + .025, hz + .095), (.020, .026, .018), '#5c1c34', 10, INK); b((e * .092, hy + .036, hz + .108), (.007, .007, .006), '#ffffff', 6); b((e * .085, hy - .035, hz + .098), (.026, .014, .014), '#ffc4d0', 8)
    b((0, hy - .010, hz + .160), (.014, .010, .010), '#ff8ca4', 8); return s.done(name)


def zhuo():
    """石桌、三只鼓凳；一盘月饼、茶壶茶杯、柚子、一瓶桂花。桌面 y=.70"""
    s = Arch(67); st = lambda c: mix(L('#8c98b4'), L('#e4eaf4'), min(1, max(0, .3 + c.y * .9))); s.put(tint(lathe([(.30, 0), (.34, .05), (.22, .14), (.19, .40), (.30, .56), (.62, .60), (.66, .64), (.66, .69), (.64, .70), (0, .70)], MT(), 36), st))
    for a in (.55, 2.55, 4.4): x, z = math.cos(a) * 1.02, math.sin(a) * 1.02; s.put(tint(lathe([(.16, 0), (.18, .03), (.235, .20), (.235, .26), (.18, .43), (.17, .46), (0, .46)], MT(), 22, (x, 0, z)), st)); [s.put(flat(ball(.018, MT(), (x + math.cos(b) * .198, yy, z + math.sin(b) * .198), seg=6), '#f4f6fa')) for b in [k / 12 * TAU for k in range(12)] for yy in (.08, .38)]
    s.put(tint(lathe([(0, .012), (.20, .014), (.26, .04), (.27, .045), (.20, .004)], MT(), 30, (.0, .70, .14)), lambda c: L('#f4f8ff') if c.y < .735 else L('#4c7cc0')))
    for i, (x, z, y) in enumerate(((-.10, .10, 0), (.09, .08, 0), (0, .24, 0), (-.01, .13, .066))): o = lathe([(.078, 0), (.086, .010), (.086, .050), (.076, .062), (0, .062)], MT(), 30, wob=lambda a, yy: 1 + .045 * math.cos(a * 10)); o.data.transform(T(x, .716 + y, z)); s.put(tint(o, lambda c, y=y: mix(L('#a8602c'), L('#e8a858'), min(1, max(0, (c.y - .716 - y) / .06))))); s.put(flat(tube([(x + math.cos(b) * .045, .780 + y, z + math.sin(b) * .045) for b in [k / 12 * TAU for k in range(12)]], .006, MT(), 5, 12, True), '#c88440')); s.put(flat(ball(.014, MT(), (x, .780 + y, z), (1, .5, 1), 8), '#c88440'))
    s.put(tint(lathe([(.05, 0), (.10, .02), (.125, .08), (.115, .14), (.06, .175), (.05, .18), (.055, .19), (.02, .205), (.022, .225), (0, .235)], MT(), 24, (-.34, .70, -.12)), lambda c: mix(L('#6c3c34'), L('#b06c54'), (c.y - .7) / .2))); s.put(flat(tube([(-.23, .77, -.09), (-.16, .81, -.06), (-.13, .87, -.05)], .016, MT(), 7, 8), '#a05c48')); s.put(flat(tube([(-.42, .84, -.15), (-.52, .84, -.18), (-.52, .75, -.18), (-.45, .73, -.155)], .013, MT(), 6, 12), '#a05c48'))
    for x, z in ((-.18, -.30), (.02, -.24), (-.38, .16)): s.put(tint(lathe([(.022, 0), (.034, .012), (.046, .055), (.042, .055), (.03, .02), (0, .018)], MT(), 16, (x, .70, z)), lambda c: L('#f4f8ff')))
    s.put(tint(lathe([(0, 0), (.09, .01), (.135, .07), (.125, .15), (.07, .22), (0, .235)], MT(), 20, (.36, .70, -.06)), lambda c: mix(L('#b0b84c'), L('#f0e88c'), (c.y - .7) / .2))); s.put(tint(lathe([(.04, 0), (.06, .05), (.055, .12), (.026, .17), (.034, .20), (.028, .20), (.0, .17)], MT(), 16, (.16, .70, -.38)), lambda c: mix(L('#2c5ca0'), L('#9cc8f0'), (c.y - .7) / .2)))
    g = Grow(3)
    for i in range(5): a = i * 1.26; p = V((.16, .88, -.38)); d = V((math.cos(a) * .4, 1, math.sin(a) * .4)).normalized(); l = .26 + .10 * hs(i, 1); g.limb([p, p + d * l * .5, p + d * l + V((0, -.02, 0))], .008, .004, '#6c5444', '#8c7058', seg=3, n=5, knob=0); [s.put(flat(ball(.014, MT(), tuple(p + d * l * t + V((.022 * math.cos(k), .012 * math.sin(k * 2), .022 * math.sin(k)))), seg=6), '#ffcc4c' if k % 2 else '#ffb030')) for t in (.45, .65, .85, 1) for k in range(4)]; [s.put(flat(ball(1, MT(), tuple(p + d * l * t + V((.04 * math.cos(k + t * 9), 0, .04 * math.sin(k + t * 9)))), (.036, .006, .016), 8), '#5c9c6c')) for t in (.35, .6, .9) for k in (0, 3.1)]
    return join([s.done('s'), g.done('g')], 'zhuo')


def hezi():
    """老月饼铁盒：矮木凳上一只打开的方铁盒，盒盖靠在后面，印着月亮、玉兔和桂花（照片在网页里插进盒里）"""
    s = Arch(68); Rd, Rd2, G, G2 = '#a8242c', '#e04c44', '#e8b84c', '#ffe490'; W1, W2 = '#7c5440', '#c49470'; [s.box(x - .045, x + .045, 0, .40, z - .045, z + .045, dim(W1, .85), W2) for x in (-.62, .62) for z in (-.30, .30)]; [s.box(-.72, .72, .40, .45, -.40 + i * .27, -.40 + i * .27 + .255, dim(W1, 1), dim(W2, .96 + .06 * (i % 2))) for i in range(3)]; s.box(-.60, .60, .28, .34, -.02, .02, W1, W2)
    Y = .45; [s.box(a, b, Y, Y + .22, c, d, Rd, Rd2) for a, b, c, d in ((-.50, .50, .30, .315), (-.50, .50, -.315, -.30), (-.50, -.485, -.31, .31), (.485, .50, -.31, .31))]; s.box(-.49, .49, Y, Y + .012, -.31, .31, '#f0dca8'); [s.box(-.505, .505, yy, yy + .018, .312, .322, G, G2) for yy in (Y + .012, Y + .19)]; [s.box(e * .5025 - .005, e * .5025 + .005, yy, yy + .018, -.31, .31, G, G2) for e in (-1, 1) for yy in (Y + .012, Y + .19)]; [s.poly([(x + math.cos(b) * r, Y + .115 + math.sin(b) * r, .319) for b in [k / 12 * TAU for k in range(12)]], G2) for x, r in ((-.32, .035), (-.16, .022), (0, .045), (.16, .022), (.32, .035))]
    s.M = T(0, Y + .005, -.345) @ RX(-.20); s.box(-.52, .52, 0, .74, -.045, 0, Rd, Rd2); [s.box(a, b, c, d, 0, .010, G, G2) for a, b, c, d in ((-.49, .49, .03, .05), (-.49, .49, .69, .71), (-.49, -.47, .03, .71), (.47, .49, .03, .71))]; C_ = (0, .40)
    s.poly([(C_[0] + math.cos(b) * .235, C_[1] + math.sin(b) * .235, .006) for b in [k / 30 * TAU for k in range(30)]], '#ffe9a8'); s.poly([(C_[0] + math.cos(b) * .215, C_[1] + math.sin(b) * .215, .009) for b in [k / 30 * TAU for k in range(30)]], '#fff6d4'); el = lambda x, y, a, b, r=0, z=.012, c='#ffffff': s.poly([(x + math.cos(t) * a * math.cos(r) - math.sin(t) * b * math.sin(r), y + math.cos(t) * a * math.sin(r) + math.sin(t) * b * math.cos(r), z) for t in [k / 16 * TAU for k in range(16)]], c)
    el(-.01, .33, .095, .068, .1, .012, '#e06c5c'); el(.085, .40, .050, .044, 0, .013, '#e06c5c'); el(.060, .485, .016, .060, .25, .013, '#e06c5c'); el(.10, .485, .016, .060, -.12, .013, '#e06c5c'); el(-.10, .35, .024, .024, 0, .013, '#e06c5c')
    for x, y in ((-.36, .20), (-.38, .56), (.37, .22), (.36, .58), (-.28, .12), (.28, .64)): [el(x + math.cos(b) * .030, y + math.sin(b) * .030, .020, .020, 0, .012, G2) for b in [k / 4 * TAU + .4 for k in range(4)]]; el(x + .06, y - .035, .038, .015, .6, .010, '#5c9c6c')
    [s.poly([(x + math.cos(-b) * r, y + math.sin(-b) * r, z) for b in [k / 30 * TAU for k in range(30)]], c) for x, y, r, z, c in ((0, .37, .24, -.047, G), (0, .37, .215, -.050, Rd2), (0, .37, .13, -.053, G2), (.055, .40, .115, -.056, Rd2))]; [s.box(a, b, c, d, -.054, -.045, G, G2) for a, b, c, d in ((-.49, .49, .03, .05), (-.49, .49, .69, .71), (-.49, -.47, .03, .71), (.47, .49, .03, .71))]
    s.M = Matrix(); return s.done('hezi')


ALL = dict(qiao=qiao, ting=ting, tu1=lambda: tu('tu1', 0), tu2=lambda: tu('tu2', 1), tu3=lambda: tu('tu3', 2), zhuo=zhuo, hezi=hezi)
if __name__ == '__main__':
    O = sys.argv[1]; ONLY = sys.argv[2:]; bpy.ops.wm.read_factory_settings(use_empty=True); out = []
    for k, f in ALL.items():
        if ONLY and k not in ONLY: continue
        o = f(); o.name = k; out.append(o); print(f'{k:<12}{len(o.data.polygons):>7} 面')
    export(O, out)
