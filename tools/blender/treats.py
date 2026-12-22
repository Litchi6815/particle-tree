"""桌子、茶具、节日点心、花灯、荷花、菊花、纸伞、乌篷船、风筝、鞭炮、南瓜。
glowskin 是透光的灯纱，由网页打光。用法：python3 tools/blender/treats.py /tmp/treats.glb [--save]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj
TAU = math.tau; V = Vector
mixl = lambda a, b, k: tuple(a[i] + (b[i] - a[i]) * max(0, min(1, k)) for i in range(3))
cer = lambda: mat('ceramic', '#ffffff', 0.22); wood = lambda: mat('wood', '#ffffff', 0.5); gild = lambda: mat('gild', '#d9a946', 0.35, 0.6)
pol = lambda a, r, y=0: V((math.cos(a) * r, y, math.sin(a) * r))
ring = lambda r, y, t, m, n=48: tube([pol(i / n * TAU, r, y) for i in range(n)], t, m, 6, closed=True)
def grad(o, a, b, y0, y1, w=0.0): A, B = lin(a), lin(b); return tint(o, lambda c: mixl(A, B, (c.y - y0) / (y1 - y0) + w * noise.noise(c * 9)))


def table():
    """圆桌，半径 1、高 1：桌面有拼板和倒角，束腰，三弯腿带云头足，底下一圈托泥"""
    q = []; m = wood(); parts = [lathe([(0, 0.93), (0.9, 0.93), (0.985, 0.945), (1.0, 0.965), (0.99, 0.985), (0.965, 1.0), (0.93, 1.0), (0.915, 0.992), (0, 0.992)], m, 72), lathe([(0.0, 0.8), (0.76, 0.8), (0.8, 0.83), (0.74, 0.87), (0.78, 0.935), (0, 0.935)], m, 60)]
    tint(parts[0], lambda c: (lambda k: (k, k * 0.97, k * 0.93))(0.86 + 0.16 * noise.noise(V((c.x * 1.2, 0, c.z * 16))) - (0.35 if abs((c.x + 1) % 0.34 - 0.17) > 0.166 and c.y > 0.98 else 0))); q += parts
    for i in range(5):
        a = i * TAU / 5 + 0.3; q.append(tube([pol(a, 0.72, 0.84), pol(a, 0.8, 0.7), pol(a, 0.7, 0.42), pol(a, 0.6, 0.16), pol(a, 0.7, 0.03)], lambda t: 0.068 - 0.03 * math.sin(math.pi * min(1, t * 1.15)) ** 1.0, m, 10, 20)); q.append(ball(0.05, m, pol(a, 0.73, 0.05), (1.2, 0.9, 1), 10)); b = a + TAU / 10; o = plate([(-0.42, 0), (-0.36, -0.1), (-0.22, -0.05), (-0.1, -0.1), (0, -0.05), (0.1, -0.1), (0.22, -0.05), (0.36, -0.1), (0.42, 0)], 0.035, m, 0.008, 1); q.append(move(o, pol(b, 0.7, 0.83), (0, math.pi / 2 - b, 0)))
    q.append(tube([pol(i / 48 * TAU, 0.6, 0.17) for i in range(48)], 0.03, m, 8, closed=True)); return join(q, 'table')


def tea():
    c, g = cer(), gild(); q = [lathe([(0, 0), (0.13, 0), (0.14, 0.015), (0.2, 0.05), (0.245, 0.13), (0.24, 0.2), (0.19, 0.265), (0.115, 0.29), (0.11, 0.3), (0, 0.3)], c, 40), lathe([(0.0, 0.3), (0.118, 0.297), (0.112, 0.315), (0.06, 0.345), (0.018, 0.355), (0.016, 0.37), (0.034, 0.385), (0.03, 0.405), (0, 0.415)], c, 32)]
    q += [tube([(0.2, 0.1, 0), (0.29, 0.13, 0), (0.33, 0.22, 0), (0.4, 0.3, 0)], lambda t: 0.052 * (1 - 0.62 * t), c, 12, 18), tube([(-0.16, 0.26, 0), (-0.27, 0.33, 0), (-0.35, 0.24, 0), (-0.32, 0.12, 0), (-0.215, 0.09, 0)], 0.019, c, 10, 24), lathe([(0.243, 0.16), (0.2475, 0.165), (0.243, 0.17)], g, 40), lathe([(0.112, 0.292), (0.12, 0.297), (0.112, 0.302)], g, 32)]
    o1 = join(q, 'teapot'); o2 = join([lathe([(0, 0), (0.045, 0), (0.048, 0.012), (0.075, 0.05), (0.09, 0.11), (0.085, 0.112), (0.07, 0.055), (0, 0.03)], c, 28), lathe([(0, 0.082), (0.078, 0.082)], mat('teaw', '#a8682c', 0.1), 24), ring(0.0878, 0.111, 0.004, g, 28), lathe([(0, -0.012), (0.1, -0.008), (0.125, 0.004), (0.12, 0.01), (0, 0.0)], c, 30)], 'cup'); return [o1, o2]


def dish(r=0.42, name=None):
    c = cer(); q = [lathe([(0, 0), (r * 0.62, 0), (r * 0.64, 0.015), (r * 0.94, 0.05), (r, 0.066), (r * 0.985, 0.074), (r * 0.9, 0.06), (r * 0.6, 0.026), (0, 0.022)], c, 48), ring(r * 0.95, 0.071, 0.007, mat('rimblue', '#3f6aa8', 0.3)), ring(r * 0.66, 0.031, 0.004, mat('rimblue'))]; return q


def dumpling(m, k=1.0):
    """饺子：半月肚子，边上一道道捏褶"""
    bm = bmesh.new(); N, M = 22, 10; g = []
    for i in range(N + 1):
        t = i / N * 2 - 1; w = math.sqrt(max(0, 1 - t * t)); r = []
        for j in range(M + 1): a = j / M * math.pi; pl = 0.02 * math.sin(t * 26) * max(0, math.sin(a)) ** 6; r.append(bm.verts.new((t * 0.15, w ** 0.6 * (0.085 * math.sin(a) + (0.05 * max(0, math.sin(a)) ** 14)) + 0.0 + 0.03 * t * t, math.cos(a) * 0.085 * w ** 0.7 + pl * w - 0.02 * t * t)))
        g.append(r)
    for A, B in zip(g, g[1:]):
        for j in range(M): bm.faces.new((A[j], A[j + 1], B[j + 1], B[j]))
    o = _obj(bm, m); bmc = bmesh.new(); bmc.from_mesh(o.data); bmesh.ops.remove_doubles(bmc, verts=bmc.verts, dist=1e-4); bmesh.ops.holes_fill(bmc, edges=bmc.edges); bmesh.ops.recalc_face_normals(bmc, faces=bmc.faces); bmc.to_mesh(o.data); bmc.free(); o.data.shade_smooth(); return move(o, scale=k)


def foods():
    R = random.Random(5); out = []; do = mat('dough', '#fbf1de', 0.45); q = dish(0.42)
    for i in range(10): a = i * TAU / 7 if i < 7 else i * 2.1; r = 0.25 if i < 7 else 0.09; q.append(move(dumpling(do, 0.92), pol(a, r, 0.045 if i < 7 else 0.115), (0, -a + R.gauss(0.25, 0.12), 0)))
    out.append(join(q, 'dumplings'))
    q = [lathe([(0, 0), (0.13, 0), (0.135, 0.03), (0.17, 0.045), (0.27, 0.12), (0.31, 0.22), (0.3, 0.225), (0.255, 0.13), (0.15, 0.06), (0, 0.05)], cer(), 44), ring(0.303, 0.223, 0.007, mat('rimblue', '#3f6aa8', 0.3)), lathe([(0, 0.17), (0.282, 0.17)], mat('soup', '#f2e4c0', 0.08), 40)]
    for i in range(8): a = i * 2.4; r = 0.0 if i == 0 else 0.1 + 0.075 * (i % 2); q.append(ball(0.066, mat('tyw' if i % 3 else 'typ', '#fffaf0' if i % 3 else '#f6bcc6', 0.25), pol(a, r, 0.175), (1, 0.92, 1), 18))
    q += [tube([(0.12, 0.16, 0.02), (0.26, 0.22, 0.06), (0.42, 0.34, 0.1)], lambda t: 0.012 + 0.004 * t, cer(), 8, 12)]; out.append(join(q, 'tangyuan'))
    # 月饼：花边、中间压出花纹
    ck, cd = mat('crust', '#d08a3e', 0.5), mat('crustd', '#9c5a20', 0.6)
    def cake():
        o = lathe([(0, 0), (0.17, 0), (0.185, 0.012), (0.19, 0.03), (0.19, 0.115), (0.18, 0.135), (0.165, 0.14), (0.155, 0.132), (0.142, 0.13), (0.135, 0.138), (0, 0.138)], ck, 72, wob=lambda a, y: 1 - 0.055 * abs(math.cos(a * 6)) ** 0.7); grad(o, '#e8a85e', '#f0a850', 0.05, 0.14, 0.3); p = [o]
        for i in range(8): a = i * TAU / 8; p.append(ball(0.03, ck, pol(a, 0.078, 0.14), (1.6, 0.42, 0.75), 10, (0, -a, 0))); p.append(ball(0.011, ck, pol(a + TAU / 16, 0.115, 0.14), seg=6))
        p.append(ball(0.032, ck, (0, 0.142, 0), (1, 0.5, 1), 12)); p.append(tube([pol(i / 40 * TAU, 0.126, 0.139) for i in range(40)], 0.006, cd, 5, closed=True)); return p
    q = dish(0.5)
    for x, y, z, r in ((-0.2, 0.05, -0.1, 0.3), (0.21, 0.05, -0.08, 1), (0.0, 0.05, 0.24, 2), (0.0, 0.19, 0.02, 0.7)): q += [move(o, (x, y, z), (0, r, 0)) for o in cake()]
    out.append(join(q, 'mooncakes'))
    q = dish(0.42); og, lf = mat('orange', '#f08a1e', 0.45), mat('leafg', '#4a8a34', 0.5)
    for i in range(9):
        a = i * 1.047; r, y = (0.2, 0.15) if i < 6 else (0.105, 0.33) if i < 9 else (0, 0.5); a = a if i < 6 else i * 2.094; p = pol(a, r, y); o = ball(0.118, og, (0, 0, 0), (1, 0.86, 1), 20); rough(o, 0.006, 18, i); q.append(move(o, p)); q.append(cyl(0.014, 0.02, 0.02, lf, 6, p + V((0, 0.1, 0)))); 
        if i % 2 == 0: l = plate([(0, 0), (0.035, 0.03), (0.04, 0.07), (0, 0.13), (-0.04, 0.07), (-0.035, 0.03)], 0.006, lf, 0.002, 1); q.append(move(l, p + V((0, 0.105, 0)), (-1.2, a, 0)))
    p = V((0, 0.5, 0)); q.append(ball(0.118, og, p, (1, 0.86, 1), 20)); out.append(join(q, 'tangerines'))
    q = dish(0.36); gg = mat('qing', '#5f9440', 0.22)
    for i in range(6): p = pol(i * 1.257, 0.17 if i < 5 else 0, 0.1 if i < 5 else 0.24); o = ball(0.115, gg, (0, 0, 0), (1, 0.8, 1), 20); tint(o, lambda c: mixl(lin('#c8d8b8'), lin('#ffffff'), 0.6 + noise.noise(c * 30))); q.append(move(o, p))
    q.append(ball(0.012, mat('sesame', '#f8ecd0', 0.5), (0, 0.335, 0), seg=6)); out.append(join(q, 'qingtuan'))
    q = dish(0.4)      # 重阳糕：一层层，插小旗
    for i, (x, z) in enumerate(((-0.13, -0.1), (0.14, -0.09), (0.0, 0.15), (0.01, 0.0))):
        y0 = 0.04 if i < 3 else 0.25; r = i * 0.7
        for k, col in enumerate(('#f6ead0', '#e0a848', '#f6ead0', '#b8584a')): q.append(move(box(0.24, 0.05, 0.24, mat('cq' + col[1:], col, 0.65), r=0.01, seg=1), (x, y0 + 0.025 + k * 0.05, z), (0, r, 0)))
        q += [ball(0.02, mat('jujube', '#8a2418', 0.3), (x + math.cos(k * 2.1) * 0.06, y0 + 0.205, z + math.sin(k * 2.1) * 0.06), (1.4, 0.7, 1), 8) for k in range(3)]
    for k, col in enumerate(('#c8302a', '#e8b030', '#2f8a6a')): q += [tube([(0.03 * k, 0.45, 0.02 * k), (0.03 * k + 0.05 * (k - 1), 0.72, 0.0)], 0.006, wood(), 5, 3), plate([(0, 0), (0.13, 0.05), (0, 0.1)], 0.004, mat('fl' + col[1:], col, 0.7), 0, pos=(0.03 * k + 0.045 * (k - 1), 0.6, 0.0), rot=(0, 0.3 * k, 0))]
    out.append(join(q, 'gao')); return out


def lamps():
    out = []; gs, rd, g, ink, pk = mat('glowskin', '#fff4e4', 0.75, 0, '#ffb878', 0.42), mat('lacquer', '#96281e', 0.42), gild(), mat('ink', '#3a1410', 0.3), mat('blush', '#f49a90', 0.7, 0, '#e86a50', 0.3)
    # 兔子灯：纸糊的身子有一道道竹骨，红眼睛、长耳朵，脚下四个轮子
    def shell(o, freq, k=0.012):
        for v in o.data.vertices: v.co += v.normal * -k * abs(math.cos(v.co.x * freq)) ** 6
        return o
    b = ball(1, gs, (0, 0, 0), (0.78, 0.56, 0.5), 44); b = shell(b, 11); q = [move(b, (-0.05, 0.86, 0)), ball(1, gs, (0.62, 1.34, 0), (0.36, 0.33, 0.31), 32), ball(0.17, gs, (-0.84, 1.04, 0), seg=18)]
    for s in (-1, 1):
        e = tube([(0.52, 1.55, s * 0.12), (0.42, 1.9, s * 0.2), (0.24, 2.3, s * 0.26)], lambda t: 0.115 * math.sin(math.pi * (0.2 + 0.78 * t)) + 0.01, gs, 14, 18, flat=1); q.append(e); q.append(tube([(0.585, 1.62, s * 0.15), (0.5, 1.92, s * 0.235), (0.36, 2.2, s * 0.275)], lambda t: 0.05 * math.sin(math.pi * (0.1 + 0.85 * t)) + 0.004, pk, 10, 12)); q += [ball(0.052, mat('eyer', '#c0202a', 0.15), (0.87, 1.42, s * 0.19), (0.7, 1, 0.9), 14), ball(0.016, mat('white', '#ffffff', 0.3), (0.915, 1.445, s * 0.205), seg=8), ball(0.06, pk, (0.87, 1.27, s * 0.2), (0.5, 0.7, 0.9), 10)]
        for x in (-0.42, 0.42): q += [lathe([(0, -0.05), (0.2, -0.05), (0.21, -0.03), (0.21, 0.03), (0.2, 0.05), (0, 0.05)], rd, 28, (x, 0.2, s * 0.52), (math.pi / 2, 0, 0)), lathe([(0, 0.0), (0.06, 0.0), (0.05, 0.03), (0, 0.035)], g, 14, (x, 0.2, s * 0.575), (s * math.pi / 2, 0, 0))] + [move(box(0.03, 0.34, 0.012, g, r=0), (x, 0.2, s * 0.575), (0, 0, k * math.pi / 4)) for k in range(4)]
        q.append(ball(0.13, gs, (0.3, 0.44, s * 0.24), (1.5, 0.75, 0.9), 14))
    q += [box(1.45, 0.07, 0.8, rd, (0, 0.33, 0), r=0.025), cyl(0.025, 0.025, 1.1, rd, 8, (-0.42, 0.2, 0), (math.pi / 2, 0, 0)), cyl(0.025, 0.025, 1.1, rd, 8, (0.42, 0.2, 0), (math.pi / 2, 0, 0)), ball(0.028, pk, (0.975, 1.35, 0), (0.7, 0.7, 1.1), 10), tube([(0.7, 0.36, 0), (1.0, 0.4, 0.05), (1.35, 0.08, 0.2), (1.7, 0.03, 0.1)], 0.012, rd, 5, 16)]
    q += [tube([(0.44 + math.cos(i / 20 * TAU) * 0.13 * 1.1, 1.08 + 0.11 * math.cos(i / 20 * TAU), math.sin(i / 20 * TAU) * 0.27) for i in range(20)], 0.03, rd, 6, closed=True), ball(0.05, g, (0.6, 1.02, 0), seg=10)]; out.append(join(q, 'rabbit'))
    # 走马灯的框架（中间会转的灯纱由网页画）：六角宫灯
    q = []; hexp = lambda r, y: [(math.cos(i / 6 * TAU) * r, y, math.sin(i / 6 * TAU) * r) for i in range(6)]
    for r, y0, y1, m in ((0.72, 0.0, 0.1, rd), (0.5, 0.1, 0.42, rd), (1.12, 0.42, 0.54, rd), (1.2, 0.5, 0.58, g), (1.14, 2.55, 2.68, rd), (1.24, 2.62, 2.7, g)): q.append(lathe([(0, y0), (r, y0), (r, y1), (0, y1)], m, 6))
    for i in range(6):
        a, b = i / 6 * TAU, (i + 1) / 6 * TAU; p, p2 = pol(a, 1.06), pol(b, 1.06); q.append(cyl(0.05, 0.055, 2.0, rd, 10, p + V((0, 1.57, 0)))); md = (p + p2) / 2; ry = -math.atan2(p2.z - p.z, p2.x - p.x); L = (p2 - p).length
        for y, sg in ((2.5, -1), (0.62, 1)): o = plate([(-L / 2 + 0.04, 0), (L / 2 - 0.04, 0), (L / 2 - 0.04, sg * 0.3), (L / 2 - 0.12, sg * 0.18), (L / 2 - 0.28, sg * 0.13), (0, sg * 0.07), (-L / 2 + 0.28, sg * 0.13), (-L / 2 + 0.12, sg * 0.18), (-L / 2 + 0.04, sg * 0.3)][::sg], 0.03, g, 0.006, 1); q.append(move(o, md + V((0, y, 0)), (0, ry, 0)))
        r = pol(a, 1.22, 2.66); q += [tube([pol(a, 0.12, 3.5), pol(a, 0.45, 3.12), pol(a, 0.95, 2.82), pol(a, 1.32, 2.78), pol(a, 1.5, 2.98)], lambda t: 0.05 - 0.02 * t, g, 8, 18), tube([pol(a, 1.42, 2.8), pol(a, 1.42, 2.4)], 0.008, g, 4, 2), lathe([(0.0, 0), (0.05, -0.02), (0.045, -0.08), (0.06, -0.12), (0.075, -0.5), (0, -0.5)], mat('tassel', '#e8b03c', 0.7), 12, pol(a, 1.42, 2.42)), ball(0.04, rd, pol(a, 1.42, 2.44), seg=8)]
    bm = bmesh.new(); rows = [[bm.verts.new(pol(i / 6 * TAU, r, y)) for i in range(6)] for r, y in ((1.25, 2.72), (0.95, 2.79), (0.45, 3.08), (0.12, 3.46))]
    for A, B in zip(rows, rows[1:]):
        for i in range(6): bm.faces.new((A[i], A[(i + 1) % 6], B[(i + 1) % 6], B[i]))
    q += [_obj(bm, rd, smooth=False), lathe([(0.14, 3.42), (0.18, 3.5), (0.1, 3.58), (0.15, 3.7), (0.06, 3.82), (0, 4.0)], g, 16)]; out.append(join(q, 'zouma'))
    # 荷花灯
    pe = mat('petal', '#ffffff', 0.6, 0, '#ff9a50', 0.42); q = []
    for k, (n, tilt, L, y) in enumerate(((9, 1.18, 0.42, 0.04), (8, 0.78, 0.42, 0.06), (6, 0.4, 0.36, 0.07))):
        for i in range(n):
            a = (i + k * 0.5) / n * TAU; bm = bmesh.new(); g2 = []
            for u in range(7): t = u / 6; w = 0.115 * math.sin(math.pi * min(1, 0.12 + 0.88 * t)) ** 0.75 * (1 - 0.1 * k) + (0.004 if u == 6 else 0); b = tilt * (1 - 0.55 * t); r = 0.07 + L * t * math.sin(b); yy = y + L * t * math.cos(b); g2.append([bm.verts.new(pol(a, r + 0.03 * s * s * -2 * (1 - t), yy + 0.05 * s * s) + V((-math.sin(a), 0, math.cos(a))) * s * w) for s in (-1, -0.5, 0, 0.5, 1)])
            for A, B in zip(g2, g2[1:]):
                for j in range(4): bm.faces.new((A[j], A[j + 1], B[j + 1], B[j]))
            o = _obj(bm, pe); grad(o, '#ffe2b0', '#ff6a96', 0.05, 0.42); q.append(o)
    out.append(join(q + [cyl(0.05, 0.05, 0.16, mat('white'), 10, (0, 0.12, 0)), ball(0.05, mat('fire', '#fff0b0', 0.5, 0, '#ffd060', 1.5), (0, 0.25, 0), (0.7, 1.5, 0.7), 10)], 'lotuslamp')); return out


def lotus():
    out = []; lf, st = mat('pad', '#ffffff', 0.55), mat('stem', '#5a8a4a', 0.7)
    def pad(r, cup, up):
        bm = bmesh.new(); N, M = 40, 7; c = bm.verts.new((0, 0, 0)); g = []
        for i in range(N + 1):
            a = 0.09 + i / N * (TAU - 0.18) if not up else i / N * TAU; row = []
            for j in range(1, M + 1): t = j / M; e = t * r; row.append(bm.verts.new(pol(a, e * (1 - 0.1 * cup * t), cup * 0.32 * r * t * t + 0.045 * r * t ** 3 * math.sin(a * 5 + 1) * (1 + 2 * cup) + 0.012 * r * abs(math.cos(a * 9)) ** 4 * t)))
            g.append(row)
        for A, B in zip(g, g[1:]):
            bm.faces.new((c, B[0], A[0]))
            for j in range(M - 1): bm.faces.new((A[j], B[j], B[j + 1], A[j + 1]))
        o = _obj(bm, lf); tint(o, lambda c: mixl(lin('#a8d08a'), lin('#3f7a4c'), math.hypot(c.x, c.z) / r * 0.8 + 0.25 * abs(math.cos(math.atan2(c.z, c.x) * 9)) ** 0.3)); return o
    out.append(join([pad(0.7, 0.12, False)], 'padflat')); out.append(join([move(pad(0.7, 0.9, True), (0, 0, 0), (0.18, 0, 0.1)), tube([(0, 0, 0), (0.03, -0.6, 0), (0, -1.3, 0)], 0.022, st, 6, 8)], 'padhigh'))
    pe = mat('lpetal', '#ffffff', 0.55); q = []
    for k, (n, tilt, L) in enumerate(((8, 1.25, 0.42), (8, 0.85, 0.44), (7, 0.42, 0.4), (4, 0.16, 0.32))):
        for i in range(n):
            a = (i + k * 0.5) / n * TAU; bm = bmesh.new(); g = []
            for u in range(8): t = u / 7; w = 0.12 * math.sin(math.pi * min(1, 0.1 + 0.9 * t)) ** 0.7 * (1 - 0.12 * k) + (0.003 if u == 7 else 0); b = tilt * (1 - 0.5 * t); g.append([bm.verts.new(pol(a, 0.05 + L * t * math.sin(b) - 0.05 * s * s * t, L * t * math.cos(b) + 0.045 * s * s) + V((-math.sin(a), 0, math.cos(a))) * s * w) for s in (-1, -0.5, 0, 0.5, 1)])
            for A, B in zip(g, g[1:]):
                for j in range(4): bm.faces.new((A[j], A[j + 1], B[j + 1], B[j]))
            o = _obj(bm, pe); A, B = lin('#fff2ea'), lin('#ef7fa6'); tint(o, lambda c: mixl(A, B, (V((c.x, c.y, c.z)).length - 0.12) / 0.36)); q.append(o)
    q += [lathe([(0.0, 0.0), (0.05, 0.02), (0.075, 0.12), (0.07, 0.13), (0, 0.13)], mat('pod', '#d8c84a', 0.6), 16)] + [tube([pol(i * 0.45, 0.07, 0.06), pol(i * 0.45, 0.13, 0.17)], 0.006, mat('pod'), 4, 3) for i in range(14)] + [tube([(0, 0, 0), (0.02, -0.7, 0), (0, -1.4, 0)], 0.022, st, 6, 8)]; out.append(join(q, 'lotus')); return out


def mums():
    """一盆菊花：花瓣细长、向内卷；花色由网页给"""
    R = random.Random(9); pe, lf, c = mat('mum', '#ffffff', 0.6), mat('mumleaf', '#ffffff', 0.6), cer(); fl = []
    def flower(sz):
        bm = bmesh.new()
        for k, (n, tilt, L) in enumerate(((16, 1.5, 0.2), (15, 1.15, 0.2), (13, 0.8, 0.18), (10, 0.45, 0.15), (7, 0.15, 0.12))):
            for i in range(n):
                a = (i + k * 0.4) / n * TAU + R.gauss(0, 0.05); w = 0.018; g = []
                for u in range(5): t = u / 4; b = tilt * (1 - 0.95 * t * t) if k > 0 else tilt * (1 - 0.35 * t * t); g.append([bm.verts.new((pol(a, 0.012 + L * t * math.sin(b), 0.02 + L * t * math.cos(b) + 0.012 * s * s) + V((-math.sin(a), 0, math.cos(a))) * s * w * (0.5 + 1.1 * math.sin(math.pi * min(1, t * 0.8 + 0.12)))) * sz) for s in (-1, 0, 1)])
                for A, B in zip(g, g[1:]):
                    for j in range(2): bm.faces.new((A[j], A[j + 1], B[j + 1], B[j]))
        o = _obj(bm, pe); A, B = lin('#b8a08a'), lin('#ffffff'); tint(o, lambda q: mixl(A, B, q.length / (0.19 * sz) * 0.9)); return o
    q = []; pts = []
    for i in range(15): a = i * 2.4; d = math.sqrt(i / 15) * 0.6; p = pol(a, d, 1.02 - d * d * 0.7); f = flower(R.uniform(0.95, 1.3)); f.data.transform(Matrix.Translation(p) @ Matrix.Rotation(-a, 4, 'Y') @ Matrix.Rotation(-d * 1.1, 4, 'Z') @ Matrix.Rotation(R.random() * 6, 4, 'Y')); q.append(f); q.append(tube([pol(a, d * 0.3, 0.5), p - V((0, 0.03, 0))], 0.012, mat('stem'), 4, 3))
    for i in range(80):
        a = R.random() * TAU; d = 0.62 * math.sqrt(R.random()); l = plate([(0, 0), (0.05, 0.04), (0.04, 0.07), (0.075, 0.12), (0.045, 0.15), (0, 0.22), (-0.045, 0.15), (-0.075, 0.12), (-0.04, 0.07), (-0.05, 0.04)], 0.004, lf, 0); tint(l, lambda c_, k=R.random(): mixl(lin('#3a6a34'), lin('#7aa854'), k * 0.6 + c_.y * 2)); l.data.transform(Matrix.Translation(pol(a, d, 0.62 + R.random() * 0.34 - d * d * 0.5)) @ Matrix.Rotation(-a + math.pi / 2, 4, 'Y') @ Matrix.Rotation(1.1 + R.gauss(0, 0.3), 4, 'X')); q.append(l)
    pot = lathe([(0, 0), (0.3, 0), (0.33, 0.03), (0.33, 0.07), (0.38, 0.12), (0.47, 0.36), (0.47, 0.5), (0.52, 0.53), (0.54, 0.57), (0.5, 0.6), (0.44, 0.56), (0, 0.54)], c, 44); q += [pot, lathe([(0.463, 0.3), (0.473, 0.315), (0.473, 0.33)], gild(), 44)]; return join(q, 'mums')


def umbrella():
    """油纸伞：二十四根伞骨把纸绷成一瓣瓣；花纹由网页的颜色定"""
    p, rib = mat('oilpaper', '#ffffff', 0.45), mat('bamboo', '#b98a54', 0.6); n = 24; bm = bmesh.new(); prof = lambda t: (1.3 * t, 0.5 * (1 - t ** 1.7)); G = []
    for i in range(n * 4): a = i / (n * 4) * TAU; k = abs(((i / 4) % 1) - 0.5) * 2; G.append([bm.verts.new(pol(a, prof(t)[0] * (0.985 + 0.015 * k), prof(t)[1] - 0.028 * (1 - k * k) * t)) for t in [0.04 + 0.96 * j / 9 for j in range(10)]])
    for i in range(len(G)):
        for j in range(9): bm.faces.new((G[i][j], G[(i + 1) % len(G)][j], G[(i + 1) % len(G)][j + 1], G[i][j + 1]))
    o = mod(_obj(bm, p), 'SOLIDIFY', thickness=0.008); W, D = lin('#ffffff'), lin('#b8a898')
    def col(c):
        r = math.hypot(c.x, c.z); a = math.atan2(c.z, c.x); f = 1.0
        if 1.0 < r < 1.04 or 0.42 < r < 0.45: return lin('#fff2d8')
        return mixl(D, W, 0.4 + r * 0.6)
    tint(o, col); q = [o]; wh = mat('blossomw', '#fff4e6', 0.6); pk = mat('blossomc', '#e8a03c', 0.6)
    for i in range(9):      # 伞面上画的花
        a = i * TAU / 9 + 0.1 * (i % 3); r = 0.74 + 0.07 * math.sin(i * 2.3); t = r / 1.3; c = pol(a, r, prof(t)[1] + 0.004); sl = math.atan2(0.5 * 1.7 * t ** 0.7, 1.3); s = 0.115 if i % 2 else 0.085
        for k in range(5): b = k * TAU / 5 + i; o = ball(s * 0.52, wh, (math.cos(b) * s * 0.7, 0, math.sin(b) * s * 0.7), (1, 0.08, 1), 9); o.data.transform(Matrix.Translation(c) @ Matrix.Rotation(-a, 4, 'Y') @ Matrix.Rotation(-sl, 4, 'Z')); q.append(o)
        o = ball(s * 0.3, pk, scale=(1, 0.2, 1), seg=8); o.data.transform(Matrix.Translation(c) @ Matrix.Rotation(-a, 4, 'Y') @ Matrix.Rotation(-sl, 4, 'Z')); q.append(o)
    for i in range(n): a = i / n * TAU; q += [tube([pol(a, prof(t)[0], prof(t)[1] - 0.012) for t in (0.04, 0.35, 0.7, 1.005)], 0.008, rib, 4, 6), tube([pol(a, 0.05, 0.02), pol(a, 0.62, prof(0.48)[1] - 0.02)], 0.006, rib, 3, 2)]
    q += [cyl(0.025, 0.028, 1.75, rib, 10, (0, -0.4, 0)), lathe([(0.06, 0.44), (0.1, 0.47), (0.07, 0.53), (0.04, 0.6), (0, 0.63)], mat('ink'), 16), cyl(0.055, 0.055, 0.1, rib, 12, (0, 0.02, 0)), cyl(0.034, 0.036, 0.3, mat('ink'), 12, (0, -1.14, 0))]; return join(q, 'umbrella')


def wupeng():
    """乌篷船：两头翘的船身、竹篾编的篷、船板、长橹、一盏小灯"""
    w, d, mt = mat('boatwood', '#6e5038', 0.75), mat('boatdark', '#3a2c22', 0.8), mat('matting', '#ffffff', 0.9); N, M = 44, 14; H = 3.1; q = []
    sec = lambda t, a, k: V((t * H, (0.0 + 0.5 * abs(t) ** 2.6) * 1 + (0.42 + 0.22 * abs(t) ** 2.6) * abs(a * 2 - 1) ** 2.2 + (1 - k) * 0.4, (0.66 * (1 - abs(t) ** 2.6) + 0.14) * k * math.copysign(abs(math.sin((a - 0.5) * math.pi)) ** 0.7, a - 0.5)))
    for inner in (0, 1):
        bm = bmesh.new(); g = [[bm.verts.new(sec(i / N * 2 - 1, j / M, 0.92 if inner else 1)) for j in range(M + 1)] for i in range(N + 1)]
        for A, B in zip(g, g[1:]):
            for j in range(M): f = (A[j], A[j + 1], B[j + 1], B[j]); bm.faces.new(f if inner else f[::-1])
        o = _obj(bm, w); tint(o, lambda c: (lambda k: (k, k, k))(0.72 + 0.3 * noise.noise(V((c.x * 0.8, c.y * 14, c.z * 3))))); q.append(o)
    q += [tube([sec(i / 30 * 2 - 1, s, 1) + V((0, 0.02, 0)) for i in range(31)], 0.045, d, 7, 50) for s in (0, 1)] + [box(0.24, 0.03, 0.9 * (1 - abs(x / 2.7) ** 3) + 0.2, w, (x, 0.34 + 0.16 * abs(x / 2.7) ** 3, 0), r=0.01, seg=1) for x in [i * 0.26 - 2.34 for i in range(19)] if abs(x) > 1.15]
    bm = bmesh.new(); g = [[bm.verts.new((x * 1.0, 0.5 + math.sin(a) * 0.86 + 0.02 * math.cos(x * 40), math.cos(a) * 0.72)) for a in [math.pi * j / 26 for j in range(27)]] for x in [-1.25 + 2.5 * i / 60 for i in range(61)]]
    for A, B in zip(g, g[1:]):
        for j in range(26): bm.faces.new((A[j], A[j + 1], B[j + 1], B[j]))
    o = mod(_obj(bm, mt), 'SOLIDIFY', thickness=0.03); A, B = lin('#4a4238'), lin('#8f8068'); tint(o, lambda c: mixl(A, B, 0.5 + 0.5 * math.sin(c.x * 60) * math.sin(math.atan2(c.y - 0.5, c.z) * 40))); q.append(o)
    for x in (-1.26, -0.42, 0.42, 1.26): q.append(tube([(x, 0.5 + math.sin(a) * 0.885, math.cos(a) * 0.745) for a in [math.pi * j / 14 for j in range(15)]], 0.026, mat('bamboo', '#b98a54', 0.6), 6, 24))
    q += [tube([(-2.3, 0.8, 0.2), (-3.3, 0.45, 0.65), (-4.3, -0.15, 1.15)], lambda t: 0.035 + 0.02 * t, w, 7, 8), tube([(1.45, 0.6, 0.3), (1.45, 1.5, 0.3)], 0.02, d, 5, 2), tube([(1.45, 1.5, 0.3), (1.62, 1.52, 0.3)], 0.015, d, 5, 2), lathe([(0, -0.13), (0.07, -0.12), (0.11, 0), (0.07, 0.12), (0, 0.13)], mat('glowskin'), 16, (1.62, 1.36, 0.3))]; return join(q, 'wupeng')


def kite():
    """沙燕风筝：竹骨、绸面，画着蝙蝠和花"""
    rd, wh, bk, gd = mat('ksilk', '#c8342a', 0.7), mat('kwhite', '#fff4e2', 0.7), mat('kink', '#2a2438', 0.6), mat('kgold', '#eab040', 0.6); q = []
    def wing(s): return [(0.1, s * 0.0), (0.2, s * 0.55), (0.46, s * 1.35), (0.3, s * 1.95), (-0.02, s * 2.05), (-0.24, s * 1.7), (-0.18, s * 1.0), (-0.3, s * 0.35), (-0.35, 0)]
    def flat(poly, m, y, th=0.02): o = plate([(z, x) for x, z in poly], th, m, 0.004, 1); o.data.transform(Matrix(((0, 1, 0, 0), (0, 0, 1, y), (1, 0, 0, 0), (0, 0, 0, 1)))); return o
    for s in (-1, 1): q += [flat(wing(s), wh, 0), flat([(x * 0.8 - 0.01, z * 0.86 + s * 0.1) for x, z in wing(s)], rd, 0.012), flat([(0.18, s * 1.25), (0.26, s * 1.55), (0.06, s * 1.78), (-0.12, s * 1.5), (0.02, s * 1.3)], gd, 0.024), flat([(-0.75, s * 0.05), (-0.85, s * 0.3), (-1.75, s * 0.75), (-1.45, s * 0.3), (-1.2, s * 0.05)], wh, 0), flat([(-0.8, s * 0.09), (-0.9, s * 0.26), (-1.6, s * 0.62), (-1.38, s * 0.3), (-1.18, s * 0.09)], bk, 0.012), ball(0.075, bk, (0.62, 0.03, s * 0.13), (1, 0.3, 1), 12), ball(0.028, wh, (0.64, 0.05, s * 0.13), (1, 0.4, 1), 8), ribbon([(-1.7, 0, s * 0.7), (-2.3, 0.1, s * 0.85), (-2.9, -0.05, s * 0.7), (-3.5, 0.08, s * 0.9)], 0.1, rd, 24, 0.006, (0, 0.3, 1)), tube([(0.1, 0.03, 0), (0.42, 0.03, s * 1.3), (0.28, 0.03, s * 1.95)], 0.014, mat('bamboo', '#b98a54', 0.6), 5, 10)]
    q += [flat([(0.85, 0.0), (0.76, 0.22), (0.45, 0.28), (0.1, 0.24), (-0.4, 0.26), (-0.9, 0.12), (-0.9, -0.12), (-0.4, -0.26), (0.1, -0.24), (0.45, -0.28), (0.76, -0.22)], bk, 0.006, 0.03), flat([(0.35, 0.0), (0.2, 0.17), (-0.35, 0.18), (-0.75, 0.0), (-0.35, -0.18), (0.2, -0.17)], wh, 0.028), flat([(0.2, 0), (0, 0.12), (-0.25, 0), (0, -0.12)], rd, 0.04), flat([(0.85, 0), (1.05, 0.05), (1.05, -0.05)], gd, 0.01)]; return join(q, 'kite')


def misc():
    R = random.Random(11); out = []; rd, g = mat('cracker', '#c8161e', 0.5), gild(); q = [tube([(0, 0.35, 0), (0, -3.6, 0)], 0.012, mat('fuse', '#e8dcc0', 0.9), 4, 3), lathe([(0, 0.34), (0.1, 0.3), (0.2, 0.18), (0.2, 0.06), (0.1, -0.04), (0, -0.05)], g, 20), box(0.34, 0.42, 0.05, rd, (0, 0.55, 0), (0, 0, math.pi / 4), r=0.01)]
    for i in range(52):
        a = i * 2.2; s = Matrix.Translation(pol(a, 0.13, -0.05 - i * 0.068)) @ Matrix.Rotation(-a, 4, 'Y') @ Matrix.Rotation(-1.0, 4, 'Z')
        for o in (cyl(0.044, 0.044, 0.26, rd, 9, (0, -0.1, 0)), cyl(0.0455, 0.0455, 0.03, g, 9, (0, -0.2, 0)), cyl(0.0455, 0.0455, 0.03, g, 9, (0, 0.01, 0))): o.data.transform(s); q.append(o)
    for i in range(3): a = i * 2.1; q.append(tube([(0, -3.55, 0), pol(a, 0.05, -3.8), pol(a, 0.04, -4.05)], 0.012, mat('tassel', '#e8b03c', 0.7), 4, 5))
    out.append(join(q, 'crackers')); pm, st = mat('pumpkin', '#ffffff', 0.5), mat('stem'); o = ball(1, pm, seg=48)
    for v in o.data.vertices: c = v.co; a = math.atan2(c.z, c.x); k = 1 - 0.13 * abs(math.sin(a * 5)) ** 0.7 * math.sqrt(max(0, 1 - c.y * c.y)); r = math.hypot(c.x, c.z); dip = 0.24 * math.exp(-(r / 0.28) ** 2); v.co = V((c.x * k, c.y * 0.74 - math.copysign(dip, c.y), c.z * k))
    tint(o, lambda c: mixl(lin('#b8905a'), lin('#ffffff'), 0.35 + 0.9 * math.hypot(c.x, c.z) - 0.6 * abs(math.sin(math.atan2(c.z, c.x) * 5)) ** 12 * 0.5)); move(o, (0, 0.74, 0)); q = [o, tube([(0, 1.18, 0), (0.03, 1.4, 0), (0.12, 1.58, 0.03), (0.2, 1.62, 0.05)], lambda t: 0.1 * (1 - 0.35 * t) * (1 + 0.5 * max(0, 1 - t * 5)), st, 7, 12), tube([(0.02, 1.3, 0.02), (0.3, 1.4, 0.3), (0.45, 1.25, 0.5), (0.6, 1.4, 0.55), (0.62, 1.22, 0.75)], 0.014, st, 5, 24)]; out.append(join(q, 'pumpkin'))
    c = cer(); out.append(join([lathe([(0, 0), (0.12, 0), (0.135, 0.015), (0.142, 0.08), (0.14, 0.29), (0.145, 0.3), (0.134, 0.302), (0.128, 0.28), (0.125, 0.05), (0, 0.04)], c, 32), tube([(0.135, 0.24, 0), (0.22, 0.24, 0), (0.24, 0.14, 0), (0.2, 0.075, 0), (0.135, 0.08, 0)], 0.018, c, 8, 20), lathe([(0, 0.265), (0.128, 0.265)], mat('cocoa', '#5a3018', 0.25), 28)] + [ball(0.03, mat('marsh', '#fff8ec', 0.7), pol(i * 2.1, 0.05, 0.272), (1, 0.7, 1), 8) for i in range(3)], 'mug'))
    # 一品红：红苞片一层层叠着，中间几粒黄蕊
    from outdoor import petals
    q = [lathe([(0, 0), (0.24, 0), (0.27, 0.03), (0.37, 0.5), (0.41, 0.52), (0.41, 0.6), (0.36, 0.6), (0.34, 0.54), (0, 0.54)], c, 36), ribbon([V((math.cos(i / 20 * TAU), 0, math.sin(i / 20 * TAU))) * 0.355 + V((0, 0.42, 0)) for i in range(21)], 0.07, gild(), 44, 0.006, (0, 1, 0))]
    br, lv = mat('bractpetal', '#ff2a30', 0.6), mat('leafpetal', '#4f8a44', 0.6)
    for i in range(13):
        a = i * 2.4; d = 0.5 * math.sqrt(i / 13); o = pol(a, d, 1.12 - d * d * 0.9); q.append(tube([pol(a, d * 0.25, 0.5), o * 0.96], 0.014, mat('stem'), 4, 3)); it = lambda n, L, w, up, k, y, off=0.0: [(o + V((0, y, 0)), (j + off) * TAU / n + i, up, L * R.uniform(0.9, 1.1), w, k * R.uniform(0.9, 1.05)) for j in range(n)]
        q.append(petals(lv, it(6, 0.34, 0.085, -0.25, 0.9, -0.05))); q.append(petals(br, it(6, 0.29, 0.075, 0.08, 0.8, 0) + it(5, 0.21, 0.06, 0.4, 1.0, 0.015, 0.5))); q += [ball(0.02, mat('gild'), o + pol(j * 2.1, 0.025, 0.04), seg=5) for j in range(3)]
    for z in q[2:]:
        if z.data.materials[0].name.startswith(('bract', 'leafp')): mod(z, 'SOLIDIFY', thickness=0.004)
    out.append(join(q, 'poinsettia'))
    # 缎带大蝴蝶结
    sk, q = mat('satin', '#ffffff', 0.38), []
    for s in (-1, 1):
        for k, (w, h) in enumerate(((0.52, 0.2), (0.4, 0.3))): q.append(ribbon([(0, 0, 0.02 * k), (s * w * 0.55, h, 0.1 + 0.05 * k), (s * w * 1.02, h * (0.75 - 0.5 * k), 0.06), (s * w * 0.95, -h * 0.35, 0.0), (s * w * 0.45, -h * 0.3, -0.04), (0, 0, -0.01)], 0.2, sk, 40, 0.008, lambda t: (0, 0.12 * math.sin(t * 6), 1), lambda t: 0.45 + 0.55 * math.sin(math.pi * t) ** 0.6))
        q.append(ribbon([(0, 0, 0.03), (s * 0.14, -0.22, 0.09), (s * 0.2, -0.5, 0.03), (s * 0.34, -0.82, 0.08)], 0.17, sk, 28, 0.008, lambda t: (1, 0.35 * s, 0.35 * math.sin(t * 7)), lambda t: 0.5 + 0.5 * min(1, t * 3)))
    q.append(ball(0.085, sk, (0, 0, 0.05), (1, 1.05, 0.9), 18)); q += [tube([(x, 0.08, 0.1), (x * 0.8, 0, 0.13), (x, -0.08, 0.1)], 0.011, sk, 5, 8) for x in (-0.04, 0.0, 0.04)]; out.append(join(q, 'bow'))
    # 藤编野餐篮，里面露出面包和格子布
    wk = mat('wicker', '#ffffff', 0.85); q = []; sup = lambda a, k: V((math.copysign(abs(math.cos(a)) ** 0.45, math.cos(a)) * 0.58 * k, 0, math.copysign(abs(math.sin(a)) ** 0.45, math.sin(a)) * 0.38 * k))
    for i in range(13): q.append(tube([sup(j / 56 * TAU, 0.88 + 0.12 * i / 12) * (1 + 0.012 * (1 if (j // 2 + i) % 2 else -1)) + V((0, 0.03 + i * 0.038, 0)) for j in range(56)], 0.021, wk, 5, closed=True))
    for o in q: k = R.uniform(0.7, 1); tint(o, lambda c, k=k: (0.62 * k, 0.4 * k, 0.2 * k))
    h = tube([(-0.56, 0.45, 0), (-0.5, 0.8, 0), (0, 1.0, 0), (0.5, 0.8, 0), (0.56, 0.45, 0)], 0.032, wk, 8, 30); tint(h, lambda c: (0.5, 0.31, 0.15)); q.append(h); cl = lathe([(0, 0.47), (0.56, 0.5), (0.63, 0.46), (0.66, 0.34)], mat('cloth', '#d8606a', 0.9), 48, wob=lambda a, y: (abs(math.cos(a)) ** 0.5 * 0.4 + 0.62) * (1 + 0.04 * math.sin(a * 11))); q.append(cl)
    for x, z, r, L in ((-0.18, 0.05, 0.3, 0.7), (-0.05, -0.12, 0.5, 0.75)): o = tube([(-L / 2, 0, 0), (0, 0.02, 0), (L / 2, 0, 0)], lambda t: 0.085 * math.sin(math.pi * (0.08 + 0.84 * t)) ** 0.4, mat('bread', '#c98a48', 0.7), 12, 20); q.append(move(o, (x, 0.6, z), (0, r, 0.35)))
    for i in range(5): q.append(ball(0.075, mat('apple', '#c0252a', 0.3), (0.25 + 0.1 * math.cos(i * 1.3), 0.54 + 0.02 * i, 0.12 * math.sin(i * 1.3)), (1, 0.92, 1), 14))
    out.append(join(q, 'basket')); return out


if __name__ == '__main__':
    reset(); random.seed(1); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/treats.glb'; objs = []
    for f, d in ((table, 0.5), (tea, 0.2), (foods, 0.15), (lamps, 0.4), (lotus, 0.2), (mums, 0.25), (umbrella, 0.3), (wupeng, 0.5), (kite, 0.1), (misc, 0.2)):
        l = f(); l = l if isinstance(l, list) else [l]
        for o in l: bake_ao([o], d, 24, ground=f in (table, tea, foods), k=0.7); objs.append(o)
    export(out, objs)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath='/tmp/treats.blend')
