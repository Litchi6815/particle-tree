"""秋天的枫林：盖在老树上的树屋、树桩上摊开的相册、装满南瓜苹果的木箱、独木桥、长青苔的石头。
用法：python3 tools/blender/qiu.py /tmp/qiu.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cn import *
from kit import _obj
import bmesh
from feng import tubes, posy, wheel, hs, flat, shingles, T, RX, RY, RZ, MT, WD
from hai import cylz, cylx, cyly
from plants import Grow, FIVE
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a)))); N0 = lambda *a: .5 + .5 * noise.noise(V(a))
W1, W2 = '#8a5434', '#d09460'; BK, BK2 = '#5c3c34', '#a87c60'


def grid(name, P, n, m, col, cap=True):
    vs = [P(i / n * TAU, j / m) for j in range(m + 1) for i in range(n)]; fs = [(j * n + i, (j + 1) * n + i, (j + 1) * n + (i + 1) % n, j * n + (i + 1) % n) for j in range(m) for i in range(n)]
    if cap: fs.append(tuple(m * n + i for i in range(n))[::-1])
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update(); [setattr(p, 'use_smooth', True) for p in me.polygons]; o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); me.materials.append(MT()); return tint(o, col)


def shi(name, seed, sx, sy, sz):
    """溪边的石头：上面一层青苔"""
    f = [hs(seed, i) * 9 for i in range(4)]
    o = ball(1, MT(), (0, 0, 0), (1, 1, 1), 18)
    for v in o.data.vertices: d = v.co.normalized(); k = 1 + .30 * (N0(d.x * 1.3 + f[0], d.y * 1.3, d.z * 1.3) - .5) * 2 + .10 * (N0(d.x * 4 + f[1], d.y * 4, d.z * 4) - .5) * 2; v.co = V((d.x * k * sx, max(-.45, d.y * k) * sy, d.z * k * sz))
    o.data.update(); o.name = name; N = {}
    return tint(o, lambda c: mix(mix(L('#5c5a68'), L('#c4b8b0'), min(1, .25 + .5 * (c.y / sy + .4) + .4 * (N0(c.x * 3, c.y * 5, c.z * 3) - .5))), mix(L('#4c7c3c'), L('#a8c454'), N0(c.x * 5, 1, c.z * 5)), ss(.25, .55, c.y / sy + .5 * (N0(c.x * 2 + 3, 0, c.z * 2) - .5))))


def shuwu():
    """树屋：粗壮的老树干、撑起来的圆平台、一圈木墙圆屋、层层木瓦尖顶、亮着的圆窗、栏杆、一道木楼梯、一架秋千。正面 +z，树干在原点"""
    s = Arch(51); f = (1.2, 3.4, 5.1)
    def P(a, t): y = -.6 + 11.6 * t; r = .82 + .95 * math.exp(-max(0, y + .2) * 1.15) - .030 * y; r *= 1 + .10 * math.sin(5 * a + f[0]) * (1 - .5 * t) + .05 * math.sin(9 * a + f[1] + y * .4); return (math.cos(a) * r + .10 * math.sin(y * .5), y, math.sin(a) * r)
    s.put(grid('gan', P, 26, 30, lambda c: mix(L(BK), L(BK2), min(1, max(0, .5 + .9 * (N0(math.atan2(c.z, c.x) * 5, c.y * .35, 2) - .5) + .25 * math.sin(c.x * 9 + c.z * 7)))))); g = Grow(9)
    for i in range(7): a = i / 7 * TAU + .3; d = V((math.cos(a), 0, math.sin(a))); l = 2.2 + 1.1 * hs(i, 2); g.limb([d * .9 + V((0, .55, 0)), d * 1.6 + V((0, .12, 0)), d * (l * .8) + V((d.z * .4, -.05, -d.x * .4)), d * l + V((d.z * .7, -.35, -d.x * .7))], .34, .08, BK, BK2, seg=8, n=7, knob=0)
    TOP = [(2.6, 13.2, .6), (-2.4, 13.6, 1.0), (.4, 13.9, -2.6), (-1.0, 12.4, 2.7), (3.4, 11.4, -1.6), (-3.6, 11.6, -1.4)]
    for x, y, z in TOP: g.limb([V((.1, 8.6, 0)), V((x * .25, 10.2, z * .25)), V((x * .7, y - 1.4, z * .7)), V((x, y, z))], .46, .13, BK, BK2, seg=9, n=8, knob=0)
    g.limb([V((.4, 7.6, .2)), V((2.6, 8.3, .5)), V((4.6, 8.4, .8)), V((6.0, 8.9, .9))], .30, .09, BK, BK2, seg=9, n=8, knob=0)
    Y, R = 4.1, 2.75
    for i in range(20): x = -R + i * R / 10 + .008; w = R / 10 - .016; l = math.sqrt(max(.05, R * R - (abs(x + w / 2)) ** 2)); k = .86 + .24 * hs(i, 5); s.box(x, x + w, Y - .09, Y - .004 * hs(i, 1), -l, l, dim(W1, k), dim(W2, k))
    [s.box(-R * .86, R * .86, Y - .27, Y - .09, z - .08, z + .08, dim(W1, .75), W1) for z in (-1.3, 1.3)]; [g.limb([V((math.cos(a) * .85, 2.2, math.sin(a) * .85)), V((math.cos(a) * 2.3, Y - .15, math.sin(a) * 2.3))], .10, .09, dim(W1, .8), W2, seg=2, n=6, knob=0) for a in [i / 8 * TAU + .39 for i in range(8)]]
    # 圆屋：十二面木墙，圆窗亮着灯
    n = 12; r = 1.82; H = 2.15
    for i in range(n):
        a = i / n * TAU + math.pi / 2; w = r * math.tan(math.pi / n); s.M = T(0, Y, 0) @ RY(-a + math.pi / 2) @ T(0, 0, r * math.cos(math.pi / n) * 1.03)
        for j in range(3): k = .88 + .22 * hs(i, j); x0 = -w + j * 2 * w / 3; s.box(x0 + .006, x0 + 2 * w / 3 - .006, 0, H, -.05, .05, dim('#a4643c', k), dim('#e4ac74', k))
        if i == 0: s.box(-.40, .40, 0, 1.62, .05, .09, '#5c3428', '#8c5438'); s.poly([(math.cos(b) * .40, 1.62 + math.sin(b) * .30, .09) for b in [k / 8 * math.pi for k in range(9)]], '#8c5438'); s.poly([(math.cos(b) * .17, 1.28 + math.sin(b) * .17, .095) for b in [k / 14 * TAU for k in range(14)]], '#ffdc90', 'paper'); s.put(flat(ball(.035, MT(), (.27, .84, .12), (1, 1, 1), 8), '#ffd870'))
        elif i % 3 != 1: s.poly([(math.cos(b) * .30, 1.18 + math.sin(b) * .30, .058) for b in [k / 18 * TAU for k in range(18)]], '#ffcf7c', 'paper'); s.put(flat(tube([(math.cos(b) * .32, 1.18 + math.sin(b) * .32, .065) for b in [k / 18 * TAU for k in range(18)]], .035, WD(), 6, 18, True), '#6c3c28')); s.box(-.30, .30, 1.165, 1.195, .055, .08, '#6c3c28'); s.box(-.015, .015, .88, 1.48, .055, .08, '#6c3c28'); s.box(-.36, .36, .70, .82, .05, .24, '#7c4830', '#b0744c'); s.M = s.M @ T(0, .82, .15); s.put(posy('daisy' if i % 2 else 'pansy', (0, 0, 0), .14, 7, i, .2)) if False else None
    s.M = Matrix(); RO, Y0, Y1, r1 = 2.62, Y + H - .30, Y + H + 2.05, .80
    for i in range(n): a0, a1 = [math.pi / 2 + (k + .5) / n * TAU for k in (i - 1, i)]; A, B = (math.cos(a1) * RO, Y0, math.sin(a1) * RO), (math.cos(a0) * RO, Y0, math.sin(a0) * RO); C_, D_ = (math.cos(a0) * r1, Y1, math.sin(a0) * r1), (math.cos(a1) * r1, Y1, math.sin(a1) * r1); shingles(s, A, B, C_, D_, 8, 5, ('#a83c2c', '#f08050'), i + 3, .05); s.poly([(p[0], p[1] - .04, p[2]) for p in (B, A, D_, C_)], '#6c3c28')
    s.put(flat(tube([(math.cos(a) * .84, Y1 + .02, math.sin(a) * .84) for a in [k / 16 * TAU for k in range(16)]], .10, WD(), 7, 32, True), '#7c4830'))
    # 栏杆、绳子
    ga = [(k + .5) / 18 * TAU for k in range(18)]; po = [a for a in ga if abs((a - math.pi / 2 + math.pi) % TAU - math.pi) > .28]; [tubes(s, [(math.cos(a) * 2.62, Y - .1, math.sin(a) * 2.62), (math.cos(a) * 2.62, Y + .86, math.sin(a) * 2.62)], .045, '#b07c50', n=6) for a in po]
    pa = [math.pi / 2 + .30 + k / 40 * (TAU - .60) for k in range(41)]; [tubes(s, [(math.cos(a) * 2.62, Y + h_ - .05 * abs(math.sin(a * 9)), math.sin(a) * 2.62) for a in pa], .022, '#e8c890', n=5, k=60) for h_ in (.42, .80)]
    # 楼梯
    Z0, Z1 = 6.5, 2.72; ns = 12
    for e in (-1, 1): s.q((e * .56 - .05, -.25, Z0), (e * .56 + .05, -.25, Z0), (e * .56 + .05, Y - .16, Z1), (e * .56 - .05, Y - .16, Z1), W1, W2) if False else tubes(s, [(e * .58, -.2, Z0), (e * .58, Y - .06, Z1)], .075, '#94603c', n=6); [tubes(s, [(e * .60, Y * t - .1, Z0 + (Z1 - Z0) * t), (e * .60, Y * t + .86, Z0 + (Z1 - Z0) * t)], .035, '#b07c50', n=6) for t in (.06, .36, .66, .96)]; tubes(s, [(e * .60, Y * t + .82 - .05 * math.sin((t - .06) / .3 * math.pi) ** 2, Z0 + (Z1 - Z0) * t) for t in [.06 + k * .0375 for k in range(25)]], .022, '#e8c890', n=5, k=30)
    [s.box(-.56, .56, Y * (i + .6) / ns - .05, Y * (i + .6) / ns, Z0 + (Z1 - Z0) * (i + .6) / ns - .17, Z0 + (Z1 - Z0) * (i + .6) / ns + .15, W1, W2) for i in range(ns)]; [tubes(s, [(e * .58, -.3, 4.6), (e * .58, Y * .48, 4.6)], .06, '#7c5034', n=6) for e in (-1, 1)]
    # 挂着的小灯、秋千
    for a in (math.pi / 2 - .62, math.pi / 2 + .62, 2.9, .2): x, z = math.cos(a) * 2.50, math.sin(a) * 2.50; y = Y + H - .34; tubes(s, [(x, y, z), (x, y - .24, z)], .010, '#5c3c34', n=4); s.box(x - .10, x + .10, y - .52, y - .26, z - .10, z + .10, '#ffc870', '#fff0c0', 'paper'); [s.box(x - .12, x + .12, yy, yy + .03, z - .12, z + .12, '#4c342c', '#7c5444') for yy in (y - .54, y - .26)]
    [tubes(s, [(4.6 + e * .02, 8.40, .8 + e * .34), (4.6, .72, .8 + e * .34)], .018, '#e8c890', n=5) for e in (-1, 1)]; s.box(4.44, 4.76, .66, .72, .36, 1.24, W1, W2)
    return join([s.done('s'), g.done('g')], 'shuwu')


def dun():
    """树桩上摊开的旧相册，一盏马灯、一只搪瓷杯、几颗松果橡子（照片在网页里贴在左右两页上）"""
    s = Arch(52); f = 2.2
    def P(a, t): r = .60 + .16 * math.exp(-t * 6) + .03 * math.sin(6 * a + f) + .02 * math.sin(11 * a); return (math.cos(a) * r, -.08 + .66 * t, math.sin(a) * r)
    s.put(grid('dun', P, 36, 8, lambda c: mix(L(BK), L(BK2), min(1, .2 + N0(math.atan2(c.z, c.x) * 6, c.y * 1.2, 1))), False)); R_ = [(math.cos(a) * (.60 + .03 * math.sin(6 * a + f) + .02 * math.sin(11 * a)), math.sin(a) * (.60 + .03 * math.sin(6 * a + f) + .02 * math.sin(11 * a))) for a in [i / 36 * TAU for i in range(36)]]
    for k in range(7):
        r0, r1 = 1 - k / 7, 1 - (k + 1) / 7
        for i in range(36): (x0, z0), (x1, z1) = R_[i], R_[(i + 1) % 36]; c = '#e8bc84' if k % 2 else '#f8dcac'; s.q((x1 * r0, .58, z1 * r0), (x0 * r0, .58, z0 * r0), (x0 * r1, .582, z0 * r1), (x1 * r1, .582, z1 * r1), c, c)
    # 相册：两页往上翘，靠在一块斜木头上
    M0 = T(.02, .62, .04) @ RX(-.62); s.M = M0
    for e in (-1, 1): s.M = M0 @ RY(-e * .16) ; x0, x1 = (0, .52) if e > 0 else (-.52, 0); s.box(x0, x1 + (.02 if e > 0 else 0), -.02, .70, -.045, -.030, '#8c3428', '#c85c44'); s.box(x0 + (.0 if e > 0 else .02), x1 - (.02 if e > 0 else 0), 0, .67, -.030, .0, '#f4e8cc', '#fffaf0')
    s.M = Matrix(); tubes(s, [(-.30, .60, -.34), (.30, .60, -.34)], .05, '#7c5438', n=7); s.box(-.24, .24, .58, .90, -.42, -.38, W1, W2)
    # 马灯
    X, Z = .42, .26; s.M = T(X, .58, Z) @ T(0, 0, 0); cyly(s, 0, 0, 0, .11, .06, '#a83c2c', 14); cyly(s, 0, .06, 0, .075, .20, '#ffe0a0', 14) if False else s.put(flat(lathe([(.06, .06), (.085, .12), (.085, .20), (.055, .27)], MATS_['paper'](), 14), '#ffdc90')); cyly(s, 0, .27, 0, .09, .05, '#a83c2c', 14, .05); s.put(flat(tube([(-.10, .06, 0), (-.13, .22, 0), (0, .46, 0), (.13, .22, 0), (.10, .06, 0)], .010, MT(), 5, 20), '#c8a06c'))
    s.M = T(-.38, .58, .30); s.put(tint(lathe([(.07, 0), (.075, .12), (.08, .125), (.068, .122), (.064, .02), (0, .02)], MT(), 16), lambda c: L('#f8f4ec') if c.y < .115 else L('#3c78b0'))); s.put(flat(tube([(.07, .09, 0), (.12, .08, 0), (.12, .04, 0), (.07, .03, 0)], .010, MT(), 5, 10), '#f8f4ec')); s.M = Matrix()
    for x, z, k in ((.16, .46, 1), (.04, .50, .8), (-.48, -.06, .9)): s.put(tint(ball(.055 * k, MT(), (x, .625, z), (1, 1.2, 1), 9), lambda c: mix(L('#7c4c2c'), L('#d09c60'), .5 + .5 * math.sin(c.y * 160 + c.x * 90))))
    return s.done('dun')


def kuang():
    """丰收的木箱：南瓜、红苹果、玉米，一把靠着的竹耙"""
    s = Arch(53); rd = random.Random(6)
    def crate(x, z, ry, w, d, h): s.M = T(x, 0, z) @ RY(ry); [s.box(-w, w, y, y + h * .27, e * d - .018, e * d + .018, W1, W2) for y in (.02, h * .36, h * .70) for e in (-1, 1)]; [s.box(e * w - .018, e * w + .018, y, y + h * .27, -d, d, W1, W2) for y in (.02, h * .36, h * .70) for e in (-1, 1)]; [s.box(a * w - .03, a * w + .03, 0, h, b * d - .03, b * d + .03, dim(W1, .8), W2) for a in (-1, 1) for b in (-1, 1)]; s.box(-w, w, .02, .05, -d, d, W1)
    def pump(x, y, z, r, c): o = lathe([(0, 0), (r * .55, .01), (r * .92, r * .30), (r, r * .62), (r * .86, r * 1.05), (r * .45, r * 1.24), (r * .10, r * 1.16), (0, r * 1.14)], MT(), 30, wob=lambda a, yy: 1 - .10 * abs(math.sin(a * 5)) ** .6 if False else 1 - .10 * (1 - abs(math.sin(a * 5))) ** 2); o.data.transform(T(x, y, z)); s.put(tint(o, lambda p, c=c: mix(L(dim(c, .72)), L(c), min(1, max(0, (p.y - y) / r))))); s.put(flat(tube([(x, y + r * 1.12, z), (x + r * .06, y + r * 1.34, z), (x + r * .22, y + r * 1.46, z + r * .05)], r * .085, WD(), 6, 8), '#6c7c3c'))
    crate(0, 0, .12, .46, .34, .42); s.M = T(0, 0, 0) @ RY(.12); [s.put(tint(ball(.085, MT(), (-.33 + .165 * i + .02 * rd.random(), .36 + .06 * rd.random() + (.09 if (i + j) % 3 == 0 else 0), -.22 + .15 * j), (1, .92, 1), 14), lambda c, k=rd.random(): mix(L('#b8242c'), L('#ff6c4c'), k * .6 + .4 * (c.y > .42)))) for i in range(5) for j in range(4)]; s.M = Matrix()
    pump(.82, 0, .16, .34, '#ff8c2c'); pump(-.72, 0, .30, .26, '#ffa83c'); pump(.62, 0, .66, .19, '#f4d8a0'); pump(-.05, 0, .66, .22, '#ff7c2c')
    for i, (x, z, a) in enumerate(((-.40, .62, .4), (-.52, .70, .9))): o = lathe([(0, 0), (.040, .02), (.050, .12), (.036, .28), (0, .34)], MT(), 12); o.data.transform(T(x, .05, z) @ RY(a) @ RZ(-1.5)); s.put(tint(o, lambda c: mix(L('#e8a024'), L('#ffdc5c'), .5 + .5 * math.sin(c.x * 130) * math.sin(c.z * 130))))
    return s.done('kuang')


def du():
    """独木桥：两根粗圆木并排，绑着横板，一侧绳栏；沿 x 长 6"""
    s = Arch(54); [tubes(s, [(-3.2, -.16, z), (0, .04, z), (3.2, -.16, z)], .17, '#7c5038', n=9, k=8) for z in (-.34, .34)]; yy = lambda x: .19 - .20 * (x / 3.2) ** 2; [s.box(x - .13, x + .13, yy(x), yy(x) + .05, -.66, .66, dim(W1, .85 + .25 * hs(i, 2)), dim(W2, .85 + .25 * hs(i, 2))) for i, x in enumerate([-2.9 + k * .29 for k in range(21)])]
    for e in (-1, 1): [tubes(s, [(x, yy(x) - .2, e * .62), (x, yy(x) + .92, e * .62)], .045, '#94603c', n=6) for x in (-2.7, -.9, .9, 2.7)]; [tubes(s, [(x, yy(x) + h_ - .07 * math.sin(((x + 2.7) / 1.8 % 1) * math.pi), e * .62) for x in [-2.7 + k * .18 for k in range(31)]], .02, '#e8c890', n=5, k=36) for h_ in (.45, .86)]
    return s.done('du')


ALL = dict(shi1=lambda: shi('shi1', 1, 1.0, .62, .8), shi2=lambda: shi('shi2', 5, .8, .8, .9), shi3=lambda: shi('shi3', 9, 1.3, .46, 1.0), shuwu=shuwu, dun=dun, kuang=kuang, du=du)
if __name__ == '__main__':
    O = sys.argv[1]; ONLY = sys.argv[2:]; bpy.ops.wm.read_factory_settings(use_empty=True); out = []
    for k, f in ALL.items():
        if ONLY and k not in ONLY: continue
        o = f(); o.name = k; out.append(o); print(f'{k:<12}{len(o.data.polygons):>7} 面')
    export(O, out)
