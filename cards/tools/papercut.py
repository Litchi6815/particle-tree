"""剪纸贺卡封面：一层层有厚度的纸叠起来，侧光打出真的影子，金的地方是烫金。Cycles 渲染。
用法：python3 cards/tools/papercut.py 输出目录 [名字,名字…] [--fast]"""
import sys, os, math, random
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../tools/blender'))
from kit import *
out = sys.argv[1]; fast = '--fast' in sys.argv; only = [a for a in sys.argv[2:] if not a.startswith('--')]; only = only[0].split(',') if only else None
s = reset(); TAU = math.tau; sin, cos, pi = math.sin, math.cos, math.pi
bsdf = lambda m: next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
def bump(m, k, sc):
    nt = m.node_tree; n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = sc; n.inputs['Detail'].default_value = 6; b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = k; b.inputs['Distance'].default_value = 0.02; c = nt.nodes.new('ShaderNodeTexCoord')
    nt.links.new(c.outputs['Object'], n.inputs['Vector']); nt.links.new(n.outputs[0], b.inputs['Height']); nt.links.new(b.outputs[0], bsdf(m).inputs['Normal']); return m
M = {}
def P(col): return M.setdefault(col, None) or M.__setitem__(col, bump(mat('p' + col, col, 0.85), 0.35, 9)) or M[col]     # 纸
def G(): return M.setdefault('G', None) or M.__setitem__('G', bump(mat('gold', '#f3c265', 0.42, 0.72), 0.22, 5)) or M['G']   # 烫金
def L(col='#ffcf7a', k=2.2): return M.setdefault('L' + col, None) or M.__setitem__('L' + col, mat('l' + col, col, 0.6, 0, col, k)) or M['L' + col]   # 透光的窗
X, Y = 5.25, 4.45
def layer(poly, z, m, d=0.05): return plate(poly, d, m, r=0.012, seg=1, pos=(0, 0, z))
def back(col): return layer([(-X, -Y), (X, -Y), (X, Y), (-X, Y)], 0, P(col))
def disc(x, y, r, z, m, n=72, d=0.05): return plate([(x + cos(a / n * TAU) * r, y + sin(a / n * TAU) * r) for a in range(n)], d, m, r=0.012, seg=1, pos=(0, 0, z))
def star(x, y, r, z, m, k=0.42, n=5, rot=0, d=0.05): return plate([(x + sin(i * pi / n + rot) * (r if i % 2 == 0 else r * k), y + cos(i * pi / n + rot) * (r if i % 2 == 0 else r * k)) for i in range(n * 2)], d, m, r=0.01, seg=1, pos=(0, 0, z))
def hill(f, z, m, n=90): return layer([(-X, -Y), (X, -Y)] + [(X - 2 * X * i / n, f(X - 2 * X * i / n)) for i in range(n + 1)], z, m)
def pine(x, y, h, z, m, t=4, w=0.40, trunk=True):
    r = []; 
    for i in range(t): yy = y + h * (1 - i / t * 0.88); bw = h * w * (i + 1) / t; b = y + h * (1 - (i + 1) / t * 0.88) ; r += [(h * w * i / t * 0.45, yy), (bw, b - h * 0.02)]
    r[0] = (0, y + h); R = [(x + a, b) for a, b in r]; Lf = [(x - a, b) for a, b in r[1:]][::-1]; tr = [(x + h * .035, y + h * .10), (x + h * .035, y - h * .04), (x - h * .035, y - h * .04), (x - h * .035, y + h * .10)]
    return layer(R + tr + Lf, z, m)
def stroke(pts, r, z, m, n=40, d=0.05):
    """沿曲线剪出来的一条，两头是圆的；r 是半宽，可以是 t 的函数"""
    S = spline([(a, b, 0) for a, b in pts], n); f = r if callable(r) else (lambda t: r); A, B = [], []
    for i, p in enumerate(S):
        e = (S[min(i + 1, n - 1)] - S[max(i - 1, 0)]).normalized(); k = f(i / (n - 1)); A.append((p.x - e.y * k, p.y + e.x * k)); B.append((p.x + e.y * k, p.y - e.x * k))
    e = math.atan2(S[-1].y - S[-2].y, S[-1].x - S[-2].x); k = f(1); c1 = [(S[-1].x + cos(e + pi / 2 - j * pi / 6) * k, S[-1].y + sin(e + pi / 2 - j * pi / 6) * k) for j in range(1, 6)]
    e = math.atan2(S[0].y - S[1].y, S[0].x - S[1].x); k = f(0); c0 = [(S[0].x + cos(e + pi / 2 - j * pi / 6) * k, S[0].y + sin(e + pi / 2 - j * pi / 6) * k) for j in range(1, 6)]
    return plate(A + c1 + B[::-1] + c0, d, m, r=0.006, seg=1, pos=(0, 0, z))
