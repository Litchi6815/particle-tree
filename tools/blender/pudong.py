"""江对岸的陆家嘴：东方明珠、上海中心、环球金融中心、金茂大厦，几种普通高楼、国际会议中心；江上的游船和货船。
高度按画面里的大小来（1 比 10 左右），前面朝 +z。用法：python3 tools/blender/pudong.py /tmp/p.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arch import *
from kit import _obj
glass_ = MATS_['curtain']; stone_ = MATS_['masonry']


def loft(rings, m, col, cap=True, split=.55, closed=True):
    """一圈圈截面连成的外壳。col(点) 给颜色"""
    bm = bmesh.new(); R = [[bm.verts.new(p) for p in r] for r in rings]; n = len(rings[0])
    for A, B in zip(R, R[1:]):
        for i in range(n): j = (i + 1) % n; bm.faces.new((A[i], A[j], B[j], B[i]))
    if cap: bm.faces.new(R[-1])
    o = _obj(bm, m); tint(o, col); mod(o, 'EDGE_SPLIT', split_angle=split, use_edge_sharp=False); return o
GL = lambda a, b, h: (lambda c: mix(L(a), L(b), max(0, c.y) / h))


def globe(r, y, a, b, x=0, z=0, seg=28):
    """明珠的球：一圈圈三角玻璃，中间一道窗"""
    o = ball(r, stone_(), (x, y, z), seg=seg); o.data.shade_flat(); mod(o, 'TRIANGULATE'); mod(o, 'EDGE_SPLIT', split_angle=.01); me = o.data; at = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for p in me.polygons:
        c = p.center - V((x, y, z)); k = .5 + .5 * noise.noise(c * 2.1 / r) + .22 * ((p.index % 2) - .5); w = abs(c.y / r)
        for v in p.vertices: at.data[v].color = (*(L('#fff0d8') if w < .10 else mix(L(a), L(b), k)), 1)
    return o


def pearl():
    q = []; st = lambda c: mix(L('#c8a4b8'), L('#f4dce0'), .4 + .5 * noise.noise(V((c.x * 2, c.y * .3, c.z * 2))))
    for i in range(3):
        a = i / 3 * TAU + .5; x, z = math.sin(a) * .95, math.cos(a) * .95; q.append(tint(cyl(.42, .46, 27, stone_(), 14, (x, 13.5, z)), st)); fx, fz = math.sin(a) * 4.6, math.cos(a) * 4.6
        q += [tint(tube([(fx, 0, fz), (fx * .62, 3.2, fz * .62), (math.sin(a) * 1.7, 7.0, math.cos(a) * 1.7)], .40, stone_(), 10, 8), st), globe(.95, 1.1, '#c0506e', '#f08ca0', fx, fz, 14)]
    for y in (13.2, 15.6, 18.0, 20.4, 22.8): q.append(globe(.72, y, '#d86484', '#ffb0bc', seg=14)); q.append(tint(lathe([(1.32, 0), (1.4, .10), (1.32, .2)], stone_(), 20, (0, y + 1.1, 0)), lambda c: L('#f0d8dc')))
    q += [globe(2.55, 9.2, '#c04a6c', '#f48ca4', seg=32), globe(2.25, 26.8, '#c85074', '#ff9cb0', seg=32)]
    for y, r in ((9.2, 2.62), (26.8, 2.32)): q += [tint(lathe([(r - .05, -.18), (r + .06, -.12), (r + .06, .12), (r - .05, .18)], stone_(), 40, (0, y, 0), cap=False), lambda c: L('#fff0e0'))]
    q += [tint(lathe([(3.6, 0), (3.7, .3), (3.7, 1.1), (3.2, 1.4), (1.4, 1.6)], stone_(), 36, (0, 0, 0)), st), tint(cyl(.55, .8, 4.2, stone_(), 14, (0, 31.0, 0)), st), globe(.78, 33.8, '#e07894', '#ffc0c8', seg=16)]
    q += [tint(cyl(a, b, h, stone_(), 10, (0, y, 0)), lambda c: mix(L('#e8c0c8'), L('#c89cb8'), (c.y - 34) / 12)) for a, b, h, y in ((.26, .40, 3.6, 36.2), (.16, .22, 3.6, 39.6), (.06, .12, 4.6, 43.4))]; q += [tint(cyl(.36, .36, .12, stone_(), 12, (0, y, 0)), lambda c: L('#fff0e0')) for y in (35.2, 38.0, 41.4)]; return join(q, 'pearl')


def shtower():
    """上海中心：圆角三角形一路拧上去，背上一道凹槽"""
    H, n, m = 60, 42, 60; rings = []
    for i in range(m + 1):
        t = i / m; tw = t * 2.05; k = 5.1 * math.exp(-.62 * t); r = []
        for j in range(n): a = j / n * TAU; rr = 1 / (abs(math.cos((a % (TAU / 3)) - TAU / 6)) + .42) * 1.18; d = min(abs(a), TAU - a); rr *= 1 - .16 * math.exp(-(d / .13) ** 2); r.append((math.sin(a + tw) * rr * k, t * H - (1.8 * (.5 + .5 * math.cos(a)) if i == m else 0), math.cos(a + tw) * rr * k))
        rings.append(r)
    q = [loft(rings, glass_(), GL('#7c88b8', '#b4c4e8', H), split=.9)]
    for i in range(1, 9): t = i / 9; k = 5.1 * math.exp(-.62 * t); r = [(math.sin(a) * 0 + p[0] * 1.012, t * H, p[2] * 1.012) for a, p in zip(range(n), rings[round(t * m)])]; b = [(x, y - .35, z) for x, y, z in r]; q.append(loft([b, r], stone_(), lambda c: L('#d8dcf4'), False))
    q.append(tint(box(14, 2.6, 13, stone_(), (0, 1.3, 0), r=.1), lambda c: mix(L('#a898b4'), L('#e0d0d8'), c.y / 2.6))); return join(q, 'shtower')


def swfc():
    """环球金融中心：方楼两边削成一道弧，顶上一个梯形的洞"""
    H = 47; m = 26; R = 4.6; q = []; k = lambda t: 1 - .86 * t ** 1.55; poly = lambda t: [(R, 0), (R * (1 - k(t)), R * k(t)), (-R * (1 - k(t)), R * k(t)), (-R, 0), (-R * (1 - k(t)), -R * k(t)), (R * (1 - k(t)), -R * k(t))]; T = .88
    q.append(loft([[(x, t * H, z) for x, z in poly(t)] for t in [i / m * T for i in range(m + 1)]], glass_(), GL('#7484b4', '#b8c8ec', H), split=.1))
    zz = lambda t: R * k(t) + .01; w0, w1 = 1.75, 2.35      # 洞两边的腿和顶上的横梁
    for s in (-1, 1):
        rings = []
        for t in (T, .91, .94, .965): z = zz(t); inn = w0 + (w1 - w0) * (t - T) / (.965 - T); xo = R * (1 - k(t)); rings.append([(s * R, t * H, 0), (s * xo, t * H, z), (s * inn, t * H, z), (s * inn, t * H, -z), (s * xo, t * H, -z)][::s])
        q.append(loft(rings, glass_(), GL('#7484b4', '#b8c8ec', H), split=.1))
    q.append(loft([[(x, t * H, z) for x, z in poly(t)] for t in (.965, 1.0)], glass_(), GL('#7484b4', '#c0d0f0', H), split=.1)); q.append(tint(box(w1 * 2, .3, zz(.965) * 2, stone_(), (0, .965 * H, 0), r=0), lambda c: L('#f0e0d8'))); q.append(tint(box(12, 2.2, 11, stone_(), (0, 1.1, 0), (0, math.pi / 4, 0), r=.1), lambda c: mix(L('#a898b4'), L('#e0d0d8'), c.y / 2.2))); return join(q, 'swfc')


def jinmao():
    """金茂：像宝塔一样一层层收，每层檐口往外挑，八角带凹口"""
    q = []; y = 0; w = 3.6; tiers = [7.4, 5.6, 4.6, 3.8, 3.1, 2.5, 2.0, 1.6, 1.3, 1.0]; ring = lambda w, y, e=0: [(x, y, z) for x, z in [(a * w + (a > 0) * e - (a < 0) * e, b * w + (b > 0) * e - (b < 0) * e) for a, b in ((1, .42), (.86, .42), (.86, .86), (.42, .86), (.42, 1), (-.42, 1), (-.42, .86), (-.86, .86), (-.86, .42), (-1, .42), (-1, -.42), (-.86, -.42), (-.86, -.86), (-.42, -.86), (-.42, -1), (.42, -1), (.42, -.86), (.86, -.86), (.86, -.42), (1, -.42))]]
    for i, h in enumerate(tiers):
        q.append(loft([ring(w, y), ring(w, y + h * .82), ring(w * 1.0, y + h * .84), ring(w * 1.075, y + h)], glass_(), lambda c: mix(L('#8c88b0'), L('#dcd0e0'), .35 + .65 * c.y / 34), split=.1)); q.append(loft([ring(w * 1.085, y + h - .16), ring(w * 1.10, y + h), ring(w * 1.02, y + h + .10)], stone_(), lambda c: L('#f8e8e0'), split=.1)); y += h; w *= (.955 if i < 3 else .90 if i < 7 else .80)
    for i in range(4): s = w * (1 - i * .2); q.append(loft([ring(s, y), ring(s * 1.12, y + .8)], stone_(), lambda c: L('#e8dce4'), split=.1)); y += .8
    q.append(tint(lathe([(.42, 0), (.3, .8), (.12, 1.6), (.10, 3.2), (.0, 5.4)], stone_(), 8, (0, y, 0)), lambda c: L('#f8ecd8'))); q.append(tint(box(11, 2.2, 9, stone_(), (0, 1.1, 0), r=.1), lambda c: mix(L('#a898b4'), L('#e0d0d8'), c.y / 2.2))); return join(q, 'jinmao')


def tower(name, kind, seed):
    """普通高楼：石头裙楼、玻璃塔身、不一样的顶"""
    A = Arch(seed); R = A.R; g0, g1 = [('#7c8cb8', '#b0c4ec'), ('#8c88b4', '#c8c0e4'), ('#6c90b4', '#a8d0e4'), ('#a08ca8', '#dccade'), ('#7884ac', '#b8bce0'), ('#94a0bc', '#ccd8ec')][seed % 6]; S = ['#ecd8d0', '#d8d0e0', '#f0dcc8'][seed % 3]; A.box(-4.6, 4.6, 0, 2.6, -3.6, 3.6, dim(S, .74), S); A.ring(9.2, 7.2, [(0, -.3), (.14, -.3), (.14, .12), (0, .14)], S, y=2.6)
    def shaft(w, d, y0, y1, ch=0.0, cx=0, cz=0):
        rg = lambda y: [(cx + x, y, cz + z) for x, z in ((-w / 2 + ch, d / 2), (w / 2 - ch, d / 2), (w / 2, d / 2 - ch), (w / 2, -d / 2 + ch), (w / 2 - ch, -d / 2), (-w / 2 + ch, -d / 2), (-w / 2, -d / 2 + ch), (-w / 2, d / 2 - ch))] if ch else [(cx - w / 2, y, cz + d / 2), (cx + w / 2, y, cz + d / 2), (cx + w / 2, y, cz - d / 2), (cx - w / 2, y, cz - d / 2)]
        A.put(loft([rg(y0), rg((y0 + y1) / 2), rg(y1)], glass_(), lambda c: mix(L(g0), L(g1), c.y / 30), split=.1))
    if kind == 'slab':
        shaft(7.4, 3.8, 2.6, 24, .5); [(A.box(s * 3.75 - .16, s * 3.75 + .16, 2.6, 25.4, -1.7, 1.7, dim(S, .8), S, skip='d'), [A.box(s * 3.94 - .02, s * 3.94 + .02, 3.4 + k * 1.05, 4.0 + k * 1.05, z - .42, z + .42, '#8c98c8', '#b8c4e8') for k in range(20) for z in (-.8, .8)]) for s in (-1, 1)]; A.box(-3.7, 3.7, 25.0, 25.4, -1.7, 1.7, S); A.box(-1.2, 1.2, 24, 25.0, -1.0, 1.0, S)
    if kind == 'step':
        for w, d, a, b in ((6.4, 5.4, 2.6, 17), (5.2, 4.4, 17, 23), (3.8, 3.2, 23, 27.4)): shaft(w, d, a, b, .35); A.ring(w - .2, d - .2, [(0, -.2), (.2, -.2), (.2, .15), (0, .17)], S, y=b)
        A.box(-.12, .12, 27.4, 32, -.12, .12, S)
    if kind == 'wedge':
        w, d = 5.8, 5.0; rg = lambda y, s: [(-w / 2, y - s, d / 2), (w / 2, y, d / 2), (w / 2, y, -d / 2), (-w / 2, y - s, -d / 2)]; A.put(loft([rg(2.6, 0), rg(14, 0), rg(29, 5.0)], glass_(), lambda c: mix(L(g0), L(g1), c.y / 28), split=.1)); [A.box(x - .10, x + .10, 2.6, 29 - 5 * (w / 2 - x) / w, z - .10, z + .10, dim(S, .9), S) for x in (-w / 2, w / 2) for z in (-d / 2, d / 2)]
    if kind == 'round':
        A.put(tint(lathe([(3.1, 2.6), (3.1, 20), (2.8, 20.6), (2.8, 22.4)], glass_(), 32, smooth_angle=.4), lambda c: mix(L(g0), L(g1), c.y / 24))); A.put(tint(lathe([(2.9, 22.4), (3.4, 23.0), (3.4, 23.5), (2.2, 23.6), (1.0, 25.2), (0, 25.4)], stone_(), 32), lambda c: L(S))); [A.put(tint(lathe([(3.1, y), (3.25, y + .05), (3.25, y + .2), (3.1, y + .25)], stone_(), 32, cap=False), lambda c: L(S))) for y in (8.4, 14.2, 20)]; A.box(-.08, .08, 25.2, 29, -.08, .08, S)
    if kind == 'fins':
        w, d = 6.2, 4.8; shaft(w, d, 2.6, 21); M0 = A.M
        for ww, dd, ry in ((w, d, 0), (d, w, math.pi / 2), (w, d, math.pi), (d, w, -math.pi / 2)): A.M = Matrix.Rotation(ry, 4, 'Y'); n = round(ww / .78); [A.box(-ww / 2 + i * ww / n - .09, -ww / 2 + i * ww / n + .09, 2.6, 23.4, dd / 2 - .02, dd / 2 + .24, dim(S, .84), dim(S, 1.06), skip='bd') for i in range(n + 1)]
        A.M = M0; A.ring(w, d, [(0, -.4), (.26, -.4), (.26, .1), (0, .12)], S, y=23.4, close=False); A.box(-1.8, 1.8, 21, 22.6, -1.4, 1.4, dim(S, .8), S)
    if kind == 'spire':
        w = 5.2; shaft(w, w, 2.6, 20, .7); b = 20; A.ring(w - .3, w - .3, [(0, -.2), (.25, -.2), (.25, .2), (0, .22)], S, y=b)
        for i in range(4): A.at(0, 0, 0, i * math.pi / 2); A.q((-w / 2 + .3, b + .2, w / 2 - .3), (w / 2 - .3, b + .2, w / 2 - .3), (.22, b + 6.4, .22), (-.22, b + 6.4, .22), g0, g1, 'curtain')
        A.at(); A.box(-.07, .07, b + 6.2, b + 10.5, -.07, .07, S)
    A.at(); rn = random.Random(seed + 40)
    return A.done(name)


def convention():
    """国际会议中心：两只大玻璃球夹着一排柱廊"""
    A = Arch(5); S = '#f4e0d4'; y = A.round4(15, 5.4, [dict(h=1.9, w=.62, a=0, t=1.5, sill=False, trim=0, bars=(2, 2)), dict(h=1.7, w=.6, a=.3, t=1.1, trim=0, bars=(2, 2)), dict(h=1.7, w=.6, a=.3, t=1.1, trim=0, bars=(2, 2))], 12, S, lit=.25); A.cornice(15, 5.4, y, S, .7)
    for i in range(13): A.column(-7.2 + i * 1.2, 3.5, 0, y - .3, .16, S, 8, False)
    A.box(-7.7, 7.7, y - .3, y + .1, 2.7, 3.9, dim(S, .92), S)
    for s, r in ((-1, 3.4), (1, 2.9)): A.put(globe(r, r * .82, '#7c9cd0', '#c8dcf4', s * 9.4, .4, 26)); A.put(tint(lathe([(r * .75, 0), (r * .8, .3), (r * .6, .5)], stone_(), 24, (s * 9.4, 0, .4)), lambda c: L(S)))
    return A.done('convention')


def ferry():
    """浦江游船：白船身、三层客舱、一排排亮着的窗。船头朝 +x，吃水线在 y=0，长 13"""
    A = Arch(2); n = 26; q = []
    def hull(t): w = 1.75 * (1 - max(0, (t - .62) / .38) ** 2.2) ** .5 * (.86 + .14 * min(1, t * 6)); return w
    rings = [];
    for y, k, sh in ((-.4, .80, 0), (.35, .95, .25), (.75, 1.0, .45), (1.15, 1.03, .7)): rings.append([(-6.5 + 13 * t + sh * max(0, (t - .6) / .4) ** 2, y + (.35 * max(0, (t - .55) / .45) ** 2 if y > .5 else 0), s * hull(min(t, .999)) * k) for s, ts in ((1, [i / n for i in range(n + 1)]), (-1, [1 - i / n for i in range(n + 1)])) for t in ts])
    o = loft(rings, stone_(), lambda c: L('#3c5a9c') if c.y < .2 else L('#f4f0f4') if c.y > .5 else L('#d84a4a'), True, .6); q.append(o); A.put(o)
    for (x0, x1, w, y, h) in ((-5.6, 4.0, 1.55, 1.2, 1.15), (-5.2, 2.8, 1.40, 2.5, 1.10), (-4.2, 1.2, 1.10, 3.75, .95)):
        A.box(x0, x1, y, y + h, -w, w, '#ece4ec', '#ffffff'); A.box(x0 - .25, x1 + .3, y + h, y + h + .12, -w - .22, w + .22, '#f8f4f8')
        for s in (-1, 1): A.at(0, 0, 0, 0 if s > 0 else math.pi); m = int((x1 - x0) / .62); [A.rect((x0 if s > 0 else -x1) + .2 + i * .62, (x0 if s > 0 else -x1) + .64 + i * .62, y + .35, y + h - .22, w + .015, '#ffb85c', '#fff0b4', 'paper') for i in range(m)]
        A.at(); A.rect(-w * .8, w * .8, y + .3, y + h - .2, 0, '#5a6a9c', '#a8b8dc', 'glaze') if 0 else None
    A.box(1.4, 2.6, 3.75, 4.7, -.75, .75, '#e8e0ec', '#ffffff'); A.q((2.62, 4.0, .65), (2.62, 4.0, -.65), (2.62, 4.55, -.65), (2.62, 4.55, .65), '#5a6a9c', '#a8b8dc', 'glaze'); A.box(-2.6, -1.4, 4.8, 5.9, -.5, .5, '#d85050', '#f07060'); A.box(-2.65, -1.35, 5.9, 6.05, -.55, .55, '#f8f0f0'); A.box(1.9, 2.0, 4.7, 6.6, -.05, .05, '#e0d8e4')
    for x in [-6.3 + i * .5 for i in range(24)]: pass
    return A.done('ferry')


def barge():
    """运沙船：长长的船身，后面一座驾驶楼，舱里三堆沙。船头朝 +x，长 15"""
    A = Arch(4); A.box(-7.5, 6.4, -.3, .75, -1.7, 1.7, '#7a3c44', '#b85c58'); A.poly([(6.4, .75, 1.7), (8.0, .95, 0), (6.4, .75, -1.7)], '#c07068'); A.q((6.4, -.3, 1.7), (7.2, -.3, 0), (8.0, .95, 0), (6.4, .75, 1.7), '#7a3c44', '#b85c58'); A.q((7.2, -.3, 0), (6.4, -.3, -1.7), (6.4, .75, -1.7), (8.0, .95, 0), '#7a3c44', '#b85c58'); A.box(-3.4, 5.6, .75, 1.15, -1.45, 1.45, '#8c5058', '#d08478', skip='t'); [A.put(tint(ball(1, stone_(), (x, .85, 0), (1.5, .85, 1.25), 14), lambda c: mix(L('#b08c68'), L('#f0d4a0'), (c.y - .8) / .9))) for x in (-1.9, 1.0, 3.9)]
    A.box(-6.9, -4.2, .75, 2.4, -1.3, 1.3, '#d8d0dc', '#f8f0f0'); A.box(-6.5, -4.6, 2.4, 3.7, -1.1, 1.1, '#e0d8e4', '#ffffff'); A.box(-6.7, -4.3, 3.7, 3.85, -1.3, 1.3, '#d85a50')
    for s in (-1, 1): A.at(0, 0, 0, 0 if s > 0 else math.pi); [A.rect(x * s - .2, x * s + .2, 1.4, 1.95, 1.31, '#ffb85c', '#fff0b4', 'paper') for x in (-6.3, -5.5, -4.8)]; [A.rect(x * s - .3, x * s + .3, 2.8, 3.45, 1.11, '#5a6a9c', '#a8b8dc', 'glaze') for x in (-6.0, -5.1)]
    A.at(); A.q((-4.59, 2.8, .95), (-4.59, 2.8, -.95), (-4.59, 3.45, -.95), (-4.59, 3.45, .95), '#5a6a9c', '#a8b8dc', 'glaze'); A.box(-6.2, -5.9, 3.85, 5.4, -.05, .05, '#e0d8e4'); return A.done('barge')


ALL = dict(pearl=pearl, shtower=shtower, swfc=swfc, jinmao=jinmao, twslab=lambda: tower('twslab', 'slab', 1), twstep=lambda: tower('twstep', 'step', 2), twwedge=lambda: tower('twwedge', 'wedge', 3), twround=lambda: tower('twround', 'round', 4), twfins=lambda: tower('twfins', 'fins', 6), twspire=lambda: tower('twspire', 'spire', 5), convention=convention, ferry=ferry, barge=barge)
if __name__ == '__main__':
    reset(); out, only = sys.argv[1], sys.argv[2:]; export(out, [f() for n, f in ALL.items() if not only or n in only])
