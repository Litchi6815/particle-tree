"""小屋里的小物件：圣诞袜、雪人、柴火篮、饼干盘、热可可、望远镜。
用法：python3 tools/blender/cozy.py /tmp/cozy.glb [--save]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj

TAU = math.tau


def sweep(path, radius, mats, seg=48, n=60, pick=None, flat=1.0):
    """沿 xy 平面里的曲线扫出一条带花纹的管子。radius(t, a) 半径；pick(t) 选材质序号"""
    P = spline(path, n); bm = bmesh.new(); rings = []
    for i, p in enumerate(P):
        t = i / (n - 1); d = (P[min(i + 1, n - 1)] - P[max(i - 1, 0)]).normalized(); u = Vector((-d.y, d.x, 0)); w = Vector((0, 0, 1))
        rings.append([bm.verts.new(p + (u * math.cos(k / seg * TAU) + w * math.sin(k / seg * TAU) * flat) * radius(t, k / seg * TAU)) for k in range(seg)])
    for i in range(n - 1):
        for k in range(seg):
            f = bm.faces.new((rings[i][k], rings[i][(k + 1) % seg], rings[i + 1][(k + 1) % seg], rings[i + 1][k]))
            f.material_index = pick((i + 0.5) / (n - 1)) if pick else 0
    f = bm.faces.new(rings[-1]); f.material_index = pick(1) if pick else 0
    o = _obj(bm, mats[0])
    for m in mats[1:]: o.data.materials.append(m)
    return o


def hoop(r, y, w, m, n=64): return tube([(math.cos(i / n * TAU) * r, y, math.sin(i / n * TAU) * r) for i in range(n)], w, m, 6, closed=True)


def stocking():
    Y, W = mat('yarn', '#ffffff', 0.95), mat('trim', '#ffffff', 0.95)
    def r(t, a):
        base = 0.215 - 0.035 * t + 0.022 * math.exp(-((t - 0.6) / 0.1) ** 2)             # 脚跟鼓一点
        if t > 0.86: base *= math.sqrt(max(0.0, 1 - ((t - 0.86) / 0.142) ** 2))         # 袜尖收圆
        return base * (1 + 0.035 * abs(math.cos(a * 12))) + 0.006 * math.sin(t * 150)       # 一道道罗纹和针脚
    pick = lambda t: 1 if t > 0.87 or 0.565 < t < 0.665 or 0.2 < t < 0.225 or 0.26 < t < 0.285 else 0
    p = [sweep([(0, -0.05, 0), (0.0, -0.4, 0), (0.0, -0.72, 0), (-0.045, -0.95, 0), (-0.2, -1.1, 0), (-0.42, -1.15, 0), (-0.62, -1.16, 0)], r, [Y, W], pick=pick, flat=0.74)]
    # 翻边：毛茸茸的一圈
    c = lathe([(0.2, -0.17), (0.262, -0.165), (0.29, -0.11), (0.292, 0.0), (0.27, 0.06), (0.2, 0.075), (0.17, 0.04), (0.17, -0.1)], W, 56, wob=lambda a, y: 1 + 0.03 * math.sin(a * 14) + 0.018 * math.sin(a * 23 + y * 60)); c.data.transform(Matrix.Diagonal((1, 1, 0.8, 1))); p.append(rough(c, 0.014, 26, 3))
    p.append(tube([(0.2, 0.0, 0), (0.24, 0.13, 0), (0.17, 0.2, 0), (0.12, 0.12, 0), (0.15, 0.0, 0)], 0.016, W, 8, 20))
    # 小雪花绣在袜筒上
    for i in range(6): a = i * math.pi / 3; p.append(tube([(0, -0.43, 0.166), (math.cos(a) * 0.042, -0.43 + math.sin(a) * 0.05, 0.165), (math.cos(a) * 0.085, -0.43 + math.sin(a) * 0.1, 0.157)], 0.009, W, 5, 4))
    return join(p, 'stocking')


def snowman():
    S = mat('snow', '#f4f7fc', 0.92); H, R = mat('hat', '#1f5a45', 0.95), mat('scarf', '#b3202c', 0.95); K, C, T, G = mat('coal', '#1a1718', 0.35), mat('carrot', '#e8772a', 0.6), mat('twig', '#5b3d28', 0.95), mat('gold', '#d8a840', 0.3, 0.85); p = []
    a = ball(0.8, S, (0, 0.66, 0), (1, 0.9, 0.96), 48); b = ball(0.55, S, (0, 1.62, 0.02), (1, 0.94, 0.98), 44); p += [rough(a, 0.022, 3.4, 1), rough(b, 0.015, 4.2, 5)]
    for v in p[0].data.vertices: v.co.y = max(v.co.y, 0.0)
    for s in (-1, 1): p += [ball(0.05, K, (s * 0.17, 1.74, 0.5), (1, 1.15, 0.6), 16), ball(0.062, mat('blush', '#f0a8a0', 0.95), (s * 0.31, 1.58, 0.435), (1, 0.75, 0.35), 14)]
    p.append(rough(lathe([(0, 0.36), (0.012, 0.35), (0.032, 0.26), (0.05, 0.14), (0.066, 0.02), (0.06, -0.02), (0, -0.03)], C, 18, (0, 1.63, 0.53), (math.pi / 2 - 0.12, 0, 0), wob=lambda q, y: 1 + 0.07 * math.sin(y * 70)), 0.004, 20))
    for i in range(6): t = -0.62 + i * 0.248; p.append(ball(0.021, K, (math.sin(t) * 0.24, 1.545 - math.cos(t) * 0.12, 0.535 - abs(t) * 0.035), seg=10))
    for i, y in enumerate((0.98, 0.72, 0.46)): z = 0.768 * math.sqrt(1 - ((y - 0.66) / 0.72) ** 2); p.append(cyl(0.058, 0.058, 0.035, K, 20, (0, y, z), (math.pi / 2 - (y - 0.66) * 1.2, 0, 0), 0.012))
    for s in (-1, 1):
        p.append(tube([(s * 0.66, 0.95, 0), (s * 0.92, 1.08, 0.06), (s * 1.12, 1.3, 0.08)], lambda t: 0.032 - 0.014 * t, T, 7, 12))
        for d in ((0.13, 0.12, 0.02), (0.15, 0.0, 0.05), (0.02, 0.17, 0.0)): p.append(tube([(s * 1.1, 1.28, 0.08), (s * (1.1 + d[0] * 0.6), 1.28 + d[1] * 0.5, 0.08 + d[2]), (s * (1.1 + d[0]), 1.28 + d[1], 0.08 + d[2])], lambda t: 0.017 - 0.009 * t, T, 5, 6))
    # 毛线帽：竖罗纹、翻边、毛球
    ribs = lambda k, m: (lambda q, y: 1 + m * abs(math.cos(q * k)))
    hat = [lathe([(0.47, 0.0), (0.475, 0.12), (0.44, 0.27), (0.35, 0.4), (0.2, 0.49), (0.06, 0.52), (0, 0.52)], H, 72, wob=ribs(12, 0.045)), lathe([(0.45, -0.06), (0.5, -0.06), (0.525, 0.0), (0.525, 0.08), (0.5, 0.13), (0.45, 0.13)], mat('trim', '#f3ece0', 0.95), 72, wob=ribs(18, 0.04))]
    pm = ball(0.12, mat('trim'), (0, 0.6, 0), seg=26); hat.append(rough(pm, 0.05, 16, 2))
    for i in range(12): q = i / 12 * TAU; hat.append(ball(0.022, mat('trim'), (math.cos(q) * 0.478, 0.215, math.sin(q) * 0.478), seg=8))
    p += [move(o, (0, 1.92, 0.0), (-0.1, 0, 0.1)) for o in hat]
    # 围巾：绕一圈，再垂下来两条，带流苏
    n = 72; ring = [(math.cos(i / n * TAU) * 0.475, 1.235 + 0.025 * math.sin(i / n * TAU * 2), math.sin(i / n * TAU) * 0.465) for i in range(n)]
    sc = tube(ring, 0.105, R, 14, closed=True); p.append(rough(sc, 0.01, 14, 7)); p.append(rough(ball(0.13, R, (0.24, 1.2, 0.45), (1, 0.95, 0.75), 20), 0.012, 12))
    for x, L, dx in ((0.2, 0.5, -0.06), (0.32, 0.36, 0.12)):
        p.append(ribbon([(x, 1.2, 0.52), (x + dx * 0.4, 1.2 - L * 0.4, 0.71), (x + dx, 1.2 - L, 0.79)], 0.19, R, 30, 0.045, (1, 0, -0.25)))
        for k in (0.72, 0.84): y = 1.2 - L * k; p.append(ribbon([(x + dx * k - 0.092, y, 0.745 + (k - 0.72) * 0.35), (x + dx * k, y, 0.77 + (k - 0.72) * 0.3), (x + dx * k + 0.092, y, 0.72 + (k - 0.72) * 0.35)], 0.028, mat('trim'), 6, 0.03, (0, 1, 0)))
        for i in range(7): q = x + dx - 0.08 + i * 0.0265; p.append(tube([(q, 1.2 - L, 0.79 - i * 0.006), (q + 0.004, 1.2 - L - 0.05, 0.795 - i * 0.006), (q, 1.2 - L - 0.09, 0.79 - i * 0.006)], 0.011, R, 5, 4))
    return join(p, 'snowman')


def logbasket():
    W, D = mat('wicker', '#a9793f', 0.85), mat('stake', '#83582c', 0.9); p = []; n = 18; H = 0.62; rad = lambda y: 0.47 + 0.15 * (y / H) ** 0.8
    for i in range(n): a = i / n * TAU; p.append(tube([(math.cos(a) * rad(y), y, math.sin(a) * rad(y)) for y in (0.02, 0.3, H)], 0.018, D, 6, 6))
    rows = 13
    for j in range(rows):      # 藤条一上一下绕过立柱
        y = 0.04 + j * (H - 0.06) / (rows - 1); m = n * 4; p.append(tube([(math.cos(i / m * TAU) * (rad(y) + 0.02 * math.cos(i / m * TAU * n / 2 + j * math.pi)), y, math.sin(i / m * TAU) * (rad(y) + 0.02 * math.cos(i / m * TAU * n / 2 + j * math.pi))) for i in range(m)], 0.024, W, 6, closed=True))
        shade = 0.82 + 0.3 * random.Random(j).random(); tint(p[-1], lambda c, s=shade: (s, s, s))
    p.append(lathe([(0, 0.03), (0.47, 0.03), (0.6, H - 0.06), (0.58, H - 0.06), (0.44, 0.06), (0, 0.06)], mat('inner', '#4a3018', 1.0), 28))
    for q in (0, math.pi): p.append(tube([(math.cos(i / 90 * TAU) * (0.625 + 0.022 * math.cos(i / 90 * TAU * 20 + q)), H + 0.02 + 0.022 * math.sin(i / 90 * TAU * 20 + q), math.sin(i / 90 * TAU) * (0.625 + 0.022 * math.cos(i / 90 * TAU * 20 + q))) for i in range(90)], 0.026, W, 6, closed=True))
    for s in (-1, 1):
        for k in (0, 0.03): p.append(tube([(s * 0.62, H, -0.15), (s * (0.74 + k), H + 0.14, -0.08), (s * (0.74 + k), H + 0.14, 0.08), (s * 0.62, H, 0.15)], 0.02, W, 6, 18))
    B, C = mat('bark', '#6d4e36', 0.98), mat('cut', '#dcb078', 0.85); R = random.Random(3)
    for x, y, a, tilt, r in ((-0.27, 0.6, 0.2, 0.05, 0.125), (0.03, 0.62, -0.12, -0.05, 0.135), (0.31, 0.6, 0.1, 0.04, 0.115), (-0.13, 0.83, -0.25, 0.08, 0.12), (0.18, 0.85, 0.3, -0.04, 0.125), (0.02, 1.04, 0.05, 0.1, 0.105)):
        L = 1.02 + R.random() * 0.16; prof = [(r, -L / 2)] + [(r, -L / 2 + L * k / 9) for k in range(1, 9)] + [(r, L / 2)]
        k0 = R.random() * 9; o = lathe(prof, B, 26, wob=lambda q, yy, k0=k0: 1 + 0.05 * math.sin(q * 9 + k0 + yy * 3) + 0.035 * math.sin(q * 17 + yy * 6)); rough(o, 0.012, 9, int(k0))
        tint(o, lambda c: (lambda k: (k, k, k))(0.8 + 0.45 * noise.noise((math.atan2(c.x, c.z) * 5, c.y * 2, k0)))); parts = [o]
        for e in (-1, 1):
            d = lathe([(0, 0.0)] + [(r * f, 0.0) for f in (0.12, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.88)] + [(r * 0.96, -0.004)], C, 26, (0, e * (L / 2 + 0.004), 0), (0 if e > 0 else math.pi, 0, 0)); tint(d, lambda c: (lambda k: (k, k * 0.96, k * 0.9))(0.72 if int(math.hypot(c.x, c.z) / r * 10.5) % 2 else 1.05)); parts.append(d)
        p += [move(q, (x, y, 0.02), (math.pi / 2 + tilt, 0, 0)) for q in [move(z, rot=(0, 0, a)) for z in parts]]
    # 脚边两颗松果
    N = mat('cone', '#7a5233', 0.85)
    for x, z, yaw in ((0.86, 0.3, 0.4), (0.74, 0.58, 2.0)):
        q = [lathe([(0, -0.13), (0.06, -0.1), (0.075, 0.0), (0.045, 0.1), (0, 0.13)], N, 12)]
        for i in range(44): t = i / 43; a = i * 2.39996; rr = 0.098 * math.sin(math.pi * (0.16 + t * 0.78)) ** 0.7; q.append(ball(0.03, N, (math.cos(a) * rr, -0.11 + t * 0.23, math.sin(a) * rr), (1.15, 0.36, 0.95), 7, (0, -a, 0.5)))
        p += [move(o, (x, 0.095, z), (0, yaw, 1.35)) for o in q]
    return slim(join(p, 'logbasket'), 0.5)


def outline(pts, k=5):
    """平面闭合曲线磨圆"""
    P = [Vector((*q, 0)) for q in pts]; n = len(P); out = []
    for i in range(n):
        a, b, c, d = P[i - 1], P[i], P[(i + 1) % n], P[(i + 2) % n]
        for j in range(k): f = j / k; out.append(0.5 * ((2 * b) + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3))
    return [(v.x, v.y) for v in out]


def cookies():
    P, G = mat('china', '#f7f1e4', 0.22), mat('gold', '#d8a840', 0.3, 0.85); B, I = mat('ginger', '#b06c33', 0.82), mat('icing', '#fff8ec', 0.5); R, E = mat('red', '#b51e28', 0.3), mat('green', '#1f5a40', 0.35); p = []
    p += [lathe([(0, 0.012), (0.22, 0.012), (0.24, 0.0), (0.26, 0.012), (0.4, 0.05), (0.425, 0.062), (0.42, 0.072), (0.39, 0.062), (0.25, 0.03), (0, 0.028)], P, 64), hoop(0.417, 0.069, 0.0065, G)]
    half = [(0, 0.2), (0.055, 0.185), (0.075, 0.13), (0.05, 0.08), (0.12, 0.085), (0.165, 0.055), (0.15, 0.015), (0.065, 0.012), (0.06, -0.04), (0.1, -0.13), (0.075, -0.17), (0.03, -0.155), (0.0, -0.07)]; man = half + [(-x, y) for x, y in half[-2:0:-1]]
    def gman():
        q = [plate(outline(man), 0.036, B, 0.014, 3)]; z = 0.02
        for s in (-1, 1): q += [ball(0.0095, I, (s * 0.026, 0.145, z), seg=8), tube([(s * 0.128, 0.078, z), (s * 0.122, 0.05, z + 0.003), (s * 0.13, 0.02, z)], 0.0065, I, 6, 8), tube([(s * 0.05, -0.135, z), (s * 0.072, -0.118, z + 0.003), (s * 0.092, -0.128, z)], 0.0065, I, 6, 8)]
        return q + [tube([(-0.028, 0.112, z), (0, 0.1, z + 0.002), (0.028, 0.112, z)], 0.006, I, 6, 8), ball(0.013, R, (0, 0.045, z), seg=10), ball(0.013, E, (0, 0.0, z), seg=10)]
    def gstar(k=0.13):
        o = lambda f: outline([(math.sin(i * math.pi / 5) * k * f * (1 if i % 2 == 0 else 0.6), math.cos(i * math.pi / 5) * k * f * (1 if i % 2 == 0 else 0.6)) for i in range(10)], 3); return [plate(o(1), 0.036, B, 0.013, 3), tube([(x, y, 0.02) for x, y in o(0.76)], 0.0065, I, 6, closed=True), ball(0.012, R, (0, 0, 0.018), seg=10)]
    def gtree():
        o = outline([(0, 0.17), (0.07, 0.06), (0.04, 0.055), (0.11, -0.04), (0.06, -0.045), (0.13, -0.13), (0.025, -0.13), (0.025, -0.17), (-0.025, -0.17), (-0.025, -0.13), (-0.13, -0.13), (-0.06, -0.045), (-0.11, -0.04), (-0.04, 0.055), (-0.07, 0.06)], 3); return [plate(o, 0.036, B, 0.012, 3)] + [tube([(-w, y, 0.02), (0, y - 0.018, 0.022), (w, y, 0.02)], 0.007, I, 6, 8) for w, y in ((0.035, 0.07), (0.06, -0.015), (0.085, -0.095))] + [ball(0.011, m, (x, y, 0.021), seg=8) for x, y, m in ((0, 0.1, R), (-0.03, 0.02, E), (0.035, 0.015, R), (0.0, -0.075, E), (-0.06, -0.075, R))]
    for f, x, z, y, a, tl in ((gstar, -0.21, -0.13, 0.055, 0.3, 0), (gtree, 0.17, -0.16, 0.055, -0.5, 0), (gstar, 0.24, 0.12, 0.055, 0.9, 0), (gtree, -0.22, 0.13, 0.058, 0.7, 0), (gman, 0.0, 0.03, 0.092, -0.25, 0.06), (gstar, 0.09, 0.22, 0.09, 1.4, -0.12)): p += [move(move(o, rot=(-math.pi / 2 + tl, 0, 0)), (x, y, z), (0, a, 0)) for o in f()]
    return slim(join(p, 'cookies'), 0.6)


def mug():
    Z, C = mat('glaze', '#ffffff', 0.2), mat('cocoa', '#4b2a19', 0.3); W = mat('icing', '#fff8ec', 0.6); G = mat('gold', '#d8a840', 0.3, 0.85); R = mat('red', '#b51e28', 0.3); p = []
    p.append(lathe([(0, 0), (0.12, 0), (0.135, 0.012), (0.148, 0.06), (0.152, 0.16), (0.15, 0.3), (0.146, 0.312), (0.138, 0.312), (0.134, 0.3), (0.136, 0.1), (0, 0.09)], Z, 48)); p.append(hoop(0.146, 0.308, 0.0055, G))
    p.append(tube([(0.14, 0.255, 0), (0.235, 0.265, 0), (0.265, 0.17, 0), (0.225, 0.075, 0), (0.14, 0.07, 0)], lambda t: 0.021 + 0.005 * math.cos(t * TAU), Z, 12, 26)); p.append(cyl(0.135, 0.135, 0.01, C, 40, (0, 0.268, 0)))
    for i, (x, z, a) in enumerate(((-0.045, 0.045, 0.3), (0.05, 0.05, 1.2), (-0.05, -0.05, 0.8), (0.0, 0.0, 0.1), (0.055, -0.03, 0.5))): p.append(cyl(0.036, 0.036, 0.05, W, 18, (x, 0.3 + (0.03 if i == 3 else 0), z), (0.3 * math.sin(i * 2), a, 0.35 * math.cos(i * 2)), 0.014))
    # 一根拐杖糖
    path = [(0.03, 0.2, -0.07), (0.075, 0.42, -0.09), (0.1, 0.52, -0.1), (0.15, 0.56, -0.1), (0.2, 0.53, -0.1), (0.205, 0.485, -0.1)]; P = spline(path, 48); bm = bmesh.new(); rings = []; up = Vector((0, 0, 1))
    for i, q in enumerate(P):      # 截面一路拧着走，红白条自然就是螺旋的
        d = (P[min(i + 1, 47)] - P[max(i - 1, 0)]).normalized(); u = (up - d * up.dot(d)).normalized(); v = d.cross(u); rings.append([bm.verts.new(q + (u * math.cos(k / 12 * TAU + i * 0.42) + v * math.sin(k / 12 * TAU + i * 0.42)) * 0.0165) for k in range(12)])
    for A, C2 in zip(rings, rings[1:]):
        for k in range(12): bm.faces.new((A[k], A[(k + 1) % 12], C2[(k + 1) % 12], C2[k])).material_index = 1 if k % 6 < 3 else 0
    bm.faces.new(rings[-1]); c = _obj(bm, W); c.data.materials.append(R)
    p.append(c); return join(p, 'mug')


def telescope():
    B, L, W = mat('gold', '#d8a840', 0.3, 0.85), mat('leather', '#7a2028', 0.5), mat('wood', '#8a5a38', 0.55); p = []; q = []
    ring = lambda r, y, h=0.05: lathe([(r - 0.03, -h / 2), (r, -h / 2), (r + 0.012, -h / 4), (r + 0.012, h / 4), (r, h / 2), (r - 0.03, h / 2)], B, 40, (0, y, 0))
    q += [cyl(0.135, 0.135, 0.84, L, 40, (0, 0.28, 0)), ring(0.14, 0.7, 0.07), ring(0.14, 0.32), ring(0.14, -0.14, 0.07), lathe([(0.15, 0.72), (0.165, 0.74), (0.165, 0.86), (0.155, 0.875), (0.145, 0.86), (0.145, 0.8), (0.0, 0.79)], B, 40), ball(0.14, mat('glass', '#8fb4cc', 0.06, 0.2), (0, 0.79, 0), (1, 0.25, 1), 28), cyl(0.105, 0.105, 0.44, B, 36, (0, -0.36, 0)), ring(0.108, -0.57), cyl(0.078, 0.078, 0.26, B, 32, (0, -0.7, 0)), lathe([(0.05, -0.8), (0.085, -0.82), (0.1, -0.87), (0.09, -0.9), (0.04, -0.89), (0, -0.88)], mat('horn', '#1d1816', 0.35), 32)]
    q += [cyl(0.03, 0.03, 0.09, B, 20, (0.15, -0.25, 0), (0, 0, math.pi / 2), 0.01), cyl(0.05, 0.05, 0.03, B, 24, (0.2, -0.25, 0), (0, 0, math.pi / 2), 0.008)]
    p += [move(o, (0, 2.15, 0), (-1.0, 0, 0)) for o in q]
    p += [cyl(0.05, 0.07, 0.2, B, 28, (0, 1.95, 0), bev=0.015), cyl(0.12, 0.12, 0.06, W, 28, (0, 1.83, 0), bev=0.015)]
    for i in range(3):
        a = i * TAU / 3 + 0.5; d = Vector((math.cos(a), 0, math.sin(a))); f = lambda t: d * (0.08 + 0.6 * t) + Vector((0, 1.82 * (1 - t), 0)); prof = lambda t: 0.034 + 0.012 * math.exp(-((t - 0.45) / 0.03) ** 2) + 0.008 * math.exp(-((t - 0.52) / 0.015) ** 2) - 0.012 * t
        p += [tube([f(t) for t in (0, 0.33, 0.66, 0.97)], prof, W, 12, 60), tube([f(0.93), f(0.965), f(1.0)], lambda t: 0.032 - 0.012 * t, B, 12, 6)]
        e = Vector((math.cos(a + TAU / 3), 0, math.sin(a + TAU / 3))); g = lambda v: v * (0.08 + 0.6 * 0.55) + Vector((0, 1.82 * 0.45, 0)); p.append(tube([g(d), (g(d) + g(e)) / 2, g(e)], 0.009, B, 6, 4))
    return join(p, 'telescope')


if __name__ == '__main__':
    reset(); random.seed(2); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/cozy.glb'; objs = []
    for f, d, g in ((stocking, 0.12, False), (snowman, 0.45, True), (logbasket, 0.25, True), (cookies, 0.08, True), (mug, 0.08, True), (telescope, 0.2, True)):
        o = f(); bake_ao([o], d, 48, ground=g); objs.append(o)
    export(out, objs)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath='/tmp/cozy.blend')