def snowdots(R, n, z, avoid=lambda x, y: False, m=None, lo=0.025, hi=0.075, y0=-4.0):
    q = []
    while len(q) < n:
        x, y = R.uniform(-4.9, 4.9), R.uniform(y0, 4.1)
        if not avoid(x, y): q.append(disc(x, y, R.uniform(lo, hi), z + R.uniform(0, 0.1), m or P('#fbf6ea'), 14, 0.03))
    return q
def leafp(L_, w, bend=0.0, n=10): return [(t * L_, bend * sin(t * pi) * L_ + w * sin(pi * t ** 0.8)) for t in [i / n for i in range(n + 1)]] + [(t * L_, bend * sin(t * pi) * L_ - w * sin(pi * t ** 0.8)) for t in [i / n for i in range(n - 1, 0, -1)]]
def leaf(x, y, a, L_, w, z, m, bend=0.0, tilt=0.0, vein=None):
    q = [move(plate(leafp(L_, w, bend), 0.03, m, r=0.008, seg=1), (x, y, z), (0, -tilt, a))]
    if vein: q.append(move(tube([(L_ * 0.06, 0, 0.025), (L_ * 0.5, bend * L_, 0.025), (L_ * 0.9, bend * sin(.9 * pi) * L_, 0.02)], 0.012, vein, 5, 8), (x, y, z), (0, -tilt, a)))
    return q
def holly(x, y, a, L_, z, m):
    p = []; n = 4
    for sd in (1, -1):
        side = []
        for i in range(n):
            t0, t1 = i / n, (i + 0.5) / n; w = 0.36 * sin(pi * (0.12 + 0.80 * (i + 0.5) / n)); side += [(t0 * L_, sd * L_ * 0.10 if i else 0.0), (t1 * L_, sd * L_ * w)]
        p.append(side)
    poly = p[0] + [(L_, 0)] + p[1][:0:-1]; return [move(plate(poly, 0.035, m, r=0.01, seg=1), (x, y, z), (0, -0.16, a)), move(tube([(0.04, 0, 0.03), (L_ * .9, 0, 0.03)], 0.012, G(), 5, 6), (x, y, z), (0, -0.16, a))]
def berry(x, y, z, r=0.14, c='#c5262b'): return ball(r, mat('b' + c, c, 0.32), (x, y, z), (1, 1, 0.75), seg=24)
def border(z=0.03, k=0.28): return tube([(-X + .25 + k, -Y + .25 + k, z), (X - .25 - k, -Y + .25 + k, z), (X - .25 - k, Y - .25 - k, z), (-X + .25 + k, Y - .25 - k, z)], 0.022, G(), 6, closed=True)
def bow(x, y, z, k, m):
    q = []
    for sd in (1, -1):
        q += [move(ribbon([(0, 0, .1), (sd * .55, .42, .28), (sd * 1.05, .30, .18), (sd * .95, -.18, .1), (sd * .4, -.12, .16), (0, 0, .12)], 0.36, m, 40, 0.02, side=lambda t: (0, .55, .83)), (x, y, z), (0, 0, 0), k), move(ribbon([(0, 0, .08), (sd * .30, -.55, .12), (sd * .42, -1.1, .05), (sd * .75, -1.6, .1)], 0.32, m, 30, 0.02, side=lambda t: (.8, .25 * sd, .5)), (x, y, z), (0, 0, 0), k)]
    return q + [move(ball(0.17, m, seg=20), (x, y, z + .16 * k), (0, 0, 0), (k, k * 1.1, k * .8))]


