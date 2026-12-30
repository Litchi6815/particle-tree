"""清明的山村：徽派人家（近、远）、杏花村酒肆、水牛、油纸伞、竹背篓、青团小桌、沙燕风筝、水车、引水的竹管。
用法：python3 tools/blender/cun.py /tmp/cun.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cn import *
from kit import _obj
from feng import tubes, posy, wheel, hs, flat, T, RX, RY, RZ, MT, WD
from plants import Grow, FIVE
H_ = dict(JIANG, wall='#fbf6f0', wood='#8a5c48', wood2='#c08c6c', tile='#46526a', tile2='#7c88a0', rim='#aab4c4', stone='#a8acb0', stone2='#dcdcd8', door='#8a4c3c')


def hui(name, seed, W, D, H, wing=0, lod=0, st=2):
    """徽派人家：高高的白墙，马头墙一级级跌落，石库门上一道小瓦檐，几方小窗"""
    s = Cn(seed, H_, 1 if lod else 0); z = D / 2; s.box(-W / 2 - .05, W / 2 + .05, -1.6, .24, -z - .05, z + .05, H_['stone'], H_['stone2'], skip='td'); s.body(W, D, .2, H); s.gable(W - .3, D, H, 1.55, (.02, .45), .02); [s.horse(x, D - .5, H, 1.62, st, .28) for x in (-W / 2, W / 2)]
    for f in (1, -1):
        s.M = Matrix() if f > 0 else RY(math.pi)
        for i in range(3 if W > 6 else 2):
            n = 3 if W > 6 else 2; x = (i - (n - 1) / 2) * W / (n + .2); y = H - 1.35 if H > 4 else H - 1.1; s.box(x - .34, x + .34, y, y + .62, z - .02, z + .012, '#3c4658', '#56647c', skip='tbd'); s.box(x - .40, x + .40, y + .62, y + .70, z, z + .10, H_['stone'], H_['stone2']); lod == 0 and [s.box(x + a - .014, x + a + .014, y, y + .62, z + .01, z + .03, H_['wood2']) for a in (-.17, 0, .17)]
        if f > 0:      # 石库门
            s.box(-.86, .86, .0, 2.55, z - .02, z + .09, H_['stone'], H_['stone2']); s.box(-.60, .60, .06, 2.20, z + .07, z + .10, H_['door'], dim(H_['door'], 1.3)); s.box(-.012, .012, .06, 2.2, z + .10, z + .108, '#4a2820'); [s.put(flat(ball(.045, mat('brass', '#f0b848', .25), (e * .13, 1.15, z + .13), seg=8), '#e8c070')) for e in (-1, 1) if lod == 0]; s.box(-1.05, 1.05, 2.62, 2.78, z, z + .16, H_['stone2'], '#ffffff'); M0 = s.M; s.M = M0 @ T(0, 0, z); q = [(-1.35, 2.80, .72), (1.35, 2.80, .72), (1.25, 3.26, 0), (-1.25, 3.26, 0)]; s.poly(q, H_['tile2']); s.poly([(a, b - .06, c) for a, b, c in q][::-1], H_['tile']); lod == 0 and [tubes(s, [(x, 2.84, .72), (x * .94, 3.29, 0)], .055, H_['tile'], MT(), 5, 2) for x in [-1.3 + i * .26 for i in range(11)]]; s.M = M0; [s.box(-1.0 + i * .0, 1.0, -.6 + i * .28 - .28, -.6 + i * .28 + .02, z, z + 1.1 - i * .34, H_['stone'], H_['stone2']) for i in range(3)]
        else: s.box(-1.9, -1.0, .06, 2.0, z - .02, z + .05, H_['door'], dim(H_['door'], 1.25))
    s.M = Matrix()
    if wing: s.M = T(W / 2 + 1.55, 0, -.4); s.box(-1.6, 1.6, -1.6, .2, -z + .8, z - .4, H_['stone'], H_['stone2'], skip='td'); s.body(3.1, D - 1.4, .2, H * .62); s.gable(3.1, D - 1.4, H * .62, 1.0, (.18, .40), .05); s.box(-.4, .4, H * .62 - 1.1, H * .62 - .5, z - .72, z - .69, '#3c4658', '#56647c', skip='tbd'); s.M = Matrix()
    return s.done(name)


def thatch(s, W, D, y, h, ov, rows=7, seed=1, ridge=.45, n=16):
    """茅草顶：一层压一层，檐口长短不齐"""
    R = random.Random(seed); X = lambda t: (W / 2 + ov) * (1 - t) + W / 2 * ridge * t; Z = lambda t: (D / 2 + ov) * (1 - t) + .06 * t; Y = lambda t: y - .28 + (h + .28) * (t * .62 + .38 * t * t)
    for r in range(rows):
        t0, t1 = r / rows, min(1, (r + 1.25) / rows)
        for sx, sz, ax in ((0, 1, 0), (0, -1, 0), (1, 0, 1), (-1, 0, 1)):
            m = n if ax == 0 else max(6, round(n * D / W))
            for i in range(m):
                a, b = -1 + 2 * i / m, -1 + 2 * (i + 1) / m; j = [R.uniform(0, .10) for _ in range(3)]; c = mix(L('#c08c50'), L('#f8dc98'), R.uniform(.25, .95) * (.75 + .25 * r / rows))
                P = lambda u, t, d=0: V((u * X(t), Y(t) - d, sz * Z(t))) if ax == 0 else V((sx * X(t), Y(t) - d, u * Z(t)))
                o = V((0, .03, .10 * sz)) if ax == 0 else V((.10 * sx, .03, 0)); lo = [P(a, t0, j[0]) + o, P((a + b) / 2, t0, j[1] + .05) + o, P(b, t0, j[2]) + o]; hi = [P(b, t1), P(a, t1)]; q = lo + hi; q = q if (sz > 0 or sx < 0) else q[::-1]; s.poly(q, c); q2 = [P(a, t0, j[0] + .10), P(b, t0, j[2] + .10), lo[2], lo[0]]; s.poly(q2 if (sz > 0 or sx < 0) else q2[::-1], dim(c, .62))
    tubes(s, [(-W / 2 * ridge - .15, y + h + .06, 0), (W / 2 * ridge + .15, y + h + .06, 0)], .17, '#b8884c', n=8); [tubes(s, [(x - .16, y + h - .28, .34), (x + .05, y + h + .30, -.02), (x + .16, y + h - .28, -.34)], .035, '#a07040', n=5) for x in [-W / 2 * ridge + (W * ridge) * i / 4 for i in range(5)]]


def jiusi():
    """杏花村酒肆：茅草顶，敞着三面，柜台、一坛坛酒、方桌长凳；旗子在网页里挂"""
    s = Cn(5, H_, 0); W, D, H = 6.4, 4.6, 2.55; C, C2 = H_['wood'], H_['wood2']; s.box(-W / 2 - .3, W / 2 + .3, -1.0, .18, -D / 2 - .3, D / 2 + .3, H_['stone'], H_['stone2'], skip='d')
    for x in (-W / 2, -W / 6, W / 6, W / 2):
        for z in (-D / 2, D / 2): s.box(x - .10, x + .10, .18, H + .2, z - .10, z + .10, C, C2, skip='td'); s.box(x - .17, x + .17, .18, .30, z - .17, z + .17, H_['stone'], H_['stone2'])
    [s.box(-W / 2 - .2, W / 2 + .2, H, H + .16, z - .08, z + .08, C, C2) for z in (-D / 2, D / 2)]; [s.box(x - .08, x + .08, H, H + .16, -D / 2, D / 2, C, C2) for x in (-W / 2, W / 2)]; s.box(-W / 2, W / 2, .18, H, -D / 2 - .05, -D / 2 + .05, '#e8d8c0', '#fff4e0'); s.box(-W / 2 - .05, -W / 2 + .05, .18, H, -D / 2, -.4, '#e8d8c0', '#fff4e0'); s.lattice(-1.2, 1.2, 1.1, 2.1, -D / 2 + .07, 0, 1); [s.box(x - .03, x + .03, .18, 1.0, D / 2 - .03, D / 2 + .03, C, C2) for x in [W / 6 + .3 + i * .28 for i in range(7)]]; s.box(W / 6, W / 2, .96, 1.05, D / 2 - .06, D / 2 + .06, C2, dim(C2, 1.2))
    s.box(-2.6, .6, .18, 1.08, -1.35, -.80, C, C2); s.box(-2.75, .75, 1.08, 1.17, -1.45, -.68, '#b88460', '#e8b890')
    def jar(x, y, z, r, k='#7a4c3c'): s.put(tint(lathe([(r * .55, 0), (r * .95, r * .55), (r, r * 1.0), (r * .72, r * 1.5), (r * .50, r * 1.62), (r * .58, r * 1.74), (r * .3, r * 1.78), (0, r * 1.78)], mat('glaze', '#ffffff', .2), 16, (x, y, z)), lambda c: L('#d8402c') if c.y > y + r * 1.60 else mix(L(dim(k, .7)), L(dim(k, 1.5)), (c.y - y) / r / 1.7))); a = plate([(0, -r * .42), (r * .42, 0), (0, r * .42), (-r * .42, 0)], .012, MT(), r=0, pos=(x, y + r * .9, z + r * .99)); s.put(flat(a, '#e84a34'))
    [jar(x, 1.17, z, r) for x, z, r in ((-2.3, -1.05, .19), (-1.85, -1.10, .16), (-.1, -1.05, .17))]; [jar(x, .18, z, r, k) for x, z, r, k in ((2.55, -1.75, .34, '#7a4c3c'), (1.85, -1.85, .30, '#5c4a58'), (2.25, -1.25, .28, '#8a5c40'), (-2.75, 2.75, .32, '#7a4c3c'), (-2.2, 2.95, .26, '#5c4a58'))]; jar(2.2, .70, -1.80, .24, '#7a4c3c')
    for tx, tz in ((-1.35, .85), (1.45, .55)): s.box(tx - .5, tx + .5, .86, .94, tz - .5, tz + .5, '#b88460', '#e8b890'); [s.box(tx + a * .42 - .04, tx + a * .42 + .04, .18, .86, tz + b * .42 - .04, tz + b * .42 + .04, C, C2, skip='td') for a in (-1, 1) for b in (-1, 1)]; [(s.box(tx - .5, tx + .5, .56, .62, tz + e * .86 - .12, tz + e * .86 + .12, '#a87454', '#d8a480'), [s.box(tx + a * .42 - .035, tx + a * .42 + .035, .18, .56, tz + e * .86 - .06, tz + e * .86 + .06, C, C2, skip='td') for a in (-1, 1)]) for e in (-1, 1)]; s.put(flat(lathe([(.02, 0), (.07, .02), (.09, .10), (.04, .20), (.055, .26), (0, .26)], mat('glaze', '#ffffff', .2), 12, (tx + .1, .94, tz)), '#f4f8f4')); [s.put(flat(lathe([(.03, 0), (.055, .05), (.045, .05), (0, .02)], MT(), 10, (tx + a, .94, tz + b)), '#e0ecec')) for a, b in ((-.2, .15), (-.15, -.2), (.3, .2))]
    thatch(s, W, D, H + .16, 2.0, .85); tubes(s, [(W / 2 + .75, -.9, D / 2 + .75), (W / 2 + .75, 5.2, D / 2 + .75)], .055, '#c8a468', n=7); tubes(s, [(W / 2 + .68, 4.9, D / 2 + .75), (W / 2 + 1.75, 5.0, D / 2 + .75)], .03, '#c8a468', n=6); s.put(flat(ball(.10, MT(), (W / 2 + .75, 5.25, D / 2 + .75), seg=10), '#e84a34')); return s.done('jiusi')


def niu():
    """水牛：青灰色，弯弯的角，站在水田里"""
    s = Arch(6); G, G2 = L('#5c6474'), L('#a4acb8'); f = lambda c: mix(G, G2, min(1, max(0, (c.y - .4) / 1.1))); o = skin([((0, .98, -.85), .44, (0, 1.02, -.2), .52), ((0, 1.02, -.2), .52, (0, 1.02, .45), .48), ((0, 1.02, .45), .48, (0, 1.10, .95), .30), ((0, 1.10, .95), .30, (0, 1.12, 1.25), .24)], MT(), 2); s.put(tint(o, f))
    o = skin([((0, 1.16, 1.22), .23, (0, 1.02, 1.62), .15), ((0, 1.02, 1.62), .15, (0, .96, 1.80), .13)], MT(), 2); s.put(tint(o, lambda c: mix(f(c), L('#3a3c48'), min(1, max(0, (c.z - 1.62) / .16)))))
    for e in (-1, 1):
        s.put(tint(tube([(e * .14, 1.32, 1.18), (e * .36, 1.42, 1.08), (e * .60, 1.50, .92), (e * .72, 1.66, .74), (e * .66, 1.80, .62)], (lambda t: .068 * (1 - t) + .014) if False else .055, MT(), 8, 18), lambda c: mix(L('#4a4450'), L('#d8ccb8'), min(1, max(0, (c.y - 1.35) / .4))))); o = ball(1, MT(), (0, 0, 0), (.17, .035, .075), 9); o.data.transform(T(e * .32, 1.20, 1.14) @ RZ(-e * .35)); s.put(flat(o, '#7c8290')); s.put(flat(ball(.036, mat('ink', '#ffffff', .2), (e * .175, 1.20, 1.42), seg=8), '#1c1820')); s.put(flat(ball(.011, MT(), (e * .198, 1.215, 1.445), seg=5), '#ffffff'))
        for z, r in ((.52, .13), (-.86, .14)): s.put(tint(tube([(e * .26, .90, z), (e * .27, .48, z + (.04 if z > 0 else -.05)), (e * .26, .02, z)], r * .78, MT(), 9, 8), f)); s.put(flat(ball(.12, MT(), (e * .26, .03, z + .02), (1, .5, 1.15), 9), '#3a3c48'))
        s.put(flat(ball(.022, MT(), (e * .055, .985, 1.905), seg=6), '#22222a'))
    s.put(tint(tube([(0, 1.10, -1.24), (.03, .80, -1.36), (.05, .52, -1.34)], .026, MT(), 6, 8), f)); s.put(flat(ball(.055, MT(), (.05, .46, -1.34), (1, 1.6, 1), 7), '#3a3c48'))
    # 背上歇着一只小鸟
    s.put(flat(ball(.075, MT(), (.02, 1.60, -.25), (.8, .85, 1.35), 12), '#ffffff')); s.put(flat(ball(.050, MT(), (.02, 1.68, -.15), seg=10), '#ffffff')); o = lathe([(.016, 0), (0, .075)], MT(), 6); o.data.transform(T(.02, 1.675, -.105) @ RX(math.pi / 2)); s.put(flat(o, '#ffb040')); [s.put(flat(ball(.009, MT(), (.02 + e * .038, 1.69, -.12), seg=5), '#1c1820')) for e in (-1, 1)]; [tubes(s, [(.02 + e * .025, 1.55, -.25), (.02 + e * .025, 1.50, -.25)], .008, '#ffb040', n=4) for e in (-1, 1)]; return s.done('niu')


def san():
    """油纸伞：撑开放着，伞骨从伞尖一根根散出来；伞尖朝 +y"""
    s = Arch(7); n = 28; R_ = 1.05; Y = lambda t: .46 * (1 - t ** 1.55); cs = [('#e8483c', .0, .30), ('#fff0d4', .30, .36), ('#ff7a5c', .36, .82), ('#fff0d4', .82, .90), ('#e8483c', .90, 1.0)]
    for i in range(n):
        a0, a1 = i / n * TAU, (i + 1) / n * TAU; am = (a0 + a1) / 2
        for c, t0, t1 in cs:
            for sg in (1, -1): q = [(math.cos(a0) * t0 * R_, Y(t0) + .004 * sg, math.sin(a0) * t0 * R_), (math.cos(a0) * t1 * R_, Y(t1) + .004 * sg, math.sin(a0) * t1 * R_), (math.cos(am) * t1 * R_ * .985, Y(t1) + .004 * sg - .012 * t1, math.sin(am) * t1 * R_ * .985), (math.cos(a1) * t1 * R_, Y(t1) + .004 * sg, math.sin(a1) * t1 * R_), (math.cos(a1) * t0 * R_, Y(t0) + .004 * sg, math.sin(a1) * t0 * R_)]; s.poly(q[::-1] if sg > 0 else q, dim(c, 1.0 if sg > 0 else .82))
        tubes(s, [(0, .43, 0), (math.cos(a0) * R_ * .5, Y(.5) - .012, math.sin(a0) * R_ * .5), (math.cos(a0) * R_ * 1.01, Y(1.0) - .008, math.sin(a0) * R_ * 1.01)], .008, '#c89058', n=4, k=5); i % 2 == 0 and tubes(s, [(0, .10, 0), (math.cos(a0) * R_ * .52, Y(.52) - .02, math.sin(a0) * R_ * .52)], .007, '#b07c48', n=4, k=2)
    tubes(s, [(0, .52, 0), (0, -.72, 0)], .022, '#a86c40', n=8); s.put(flat(lathe([(.06, .40), (.05, .50), (.025, .58), (0, .60)], WD(), 12), '#5a3428')); s.put(flat(ball(.05, WD(), (0, .10, 0), (1, .8, 1), 10), '#8a5438')); g = Grow(3)
    for i, (a, t) in enumerate(((.5, .62), (.75, .52), (.95, .66), (2.6, .60), (2.9, .70), (4.4, .56), (4.7, .68), (5.0, .60))): p = V((math.cos(a) * t * R_, Y(t) + .012, math.sin(a) * t * R_)); g.flower(FIVE(.60, .05), p, V((math.cos(a) * .45, 1, math.sin(a) * .45)).normalized(), .085, '#ffd0c8', '#ffffff', V((0, 1, 0)), eye='#ffc040')
    return join([s.done('s'), g.done('f')], 'san')


def lou():
    """竹背篓：编出来的篾纹，装着一篓野花"""
    s = Arch(8); prof_ = [(.24, 0), (.27, .10), (.26, .30), (.29, .52), (.36, .70)]
    s.put(tint(lathe([(.20, .02)] + prof_ + [(.34, .70), (.27, .52), (.24, .30), (0, .28)], WD(), 30), lambda c: dim('#c89a58', .78 + .40 * ((round(math.atan2(c.z, c.x) / TAU * 30) + round(c.y * 26)) % 2)))); [tubes(s, [(math.cos(a) * r, y, math.sin(a) * r) for a in [i / 24 * TAU for i in range(24)]], w, k, n=6, k=36, closed=True) for r, y, w, k in ((.37, .70, .026, '#a87840'), (.275, .30, .016, '#a87840'), (.25, .02, .024, '#a87840'))]; [tubes(s, [(e * .16, .62, -.33), (e * .22, .52, -.52), (e * .20, .22, -.48), (e * .14, .08, -.27)], .018, '#8a5c38', n=5, k=14) for e in (-1, 1)]
    # 一篓杏花枝和紫云英，粉的紫的，不放黄白的花
    q = [posy('tulip', (-.12, .52, .02), .22, 9, 21, .42), posy('rose', (.10, .52, -.04), .24, 11, 23, .44)]; g = Grow(9)
    for i in range(20):
        a = i * 2.4; r = .10 + .17 * hs(i); p = V((math.cos(a) * r, .64, math.sin(a) * r)); l = .34 + .26 * hs(i, 2); e = p + V((math.cos(a) * .16, l, math.sin(a) * .16)); g.limb([p, p.lerp(e, .5) + V((0, .03, 0)), e], .010, .005, '#7a5040', '#a87860', seg=3, n=4, m='leafy', knob=0)
        for j in range(8): c = p.lerp(e, .25 + .10 * j) + V((math.cos(j * 2.4) * .03, .02 * math.sin(j * 1.7), math.sin(j * 2.4) * .03)); g.flower(FIVE(.62, .06), c, V((math.cos(j * 2.4), .55, math.sin(j * 2.4))).normalized(), .044 + .012 * hs(i, j), ['#ff9cb8', '#ffb8cc', '#c89cf0'][i % 3], ['#ffd8e4', '#ffe4ec', '#ead4ff'][i % 3], V((0, 1, 0)), eye='#d84870')
    return join([s.done('b')] + q + [g.done('g')], 'lou')


def zhuo():
    """青团小桌：竹桌竹凳，一屉青团，一壶新茶"""
    s = Arch(10); B, B2 = '#a8b058', '#e0dc90'; s.box(-.62, .62, .56, .62, -.42, .42, B, B2); [s.box(-.62, .62, .62, .628, -.42 + i * .105, -.42 + i * .105 + .095, dim(B2, .92 + .1 * (i % 2)), dim(B2, 1.0 + .08 * (i % 2)), skip='d') for i in range(8)]; [tubes(s, [(a * .54, .56, b * .34), (a * .58, 0, b * .38)], .035, B) for a in (-1, 1) for b in (-1, 1)]; [tubes(s, [(-.56, .20, b * .36), (.56, .20, b * .36)], .022, B) for b in (-1, 1)]
    for x, z in ((-.95, .15), (.98, .20), (.1, .85)): s.put(tint(lathe([(.16, 0), (.17, .30), (.21, .33), (.20, .36), (0, .36)], WD(), 14, (x, 0, z)), lambda c: mix(L(B), L(B2), c.y / .36)))
    s.put(tint(lathe([(0, .02), (.24, .02), (.25, .10), (.23, .10), (.22, .035), (0, .035)], WD(), 24, (-.26, .63, .02)), lambda c: L('#d8b070'))); [s.put(tint(ball(.068, MT(), (-.26 + math.cos(a) * r, .63 + .085, .02 + math.sin(a) * r), (1, .82, 1), 12), lambda c: mix(L('#3f8a3c'), L('#90cc5c'), min(1, max(0, (c.y - .66) / .11))))) for a, r in [(0, 0)] + [(i / 6 * TAU, .145) for i in range(6)]]; s.put(tint(ball(.068, MT(), (-.26 + .06, .63 + .185, .02 + .06), (1, .82, 1), 12), lambda c: mix(L('#3f8a3c'), L('#90cc5c'), min(1, max(0, (c.y - .77) / .10)))))
    s.put(tint(lathe([(.03, 0), (.11, .01), (.145, .09), (.10, .17), (.05, .19), (.05, .21), (.02, .245), (0, .245)], mat('glaze', '#ffffff', .2), 16, (.28, .63, -.08)), lambda c: L('#f4faf6'))); s.put(flat(tube([(.40, .70, -.08), (.48, .74, -.08), (.52, .82, -.08)], .02, MT(), 7, 8), '#f4faf6')); s.put(flat(tube([(.14, .78, -.08), (.05, .76, -.08), (.06, .67, -.08), (.16, .66, -.08)], .013, MT(), 6, 12), '#f4faf6')); [s.put(tint(lathe([(.03, 0), (.055, .06), (.048, .06), (.02, .035), (0, .035)], MT(), 12, (x, .63, z)), lambda c: L('#b8d480') if c.y < .672 and c.y > .66 else L('#f4faf6'))) for x, z in ((.12, .24), (.34, .22), (-.02, -.26))]; return s.done('zhuo')


def yan(name, a, b):
    """沙燕风筝：竹骨纸面，画着花翅膀，后面拖两条飘带；正面朝 +z"""
    s = Arch(12); W_ = '#fffaf0'; sh = lambda pts, c, z=0: (s.poly([(x, y, z + .004) for x, y in pts], c, 'paper'), s.poly([(x, y, z - .004) for x, y in pts][::-1], dim(c, .92), 'paper')); fl = lambda pts: [(-x, y) for x, y in pts][::-1]
    wing = [(0, .30), (.30, .40), (.62, .44), (.92, .38), (1.10, .22), (1.06, .06), (.82, -.02), (.50, -.03), (.20, -.10), (0, -.12)][::-1]; [sh(w, a) for w in (wing, fl(wing))]; tail = [(0, -.30), (.14, -.34), (.40, -.62), (.62, -1.02), (.46, -.98), (.24, -.80), (.05, -.62), (0, -.60)][::-1]; [sh(w, a) for w in (tail, fl(tail))]; body = [(math.sin(t) * .20, .02 + math.cos(t) * .40) for t in [i / 18 * TAU for i in range(18)]][::-1]; sh(body, W_, .02); head = [(math.sin(t) * .17, .50 + math.cos(t) * .15) for t in [i / 16 * TAU for i in range(16)]][::-1]; sh(head, a, .03)
    for e in (-1, 1):
        for x, y, r, c in ((.42, .20, .13, W_), (.42, .20, .085, b), (.78, .20, .11, W_), (.78, .20, .070, b), (.42, .20, .035, '#ffe070'), (.78, .20, .030, '#ffe070'), (.30, -.62, .055, W_), (.44, -.84, .045, W_)): sh([(e * x + math.sin(t) * r, y + math.cos(t) * r) for t in [i / 14 * TAU for i in range(14)]][::-1], c, .03 + r * .02 + (.012 if c == b else .02 if c == '#ffe070' else 0))
        sh([(e * .07 + math.sin(t) * .055, .53 + math.cos(t) * .065) for t in [i / 12 * TAU for i in range(12)]][::-1], W_, .05); sh([(e * .07 + math.sin(t) * .028, .525 + math.cos(t) * .034) for t in [i / 10 * TAU for i in range(10)]][::-1], '#1c1820', .06); tubes(s, [(0, .30, -.01), (e * .62, .43, -.012), (e * 1.10, .22, -.012)], .009, '#c89a58', n=4, k=8)
        q = [(e * (.50 + .10 * math.sin(i * .9)), -1.0 - i * .26, .10 * math.sin(i * .8 + e)) for i in range(9)]; [s.poly([(p[0] - .035, p[1], p[2]), (p[0] + .035, p[1], p[2]), (r_[0] + .035, r_[1], r_[2]), (r_[0] - .035, r_[1], r_[2])][::g], b, 'paper') for p, r_ in zip(q, q[1:]) for g in (1, -1)]
    sh([(-.05, .44), (.05, .44), (0, .38)][::-1], '#ffb040', .055); [sh([(x - .05, y), (x + .05, y), (x + .03, y - .07), (x - .03, y - .07)][::-1], b, .03) for x, y in ((0, .22), (-.08, .10), (.08, .10), (0, -.02), (0, -.16))]; tubes(s, [(0, .62, -.012), (0, -.62, -.012)], .010, '#c89a58', n=4); return s.done(name)


def che(lod=0):
    """水车：竹木大轮，轮边一圈竹筒；轮子绕 z 轴转，中心在原点（架子另做）"""
    s = Arch(13); R_ = 2.7; n = 16
    for z in (-.42, .42): tubes(s, [(math.cos(a) * R_, math.sin(a) * R_, z) for a in [i / 32 * TAU for i in range(32)]], .06, '#b08450', n=6, k=64, closed=True); tubes(s, [(math.cos(a) * R_ * .62, math.sin(a) * R_ * .62, z) for a in [i / 24 * TAU for i in range(24)]], .035, '#c89a60', n=5, k=40, closed=True); [tubes(s, [(math.cos(a + .10) * .16, math.sin(a + .10) * .16, z), (math.cos(a) * R_, math.sin(a) * R_, z)], .035, '#c89a60', n=5) for a in [i / n * TAU for i in range(n)]]
    for i in range(n): a = i / n * TAU; p = V((math.cos(a) * R_, math.sin(a) * R_, 0)); t = V((-math.sin(a), math.cos(a), 0)); q = [p + t * .02 + V((0, 0, -.44)), p + t * .02 + V((0, 0, .44))]; tubes(s, q, .035, '#a07444', n=5); r0, r1 = p * .90, p * 1.06; s.poly([(*r0.xy, -.40), (*r0.xy, .40), (*r1.xy, .40), (*r1.xy, -.40)], '#d0a468'); s.poly([(*r1.xy, -.40), (*r1.xy, .40), (*r0.xy, .40), (*r0.xy, -.40)], '#b88c54'); c = p * 1.02; tubes(s, [c + t * -.20 + V((0, 0, .50)), c + t * .26 + V((0, 0, .62))], .075, '#b8b458', n=8)
    o = lathe([(0, .85), (.13, .85), (.16, .5), (.16, -.5), (.13, -.85), (0, -.85)], WD(), 12); o.data.transform(RX(math.pi / 2)); s.put(flat(o, '#8a6040')); return s.done('che')


def jia():
    """水车的架子和接水的竹槽"""
    s = Arch(14); [(tubes(s, [(e * 1.5, -3.6, z), (0, .10, z)], .10, '#9a6c44'), tubes(s, [(e * .92, -2.1, z), (-e * .92, -2.1, z)], .07, '#a87c50') if e > 0 else None) for e in (-1, 1) for z in (-.95, .95)]; tubes(s, [(-.9, 2.5, 1.25), (1.6, 2.38, 1.35), (4.8, 1.3, 1.5)], .12, '#b8b458', n=8, k=16); [tubes(s, [(x, -3.4, 1.4), (x, y, 1.4)], .06, '#a87c50') for x, y in ((1.5, 2.3), (4.0, 1.5))]; return s.done('jia')


def guan():
    """田埂上的竹管：水从这一层流到下一层；管口朝 +z"""
    s = Arch(16); o = tube([(0, .10, -.75), (0, .02, .55)], .075, MT(), 10, 8); s.put(tint(o, lambda c: mix(L('#8ca848'), L('#d8dc80'), min(1, max(0, (c.z + .7) / 1.2))))); [s.put(flat(tube([(0, .10 - .0615 * (z + .75) - .004, z - .02), (0, .10 - .0615 * (z + .75) + .004, z + .02)], .085, MT(), 10, 2), '#a8b858')) for z in (-.35, .15)]; s.put(flat(tube([(0, .024, .535), (0, .018, .556)], .058, MT(), 10, 2), '#4a6a5c')); [tubes(s, [(e * .02, -.55, .28), (e * .11, .18, .26)], .022, '#a89050', n=5) for e in (-1, 1)]; return s.done('guan')


ALL = dict(hui1=lambda: hui('hui1', 1, 7.6, 5.6, 5.0), hui2=lambda: hui('hui2', 2, 6.2, 5.0, 4.4, 1), hui1f=lambda: hui('hui1f', 1, 7.6, 5.6, 5.0, 0, 1), hui2f=lambda: hui('hui2f', 2, 6.2, 5.0, 4.4, 1, 1), hui3f=lambda: hui('hui3f', 3, 5.0, 5.2, 3.4, 0, 1, 1), jiusi=jiusi, niu=niu, san=san, lou=lou, zhuo=zhuo, yan=lambda: yan('yan', '#2f6ab8', '#e8503c'), yan2=lambda: yan('yan2', '#d83c34', '#f0a030'), che=che, jia=jia, guan=guan)
if __name__ == '__main__':
    reset(); out, only = sys.argv[1], sys.argv[2:]; O = [f() for n, f in ALL.items() if not only or n in only]
    for o in O:
        if o.name in ('niu', 'lou', 'zhuo'): bake_ao([o], .5, 20)
    export(out, O)
