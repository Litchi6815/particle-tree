"""让每个场景更饱满的公共物件：喀斯特山峰、集市摊棚、酒坛、石头、国庆花篮、旗幡、遮阳伞、沙堡、柴垛、火盆、蒸笼、石灯、花灌木、草垛。
awn / flag / flowerpetal 是留给网页换颜色的材质。用法：python3 tools/blender/fest.py /tmp/fest.glb [--save]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj
TAU = math.tau; V = Vector
mixl = lambda a, b, k: tuple(a[i] + (b[i] - a[i]) * max(0, min(1, k)) for i in range(3))
pol = lambda a, r, y=0: V((math.cos(a) * r, y, math.sin(a) * r))
wood = lambda: mat('timber', '#ffffff', 0.7); rock = lambda: mat('rock', '#ffffff', 0.95); gild = lambda: mat('gild', '#d9a946', 0.35, 0.6)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(max(0, min(1, (x - a) / (b - a))))
def ico(r, m, pos, sub=1, sc=(1, 1, 1)):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r); return move(_obj(bm, m), pos, (0, 0, 0), sc)
def bloomy(m, items):
    """一批小花合成一个网格：items = [(中心, 朝向, 半径, 每层(瓣数, 半径比例, 抬高))]，每瓣只有四个面"""
    bm = bmesh.new()
    for c, n, r, rows in items:
        R = n.to_track_quat('Y', 'Z').to_matrix()
        for k, (cnt, rr, up, tilt) in enumerate(rows):
            for j in range(cnt):
                b = j / cnt * TAU + k * 0.4; d, s = V((math.cos(b), 0, math.sin(b))), V((-math.sin(b), 0, math.cos(b))); L = r * rr; w = L * 0.95 * math.tan(math.pi / cnt) + 0.18 * L; g = lambda a, o, h: bm.verts.new(c + R @ (d * a + s * o + V((0, up * r + h, 0))))
                a0, m1, l1, r1, e = g(0.05 * L, 0, 0), g(0.62 * L, 0, tilt * L * 0.55 - 0.05 * L), g(0.66 * L, w, tilt * L * 0.7), g(0.66 * L, -w, tilt * L * 0.7), g(1.05 * L, 0, tilt * L)
                for f in ((a0, m1, l1), (a0, r1, m1), (m1, e, l1), (m1, r1, e)): bm.faces.new(f)
    return _obj(bm, m)
def grain(o, a, b, f=1.0):
    A, B = lin(a), lin(b); return tint(o, lambda c: mixl(A, B, 0.5 + 0.55 * noise.noise(V((c.x * 9 * f, c.y * 1.5 * f, c.z * 9 * f))) + 0.2 * noise.noise(c * 24)))


def peak(name, H, R, seed, lean=0.0, shoulder=0.0):
    """桂林那样的石峰：陡壁上一道道竖纹，顶上和岩缝里长满树"""
    m = mat('karst', '#ffffff', 0.95); bm = bmesh.new(); N, K = 60, 30; rings = []; off = V((seed * 5.1, seed * 2.7, seed * 9.3))
    def at(a, t):
        y = H * (1 - (1 - t) ** 1.35); k = (1 - t ** 2.6) ** 0.5 * (1 + 0.5 * (1 - t) ** 5)
        d = V((math.cos(a), 0, math.sin(a))); rr = R * k * (1 + 0.34 * noise.fractal(d * 1.3 + off + V((0, t * 0.7, 0)), 1.0, 2.0, 3) + 0.10 * noise.noise(V((d.x * 6, t * 1.6, d.z * 6)) + off) + 0.05 * noise.noise(V((d.x * 15, t * 5, d.z * 15)) + off))
        rr *= 1 + shoulder * ss(0.5, 0.36, t) * max(0, math.cos(a - seed)); ledge = 0.05 * math.sin(t * 34 + 3 * noise.noise(d * 2 + off)); return V((d.x * rr * (1 + ledge) + lean * t * t * H, y + 0.05 * H * noise.noise(d * 2.2 + off) * t, d.z * rr * (1 + ledge)))
    for j in range(K): rings.append([bm.verts.new(at(i / N * TAU, j / K)) for i in range(N)])
    top = bm.verts.new(V((lean * H, H, 0)))
    for A, B in zip(rings, rings[1:]):
        for i in range(N): bm.faces.new((A[i], A[(i + 1) % N], B[(i + 1) % N], B[i]))
    for i in range(N): bm.faces.new((rings[-1][i], rings[-1][(i + 1) % N], top))
    o = _obj(bm, m); nn = {tuple(v.co): v.normal.copy() for v in o.data.vertices}; g1, g2, r1, r2 = lin('#3f6e3c'), lin('#7ba04c'), lin('#7d7f74'), lin('#c2beaa')
    def col(c):
        n = nn[tuple(c)]; green = ss(0.28, 0.6, n.y + 0.55 * noise.fractal(c * 0.22 + off, 1.0, 2.0, 3) + 0.25 * (c.y / H) ** 3 + 0.35 * ss(0.3, 0, c.y / H)); st = 0.5 + 0.9 * noise.noise(V((c.x * 1.5, c.y * 0.12, c.z * 1.5)) + off)
        return mixl(mixl(r1, r2, st), mixl(g1, g2, 0.5 + noise.noise(c * 0.5 + off)), green)
    tint(o, col); parts = [slim(o, 0.6)]; o = parts[0]; Q = random.Random(seed); cand = list(o.data.vertices); n = 0
    while n < 130:
        v = Q.choice(cand); t = v.co.y / H
        if v.normal.y + Q.random() * 0.75 + 0.3 * t ** 2 < 0.62: continue
        s = R * Q.uniform(0.07, 0.2) * (1.15 - 0.5 * t); b = ico(s, m, (0, 0, 0), 1, (1.15, Q.uniform(0.7, 1.0), 1.15)); rough(b, s * 0.4, 1.6 / s, n); k = Q.uniform(-0.1, 1); A, B = lin('#2f5a30'), lin('#86a850')
        parts.append(move(tint(b, lambda c, k=k, s=s: mixl(A, B, k * 0.6 + 0.35 * c.y / s)), v.co + v.normal * s * 0.25)); n += 1
    return join(parts, name)
def peaks(): return [peak('peakA', 20, 5.2, 1.3), peak('peakB', 15, 6.0, 4.2, 0.03, 0.5), peak('peakC', 24, 4.4, 7.7, -0.03, 0.35)]


def stall():
    """集市摊棚：木架、条纹布篷带波浪边、货台上摆满篮子和罐子"""
    q = []; w = lambda o: grain(o, '#5a3420', '#8f5c38'); W, D, H0, H1 = 3.2, 1.7, 2.35, 3.05
    for x in (-1, 1):
        for z, h in ((-D / 2, H1), (D / 2, H0)): q.append(w(cyl(0.05, 0.06, h, wood(), 10, (x * W / 2, h / 2, z), bev=0.01)))
        q.append(w(tube([(x * W / 2, H0 - 0.45, D / 2), (x * W / 2, H0 - 0.1, D / 2 - 0.4)], 0.025, wood(), 6, 3)))
    for y, z in ((H1 - 0.09, -D / 2), (H0 - 0.08, D / 2)): q.append(w(cyl(0.045, 0.045, W + 0.4, wood(), 8, (0, y, z), (0, 0, math.pi / 2))))
    n = 11; aw = (W + 0.5) / n; zf, zb = D / 2 + 0.42, -D / 2 - 0.18; sl = (H1 - H0) / D; ya = lambda z: H0 + 0.06 + (D / 2 - z) * sl
    for i in range(n):      # 布篷一条深一条浅，中间微微往下坠
        x0 = -(W + 0.5) / 2 + i * aw; bm = bmesh.new(); rows = []
        for j in range(9):
            z = zb + (zf - zb) * j / 8; rows.append([bm.verts.new((x0 + aw * k / 3, ya(z) - 0.07 * math.sin(math.pi * j / 8) * math.sin(math.pi * (i + k / 3) / n) ** 0.5, z)) for k in range(4)])
        for j in range(1, 4): rows.append([bm.verts.new((x0 + aw * k / 3, ya(zf) - 0.09 * j - (0.05 * math.sin(math.pi * k / 3) if j == 3 else 0), zf + 0.015 * j)) for k in range(4)])
        for A, B in zip(rows, rows[1:]):
            for k in range(3): bm.faces.new((A[k], A[k + 1], B[k + 1], B[k]))
        q.append(mod(_obj(bm, mat('awn', '#c83a2e', 0.85) if i % 2 == 0 else mat('awnlight', '#f6ead2', 0.85)), 'SOLIDIFY', thickness=0.015, offset=0))
    for k in range(9): q.append(w(box(0.34, 0.72, 0.035, wood(), (-W / 2 + 0.24 + k * 0.34, 0.42, D / 2 - 0.02), r=0.008, seg=1)))
    for x in (-1, 1): q.append(w(box(0.04, 0.72, D - 0.75, wood(), (x * (W / 2 - 0.07), 0.42, 0.38), r=0.008, seg=1)))
    for k in range(4): q.append(w(box(W + 0.06, 0.05, 0.235, wood(), (0, 0.82, D / 2 + 0.06 - k * 0.245), r=0.01, seg=1)))
    q.append(w(box(W - 0.1, 0.045, 0.34, wood(), (0, 1.5, -D / 2 + 0.05), r=0.01, seg=1)))
    R = random.Random(3); bk = mat('wicker', '#c79a5a', 0.85)
    fr = [('#d8402a', 0.075), ('#f0962a', 0.085), ('#7a9a3c', 0.075), ('#f2dcae', 0.07)]
    for i, (c, r) in enumerate(fr):
        x = -1.2 + i * 0.8; q.append(lathe([(0, 0), (0.24, 0), (0.31, 0.16), (0.33, 0.165), (0.325, 0.19), (0.295, 0.18), (0.23, 0.05), (0, 0.04)], bk, 26, (x, 0.845, 0.52), wob=lambda a, y: 1 + 0.02 * math.sin(a * 13 + y * 90)))
        for k in range(13): a = k * 2.4; rr = 0.23 * math.sqrt((k + 0.4) / 13); q.append(ball(r * R.uniform(0.9, 1.05), mat('good%d' % i, c, 0.5), (x + math.cos(a) * rr, 0.845 + 0.27 - rr * 0.5, 0.52 + math.sin(a) * rr), (1, 0.9, 1), 10))
    for i in range(7): x = -1.3 + i * 0.43; h = 0.2 + 0.1 * (i % 3); q.append(lathe([(0, 0), (0.09, 0), (0.125, h * 0.4), (0.11, h * 0.8), (0.06, h * 0.95), (0.075, h), (0, h)], mat('jar%d' % (i % 3), ('#8a4a30', '#4f7280', '#d8cbb0')[i % 3], 0.35), 18, (x, 1.525, -D / 2 + 0.06)))
    return join(q, 'stall')


def jars():
    """三只酒坛：黑陶身，红布封口，贴红纸"""
    q = []; cl, rd, rp = mat('clay', '#5a3626', 0.42), mat('flag', '#c0242a', 0.8), mat('strawrope', '#c8a468', 0.9)
    for x, z, s, a in ((-0.42, 0, 1.0, 0.1), (0.42, 0.06, 0.88, 0.5), (0.02, 0.56, 0.72, -0.2)):
        p = [lathe([(0, 0), (0.24, 0), (0.27, 0.03), (0.4, 0.3), (0.42, 0.48), (0.36, 0.68), (0.22, 0.8), (0.2, 0.84), (0.23, 0.87), (0, 0.87)], cl, 36), lathe([(0.27, 0.78), (0.26, 0.84), (0.245, 0.9), (0.15, 0.965), (0, 0.98)], rd, 36, wob=lambda a, y: 1 + 0.035 * math.sin(a * 11) * (y < 0.85)), tube([pol(i / 40 * TAU, 0.232, 0.835) for i in range(40)], 0.016, rp, 6, closed=True)]
        d = plate([(0, -0.2), (0.2, 0), (0, 0.2), (-0.2, 0)], 0.008, rd, 0, pos=(0, 0.46, 0)); mod(d, 'SUBSURF', levels=2, subdivision_type='SIMPLE')
        for v in d.data.vertices: v.co.z += math.sqrt(max(0.01, 0.425 ** 2 - v.co.x ** 2)) - 0.0 - max(0, abs(v.co.y - 0.46) - 0.05) * 0.18
        p.append(d); q += [move(o, (x, 0, z), (0, a, 0), s) for o in p]
    return join(q, 'jars')


def rocks():
    out = []
    for n, items in (('rockA', ((0, 0, 0, 0.8, 1.0), (0.85, 0, 0.25, 0.45, 0.7), (-0.6, 0, 0.5, 0.35, 0.6))), ('rockB', ((0, 0, 0, 0.6, 1.7), (0.5, 0, 0.2, 0.5, 0.9), (-0.55, 0, 0.1, 0.42, 1.2), (0.1, 0, 0.6, 0.3, 0.6)))):
        q = []
        for i, (x, y, z, r, k) in enumerate(items):
            o = ico(r, rock(), (0, 0, 0), 4, (1.1, k, 0.9)); rough(o, r * 0.3, 0.9 / r, i + len(n) + k); Q = random.Random(i * 7 + int(k * 10) + ord(n[-1]))
            for _ in range(16):      # 一刀刀削出棱面
                d = V((Q.gauss(0, 1), Q.gauss(0.1, 0.8), Q.gauss(0, 1))).normalized(); lim = Q.uniform(0.62, 0.9) * r * (1 + (k - 1) * abs(d.y))
                for v in o.data.vertices:
                    e = v.co.dot(d) - lim
                    if e > 0: v.co -= d * e * 0.94
            rough(o, r * 0.05, 5 / r, i); o = slim(o, 0.42); a, b, g = lin('#6f6d68'), lin('#a8a498'), lin('#6f8a48'); nn = {tuple(v.co): v.normal.y for v in o.data.vertices}
            tint(o, lambda c: mixl(mixl(a, b, 0.5 + noise.noise(c * 3)), g, ss(0.45, 0.85, nn[tuple(c)] + 0.5 * noise.noise(c * 2.3)) * 0.75)); q.append(move(o, (x, y + r * k * 0.35, z), (0, i * 1.9, 0)))
        out.append(join(q, n))
    return out


def flowerbasket():
    """国庆大花篮：藤编篮身、高高的提梁、满满一篮花，系红绸"""
    q = []; bk, rd = mat('wicker', '#d8a850', 0.7), mat('flag', '#d0202a', 0.6); R = random.Random(12)
    q.append(lathe([(0, 0), (0.62, 0), (0.66, 0.06), (0.5, 0.16), (0.46, 0.3), (0.62, 0.62), (0.92, 1.0), (1.0, 1.06), (0.97, 1.12), (0.86, 1.02), (0, 0.9)], bk, 72, wob=lambda a, y: 1 + 0.022 * math.sin(a * 24) * math.copysign(1, math.sin(y * 42))))
    for y, r in ((0.07, 0.66), (0.3, 0.47), (1.08, 0.99)): q.append(tube([pol(i / 48 * TAU, r, y) for i in range(48)], 0.045, bk, 8, closed=True))
    for s in (-0.05, 0.05): q.append(tube([(-0.95, 1.05, s), (-0.92, 1.9, s), (-0.5, 2.75, s), (0, 3.0, s), (0.5, 2.75, s), (0.92, 1.9, s), (0.95, 1.05, s)], 0.04, bk, 8, 40))
    cols = ['#e0242e', '#ffc42c', '#ff7a24', '#f27a9a', '#fff2dc', '#c8203c']; gl = mat('leafg', '#3f7a38', 0.7); beds = {}
    for i in range(96):
        e = math.sqrt((i + 0.5) / 96); a = i * 2.39996; h = math.sqrt(max(0, 1 - e * e * 0.92)); p = V((math.cos(a) * e * 1.05, 1.02 + h * 0.85, math.sin(a) * e * 1.05)); n = V((p.x, (p.y - 0.9) * 1.1, p.z)).normalized(); c = cols[(i * 7 + int(e * 5)) % 6]; m = mat('bl' + c[1:], c, 0.65); r = R.uniform(0.12, 0.17); rot = n.to_track_quat('Y', 'Z').to_euler()
        beds.setdefault(c, []).append((p, n, r * 1.15, ((7, 1.0, 0.0, 0.25), (6, 0.72, 0.1, 0.6), (4, 0.4, 0.2, 0.9))))
        if i % 2 == 0: o = ico(r * 1.0, gl, p - n * 0.11, 1, (1.3, 0.6, 1.3)); q.append(o)
    for c, l in beds.items(): q.append(bloomy(mat('petal' + c[1:], c, 0.65), l))
    for s in (-1, 1): q.append(ribbon([(0, 0.66, 0.72), (s * 0.24, 0.84, 0.82), (s * 0.42, 0.7, 0.78), (s * 0.22, 0.56, 0.74), (0, 0.66, 0.74)], 0.17, rd, 24, side=(0, 0.4, 1))); q.append(ribbon([(0, 0.64, 0.74), (s * 0.12, 0.4, 0.68), (s * 0.24, 0.08, 0.78)], 0.15, rd, 14, side=(1, 0, 0)))
    q.append(ball(0.09, rd, (0, 0.66, 0.78), seg=12)); return join(q, 'flowerbasket')


def flagpole():
    """竖长的旗幡：竹竿、横杆、镶边布幡，下摆剪成燕尾"""
    q = [grain(cyl(0.045, 0.06, 5.2, wood(), 10, (0, 2.6, 0)), '#8a7238', '#b89a54'), grain(cyl(0.025, 0.025, 1.0, wood(), 8, (0.38, 4.85, 0), (0, 0, math.pi / 2)), '#8a7238', '#b89a54'), ball(0.085, gild(), (0, 5.24, 0), seg=12)]
    f = lambda x, y: 0.09 * math.sin(y * 2.3 + x * 2) * (4.8 - y) * 0.45
    def cloth(x0, x1, y0, y1, m, dz=0.0, tail=False):
        bm = bmesh.new(); rows = []
        for j in range(25): y = y1 + (y0 - y1) * j / 24; rows.append([bm.verts.new((x0 + (x1 - x0) * k / 6, y - (0.32 * (1 - abs(k / 3 - 1)) * -1 if tail and j == 24 else 0) * 1.0, f(x0 + (x1 - x0) * k / 6, y) + dz)) for k in range(7)])
        for A, B in zip(rows, rows[1:]):
            for k in range(6): bm.faces.new((A[k], A[k + 1], B[k + 1], B[k]))
        return mod(_obj(bm, m), 'SOLIDIFY', thickness=0.02, offset=0)
    q += [cloth(0.06, 0.86, 1.7, 4.8, mat('awnlight', '#f6e2a8', 0.8), 0, True), cloth(0.13, 0.79, 2.1, 4.74, mat('flag', '#c8242a', 0.8), 0.018), cloth(0.13, 0.79, 2.1, 4.74, mat('flag'), -0.018)]
    return join(q, 'banner')


def parasol():
    q = [cyl(0.03, 0.035, 2.9, mat('pole', '#f4ead6', 0.4), 12, (0, 1.45, 0)), ball(0.05, mat('pole'), (0, 2.93, 0), seg=10)]; n = 8
    for i in range(n):
        bm = bmesh.new(); rows = []
        for j in range(9): t = j / 8; rows.append([bm.verts.new((lambda a, r: (math.cos(a) * r, 2.88 - 0.62 * t ** 1.7 - 0.05 * math.sin(math.pi * k / 4) * t, math.sin(a) * r))((i + k / 4) / n * TAU, 1.65 * t + 0.01)) for k in range(5)])
        rows.append([bm.verts.new((v.co.x * 1.0, v.co.y - 0.16 - 0.05 * math.sin(math.pi * k / 4), v.co.z * 1.0)) for k, v in enumerate(rows[-1])])
        for A, B in zip(rows, rows[1:]):
            for k in range(4): bm.faces.new((A[k], A[k + 1], B[k + 1], B[k]))
        q.append(mod(_obj(bm, mat('awn', '#e8604a', 0.8) if i % 2 else mat('awnlight', '#fff4e0', 0.8)), 'SOLIDIFY', thickness=0.015, offset=0)); a = i / n * TAU; q.append(tube([(0, 2.4, 0), pol(a, 0.8, 2.62)], 0.012, mat('pole'), 5, 3))
    return join(q, 'parasol')


def sandcastle():
    s = mat('sand', '#e2c48e', 1.0); q = []; w = lambda o, k=0: tint(rough(o, 0.012, 9, k), lambda c: (lambda v: (v, v, v))(0.92 + 0.2 * noise.noise(c * 14)))
    q.append(w(lathe([(0, 0), (1.1, 0), (0.95, 0.12), (0.8, 0.2), (0, 0.22)], s, 40)))
    for i in range(4):
        a = i * TAU / 4 + 0.78; p = pol(a, 0.62, 0.15); q.append(w(lathe([(0, 0), (0.2, 0), (0.17, 0.5), (0.21, 0.52), (0.21, 0.6), (0, 0.6)], s, 20, p), i)); q += [box(0.07, 0.08, 0.07, s, p + pol(k * TAU / 6, 0.17, 0.63), (0, -k * TAU / 6, 0), r=0.01, seg=1) for k in range(6)]
        b = a + TAU / 8; q.append(w(box(0.62, 0.34, 0.14, s, pol(b, 0.46, 0.32), (0, math.pi / 2 - b, 0), r=0.02, cuts=2), i))
    q.append(w(lathe([(0, 0), (0.3, 0), (0.25, 0.85), (0.3, 0.88), (0.3, 0.98), (0, 0.98)], s, 24, (0, 0.15, 0)))); q.append(w(lathe([(0.29, 0), (0, 0.42)], s, 20, (0, 1.12, 0)))); q.append(cyl(0.012, 0.012, 0.45, wood(), 6, (0, 1.65, 0))); q.append(plate([(0, 0), (0.3, 0.09), (0, 0.18)], 0.01, mat('flag', '#e0483a', 0.7), 0, pos=(0, 1.68, 0)))
    q += [lathe([(0, 0), (0.15, 0), (0.2, 0.32), (0.21, 0.33), (0.19, 0.33), (0.14, 0.03), (0, 0.03)], mat('awn', '#3aa0b8', 0.35), 24, (1.35, 0, 0.35)), tube([(1.16, 0.32, 0.35), (1.35, 0.52, 0.4), (1.54, 0.32, 0.35)], 0.012, mat('awnlight', '#fff4e0', 0.6), 6, 14)]
    return join(q, 'sandcastle')


def woodpile():
    q = []; R = random.Random(4); r = 0.13; rows = 5
    for j in range(rows):
        for i in range(9 - (j % 2)):
            rr = r * R.uniform(0.88, 1.04); p = (-1.04 + i * 0.26 + (j % 2) * 0.13, r + j * 0.225, R.uniform(-0.04, 0.04)); o = cyl(rr, rr, 0.95, wood(), 11, (0, 0, 0), (math.pi / 2, 0, 0)); A, B, C1, D = lin('#4f3524'), lin('#7a5438'), lin('#d9b380'), lin('#b88650')
            tint(o, lambda c, rr=rr: mixl(C1, D, 0.5 + 0.5 * math.sin(c.xy.length / rr * 14)) if abs(c.z) > 0.47 and c.xy.length < rr * 0.93 else mixl(A, B, 0.5 + noise.noise(V((c.x * 14, c.y * 14, c.z * 3))))); q.append(move(o, p))
    for x in (-1.26, 1.26): q.append(grain(box(0.09, 1.35, 0.09, wood(), (x, 0.67, 0)), '#5a3a26', '#80553a'))
    return join(q, 'woodpile')


def firepit():
    st = mat('ironblk', '#2e2c2e', 0.6, 0.4); q = [lathe([(0, 0.18), (0.28, 0.18), (0.6, 0.36), (0.72, 0.52), (0.78, 0.54), (0.76, 0.58), (0.68, 0.56), (0.55, 0.42), (0, 0.34)], st, 48), lathe([(0.3, 0), (0.34, 0), (0.3, 0.2), (0.2, 0.2)], st, 32)]
    R = random.Random(2)
    for i in range(6): a = i * 1.05; o = cyl(0.06, 0.07, 0.75, wood(), 9); q.append(grain(move(o, pol(a, 0.2, 0.6), (math.cos(a + 1.57) * 0.9, 0, math.sin(a + 1.57) * 0.9)), '#3a2820', '#7a5236'))
    for i in range(22): q.append(ico(R.uniform(0.04, 0.08), mat('glow', '#ff8a3a', 0.9, 0, '#ff6a20', 1.0) if i % 2 else st, pol(R.random() * 6.28, R.random() * 0.5, 0.44), 1))
    return join(q, 'firepit')


def steamer():
    b = lambda: mat('wicker', '#d6b06c', 0.75); q = []
    for k in range(3):
        y = k * 0.2; q.append(lathe([(0, y), (0.42, y), (0.44, y + 0.01), (0.44, y + 0.18), (0.42, y + 0.19), (0.39, y + 0.18), (0.39, y + 0.06), (0, y + 0.06)], b(), 44)); q += [tube([pol(i / 44 * TAU, 0.445, y + h) for i in range(44)], 0.012, mat('strawrope', '#a87c44', 0.8), 5, closed=True) for h in (0.045, 0.15)]
    for i in range(7): p = pol(i * TAU / 6, 0.24 if i < 6 else 0, 0.56); q.append(lathe([(0, 0), (0.1, 0.0), (0.118, 0.05), (0.09, 0.1), (0.03, 0.128), (0.012, 0.14), (0, 0.13)], mat('dough', '#fdf4e4', 0.55), 20, p, wob=lambda a, y: 1 + 0.05 * math.sin(a * 9 + y * 26) * (y > 0.05)))
    return join(q, 'steamer')


def stonelamp():
    """庭院石灯：莲座、灯室四面透光、翘角顶"""
    s = rock(); q = [lathe([(0, 0), (0.42, 0), (0.42, 0.1), (0.34, 0.16), (0.18, 0.24), (0.14, 0.3), (0.13, 0.85), (0.17, 0.92), (0.34, 1.02), (0.36, 1.1), (0, 1.1)], s, 6, smooth_angle=0.4), box(0.36, 0.38, 0.36, mat('lampglass', '#fff0d0', 0.6, 0, '#ffb860', 0.9), (0, 1.3, 0), r=0)]
    for x in (-1, 1):
        for z in (-1, 1): q.append(box(0.08, 0.42, 0.08, s, (x * 0.2, 1.31, z * 0.2), r=0.01, seg=1))
    q += [lathe([(0.0, 1.5), (0.55, 1.5), (0.6, 1.56), (0.3, 1.7), (0.12, 1.86), (0, 1.88)], s, 6, smooth_angle=0.4), lathe([(0, 1.86), (0.07, 1.86), (0.1, 1.95), (0.03, 2.07), (0, 2.08)], s, 14)]
    for o in q:
        if o.data.materials[0].name == 'rock': a, b, g = lin('#85827a'), lin('#b8b4a8'), lin('#7a8a5a'); tint(o, lambda c: mixl(mixl(a, b, 0.5 + noise.noise(c * 6)), g, 0.45 * ss(0.1, 0.5, noise.noise(c * 2.2))))
    return join(q, 'stonelamp')


def shrub():
    """一丛花灌木：密密的叶子，外面开花；flower 可换色"""
    R = random.Random(8); lf = mat('shrubgrass', '#ffffff', 0.75); bm = bmesh.new(); A, B = lin('#2f5a2c'), lin('#7ca548'); core = tint(rough(ico(0.62, lf, (0, 0, 0), 2, (1.15, 0.78, 1.0)), 0.12, 2.2, 3), lambda c: lin('#24451f')); move(core, (0, 0.38, 0)); q = [core]
    P = []
    for i in range(900):
        a = R.random() * TAU; y = R.random() ** 0.8; r = math.sqrt(1 - y * y * 0.95); lump = 1 + 0.2 * noise.noise(V((math.cos(a) * 2, y * 2, math.sin(a) * 2))); p = V((math.cos(a) * r * 0.98 * lump, 0.04 + y * 0.96 * lump, math.sin(a) * r * 0.86 * lump)); n = (V((p.x, p.y - 0.2, p.z)).normalized() + V((R.gauss(0, 0.45), R.gauss(0.15, 0.35), R.gauss(0, 0.45)))).normalized(); s = n.orthogonal().normalized(); s.rotate(Matrix.Rotation(R.random() * 6.28, 3, n)); t = n.cross(s); L = R.uniform(0.15, 0.23)
        v = [bm.verts.new(p + d) for d in (-t * L * 0.5, s * L * 0.32 + n * 0.02, t * L * 0.6 - n * 0.03, -s * L * 0.32 + n * 0.02)]; bm.faces.new(v)
        if i % 13 == 0: P.append((p, n))
    o = _obj(bm, lf); tint(o, lambda c: mixl(A, B, 0.1 + 0.75 * c.y + 0.5 * noise.noise(c * 7))); q.append(o)
    q.append(bloomy(mat('flowerpetal', '#ffffff', 0.7), [(p + n * 0.05, n, 0.12, ((5, 1.0, 0.0, 0.3), (4, 0.6, 0.12, 0.6))) for p, n in P])); q += [ico(0.02, mat('pollen', '#ffd860', 0.7), p + n * 0.075, 0) for p, n in P]
    return join(q, 'shrub')


def hay():
    q = []; m = mat('hay', '#ffffff', 1.0); A, B = lin('#b8892f'), lin('#ecd07a')
    o = lathe([(0, -0.55), (0.55, -0.55), (0.68, -0.5), (0.7, 0), (0.68, 0.5), (0.55, 0.55), (0, 0.55)], m, 56); mod(o, 'SUBSURF', levels=1, subdivision_type='SIMPLE'); rough(o, 0.03, 7, 1); tint(o, lambda c: mixl(A, B, 0.5 + 0.4 * math.sin(c.xz.length * 46 + 2 * math.atan2(c.z, c.x)) * (abs(c.y) > 0.5) + 0.8 * noise.noise(V((c.x * 6, c.y * 26, c.z * 6))))); q.append(move(o, (0, 0.68, 0), (math.pi / 2, 0, 0)))
    for z in (-0.25, 0.25): q.append(tube([(math.cos(i / 40 * TAU) * 0.71, 0.68 + math.sin(i / 40 * TAU) * 0.71, z) for i in range(40)], 0.014, mat('strawrope', '#a87c44', 0.8), 5, closed=True))
    R = random.Random(6); bm = bmesh.new()
    for i in range(220): a = R.random() * TAU; z = R.uniform(-0.56, 0.56); p = V((math.cos(a) * 0.7, 0.68 + math.sin(a) * 0.7, z)); d = V((R.gauss(0, 1), R.gauss(0, 1), R.gauss(0, 1))).normalized() * 0.1 + V((math.cos(a), math.sin(a), 0)) * 0.05; s = V((0.006, 0.006, 0)); bm.faces.new([bm.verts.new(x) for x in (p - s, p + s, p + d)])
    q.append(tint(_obj(bm, m), lambda c: lin('#e0be62'))); return join(q, 'hay')


if __name__ == '__main__':
    reset(); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/fest.glb'; objs = []
    for f, d, k, g in ((peaks, 3.0, 0.7, False), (stall, 0.5, 0.75, True), (jars, 0.3, 0.7, True), (rocks, 0.5, 0.7, True), (flowerbasket, 0.3, 0.7, True), (flagpole, 0.2, 0.4, True), (parasol, 0.4, 0.4, True), (sandcastle, 0.3, 0.7, True), (woodpile, 0.25, 0.8, True), (firepit, 0.3, 0.6, True), (steamer, 0.15, 0.7, True), (stonelamp, 0.4, 0.7, True), (shrub, 0.3, 0.7, True), (hay, 0.4, 0.6, True)):
        l = f(); l = l if isinstance(l, list) else [l]
        for o in l: bake_ao([o], d, 20, ground=g, k=k); objs.append(o)
    export(out, objs)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath='/tmp/fest.blend')