# ---------- 八款 ----------
def deer():
    """月亮下的鹿：一层比一层深的蓝色山，鹿站在坡顶"""
    R = random.Random(4); q = [back('#7f9bd0'), disc(0.9, 1.15, 2.35, 0.10, P('#fbe9bf'), 120), disc(0.9, 1.15, 2.55, 0.05, G(), 120)]
    q += [hill(lambda x: -0.7 + 0.8 * sin(x * .55 + 2) + .25 * sin(x * 1.5), 0.30, P('#5c7cc0')), hill(lambda x: -1.65 + .55 * sin(x * .7 - .6) + .2 * sin(x * 1.9 + 1), 0.55, P('#3f5da6'))]
    q += [pine(x, -1.65 + .55 * sin(x * .7 - .6) + .2 * sin(x * 1.9 + 1) - .1, h, 0.52, P('#3f5da6')) for x, h in [(-4.6, 1.7), (-3.7, 2.3), (-2.7, 1.5), (3.7, 1.6), (4.6, 2.2)]]
    top = lambda x: -2.35 + .85 * math.exp(-((x - .9) / 1.9) ** 2) + .12 * sin(x * 1.3); q += [hill(top, 0.85, P('#26407f'))]
    K = P('#26407f'); z = 0.85; gx, gy = 0.75, top(0.9) - .05
    kk = [0]
    def T(pts, r): kk[0] += 1; return stroke([(gx + a, gy + b) for a, b in pts], r, z + .0012 * kk[0], K)
    q += [T([(-.95, 1.22), (-.6, 1.30), (0, 1.22), (.55, 1.34)], lambda t: .30 + .05 * cos(t * TAU) ), T([(.42, 1.30), (.72, 1.75), (.86, 2.12)], lambda t: .27 - .12 * t), T([(.76, 2.16), (1.02, 2.12), (1.30, 1.98)], lambda t: .155 - .085 * t), T([(.70, 2.22), (.50, 2.34), (.34, 2.32)], lambda t: .02 + .06 * sin(pi * t)), T([(-1.18, 1.36), (-1.32, 1.28), (-1.36, 1.14)], .06)]
    for a, b, e in ((-.92, -.98, 0), (-.72, -.62, .02), (.42, .40, 0), (.58, .66, .02)): q.append(T([(a, 1.24), (a + (.05 if a < 0 else .02), .92), (a + (-.10 if a < 0 else .03), .52), (b, .0)], (lambda t: .17 * (1 - t) ** 1.7 + .042) if a < 0 else (lambda t: .13 * (1 - t) ** 1.7 + .040)))
    A = [[(.80, 2.24), (.66, 2.62), (.78, 3.05), (1.10, 3.32)], [(.70, 2.62), (.42, 2.78), (.30, 3.10)], [(.74, 2.92), (.52, 3.16), (.52, 3.46)], [(.84, 3.12), (.80, 3.42), (.90, 3.62)], [(.88, 2.22), (1.16, 2.52), (1.42, 2.80), (1.74, 2.92)], [(1.10, 2.46), (1.38, 2.44), (1.62, 2.52)], [(1.30, 2.66), (1.30, 2.96), (1.42, 3.18)]]
    q += [T(a, lambda t: .05 * (1 - .5 * t)) for a in A]
    q += [hill(lambda x: -3.25 + .3 * sin(x * .8 + 3) + .1 * sin(x * 2.2), 1.2, P('#fbf4e6'))]; q += [pine(x, -3.3 + .3 * sin(x * .8 + 3), h, 1.12 - .07 * (i % 2) - .01 * i, P('#16295c'), 5) for i, (x, h) in enumerate([(-4.3, 3.1), (-3.0, 2.2), (4.35, 2.7), (3.2, 1.7), (-1.9, 1.3)])]
    return q + snowdots(R, 60, 0.12, lambda x, y: math.hypot(x - .9, y - 1.15) < 2.7 or y < -.2, y0=0) + [star(x, y, r, .12, G(), .3, 4) for x, y, r in [(-3.6, 3.0, .3), (-2.4, 1.9, .18), (4.2, 3.2, .22), (-4.3, 1.5, .16)]]


def wreath():
    """松绿底的花环：几圈叶子、红果、烫金叶，下面一个红蝴蝶结"""
    R = random.Random(11); q = [back('#e9dcc2'), border()]; g = ['#1f5344', '#2f6d58', '#477f63', '#173f38', '#6b9574']; RR = 2.35; cy = .25
    for ring, (r0, n, l, w, z) in enumerate([(RR - .05, 44, 1.05, .20, .10), (RR + .05, 40, .95, .22, .26), (RR, 34, .8, .2, .42)]):
        for i in range(n):
            a = i / n * TAU + ring * .07; sd = 1 if i % 2 else -1; d = a + pi / 2 + sd * R.uniform(.55, .95); q += leaf(cos(a) * r0, cy + sin(a) * r0, d, l * R.uniform(.8, 1.15), w * R.uniform(.8, 1.1), z + R.uniform(0, .08), P(g[(i * 7 + ring) % 5]), .06 * sd, .22, None)
    for i in range(15): a = i / 15 * TAU + .2; q += leaf(cos(a) * RR, cy + sin(a) * RR, a + pi / 2 + (1 if i % 2 else -1) * .8, .9, .12, .60, G(), .08, .2)
    for i in range(7):
        a = i / 7 * TAU + .55; x, y = cos(a) * RR, cy + sin(a) * RR; q += holly(x, y, a + .9, .85, .62, P('#1f5344')) + holly(x, y, a - 1.1, .85, .64, P('#2f6d58')) + [berry(x + cos(b) * .14, y + sin(b) * .14, .78) for b in (.4, 2.5, 4.6)]
    q += [star(0, cy, .62, .10, G(), .42)] + [star(cos(a) * 1.15, cy + sin(a) * 1.15, .12, .08, G(), .3, 4) for a in [i / 8 * TAU for i in range(8)]]
    return q + bow(0, cy - RR, .75, 1.05, mat('silk', '#a81f25', .38))


