"""春节的朱漆大门、七夕的仙岛和喜鹊。
用法：python3 tools/blender/extra.py /tmp/extra.glb"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj
from memo import moulding, mixl, V, TAU, grain
gild = lambda: mat('gild', '#d9a946', 0.35, 0.6); red = lambda: mat('lacquer', '#a3271c', 0.42); stone = lambda: mat('stone', '#a29c94', 0.95)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(max(0, min(1, (x - a) / (b - a))))


def door():
    """双开朱漆大门：总宽 3.0，高 3.85。门钉、铺首衔环、门簪、门槛、抱鼓石。福字贴在两扇门中央（x=±0.64，y=2.5，z=0.13）"""
    q = []; r_, dk = red(), mat('dark', '#4a1c15', 0.7); W, H = 2.6, 3.4
    for s in (-1, 1): q += [box(0.24, H + 0.42, 0.34, dk, (s * (W / 2 + 0.1), (H + 0.42) / 2, 0), r=0.02), box(0.3, 0.12, 0.4, gild(), (s * (W / 2 + 0.1), 0.42, 0), r=0.02)]
    q += [box(W + 0.68, 0.4, 0.36, dk, (0, H + 0.22, 0), r=0.025), box(W + 0.44, 0.22, 0.36, dk, (0, 0.11, 0.02), r=0.03)] + [move(lathe([(0, 0), (0.12, 0), (0.12, 0.1), (0.09, 0.15), (0, 0.16)], gild(), 6), (x, H + 0.22, 0.17), (math.pi / 2, 0, 0)) for x in (-0.95, -0.32, 0.32, 0.95)]
    for s in (-1, 1):
        x = s * 0.645; q.append(box(1.27, H - 0.24, 0.12, r_, (x, H / 2 + 0.1, 0), r=0.012)); q += [box(1.27, 0.16, 0.02, gild(), (x, y, 0.062), r=0) for y in (0.34, H - 0.12)]
        for j, y in enumerate((0.62, 0.92, 1.22, H - 0.42)):      # 门钉：留出中间贴福字的地方
            for i in range(5): q.append(ball(0.05, gild(), (x + (i - 2) * 0.24, y, 0.06), (1, 1, 0.8), 12))
        q += [lathe([(0, 0.05), (0.04, 0.05), (0.08, 0.035), (0.13, 0.02), (0.15, 0.0)], gild(), 20, (s * 0.16, 1.62, 0.06), (math.pi / 2, 0, 0)), tube([(s * 0.16 + math.cos(a) * 0.1, 1.55 + math.sin(a) * 0.1, 0.12) for a in [i / 20 * TAU for i in range(20)]], 0.016, gild(), 6, closed=True)]
        k = s * (W / 2 + 0.42); q += [box(0.34, 0.26, 0.62, stone(), (k, 0.13, 0.32), r=0.03), lathe([(0, -0.13), (0.27, -0.13), (0.31, -0.09), (0.31, 0.09), (0.27, 0.13), (0, 0.13)], stone(), 28, (k, 0.56, 0.32), (0, 0, math.pi / 2)), ball(0.12, stone(), (k, 0.93, 0.34), (0.8, 1, 1.1), 12)] + [ball(0.018, stone(), (k + e * 0.1, 0.56 + math.cos(i / 12 * TAU) * 0.29, 0.32 + math.sin(i / 12 * TAU) * 0.29), seg=6) for i in range(12) for e in (-1, 1)]
    return join(q, 'door')


def isle():
    """仙岛：顶面平台半径约 11，y=0；下面是倒挂的层层岩壁，边上几棵云松，前面一道石阶、玉石栏杆"""
    m = mat('rock', '#ffffff', 0.95); bm = bmesh.new(); N, K = 84, 26; R0 = 11.0; H = 15.0; off = V((3.1, 7.7, 1.9)); rings = []
    def at(a, t):
        d = V((math.cos(a), 0, math.sin(a))); e = 1 + 0.12 * noise.fractal(d * 1.6 + off, 1.0, 2.0, 3)
        k = (1 - t) ** 0.62 * (1 + 0.1 * math.sin(t * 5)); k *= 1 + 0.10 * noise.noise(V((d.x * 5, t * 2, d.z * 5)) + off) + 0.07 * noise.noise(V((d.x * 14, t * 1.2, d.z * 14)) + off) + 0.03 * math.sin(t * 46 + 4 * noise.noise(d * 3))
        return V((d.x * R0 * e * k * (1.12 if d.x else 1), -H * t ** 0.9 - 1.6 * t * max(0, noise.noise(d * 3.3 + off)) * 3 * (1 - t), d.z * R0 * e * k * 0.8))
    for j in range(K): rings.append([bm.verts.new(at(i / N * TAU, j / K)) for i in range(N)])
    tip = bm.verts.new((0.6, -H - 0.8, 0)); top = [[bm.verts.new(V((v.co.x * k, 0.25 * (1 - k) + 0.12 * noise.noise(v.co * 0.6), v.co.z * k))) for v in rings[0]] for k in (0.9, 0.6, 0.3)]; c0 = bm.verts.new((0, 0.3, 0))
    L = [top[2], top[1], top[0]] + rings
    for A, B in zip(L, L[1:]):
        for i in range(N): bm.faces.new((A[i], A[(i + 1) % N], B[(i + 1) % N], B[i]))
    for i in range(N): bm.faces.new((rings[-1][i], rings[-1][(i + 1) % N], tip)); bm.faces.new((top[2][i], top[2][(i + 1) % N], c0))
    o = _obj(bm, m); nn = {tuple(v.co): v.normal.copy() for v in o.data.vertices}; a1, a2, b1, b2, t1 = lin('#4a4684'), lin('#8a7fc0'), lin('#c9a6d8'), lin('#e8cfe6'), lin('#8fa8c0')
    tint(o, lambda c: mixl(mixl(mixl(a1, a2, 0.5 + 0.9 * noise.noise(V((c.x * 0.9, c.y * 0.35, c.z * 0.9)) + off)), b1, ss(-7, -0.5, c.y)), mixl(t1, b2, 0.5 + noise.noise(c * 0.5)), ss(0.55, 0.85, nn[tuple(c)].y)))
    q = [o]; st = mat('jade', '#f0e8f8', 0.6); R = random.Random(8); edge = lambda a, k=0.9: (lambda p: V((p.x * k, 0, p.z * k)))(at(a, 0))
    # 玉栏杆沿着崖边走，正面留口
    P = [edge(a) for a in [math.pi * (0.62 + i / 40 * 1.76) for i in range(41)]]
    for p in P: q += [box(0.2, 1.0, 0.2, st, (p.x, 0.5, p.z), r=0.02, seg=1), ball(0.13, st, (p.x, 1.08, p.z), seg=8)]
    for y, r in ((0.82, 0.06), (0.35, 0.045)): q.append(tube([(p.x, y, p.z) for p in P], r, st, 5, 90))
    f = edge(math.pi / 2, 0.95).z
    for i in range(9): q.append(box(4.2, 0.22, 0.6, st, (0, 0.1 - i * 0.24, f + 0.1 + i * 0.5), r=0.02, seg=1))
    for s in (-1, 1): q.append(tube([(s * 2.2, 0.9, f), (s * 2.2, -1.0, f + 4.1)], 0.09, st, 6, 4)); q += [box(0.2, 1.0, 0.2, st, (s * 2.2, 0.45 - i * 0.48, f + i * 1.02), r=0.02, seg=1) for i in range(5)]
    bark, leaf = mat('bark', '#6a4a68', 0.9), mat('pineleaf', '#ffffff', 0.9)
    for a, k, h in ((2.55, 0.8, 3.6), (0.55, 0.82, 4.4), (0.2, 0.72, 2.8), (2.95, 0.74, 4.6)):      # 云松：层层平展的树冠
        p = edge(a, k); s = 1 if p.x > 0 else -1; top_ = p + V((s * h * 0.42, h, 0.3)); q.append(tube([p, p + V((s * 0.1, h * 0.35, 0)), p + V((s * h * 0.35, h * 0.6, 0.2)), top_], lambda t: 0.2 - 0.13 * t, bark, 8, 14))
        for j in range(6): c = p.lerp(top_, 0.45 + j * 0.115) + V((R.uniform(-0.9, 0.9), 0.15 * j, R.uniform(-0.8, 0.8))); b = ball(1, leaf, (0, 0, 0), (R.uniform(0.9, 1.4), 0.3, R.uniform(0.8, 1.2)), 16); rough(b, 0.22, 2.6, j + a); q.append(move(tint(b, lambda c: mixl(lin('#2f4a78'), lin('#8fb8c8'), 0.5 + c.y * 1.6 + 0.5 * noise.noise(c * 3))), c))
    return join(q, 'isle')


def magpie():
    """飞着的喜鹊：身子修长，尾巴比身子还长；翅膀一件，张开时指状飞羽分开。朝 +x"""
    M = mat('feather', '#ffffff', 0.42); K, W_, U, B = lin('#12162a'), lin('#f4f4fa'), lin('#2f5fc0'), lin('#15142a'); p = []
    prof = [(0, -0.42), (0.03, -0.4), (0.062, -0.3), (0.098, -0.14), (0.112, 0.0), (0.104, 0.12), (0.08, 0.22), (0.07, 0.27), (0.074, 0.33), (0.062, 0.39), (0.035, 0.43), (0, 0.445)]
    b = lathe(prof, M, 26, (0, 0, 0), (0, 0, -math.pi / 2), 3); mod(b, 'SUBSURF', levels=1)
    for v in b.data.vertices: v.co.y = v.co.y * 0.92 + 0.05 * ss(0.15, 0.4, v.co.x) - 0.012 * (1 - abs(v.co.x) * 2)
    p.append(tint(b, lambda c: mixl(K, W_, ss(0.02, -0.03, c.y) * ss(0.2, 0.1, c.x) * ss(-0.36, -0.26, c.x))))
    p.append(tint(lathe([(0, 0.13), (0.008, 0.11), (0.02, 0.04), (0.027, 0), (0, 0)], M, 10, (0.43, 0.052, 0), (0, 0, -math.pi / 2 - 0.12)), lambda c: B))
    p += [tint(ball(0.011, M, (0.375, 0.078, s * 0.056), seg=8), lambda c: (0.6, 0.6, 0.65)) for s in (-1, 1)]
    for i, L in ((0, 0.92), (-1, 0.82), (1, 0.82), (-2, 0.66), (2, 0.66), (-3, 0.48), (3, 0.48)):
        o = plate([(0, -0.016), (-L * 0.7, -0.032), (-L * 0.94, -0.024), (-L, 0), (-L * 0.94, 0.024), (-L * 0.7, 0.032), (0, 0.016)], 0.007, M, 0.002, 1); tint(o, lambda c, L=L: mixl(K, U, -c.x / L * 1.2)); p.append(move(move(o, rot=(math.pi / 2, 0, 0)), (-0.33, 0.01 - abs(i) * 0.005, i * 0.012), (0, i * 0.075, -0.05)))
    body = join(p, 'magbody'); q = []
    # 臂翼：前缘厚、后缘薄的一片，微微上拱
    bm = bmesh.new(); g = []
    for j in range(9):
        t = j / 8; z = 0.05 + t * 0.36; x0, x1 = 0.13 + 0.07 * math.sin(t * math.pi * 0.8), -0.15 + 0.05 * t; g.append([bm.verts.new((x0 + (x1 - x0) * k / 6, 0.035 * math.sin(k / 6 * math.pi) * (1 - 0.6 * t) + 0.05 * math.sin(t * math.pi * 0.7), z)) for k in range(7)])
    for A, B_ in zip(g, g[1:]):
        for k in range(6): bm.faces.new((A[k], A[k + 1], B_[k + 1], B_[k]))
    q.append(tint(mod(_obj(bm, M), 'SOLIDIFY', thickness=0.012, offset=0), lambda c: mixl(mixl(W_, K, ss(0.1, 0.2, c.z)), U, ss(0.02, -0.12, c.x) * ss(0.12, 0.25, c.z))))
    for i in range(9):      # 初级飞羽：外侧几根分开，白斑黑边
        t = i / 8; a = 0.62 - t * 1.25; L = 0.58 - 0.2 * t - 0.1 * (1 - t) ** 3; x0, z0 = 0.17 - t * 0.27, 0.39 - 0.05 * t; o = plate([(-0.018, 0), (0.018, 0), (0.032, L * 0.6), (0.02, L * 0.93), (0, L), (-0.022, L * 0.9), (-0.032, L * 0.6)], 0.006, M, 0.002, 1); tint(o, lambda c, L=L: mixl(W_, K, ss(0.55, 0.8, c.y / L) + ss(0.017, 0.028, abs(c.x)))); q.append(move(move(o, rot=(math.pi / 2, 0, 0)), (x0, 0.035 + 0.004 * i, z0), (-0.1, a, 0)))
    for i in range(7): t = i / 6; L = 0.24 - 0.04 * t; o = plate([(-0.022, 0), (0.022, 0), (0.034, L * 0.7), (0, L), (-0.034, L * 0.7)], 0.006, M, 0.002, 1); tint(o, lambda c, L=L: mixl(K, U, c.y / L)); q.append(move(move(o, rot=(math.pi / 2, 0, 0)), (-0.1 + 0.01 * i, 0.025, 0.1 + t * 0.27), (0, -math.pi / 2 - 0.12 + t * 0.35, 0)))
    return [body, join(q, 'magwing')]


if __name__ == '__main__':
    reset(); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/extra.glb'
    d = door(); bake_ao([d], 0.4, 24, ground=False, k=0.7)
    i = isle(); bake_ao([i], 2.5, 20, ground=False, k=0.6)
    b = magpie(); bake_ao(b, 0.1, 16, ground=False, k=0.4); b[0] = slim(b[0], 0.4)      # 喜鹊成群飞，身子只留四成面数
    export(out, [d, i] + b)
