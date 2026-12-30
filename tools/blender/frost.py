"""极光冰湖的模型：玻璃穹顶小屋（近处能看见里面的床和灯，远处用简化版）、翻起来的蓝冰、雪球垒的灯、栈桥、冻在冰里的小船、冰钓的家什、挂着的冰鞋。
用法：python3 tools/blender/frost.py /tmp/frost.glb [只做这几件…]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj
from xmas import *
TAU = math.tau; V = Vector
glass = lambda: mat('glassy', '#a8e8ee', 0.06); blue = lambda: mat('ice', '#ffffff', 0.12); fabric = lambda n, c: mat(n, c, 0.95)


def geodesic(R, f, lo):
    """测地线穹顶：正二十面体每条边分 f 段再鼓成球，留下 lo 以上的三角面。返回顶点和面"""
    p = (1 + 5 ** 0.5) / 2; I = [V(v).normalized() for v in [(-1, p, 0), (1, p, 0), (-1, -p, 0), (1, -p, 0), (0, -1, p), (0, 1, p), (0, -1, -p), (0, 1, -p), (p, 0, -1), (p, 0, 1), (-p, 0, -1), (-p, 0, 1)]]
    m = Matrix.Rotation(math.atan2(1, p), 3, 'Z'); I = [m @ v for v in I]      # 顶上正好是一个尖点
    F = [(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4), (11, 10, 2), (10, 7, 6), (7, 1, 8), (3, 9, 4), (3, 4, 2), (3, 2, 6), (3, 6, 8), (3, 8, 9), (4, 9, 5), (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)]
    P, K, T = [], {}, []
    def at(v):
        v = v.normalized() * R; k = tuple(round(c, 4) for c in v)
        if k not in K: K[k] = len(P); P.append(v)
        return K[k]
    for a, b, c in F:
        a, b, c = I[a], I[b], I[c]; g = {(i, j): at(a + (b - a) * (i / f) + (c - a) * (j / f)) for i in range(f + 1) for j in range(f + 1 - i)}
        for i in range(f):
            for j in range(f - i):
                T.append((g[i, j], g[i + 1, j], g[i, j + 1]))
                if i + j < f - 1: T.append((g[i + 1, j], g[i + 1, j + 1], g[i, j + 1]))
    T = [t for t in T if min(P[k].y for k in t) > lo * R]; used = sorted({k for t in T for k in t}); ix = {k: i for i, k in enumerate(used)}
    return [P[k] for k in used], [tuple(ix[k] for k in t) for t in T]


def dome(far=False):
    """玻璃穹顶小屋。原点在地面中心，门朝 +z。屋里：圆床、毛毯、小灯、地毯、望远镜"""
    q = []; Rn = random.Random(4); RR, BASE = 2.45, 0.62; P, T = geodesic(RR, 3 if not far else 2, -0.12); lift = lambda v: V((v.x, BASE + max(0, v.y) + (0.0 if v.y > 0 else v.y * 0.4), v.z))
    P = [lift(p) for p in P]; door = lambda c: abs(c.x) < 0.62 and c.z > 0 and c.y < BASE + 1.15
    keep = [t for t in T if not door((P[t[0]] + P[t[1]] + P[t[2]]) / 3)]
    if not far:
        bm = bmesh.new()
        for a, b, c in keep:
            A, B, C = P[a], P[b], P[c]; m = (A + B + C) / 3; bm.faces.new([bm.verts.new(m + (v - m) * 0.985) for v in (A, B, C)])
        g = _obj(bm, glass(), smooth=False); q.append(tint(g, lambda c: mix(lin('#9adfe6'), lin('#e6ffff'), sst(BASE, BASE + RR, c.y))))
        E = {tuple(sorted((t[i], t[(i + 1) % 3]))) for t in keep for i in range(3)}
        for a, b in E: q.append(paint(tube([P[a], P[b]], 0.030, wood(), 5, 2), '#d08a66', '#ffc8a0', 1, 0.4, 3))
        for i in sorted({k for t in keep for k in t}): q.append(paint(ball(0.052, wood(), P[i], seg=8), '#ffc09a'))
    # 木墙圈：一块块竖板，上下两道箍
    n = 44 if not far else 18
    for i in range(n):
        a = (i + 0.5) / n * TAU
        if abs(math.sin(a)) * RR < 0.70 and math.cos(a) > 0: continue
        q.append(grain(box(TAU * RR / n * 0.96, BASE, 0.10, wood(), (math.sin(a) * RR, BASE / 2, math.cos(a) * RR), (0, a, 0), r=0 if far else 0.012), '#a0503a', '#dc8258', 1, 1, i))
    if not far:
        for y, r in ((0.12, 0.045), (BASE - 0.02, 0.06)): q.append(paint(tube([(math.sin(a) * (RR + 0.04), y, math.cos(a) * (RR + 0.04)) for a in [0.32 + i / 48 * (TAU - 0.64) for i in range(49)]], r, wood(), 6, 80), '#f4a87c'))
    # 墙外堆着的雪
    sn = [ball(1, snow(), (math.sin(a) * (RR + 0.26), 0.02, math.cos(a) * (RR + 0.26)), (0.52, 0.40 + 0.13 * noise.noise(V((math.sin(a) * 1.4, 3, math.cos(a) * 1.4))), 0.46), 12, (0, a, 0)) for a in [0.42 + i / 60 * (TAU - 0.84) for i in range(61)]]
    sn = fuse(sn, 0.07 if not far else 0.12, 'p', 0.4 if not far else 0.14, 14); q.append(snowy(sn, -0.1, 0.5))
    # 门斗：两坡小顶，厚厚的雪，门上有窗
    D = 1.15; z0 = RR - 0.42
    for s in (-1, 1): q += [grain(box(0.10, 1.62, D, wood(), (s * 0.66, 0.81, z0 + D / 2), r=0 if far else 0.02), '#a0503a', '#dc8258', 1, 1, s)] + ([] if far else [paint(box(0.13, 1.7, 0.13, wood(), (s * 0.66, 0.85, z0 + D), r=0.02), '#ffcca4')])
    q += [grain(box(1.24, 1.7, 0.08, wood(), (0, 0.85, z0 + D - 0.10), r=0), '#8a4632', '#b8644a', 1), grain(box(0.80, 1.44, 0.08, wood(), (0, 0.78, z0 + D - 0.03), r=0 if far else 0.02), '#d8443a', '#f46a50', 1)]
    q.append(tint(box(0.44, 0.50, 0.03, pane(), (0, 1.12, z0 + D + 0.02), r=0, cuts=2), lambda c: mix(lin('#fff0b8'), lin('#ffb347'), (c.x / 0.3) ** 2 + ((c.y - 1.1) / 0.3) ** 2)))
    ah, ap = 1.58, 2.20; al = math.atan2(ap - ah, 0.66)
    q.append(paint(plate([(-0.70, ah), (0.70, ah), (0, ap)], 0.07, wood(), 0, 1, (0, 0, z0 + D - 0.02)), '#b87c56'))
    for s in (-1, 1):
        L = 0.98; o = box(L, 0.07, D + 0.42, wood(), r=0); o.data.transform(Matrix.Translation((s * math.cos(al) * L / 2, ap - math.sin(al) * L / 2 + 0.05, z0 + D / 2 + 0.02)) @ Matrix.Rotation(-s * al, 4, 'Z')); q.append(paint(o, '#6b4034'))
    r0 = fuse([ball(1, snow(), (s * x, ap + 0.13 - x * math.tan(al), z0 + D / 2 + z), (0.26, 0.20, 0.30), 12) for s in (-1, 1) for x in (0.02, 0.17, 0.32, 0.47, 0.62, 0.77, 0.90) for z in (-0.62, -0.44, -0.26, -0.09, 0.09, 0.26, 0.44, 0.6)], 0.045 if not far else 0.09, 'p', 0.3 if not far else 0.2, 16); q.append(snowy(r0, 1.5, 2.45))
    if not far:
        q += icicles((-0.95, 1.36, z0 + 0.1), (0, 0, D + 0.2), 8, 0.26, 3) + icicles((0.95, 1.36, z0 + 0.1), (0, 0, D + 0.2), 8, 0.26, 4) + lantern_((0.98, 1.22, z0 + D + 0.05), 0.95)
        q += [ball(0.035, gold(), (0.28, 0.78, z0 + D + 0.05), seg=8), grain(box(1.5, 0.12, 0.5, wood(), (0, 0.06, z0 + D + 0.32), r=0.02), '#a87450', '#cf9c70'), snow_strip((-0.66, 0.12, z0 + D + 0.42), (-0.24, 0.12, z0 + D + 0.42), 0.26, 0.08, 2)]
        wm = lambda a, b: (lambda c: mix(lin(b), lin(a), max(0, 1 - (V((c.x, c.y, c.z)) - V((1.0, 1.35, -0.9))).length / 3.2)))      # 离小灯越近越暖越亮
        fl = lathe([(0, BASE - 0.02), (RR - 0.05, BASE - 0.02), (RR - 0.05, BASE - 0.10), (0, BASE - 0.10)], wood(), 40); q.append(tint(fl, wm('#ffc890', '#a86a48')))
        q.append(tint(lathe([(0, 0), (0.95, 0), (0.98, 0.02), (0.95, 0.045), (0, 0.045)], fabric('rug', '#ffffff'), 36, (0.15, BASE - 0.01, 0.85), wob=lambda a, y: 1 + 0.03 * math.sin(a * 9)), lambda c: mix(lin('#fff2dc'), lin('#e8b48c'), abs(math.sin(V((c.x - 0.15, 0, c.z - 0.85)).length * 9)) ** 3)))
        # 圆床：木框、厚垫子、羽绒被、两只枕头、搭在床尾的红毯子
        bz = -0.62; q.append(tint(lathe([(0, 0), (1.32, 0), (1.36, 0.05), (1.36, 0.22), (1.30, 0.26), (0, 0.26)], wood(), 40, (0, BASE, bz)), wm('#e8a878', '#8a5238')))
        mt = lathe([(0, 0), (1.22, 0), (1.27, 0.06), (1.27, 0.22), (1.18, 0.29), (0, 0.31)], fabric('linen', '#ffffff'), 40, (0, BASE + 0.25, bz)); q.append(tint(mt, wm('#fff6e4', '#d8c4c0')))
        dv = lathe([(0, 0.05), (0.7, 0.10), (1.15, 0.05), (1.33, -0.06), (1.38, -0.20), (1.36, -0.30), (1.30, -0.30)], fabric('duvet', '#ffffff'), 60, (0, BASE + 0.53, bz + 0.03), wob=lambda a, y: 1 + 0.018 * math.sin(a * 11) + 0.012 * math.sin(a * 23), cap=False); [setattr(v, 'co', V((v.co.x, v.co.y + 0.022 * noise.noise(v.co * 3.1), v.co.z))) for v in dv.data.vertices]
        bmd = bmesh.new(); bmd.from_mesh(dv.data); bmesh.ops.delete(bmd, geom=[v for v in bmd.verts if v.co.z < bz - 0.42], context='VERTS'); bmd.to_mesh(dv.data); bmd.free(); mod(dv, 'SOLIDIFY', thickness=0.05, offset=-1); q.append(tint(dv, wm('#ffffff', '#c8c4d8')))
        bl = lathe([(0, 0.13), (0.7, 0.16), (1.18, 0.10), (1.41, -0.03), (1.46, -0.22), (1.44, -0.36)], fabric('throw', '#ffffff'), 60, (0, BASE + 0.53, bz + 0.03), wob=lambda a, y: 1 + 0.014 * math.sin(a * 17), cap=False); bmd = bmesh.new(); bmd.from_mesh(bl.data); bmesh.ops.delete(bmd, geom=[v for v in bmd.verts if v.co.z < bz + 0.62], context='VERTS'); bmd.to_mesh(bl.data); bmd.free(); mod(bl, 'SOLIDIFY', thickness=0.045, offset=1); q.append(tint(bl, lambda c: mix(lin('#f0563c'), lin('#fff0d8'), sst(1.24, 1.30, V((c.x, 0, c.z - bz)).length) * (1 - sst(1.36, 1.42, V((c.x, 0, c.z - bz)).length)))))
        for s, c in ((-1, '#fff4e4'), (1, '#ffd9b0')): p = box(0.72, 0.20, 0.46, fabric('pillow', '#ffffff'), r=0.09, seg=4, cuts=3); [setattr(v, 'co', V((v.co.x, v.co.y * (1.25 - 1.5 * max(abs(v.co.x) / 0.36, abs(v.co.z) / 0.23) ** 3 * 0.5), v.co.z))) for v in p.data.vertices]; q.append(tint(move(p, (s * 0.44, BASE + 0.70, bz - 0.72), (0.42, s * 0.1, 0)), wm(c, '#c0a8b0')))
        # 床头小桌和灯、一摞书、望远镜
        q += [tint(cyl(0.24, 0.22, 0.05, wood(), 20, (1.62, BASE + 0.56, -0.92)), wm('#ffc890', '#8a5238')), tint(cyl(0.05, 0.05, 0.54, wood(), 10, (1.62, BASE + 0.28, -0.92)), wm('#ffc890', '#8a5238')), cyl(0.03, 0.06, 0.2, gold(), 12, (1.62, BASE + 0.68, -0.92)), tint(lathe([(0.10, 0.24), (0.17, 0)], mat('lampglass', '#ffe0a0', 0.4, 0, '#ffc060', 1.2), 20, (1.62, BASE + 0.76, -0.92), cap=False), lambda c: (1, 1, 1))]
        tx, tz = -1.45, 0.75; q += [tint(tube([(tx, BASE + 0.95, tz), (tx + math.sin(a) * 0.34, BASE, tz + math.cos(a) * 0.34)], 0.022, wood(), 6, 2), wm('#ffc890', '#6a4030')) for a in (0.3, 2.4, 4.5)] + [paint(cyl(0.075, 0.095, 0.78, mat('scope', '#ffffff', 0.35), 16, (tx - 0.05, BASE + 1.10, tz + 0.08), (-0.75, -0.5, 0)), '#e8eef4', '#ffffff')] + [cyl(0.10, 0.10, 0.06, gold(), 16, (tx - 0.05 - 0.13, BASE + 1.10 + 0.27, tz + 0.08 + 0.24), (-0.75 + math.pi / 2 * 0, -0.5, 0))]
        # 屋里绕着一圈小串灯
        for i in range(26): a = 0.5 + i / 25 * (TAU - 1.0); q.append(ball(0.030, mat('lampglass'), (math.sin(a) * (RR - 0.14), BASE + 0.16 + 0.05 * math.sin(i * 1.9), math.cos(a) * (RR - 0.14)), seg=6))
    else:      # 远处：里面一团暖光，外面一圈骨架
        g = lathe([(RR * 0.97 * math.cos(a), BASE + RR * 0.97 * math.sin(a)) for a in [i / 7 * math.pi / 2 for i in range(8)]], pane(), 20, cap=False); q.append(tint(g, lambda c: mix(lin('#ffcf80'), lin('#3f7f96'), sst(BASE + 0.1, BASE + RR * 0.92, c.y))))
        E = {tuple(sorted((t[i], t[(i + 1) % 3]))) for t in keep for i in range(3)}; q += [paint(tube([P[a], P[b]], 0.05, wood(), 3, 2), '#ffc09a') for a, b in E]
    return join(q, 'domefar' if far else 'dome')


def slab(name, seed, n=3, H=2.0, W=1.5):
    """冰湖挤出来的蓝冰：几块斜插着的厚冰板，断口有台阶，边角磨圆"""
    R = random.Random(seed); q = []
    for i in range(n):
        k = 1 - i * 0.22; w, h, t = W * k * R.uniform(0.8, 1.1), H * k * R.uniform(0.85, 1.1), R.uniform(0.20, 0.34) * (0.7 + 0.5 * k); m = 7 + R.randrange(3); poly = []
        for j in range(m): a = (j + R.uniform(-0.28, 0.28)) / m * TAU; r = 0.5 * (1 + 0.26 * R.uniform(-1, 1)) / max(abs(math.cos(a)), abs(math.sin(a))) ** 0.75; poly.append((math.cos(a) * w * r, math.sin(a) * h * r))
        o = plate(poly, t, blue(), 0.035, 2); mod(o, 'SUBSURF', levels=1, subdivision_type='SIMPLE'); mod(o, 'TRIANGULATE')
        for v in o.data.vertices: v.co.z += (0.09 * noise.noise(V((v.co.x * 1.7 + seed, v.co.y * 1.7, i))) + 0.05 * round(noise.noise(V((v.co.x * 1.1 + seed * 2, v.co.y * 1.3 + 5, i))) * 3) / 3) * (1 if v.co.z > 0 else 0.5)
        o.data.shade_flat(); y0 = min(v.co.y for v in o.data.vertices)
        ry = R.uniform(-0.5, 0.5) + (i % 2) * 0.9; tilt = R.uniform(0.18, 0.62) * (1 if i % 2 else -1); move(o, (0, -y0 - 0.32 * h * 0.4, 0)); move(o, ((i - (n - 1) / 2) * W * 0.42 + R.uniform(-0.1, 0.1), 0, R.uniform(-0.25, 0.25)), (tilt * 0.7, ry, tilt))
        mod(o, 'EDGE_SPLIT', split_angle=0.35); top = max(v.co.y for v in o.data.vertices); N = [v.normal.copy() for v in o.data.vertices]; tint(o, lambda c: (1, 1, 1)); at = o.data.color_attributes['Col']      # 朝天的断面积着雪
        for v, nn in zip(o.data.vertices, N): at.data[v.index].color = (*mix(mix(lin('#2f9ac4'), lin('#d8fbff'), 0.12 + 0.95 * max(0, v.co.y / top) ** 1.4 + 0.25 * noise.noise(v.co * 2.4)), lin('#f6fdff'), sst(0.62, 0.86, nn.y)), 1)
        q.append(o)
    for i in range(7):      # 脚边的碎冰
        a = R.random() * TAU; r = W * R.uniform(0.45, 1.05); o = ball(1, blue(), seg=6); rough(o, 0.35, 1.3, seed + i); o = slim(o, 0.5); o.data.shade_flat(); s = R.uniform(0.07, 0.20); q.append(tint(move(o, (math.cos(a) * r, s * 0.45, math.sin(a) * r * 0.7), (R.random() * 3, R.random() * 6, 0), (s * 1.4, s, s)), lambda c: mix(lin('#66c8e4'), lin('#dcfbff'), 0.3 + 0.9 * noise.noise(c * 9))))
    q.append(snowy(fuse([ball(1, snow(), (math.cos(a) * W * R.uniform(0.15, 0.62), 0.0, math.sin(a) * W * 0.34), (0.42, R.uniform(0.10, 0.20), 0.34), 12) for a in [i / 9 * TAU for i in range(9)]], 0.06, 'p', 0.3), -0.05, 0.22)); return join(q, name)


def snowlamp():
    """雪球一圈圈垒起来的尖塔，中间点着灯：从缝里透出暖光"""
    R = random.Random(2); q = []; rows = [(8, 0.36), (8, 0.315), (7, 0.255), (6, 0.19), (4, 0.115), (1, 0)]; y = 0.09
    for i, (n, r) in enumerate(rows):
        s = 0.128 - i * 0.006
        for j in range(n):
            a = (j + 0.5 * (i % 2)) / n * TAU; o = ball(s, mat('snowlit', '#ffffff', 0.9), seg=10); rough(o, 0.008, 6, i * 9 + j)
            move(o, (math.sin(a) * r, y, math.cos(a) * r), (R.random(), R.random(), 0)); q.append(tint(o, lambda c, a=a, r=r: mix(lin('#fbfdff'), lin('#ffa050'), max(0, 1 - (V((c.x, 0, c.z)).length - r + 0.09) / 0.17))))
        y += s * 1.52
    q.append(tint(lathe([(0, 0.0), (0.33, 0.02), (0.32, 0.18), (0.22, 0.52), (0.09, 0.84), (0, 0.90)], pane(), 14), lambda c: mix(lin('#fff4c4'), lin('#ff9c3c'), c.y / 0.8)))
    q.append(snowy(fuse([ball(1, snow(), (math.sin(a) * 0.36, -0.01, math.cos(a) * 0.36), (0.22, 0.07, 0.22), 10) for a in [i / 8 * TAU for i in range(8)]], 0.04, 'p', 0.4))); return join(q, 'snowlamp')


def pier():
    """伸进冰湖的木栈桥，沿 -z 方向长 7.2，桥面高 0.62；尽头两根系船的木桩。原点在岸边"""
    q = []; R = random.Random(6); L = 7.2; n = 30
    for i in range(n):
        z = -(i + 0.5) / n * L; q.append(grain(box(1.62 + R.uniform(-0.04, 0.05), 0.075, L / n * 0.93, wood(), (R.uniform(-0.02, 0.02), 0.60, z), (0, R.uniform(-0.01, 0.01), 0), r=0.014), '#b0644a', '#ec9a70', 0, 1, i))
    for s in (-1, 1):
        q.append(grain(box(0.14, 0.16, L, wood(), (s * 0.62, 0.48, -L / 2), r=0.02), '#8a4638', '#b4664c', 2))
        for k in range(5):
            z = -0.25 - k * (L - 0.5) / 4; h = 1.35 if k in (0, 2, 4) else 0.78; q.append(grain(tube([(s * 0.86, -0.5, z), (s * 0.87, 0.4, z + 0.01), (s * 0.86, h, z)], 0.085, wood(), 9, 6), '#8a4638', '#cc7858', 1, 1, k + s)); q.append(snowy(fuse([ball(1, snow(), (s * 0.86, h + 0.02, z), (0.15, 0.12, 0.15), 12), ball(1, snow(), (s * 0.86 + 0.03, h - 0.02, z + 0.04), (0.12, 0.08, 0.12), 10)], 0.03, 'p', 0.5)))
            if k: q.append(grain(box(0.10, 0.12, 0.9, wood(), (s * 0.3, 0.40, z), (0, math.pi / 2, 0), r=0.015), '#8a4638', '#b4664c'))
        rope = [(s * 0.86, 1.18 - 0.20 * math.sin((i % 8) / 8 * math.pi) if i % 8 else 1.18, -0.25 - i / 16 * (L - 0.5)) for i in range(17)]; q.append(paint(tube(rope, 0.026, fabric('rope', '#ffffff'), 6, 66), '#d8b48c'))
        q.append(snowy(fuse([ball(1, snow(), (s * (0.56 + 0.10 * noise.noise(V((i * 0.5, s, 0)))), 0.655, -0.2 - i / 27 * (L - 0.4)), (0.26, 0.085 + 0.03 * R.random(), 0.22), 10) for i in range(28)], 0.045, 'p', 0.3)))
    q += lantern_((-0.86, 1.62, -L + 0.25), 1.15, False); return join(q, 'pier')


def rowboat():
    """冻在冰里的小木船，船里积着雪，搭着两支桨。船头朝 -z，长 3.2"""
    q = []; n, m = 25, 11; sh = lambda t: (0.66 * math.sin(math.pi * min(1, max(0, t * 0.80 + 0.20))) ** 0.62, 0.52 + 0.30 * (2 * t - 1.05) ** 2, 0.06 + 0.10 * max(0, 0.5 - t) ** 2 * 6)
    for off, c0, c1, flip in ((0.0, '#8a4438', '#c86a4c', 1), (0.055, '#a86a4c', '#d89c72', -1)):
        bm = bmesh.new(); G = []
        for i in range(n):
            t = i / (n - 1); w, h, y0 = sh(t); w = max(0.02, w - off); z = -1.6 + 3.2 * t; r = []
            for j in range(m): a = (j / (m - 1) - 0.5) * 2; e = abs(a) ** 0.7; r.append(bm.verts.new((math.copysign(w * min(1, e * 1.05), a), y0 + off + (h - y0 - off * 0.3) * (abs(a) ** 2.4), z + (0.10 * (abs(a) ** 2) if i == 0 else 0))))
            G.append(r)
        for A, B in zip(G, G[1:]):
            for j in range(m - 1): bm.faces.new((A[j], A[j + 1], B[j + 1], B[j]))
        o = _obj(bm, wood()); q.append(tint(o, lambda c, c0=c0, c1=c1: mix(lin(c0), lin(c1), c.y / 0.8 + 0.25 * math.sin(c.y * 58))))
    def inn(t, y): w, h, y0 = sh(t); return max(0.02, w - 0.07) * min(1, 1.05 * (max(0, (y - y0 - 0.055) / (h - y0 - 0.02)) ** (1 / 2.4)) ** 0.7)
    bm = bmesh.new(); w = sh(1)[0]; q.append(grain(plate([(-w, 0.10), (w, 0.10), (w * 1.02, 0.78), (-w * 1.02, 0.78)], 0.07, wood(), 0.01, 1, (0, 0.0, 1.60)), '#8a4438', '#c86a4c')); bm.free()
    for s in (-1, 1): q.append(paint(tube([(s * max(0.03, sh(t)[0]), sh(t)[1] + 0.02, -1.6 + 3.2 * t) for t in [i / 12 for i in range(13)]], 0.040, wood(), 7, 36), '#f0d0a4'))
    for z in (-0.65, 0.25, 1.05): t = (z + 1.6) / 3.2; q += [grain(box(inn(t - 0.045, 0.44) * 2, 0.055, 0.30, wood(), (0, 0.46, z), r=0.012), '#b87c56', '#dca67c'), snow_strip((-inn(t, 0.44) * 0.86, 0.48, z), (inn(t, 0.44) * 0.80, 0.48, z), 0.27, 0.11, int(z * 9))]
    q.append(snowy(fuse([ball(1, snow(), (0, 0.24, -0.95 + i * 0.24), (max(0.08, inn((0.65 + i * 0.24) / 3.2, 0.22) * 0.92), 0.10, 0.24), 10) for i in range(10)], 0.05, 'p', 0.4, 8)))
    for s, r in ((-1, 0.10), (1, -0.16)): q += [paint(tube([(s * 0.20, 0.60, 1.55), (s * 0.24, 0.63, -0.9)], 0.026, wood(), 7, 4), '#e8c49a'), paint(box(0.15, 0.025, 0.62, wood(), (s * 0.245, 0.635, -1.15), (0, 0, r), r=0.01), '#e8c49a')]
    return join(q, 'rowboat')


def angler():
    """冰钓的一套家什：冰洞、三脚凳上的羊皮、小鱼竿、铁皮桶、保温杯、手摇冰钻、一面小旗"""
    q = []; R = random.Random(9)
    q.append(tint(lathe([(0, -0.10), (0.24, -0.10), (0.27, 0.012), (0.25, 0.012)], mat('water', '#ffffff', 0.08), 28, cap=False), lambda c: lin('#0b3a5a'))); q.append(snowy(fuse([ball(1, snow(), (math.sin(a) * 0.37, 0.0, math.cos(a) * 0.37), (0.13, R.uniform(0.05, 0.12), 0.13), 10) for a in [i / 15 * TAU for i in range(15)]], 0.03, 'p', 0.4)))
    sx, sz = 0.95, 0.35; q += [grain(tube([(sx + math.sin(a) * 0.12, 0.42, sz + math.cos(a) * 0.12), (sx + math.sin(a) * 0.23, 0, sz + math.cos(a) * 0.23)], 0.026, wood(), 7, 3), '#9c4c3a', '#d47e58', 1) for a in (0.2, 2.3, 4.4)] + [grain(cyl(0.23, 0.23, 0.05, wood(), 22, (sx, 0.44, sz), bev=0.012), '#a87450', '#cf9c70')]
    fl = lathe([(0, 0.07), (0.16, 0.075), (0.26, 0.045), (0.29, -0.03), (0.27, -0.07)], fabric('fleece', '#ffffff'), 28, (sx, 0.475, sz), wob=lambda a, y: 1 + 0.06 * math.sin(a * 7) + 0.04 * math.sin(a * 13), cap=False); rough(fl, 0.022, 9, 3); q.append(paint(fl, '#e8dccc', '#fffaf0', 1, 0.42, 0.55))
    q += [paint(tube([(0.42, 0.06, 0.10), (0.30, 0.34, 0.06), (0.05, 0.60, 0.0)], lambda t: 0.017 * (1 - 0.72 * t), wood(), 6, 14), '#e8584a', '#f8c070', 1, 0, 0.6), grain(tube([(0.56, -0.02, 0.13), (0.42, 0.10, 0.10), (0.40, 0.20, 0.13)], 0.014, wood(), 6, 6), '#9c4c3a', '#d47e58'), paint(tube([(0.05, 0.60, 0), (0.0, 0.0, 0)], 0.0035, fabric('line', '#ffffff'), 3, 2), '#f0f8ff'), ball(0.030, red(), (0.0, 0.045, 0), seg=8)]
    bx, bz = -0.62, 0.42; q += [paint(lathe([(0, 0), (0.17, 0), (0.215, 0.34), (0.225, 0.345), (0.225, 0.36), (0.20, 0.36), (0.17, 0.05), (0, 0.05)], mat('tin', '#ffffff', 0.32), 22, (bx, 0, bz)), '#6fa8c0', '#cfeaf2', 1, 0, 0.36), tube([(bx + math.cos(a) * 0.22, 0.34 + math.sin(a) * 0.20, bz) for a in [i / 12 * math.pi for i in range(13)]], 0.010, iron(), 5, 20)]
    q += [paint(cyl(0.055, 0.055, 0.25, mat('mug', '#ffffff', 0.3), 14, (sx - 0.02, 0.125, sz + 0.50)), '#e05a44'), cyl(0.046, 0.05, 0.07, gold(), 14, (sx - 0.02, 0.285, sz + 0.50))]
    ax, az = -0.30, -0.58; q += [paint(tube([(ax, 1.42, az), (ax, 1.05, az), (ax + 0.15, 1.0, az), (ax + 0.15, 0.80, az), (ax, 0.76, az), (ax, 0.05, az)], 0.018, iron(), 7, 40), '#e8584a')]
    hb = bmesh.new(); rw = [[hb.verts.new((ax + math.cos(t * 30) * rr, 0.02 + t * 0.56 - 0.02 * (rr > 0.05), az + math.sin(t * 30) * rr)) for rr in (0.015, 0.055, 0.095)] for t in [i / 96 for i in range(97)]]; [hb.faces.new((A[k], A[k + 1], B[k + 1], B[k])) for A, B in zip(rw, rw[1:]) for k in (0, 1)]; hx = _obj(hb, mat('tin')); mod(hx, 'SOLIDIFY', thickness=0.008); q.append(paint(hx, '#a8d8ec')); q += [grain(cyl(0.045, 0.045, 0.10, wood(), 10, (ax, 1.44, az), bev=0.02), '#9c4c3a', '#d47e58'), grain(cyl(0.028, 0.028, 0.14, wood(), 10, (ax + 0.15, 0.90, az), bev=0.01), '#9c4c3a', '#d47e58')]
    return join(q, 'angler')


def skates():
    """一根顶着雪的木桩，挂着一双白冰鞋，鞋带系在一起"""
    q = [grain(tube([(0, -0.3, 0), (0.02, 0.6, 0.01), (0, 1.32, 0)], 0.105, wood(), 10, 8), '#9c4c3a', '#d47e58', 1), snowy(fuse([ball(1, snow(), (0, 1.35, 0), (0.19, 0.13, 0.19), 12), ball(1, snow(), (0.05, 1.30, 0.06), (0.14, 0.08, 0.13), 10)], 0.03, 'p', 0.5)), grain(tube([(0, 1.10, 0.08), (0, 1.14, 0.24)], 0.022, wood(), 7, 3), '#9c4c3a', '#d47e58')]
    q.append(snowy(fuse([ball(1, snow(), (math.sin(a) * 0.16, 0, math.cos(a) * 0.16), (0.2, 0.12, 0.2), 10) for a in [i / 6 * TAU for i in range(6)]], 0.04, 'p', 0.4)))
    for s, ry, dy in ((-1, 0.35, 0.0), (1, -0.55, -0.12)):
        p = []; prof = [(0.0, 0.0), (0.02, 0.06), (0.05, 0.22), (0.055, 0.34)]; bone = [((0, 0.33, -0.02), (0.062, 0.075), (0, 0.17, -0.03), (0.055, 0.066)), ((0, 0.17, -0.03), (0.055, 0.066), (0, 0.055, 0.0), (0.052, 0.060)), ((0, 0.055, 0.0), (0.052, 0.060), (0, 0.045, 0.12), (0.050, 0.044)), ((0, 0.045, 0.12), (0.050, 0.044), (0, 0.035, 0.20), (0.034, 0.030))]; del prof
        b = skin(bone, mat('boot', '#ffffff', 0.45), 2); p.append(paint(b, '#e4eaf6', '#ffffff', 1, 0, 0.3)); p += [tint(tube([(0, 0.335, -0.095), (0.068, 0.335, -0.02), (0, 0.338, 0.055), (-0.068, 0.335, -0.02), (0, 0.335, -0.095)], 0.026, fabric('fleece', '#ffffff'), 7, 24), lambda c: lin('#ffe9d4'))]
        p += [box(0.050, 0.045, 0.11, mat('sole', '#b0523e', 0.6), (0, -0.004, z), r=0.008) for z in (-0.04, 0.13)] + [box(0.012, 0.055, 0.03, mat('tin'), (0, -0.05, z), r=0.002) for z in (-0.05, 0.13)] + [tint(plate([(-0.12, 0), (0.18, 0), (0.215, 0.028), (0.20, 0.040), (0.17, 0.022), (-0.12, 0.022)], 0.012, mat('tin'), 0.002, 1, (0, -0.098, 0), (0, -math.pi / 2, 0)), lambda c: lin('#d8f0f8'))]
        for k in range(5): y = 0.12 + k * 0.045; p.append(paint(tube([(-0.035, y, 0.045 - k * 0.004), (0, y + 0.012, 0.058 - k * 0.003), (0.035, y + 0.02, 0.045 - k * 0.004)], 0.006, fabric('lace', '#ffffff'), 5, 6), '#e8584a'))
        q += [move(o, (s * 0.115, 0.46 + dy, 0.21), (0.15, ry, s * 0.10)) for o in p]; q.append(paint(tube([(0, 1.13, 0.17), (s * 0.05, 1.02, 0.20), (s * 0.10, 0.90 + dy * 0.7, 0.22)], 0.007, fabric('lace', '#ffffff'), 5, 10), '#e8584a'))
    return join(q, 'skates')


ALL = {'dome': dome, 'domefar': lambda: dome(True), 'slabA': lambda: slab('slabA', 3, 3, 2.3, 1.7), 'slabB': lambda: slab('slabB', 11, 4, 2.0, 1.9), 'slabC': lambda: slab('slabC', 23, 2, 1.5, 1.3), 'snowlamp': snowlamp, 'pier': pier, 'rowboat': rowboat, 'angler': angler, 'skates': skates}
if __name__ == '__main__':
    reset(); out = sys.argv[1]; names = sys.argv[2:] or list(ALL); objs = []
    for n in names:
        o = ALL[n](); far = n.endswith('far')
        if n != 'domefar': bake_ao([o], 0.7 if n == 'dome' else 0.5, 40, True, 0.0, 0.6, (1.0, 0.92, 0.80))
        objs.append(o)
    export(out, objs)