def baubles():
    """酒红底，几颗挂在金线上的纸球，压着烫金花纹"""
    R = random.Random(2); q = [back('#7d1a24'), border()]; S = [(-3.55, .9, .72, '#fbf4e6', 0), (-1.85, -1.1, 1.05, '#c9383a', 1), (.05, .75, 1.22, '#1f5a4a', 2), (2.05, -1.35, .92, '#fbf4e6', 3), (3.65, .55, .80, '#d98a3c', 1)]
    for k, (x, y, r, c, kind) in enumerate(S):
        z = .35 + .12 * (k % 2); q += [tube([(x, 4.45, z), (x, y + r + .25, z)], .016, G(), 6, 4), disc(x, y, r, z, P(c), 96, .09), tube([(x + cos(a) * r, y + sin(a) * r, z + .045) for a in [i / 80 * TAU for i in range(80)]], .024, G(), 6, closed=True), layer([(x - .15, y + r - .03), (x + .15, y + r - .03), (x + .12, y + r + .2), (x - .12, y + r + .2)], z + .03, G(), .08), tube([(x + cos(a) * .09, y + r + .28 + sin(a) * .09, z) for a in [i / 20 * TAU for i in range(20)]], .02, G(), 6, closed=True)]
        zz = z + .075; hw = lambda yy: math.sqrt(max(0, r * r - yy * yy)) * .97
        if kind in (0, 3): q += [plate([(x + cos(a) * .04 - sin(a) * .035, y + sin(a) * .04 + cos(a) * .035), (x + cos(a) * r * .72, y + sin(a) * r * .72), (x + cos(a) * .04 + sin(a) * .035, y + sin(a) * .04 - cos(a) * .035)], .02, G() if kind == 0 else P('#a81f25'), r=0, pos=(0, 0, zz)) for a in [i / 12 * TAU for i in range(12)]] + [disc(x + cos(a) * r * .82, y + sin(a) * r * .82, .045, zz, G(), 14, .02) for a in [i / 12 * TAU for i in range(12)]] + [star(x, y, r * .34, zz + .02, G(), .5, 8)]
        if kind == 1:
            for yy in (-.42, .42): q.append(tube([(x + t * hw(yy * r), y + yy * r + .07 * r * (1 if i % 2 else -1), zz) for i, t in enumerate([j / 16 * 2 - 1 for j in range(17)])], .018, G(), 6, 60))
            q += [star(x + t * r, y, .15 * r / .9, zz, G(), .42) for t in (-.6, 0, .6)]
        if kind == 2: q += [pine(x, y - r * .55, r * 1.15, zz, P('#fbf4e6'), 4, .42), star(x, y + r * .66, .15, zz + .03, G())] + [disc(x + a * r, y + b * r, .05, zz, G(), 12, .02) for a, b in [(-.6, .3), (.6, .35), (-.7, -.15), (.72, -.1), (-.5, .62), (.48, .66)]]
    return q + [star(x, y, r, .08, G(), .3, 4) for x, y, r in [(-2.7, 2.7, .2), (1.6, 2.6, .26), (3.0, 3.1, .13), (-.9, 3.0, .12), (-4.2, -2.4, .2), (0.2, -2.9, .24), (3.8, -2.7, .16), (-3.1, -3.2, .11), (1.2, -3.3, .1), (-4.4, 2.9, .12)]]


def stars():
    """午夜蓝，一棵由金色星星拼成的树"""
    R = random.Random(7); q = [back('#141f4a'), border()]; pts = []; tries = 0
    while len(pts) < 150 and tries < 9000:
        tries += 1; y = R.uniform(-2.35, 2.5); w = (2.7 - y) / 5.05 * 2.35 * (.72 + .28 * ((y * 1.35) % 1)); x = R.uniform(-w, w); r = R.choice([.07, .09, .12, .16, .21, .27])
        if all(math.hypot(x - a, y - b) > (r + c) * .92 + .02 for a, b, c in pts): pts.append((x, y, r))
    for i, (x, y, r) in enumerate(pts): q.append(star(x, y, r, .10 + R.uniform(0, .22), G() if i % 5 else P('#fbf4e6'), [.42, .3, .5][i % 3], [5, 4, 6][i % 3], R.uniform(0, 1)) if r > .08 else disc(x, y, r * .7, .1, G(), 14, .03))
    q += [star(0, 2.95, .52, .38, G(), .42, 5, 0, .09), layer([(-.16, -2.4), (.16, -2.4), (.13, -3.0), (-.13, -3.0)], .1, G())]
    q += [tube([(x, -3.05 - .05 * abs(x) * .3 + dy, .06) for x in (-k, -k / 2, 0, k / 2, k)], .016, G(), 6, 20) for k, dy in ((2.2, 0), (1.4, -.17), (.7, -.32))]
    return q + [disc(x, y, .03, .05, P('#cfd8f6'), 10, .02) for x, y in [(R.uniform(-4.4, 4.4), R.uniform(-3.6, 3.6)) for _ in range(150)] if abs(x) > (3.1 - y) / 5 * 2.6 + .3]


def village():
    """雪夜小镇：一排排纸房子，窗里透着光"""
    R = random.Random(9); q = [back('#e58a72'), disc(-2.6, 2.3, .85, .06, P('#fff0cc'), 80)]
    def cloud(x, y, k, z, c): return layer([(x + a * k, y + b * k) for a, b in [(-1.5, 0), (-1.45, .3), (-1.15, .45), (-.9, .42), (-.75, .75), (-.35, .9), (.05, .78), (.25, .55), (.6, .72), (.95, .55), (1.05, .32), (1.4, .28), (1.5, 0)]], z, P(c))
    q += [cloud(2.6, 2.5, 1, .2, '#f7c0a0'), cloud(-3.9, 1.3, .8, .16, '#f2ab8f'), cloud(.4, 3.2, .6, .12, '#f2ab8f')]
    def house(x, y, w, h, z, wall, roof='#fbf4e6', tall=.62):
        e = [layer([(x - w / 2, y), (x + w / 2, y), (x + w / 2, y + h), (x, y + h + w * tall), (x - w / 2, y + h)], z, P(wall))]; o = w * .10; t = w * .14; e.append(layer([(x - w / 2 - o, y + h - o * tall * 1.6), (x, y + h + w * tall - .02), (x + w / 2 + o, y + h - o * tall * 1.6), (x + w / 2 + o, y + h - o * tall * 1.6 + t), (x, y + h + w * tall + t * 1.1), (x - w / 2 - o, y + h - o * tall * 1.6 + t)], z + .06, P(roof)))
        if R.random() < .7: cx = x + w * .27; e += [layer([(cx - .09, y + h + .1), (cx + .09, y + h + .1), (cx + .09, y + h + w * .62), (cx - .09, y + h + w * .62)], z - .02, P(wall)), layer([(cx - .13, y + h + w * .60), (cx + .13, y + h + w * .60), (cx + .13, y + h + w * .70), (cx - .13, y + h + w * .70)], z, P(roof))]
        n = 2 if w > .9 else 1; rows = max(1, int(h / .62))
        for r in range(rows):
            for c in range(n):
                a, b = x + (c - (n - 1) / 2) * w * .42, y + h - .28 - r * .60; ww = .13
                if b - .2 < y + .1: continue
                e += [layer([(a - ww, b - .19), (a + ww, b - .19), (a + ww, b + .19), (a - ww, b + .19)], z + .035, L()), layer([(a - .012, b - .19), (a + .012, b - .19), (a + .012, b + .19), (a - .012, b + .19)], z + .05, P(wall), .04), layer([(a - ww, b - .012), (a + ww, b - .012), (a + ww, b + .012), (a - ww, b + .012)], z + .05, P(wall), .04)]
        e.append(disc(x, y + h + w * tall * .38, w * .085, z + .035, L(), 24)); return e
    x = -4.9
    while x < 5: w = R.uniform(.8, 1.15); q += house(x, -1.6, w, R.uniform(1.1, 1.9), .35, R.choice(['#b0566a', '#a04a66', '#bd6470'])); x += w * 1.05
    q += house(1.35, -1.6, 1.0, 2.5, .42, '#8a3a5c', tall=1.7) + [star(1.35, 2.86, .2, .5, G())]; q += [hill(lambda x: -1.5 + .16 * sin(x * .9), .62, P('#f6dccb'))]
    x = -4.6
    while x < 5: w = R.uniform(1.05, 1.4); q += house(x, -2.7, w, R.uniform(.9, 1.35), .85, R.choice(['#5c2a55', '#6e3058', '#4c2850'])); x += w * 1.22
    q += [hill(lambda x: -2.6 + .14 * sin(x * 1.1 + 1), 1.15, P('#fff8ec'))] + [pine(x, -2.75, h, 1.22, P(c), 4) for x, h, c in [(-4.3, 1.9, '#1f5344'), (-3.3, 1.3, '#2f6d58'), (.2, 1.2, '#2f6d58'), (3.5, 1.4, '#2f6d58'), (4.5, 2.1, '#1f5344')]] + [hill(lambda x: -3.3 + .2 * sin(x * .7 + 2.4), 1.5, P('#ffffff'))]
    return q + snowdots(R, 75, .9, lambda x, y: y < -.2, y0=-.2)


def flake():
    """一片大雪花：白纸剪的，压着细金线"""
    R = random.Random(3); q = [back('#6d7fc4'), border()]; W = P('#ffffff')
    def arm(a, k, z, m, r):
        e = []; T = lambda pts, rr: move(tube([(p, o, 0) for p, o in pts], rr, m, 6, max(4, len(pts) * 2), flat=.4), (0, 0, z), (0, 0, a)); e.append(T([(0, 0), (k, 0)], r))
        for t, l in ((.30, .20), (.50, .36), (.68, .30), (.84, .18)):
            for sd in (1, -1): e.append(T([(k * t, 0), (k * (t + l * .62), sd * k * l * .82)], r * .82))
        return e
    for i in range(6):
        a = i * TAU / 6 + pi / 2; q += arm(a, 3.25, .42, W, .105); q.append(move(plate([(0, 0), (.62, .28), (1.25, 0), (.62, -.28)], .05, W, r=.012, seg=1), (cos(a) * .35, sin(a) * .35, .42), (0, 0, a))); q.append(move(plate([(0, 0), (.26, .15), (.52, 0), (.26, -.15)], .04, G(), r=.008, seg=1), (cos(a) * 3.05, sin(a) * 3.05, .50), (0, 0, a)))
        b = a + pi / 6; q.append(move(plate([(0, 0), (.42, .22), (1.5, 0), (.42, -.22)], .05, P('#dfe6fb'), r=.012, seg=1), (cos(b) * .3, sin(b) * .3, .34), (0, 0, b))); q.append(disc(cos(b) * 2.05, sin(b) * 2.05, .10, .36, G(), 20))
    q += [disc(0, 0, .42, .50, W), star(0, 0, .36, .56, G(), .5, 6)]
    for x, y, k in [(-3.9, 2.3, .72), (3.85, -2.35, .8), (3.75, 2.6, .5), (-3.85, -2.5, .55)]:
        for i in range(6): q += [move(o, (x, y, 0)) for o in arm(i * TAU / 6 + .2, k, .16, P('#c9d4f7'), .035)]
    return q + [disc(x, y, R.uniform(.03, .07), .1, P('#eef2ff'), 14, .03) for x, y in [(R.uniform(-4.5, 4.5), R.uniform(-3.7, 3.7)) for _ in range(70)] if math.hypot(x, y) > 3.4]


def bouquet():
    """冬天的一束：松枝、尤加利、红果、棉花，系着酒红缎带"""
    R = random.Random(15); q = [back('#f4ead6'), border()]; bx, by = 0, -2.15; g = ['#7f9f8c', '#9ab5a0', '#5e8573']
    def stem(a, l, z, m, bend=.12): pts = [(bx - sin(a) * -.0, by, z)] + [(bx + sin(a + bend * t) * l * t, by + cos(a + bend * t) * l * t, z) for t in (.35, .7, 1)]; q.append(tube(pts, .025, m, 6, 24)); return spline(pts, 40)
    for a, l, bd in ((-.62, 5.0, -.1), (.66, 4.9, .1), (-.18, 5.7, -.05), (.95, 3.7, .15), (-.98, 3.6, -.15)):      # 尤加利：一对对圆叶
        S = stem(a, l, .12, P('#6b7f66'), bd)
        for i in range(9, 40, 3):
            d = math.atan2(S[i].y - S[i - 1].y, S[i].x - S[i - 1].x); k = .52 * (1 - .45 * i / 40)
            for sd in (1, -1): q.extend(leaf(S[i].x, S[i].y, d + sd * 1.05, k * 1.1, k * .36, .14 + .03 * sd + R.uniform(0, .04), P(g[(i // 3 + (sd > 0)) % 3]), 0, .25))
    for a, l in ((-.38, 4.6), (.32, 5.0), (.02, 4.2), (-.8, 3.9), (.78, 4.1)):      # 松枝
        S = stem(a, l, .34, P('#5a4030'))
        for i in range(10, 40):
            d = math.atan2(S[i].y - S[i - 1].y, S[i].x - S[i - 1].x)
            for sd in (1, -1):
                e = d + sd * R.uniform(.5, .85); k = .62 * (1 - .4 * i / 40); q.append(tube([(S[i].x, S[i].y, .34), (S[i].x + cos(e) * k, S[i].y + sin(e) * k, .40)], lambda t: .021 * (1 - .6 * t), P('#1f5344' if i % 2 else '#2f6d58'), 4, 2))
    for a, l in ((-.50, 4.1), (.14, 4.9), (.50, 3.7), (-.12, 3.5), (.88, 3.0)):      # 红果
        S = stem(a, l, .48, P('#7a4a34'))
        for i in range(14, 40, 3): sd = 1 if i % 2 else -1; x, y = S[i].x + sd * R.uniform(.12, .26), S[i].y + R.uniform(0, .15); q += [tube([(S[i].x, S[i].y - .08, .48), (x, y, .52)], .013, P('#7a4a34'), 5, 3), berry(x, y, .56, R.uniform(.085, .125), R.choice(['#b81f27', '#cf3431']))]
    for x, y, k in ((-1.0, .55, .52), (.95, .15, .58), (-.05, -.45, .48), (.2, 1.75, .42)):      # 棉花
        q += [o for i in range(5) for o in leaf(x, y, i * TAU / 5 + .3, k * 1.3, k * .28, .60, P('#8a5a3c'), 0, .3)] + [ball(k * .52, P('#fffdf6'), (x + cos(b) * k * .42, y + sin(b) * k * .42, .76), (1, 1, .7), 20) for b in [i / 5 * TAU for i in range(5)]] + [ball(k * .5, P('#fffdf6'), (x, y, .86), (1, 1, .7), 20)]
    for a in (-.2, .28, -.62, .6): q += leaf(bx + sin(a) * 2.6, by + cos(a) * 2.6, pi / 2 - a + .3, 1.2, .13, .58, G(), .08, .15)
    q += [tube([(bx, by + .1, .3), (bx - sin(a) * .5, by - .55, .3), (bx - sin(a) * 1.15, by - 1.3, .25)], .03, P(c), 6, 12) for a, c in ((-.8, '#5a4030'), (-.45, '#6b7f66'), (-.15, '#5a4030'), (.15, '#7a4a34'), (.45, '#6b7f66'), (.8, '#5a4030'))]
    return q + bow(bx, by, .72, .95, mat('silk', '#8c1a26', .36))


def train():
    """雪夜列车：从山里开出来，一节节车窗亮着"""
    R = random.Random(21); q = [back('#23306a'), disc(3.0, 2.5, .72, .06, P('#ffeec4'), 80), disc(3.0, 2.5, .84, .03, G(), 80)]
    q += [layer([(-X, -1), (-4.4, 1.1), (-3.6, .2), (-2.3, 2.2), (-1.2, .5), (-.3, 1.3), (1.0, -.1), (2.3, 1.2), (3.6, 0), (4.5, .8), (X, .1), (X, -Y), (-X, -Y)], .14, P('#3e4c94')), layer([(-2.86, 1.35), (-2.3, 2.2), (-1.80, 1.42), (-2.02, 1.55), (-2.25, 1.3), (-2.5, 1.58)], .2, P('#fbf4e6')), layer([(1.86, .76), (2.3, 1.2), (2.74, .8), (2.5, .86), (2.3, .68), (2.08, .88)], .2, P('#fbf4e6')), hill(lambda x: -.55 + .5 * sin(x * .8 + 1), .34, P('#5766b4'))]
    q += [pine(x, -.75 + .5 * sin(x * .8 + 1), h, .40 + .02 * i, P('#2b3a80')) for i, (x, h) in enumerate( [(-4.7, 1.3), (-3.9, 1.7), (-3.2, 1.1), (3.0, 1.1), (3.8, 1.6), (4.6, 1.2), (.2, .9)])]
    y0 = -2.0; z = .75; rr = lambda x0, x1, y, h, z, m, d=.08: layer([(x0, y), (x1, y), (x1, y + h - .1), (x1 - .1, y + h), (x0 + .1, y + h), (x0, y + h - .1)], z, m, d)
    for i, x in enumerate((-5.4, -2.95, -.5)):
        q += [rr(x, x + 2.25, y0, 1.15, z, P('#a3262c')), rr(x - .06, x + 2.31, y0 + 1.08, .2, z + .03, P('#fbf4e6')), rr(x, x + 2.25, y0 + .22, .1, z + .05, G(), .03), layer([(x + 2.2, y0 + .1), (x + 2.5, y0 + .1), (x + 2.5, y0 + .22), (x + 2.2, y0 + .22)], z - .04, P('#171f42'))]
        for k in range(4): a = x + .22 + k * .5; q += [rr(a, a + .34, y0 + .46, .46, z + .055, L()), ]
        for k in (.45, .85, 1.4, 1.8): q += [disc(x + k, y0 - .04, .19, z + .04, P('#171f42'), 32), disc(x + k, y0 - .04, .07, z + .09, G(), 20)]
    x = 1.95; q += [rr(x, x + .95, y0, 1.55, z, P('#1f5344')), rr(x - .1, x + 1.05, y0 + 1.5, .2, z + .04, P('#fbf4e6')), rr(x + .22, x + .7, y0 + .75, .5, z + .055, L()), rr(x + .9, x + 2.35, y0 + .12, .85, z, P('#1f5344')), layer([(x + 1.75, y0 + .95), (x + 2.05, y0 + .95), (x + 2.14, y0 + 1.55), (x + 1.66, y0 + 1.55)], z, P('#171f42')), disc(x + 1.3, y0 + .98, .2, z - .01, G()), layer([(x + 2.3, y0 - .15), (x + 2.85, y0 - .22), (x + 2.35, y0 + .35)], z + .02, G()), disc(x + 2.36, y0 + .62, .14, z + .05, L('#fff0b8', 3.0), 24)] + [rr(x + 1.0 + k, x + 1.05 + k, y0 + .12, .85, z + .05, G(), .03) for k in (.12, .62, 1.12)]
    for k, r in ((.28, .24), (.78, .24), (1.35, .33), (2.0, .33)): q += [disc(x + k, y0 - .18 + r, r, z + .08, P('#171f42'), 40), tube([(x + k + cos(a) * r * .8, y0 - .18 + r + sin(a) * r * .8, z + .13) for a in [i / 32 * TAU for i in range(32)]], .022, G(), 6, closed=True), disc(x + k, y0 - .18 + r, r * .26, z + .13, G(), 20)]
    for a, b, r in ((3.80, -.18, .20), (3.66, .10, .27), (3.40, .36, .34), (2.98, .55, .40), (2.62, .92, .36), (2.45, .62, .42), (1.90, .95, .50), (1.55, .62, .34), (1.25, 1.10, .44), (.62, .98, .36), (.25, 1.28, .28), (-.25, 1.16, .20), (-.66, 1.32, .12)): q.append(disc(a, b, r, .50 + r * .3 + a * .004, P('#fbf4e6'), 48))
    q += [layer([(-X, y0 - .34), (X, y0 - .34), (X, y0 - .2), (-X, y0 - .2)], z + .02, P('#8a7a90')), hill(lambda x: -2.3 + .07 * sin(x * 1.4), 1.0, P('#e4e8fb')), hill(lambda x: -2.95 + .28 * sin(x * .7 + .5), 1.35, P('#ffffff'))] + [pine(x, -3.2 + .2 * sin(x), h, 1.24 + .06 * (i % 2) , P('#1f5344' if i % 2 else '#2f6d58'), 5) for i, (x, h) in enumerate( [(-4.4, 2.3), (-3.5, 1.5), (4.5, 1.9), (1.1, 1.0)])]
    return q + snowdots(R, 80, .9, lambda x, y: y < -.7, y0=-.7) + [star(x, y, r, .1, G(), .3, 4) for x, y, r in [(-3.9, 3.2, .22), (-1.0, 3.3, .16), (.9, 2.9, .22), (4.4, 3.6, .14), (-4.6, 2.1, .13)]]


# ---------- 影棚：左上角一盏主灯打出纸的影子，正面一块大柔光 ----------
def light(pos, size, power, color, to=(0, 0, 0)):
    d = bpy.data.lights.new('a', 'AREA'); d.size = size; d.energy = power; d.color = lin(color); o = bpy.data.objects.new('a', d); s.collection.objects.link(o); o.location = pos; o.rotation_euler = (Vector(to) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
light((-7, 9, 8), 2.2, 1750, '#ffefd8'); light((6, -3, 12), 9, 620, '#dfe4ff'); light((9, 6, 5), 3, 420, '#ffd9b0')
s.world.use_nodes = True; bg = s.world.node_tree.nodes['Background']; bg.inputs[0].default_value = (*lin('#fff0e0'), 1); bg.inputs[1].default_value = 0.40
s.view_settings.view_transform = 'Standard'; s.view_settings.exposure = 0.0; s.cycles.samples = 16 if fast else 40; s.cycles.use_denoising = True
s.render.image_settings.file_format = 'PNG'; s.render.resolution_x, s.render.resolution_y = (500, 420) if fast else (1000, 840)
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); s.collection.objects.link(cam); s.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 10; cam.location = (0, 0, 20)
os.makedirs(out, exist_ok=True)
for n in ('deer', 'wreath', 'baubles', 'stars', 'village', 'flake', 'bouquet', 'train'):
    if only and n not in only: continue
    o_ = globals()[n](); s.render.filepath = f'{out}/{n}.png'; bpy.ops.render.render(write_still=True)
    for o in list(bpy.data.objects):
        if o.type == 'MESH': bpy.data.objects.remove(o)
