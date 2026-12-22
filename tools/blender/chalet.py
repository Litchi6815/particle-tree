#!/usr/bin/env python3
"""圣诞木屋的主要物件：毛石壁炉、摇马、小火车、旋转木马、提灯、蝴蝶结……用 Blender 建模，输出 glb。

需要：pip install bpy shapely
用法：python3 tools/blender/chalet.py /tmp/chalet.glb
      npx @gltf-transform/cli meshopt /tmp/chalet.glb vendor/room/chalet.glb
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from shapely.geometry import Polygon, Point, box as rect
from shapely import affinity

R = random.Random(5)
STONE = ['#9d9184', '#8a8178', '#b3a48f', '#a08c76', '#7f7a76', '#c0b09a', '#94826f', '#aea08e']


# ---------- 毛石墙：把一块面分成大小不一的石块，每块单独鼓起来 ----------
def voronoi(domain, step, seed):
    r = random.Random(seed); x0, y0, x1, y1 = domain.bounds; P = []
    ny = max(1, round((y1 - y0) / (step * 0.8)))
    for j in range(-1, ny + 1):
        x = x0 - step + r.random() * step
        while x < x1 + step:
            P.append((x, y0 + (j + 0.5 + (r.random() - 0.5) * 0.55) * (y1 - y0) / ny)); x += step * r.choice([0.75, 0.95, 1.2, 1.5])
    out = []
    for i, (px, py) in enumerate(P):
        c = rect(px - step * 2, py - step * 2, px + step * 2, py + step * 2)
        for k, (qx, qy) in enumerate(P):
            dx, dy = qx - px, qy - py; d = math.hypot(dx, dy)
            if k == i or d > step * 3.5: continue
            mx, my, ux, uy = (px + qx) / 2, (py + qy) / 2, dx / d, dy / d; L = step * 5
            c = c.intersection(Polygon([(mx - uy * L, my + ux * L), (mx + uy * L, my - ux * L), (mx + uy * L - ux * L, my - ux * L - uy * L), (mx - uy * L - ux * L, my + ux * L - uy * L)]))
            if c.is_empty: break
        c = c.intersection(domain)
        for q in getattr(c, 'geoms', [c]):
            if q.geom_type == 'Polygon' and q.area > step * step * 0.06: out.append(q)
    return out


def stones(domain, step, seed, place, N=12, gap=0.028, depth=0.17):
    r = random.Random(seed + 99); bm = bmesh.new(); cols = []
    for q in voronoi(domain, step, seed):
        rr = min(0.09, math.sqrt(q.area) * 0.2); s = q.buffer(-gap - rr).buffer(rr)
        if s.is_empty or s.geom_type != 'Polygon' or s.area < 0.012: continue
        L = s.exterior.length; ring = [s.exterior.interpolate(L * i / N) for i in range(N)]; c = s.centroid
        h = depth * r.uniform(0.7, 1.25); tx, ty = r.uniform(-0.12, 0.12), r.uniform(-0.12, 0.12); sd = r.random() * 50
        col = Vector(lin(r.choice(STONE))) * r.uniform(0.75, 1.2); rows = []
        for k, z in ((1.0, -0.03), (1.0, h * 0.45), (0.9, h * 0.8), (0.62, h)):
            row = []
            for p in ring:
                x, y = c.x + (p.x - c.x) * k, c.y + (p.y - c.y) * k
                zz = z + (tx * (x - c.x) + ty * (y - c.y) + 0.035 * noise.noise((x * 4, y * 4, sd))) * (z > 0)
                row.append(bm.verts.new(place(x, y, zz)))
            rows.append(row)
        mid = bm.verts.new(place(c.x, c.y, h * 1.04))
        for A, B in zip(rows, rows[1:]):
            for i in range(N): bm.faces.new((A[i], A[(i + 1) % N], B[(i + 1) % N], B[i]))
        for i in range(N): bm.faces.new((rows[-1][i], rows[-1][(i + 1) % N], mid))
        cols += [col] * (N * 4 + 1)
    o = _o(bm, 'stone'); a = o.data.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for i, c in enumerate(cols):
        co = o.data.vertices[i].co; n = 1 + 0.22 * noise.fractal(co * 5, 1.0, 2.0, 3); a.data[i].color = (*(c * n), 1)
    return o


def _o(bm, m): from kit import _obj; return _obj(bm, MATS[m])


def fireplace():
    FW, FH, FD, ow, oh, UP = 4.9, 4.5, 1.5, 1.32, 1.55, 11.0
    mat('stone', rough=0.92); mat('mortar', '#5e554c', 0.98); mat('soot', '#1c1512', 1.0); mat('beam', '#6b442b', 0.72); mat('iron', '#232124', 0.42, 0.75); mat('log', '#5a3d28', 0.95)
    p = []
    arch = Polygon([(-ow, -1), (ow, -1), (ow, oh)] + [(math.cos(a) * ow, oh + math.sin(a) * ow) for a in [i / 24 * math.pi for i in range(1, 24)]] + [(-ow, oh)])
    outer = arch.buffer(0.52, join_style=1).union(rect(-ow - 0.5, -1, ow + 0.5, oh))
    zf = FD / 2
    p.append(stones(rect(-FW / 2, 0, FW / 2, FH - 0.08).difference(outer), 0.62, 3, lambda x, y, z: (x, y, zf + z)))
    for s in (-1, 1): p.append(stones(rect(-FD / 2, 0, FD / 2, FH - 0.08), 0.68, 11 + s, lambda x, y, z, s=s: (s * (FW / 2 + z), y, x)))
    cw, cd = FW * 0.36, FD * 0.4
    p.append(stones(rect(-cw, FH, cw, FH + UP), 0.72, 7, lambda x, y, z: (x, y, cd - 0.1 + z)))
    for s in (-1, 1): p.append(stones(rect(-cd, FH, cd, FH + UP), 0.75, 17 + s, lambda x, y, z, s=s: (s * (cw + z), y, x - 0.1), N=10))
    # 灰缝：石头后面的墙体，留出炉口
    wall = rect(-FW / 2, 0, FW / 2, FH).difference(arch.buffer(0.04))
    p.append(plate(list(wall.exterior.coords)[:-1], FD, MATS['mortar'], r=0))
    p.append(box(cw * 2, UP, cd * 2, MATS['mortar'], (0, FH + UP / 2, -0.1), r=0))
    # 炉口一圈楔形拱石，中间一块拱心石
    n = 11
    for i in range(n):
        a0, a1 = math.pi * i / n + 0.012, math.pi * (i + 1) / n - 0.012; key = i == n // 2; r0, r1 = ow + 0.01, ow + (0.66 if key else 0.5 + 0.05 * (i % 2))
        q = [(math.cos(a) * r, oh + math.sin(a) * r) for r, a in ((r0, a0), (r1, a0), (r1, (a0 + a1) / 2), (r1, a1), (r0, a1), (r0, (a0 + a1) / 2))]
        o = plate(q, 0.5, MATS['stone'], r=0.045, seg=2, pos=(0, 0, zf + (0.06 if key else 0))); o = mod(o, 'SUBSURF', levels=1, subdivision_type='SIMPLE'); rough(o, 0.012, 3, i)
        c = Vector(lin('#c9b79e' if key else STONE[(i * 3) % 8])) * 1.1; p.append(tint(o, lambda co, c=c: c * (1 + 0.2 * noise.noise(co * 6))))
    for s in (-1, 1):
        for j, h in enumerate((0.55, 0.5, 0.48)):
            y = [0.29, 0.83, 1.33][j]; o = box(0.5 + 0.05 * (j % 2), h - 0.03, 0.5, MATS['stone'], (s * (ow + 0.26), y, zf), r=0.05, cuts=1); rough(o, 0.014, 3, j + s)
            c = Vector(lin(STONE[(j * 2 + s + 1) % 8])) * 1.1; p.append(tint(o, lambda co, c=c: c * (1 + 0.2 * noise.noise(co * 6))))
    # 炉膛：熏黑的砖
    r = random.Random(2)
    for j in range(9):
        for i in range(-3, 4):
            w = 0.42; x = i * w + (j % 2) * w / 2
            if abs(x) > ow + 0.2 or j * 0.31 > oh + ow: continue
            o = box(w - 0.03, 0.27, 0.12, MATS['soot'], (x, 0.32 + j * 0.31, -FD / 2 + 0.1), r=0.02, seg=1); g = r.uniform(0.7, 1.7) * (0.8 + j * 0.12); p.append(tint(o, lambda c, g=g: (g * 1.5, g, g * 0.85)))
    p.append(box(FW - 0.2, FH - 0.2, 0.06, MATS['soot'], (0, FH / 2, -FD / 2 + 0.03), r=0))
    for s in (-1, 1): p.append(box(0.08, oh + 0.4, FD - 0.1, MATS['soot'], (s * (ow + 0.03), (oh + 0.4) / 2, 0), r=0))
    # 炉前石台：三块大石板
    x = -FW / 2 - 0.5
    for i, w in enumerate((2.05, 1.75, 2.1)):
        o = box(w - 0.03, 0.34, 1.75, MATS['stone'], (x + w / 2, 0.17, zf + 0.8), r=0.07, seg=2, cuts=5); rough(o, 0.02, 1.6, i + 30); c = Vector(lin(('#a89a88', '#b8a88f', '#9a8f82')[i])); p.append(tint(o, lambda co, c=c: c * (1 + 0.25 * noise.fractal(co * 3, 1, 2, 3)))); x += w
    p.append(box(FW - 0.1, 0.3, FD, MATS['soot'], (0, 0.15, 0), r=0))
    # 壁炉架：一整根斧子凿出来的老木头，两只牛腿托着
    o = box(FW + 1.0, 0.46, 1.2, MATS['beam'], (0, FH + 0.12, zf - 0.08), r=0.08, seg=2, cuts=9); hew(o, 0.022, 41); p.append(o)
    for s in (-1, 1):
        q = [(0, 0), (0.62, 0), (0.6, -0.16), (0.46, -0.26), (0.36, -0.44), (0.3, -0.72), (0.12, -0.86), (0, -0.88)]
        o = plate(q, 0.36, MATS['beam'], r=0.035, pos=(s * (FW / 2 - 0.45), FH - 0.1, zf + 0.02), rot=(0, -math.pi / 2, 0)); p.append(tint(o, grain))
    # 柴架和木柴
    for s in (-1, 1):
        x = s * 0.92; p.append(lathe([(0, 0), (0.05, 0), (0.045, 0.5), (0.075, 0.55), (0.04, 0.6), (0.04, 0.72), (0.09, 0.8), (0.1, 0.88), (0.06, 0.96), (0, 0.98)], MATS['iron'], 12, (x, 0.3, 0.62))); p.append(tube([(x - 0.18, 0.3, 0.66), (x - 0.1, 0.42, 0.63), (x, 0.46, 0.62), (x + 0.1, 0.42, 0.63), (x + 0.18, 0.3, 0.66)], 0.03, MATS['iron'], 6, 12)); p.append(box(0.055, 0.055, 1.0, MATS['iron'], (x, 0.46, 0.14), r=0.01, seg=1))
    for i, (a, b, rr) in enumerate([((-1.05, 0.6, 0.3), (1.0, 0.62, 0.38), 0.17), ((-0.95, 0.6, -0.02), (1.05, 0.6, -0.08), 0.18), ((-0.8, 0.88, 0.2), (0.85, 0.9, 0.05), 0.15), ((-0.55, 1.08, 0.28), (0.62, 0.98, -0.12), 0.11)]): p.append(log(a, b, rr, i))
    return join(p, 'fireplace')


def grain(co): k = 1 + 0.35 * noise.noise((co.x * 1.5, co.y * 14, co.z * 14)) + 0.12 * noise.noise(co * 3); return (k, k, k)
def hew(o, amp, seed):
    for v in o.data.vertices: v.co += v.normal * amp * (noise.cell(Vector((v.co.x * 2.2 + seed, v.co.y * 2, v.co.z * 2))) - 0.5 + noise.noise(v.co * 2.3 + Vector((seed, 0, 0))))
    return tint(o, grain)
def log(a, b, r, seed):
    a, b = Vector(a), Vector(b); o = tube([a, a.lerp(b, 0.33) + Vector((0, 0.02, 0.01)), a.lerp(b, 0.66), b], lambda t: r * (1 + 0.05 * math.sin(t * 9 + seed)), MATS['log'], 12, 14); rough(o, 0.02, 7, seed)
    d = (b - a).normalized(); L = (b - a).length
    def c(co):
        t = (co - a).dot(d); q = (co - a - d * t).length / r
        if t < 0.03 or t > L - 0.03: k = 1 + 0.2 * math.sin(q * 26); return (2.9 * k, 2.5 * k, 2.0 * k)
        k = 0.8 + 0.7 * abs(noise.noise(co * 9)); return (k, k, k)
    return tint(o, c)


def horse():
    """旋转木马味道的摇马：头朝 +x"""
    mat('hide', '#efe6d6', 0.42); mat('mane', '#7a4a2a', 0.8); mat('leather', '#a3202c', 0.45); mat('gold', '#d8a840', 0.3, 0.85); mat('rail', '#8c2028', 0.4); mat('eye', '#1a1210', 0.12); mat('hoof', '#4a3226', 0.5)
    p = []; H = MATS['hide']
    B = lambda *q: q
    body = skin([
        B((-0.66, 1.46, 0), (0.34, 0.32), (-0.2, 1.42, 0), (0.33, 0.33)), B((-0.2, 1.42, 0), 0.33, (0.28, 1.45, 0), (0.34, 0.33)), B((0.28, 1.45, 0), 0.33, (0.56, 1.6, 0), (0.3, 0.27)),
        B((0.56, 1.6, 0), 0.27, (0.8, 1.95, 0), (0.22, 0.17)), B((0.8, 1.95, 0), 0.2, (0.96, 2.28, 0), (0.17, 0.13)), B((0.96, 2.28, 0), 0.15, (1.12, 2.4, 0), (0.17, 0.125)), B((1.12, 2.4, 0), 0.15, (1.34, 2.2, 0), (0.115, 0.095)), B((1.34, 2.2, 0), 0.1, (1.48, 2.05, 0), (0.095, 0.085))], H, 2)
    p.append(body)
    for s in (-1, 1):
        z = s * 0.19
        p.append(skin([B((0.4, 1.4, z), 0.2, (0.66, 1.02, z * 1.2), 0.115), B((0.66, 1.02, z * 1.2), 0.11, (0.72, 0.92, z * 1.2), 0.1), B((0.72, 0.92, z * 1.2), 0.1, (0.98, 0.62, z * 1.25), 0.066), B((0.98, 0.62, z * 1.25), 0.066, (1.06, 0.5, z * 1.25), 0.075)], H, 1))
        p.append(skin([B((-0.6, 1.42, z), 0.24, (-0.74, 1.06, z * 1.2), 0.14), B((-0.74, 1.06, z * 1.2), 0.13, (-0.86, 0.9, z * 1.2), 0.1), B((-0.86, 0.9, z * 1.2), 0.1, (-1.02, 0.58, z * 1.25), 0.066), B((-1.02, 0.58, z * 1.25), 0.066, (-1.06, 0.48, z * 1.25), 0.075)], H, 1))
        p.append(cyl(0.085, 0.11, 0.16, MATS['hoof'], 14, (1.09, 0.43, z * 1.25), (0, 0, -0.15), 0.02)); p.append(cyl(0.085, 0.11, 0.16, MATS['hoof'], 14, (-1.08, 0.41, z * 1.25), (0, 0, 0.1), 0.02))
        p.append(lathe([(0, 0.2), (0.022, 0.13), (0.045, 0.05), (0.03, -0.02), (0, -0.03)], H, 10, (1.02, 2.5, s * 0.085), (s * 0.28, 0, 0.15)))
        p.append(ball(0.028, MATS['eye'], (1.17, 2.41, s * 0.108), seg=12)); p.append(ball(0.014, MATS['eye'], (1.45, 2.09, s * 0.055), seg=8))
        # 弯弯的木摇板
        arc = [(math.sin(t) * 2.05, 2.2 - math.cos(t) * 2.05, s * 0.36) for t in [(-0.86 + 1.72 * i / 30) for i in range(31)]]
        o = ribbon(arc, 0.15, MATS['rail'], 48, 0.11, (0, 0, 1)); mod(o, 'BEVEL', width=0.025, segments=2, limit_method='ANGLE'); p.append(o)
        for e in (0, -1): p.append(ball(0.09, MATS['gold'], arc[e], seg=14))
        for t in (0.1, 0.9): p.append(cyl(0.05, 0.05, 0.34, MATS['rail'], 10, (1.09 if t > 0.5 else -1.08, 0.33, z * 1.3)))
        # 缰绳、马镫
        p.append(tube([(1.42, 2.12, s * 0.09), (1.1, 1.98, s * 0.22), (0.66, 1.86, s * 0.26), (0.36, 1.92, s * 0.1)], 0.014, MATS['leather'], 6, 20)); p.append(tube([(0.0, 1.62, s * 0.34), (0.03, 1.3, s * 0.39), (0.04, 1.02, s * 0.4)], 0.014, MATS['leather'], 6, 10))
        p.append(tube([(0.04 + math.cos(a) * 0.075, 0.95 + math.sin(a) * 0.085, s * 0.4) for a in [i / 14 * math.tau for i in range(14)]], 0.014, MATS['gold'], 6, closed=True))
    for x in (-1.08, 0, 1.09): p.append(cyl(0.05, 0.05, 0.8, MATS['rail'], 12, (x, 0.2 if x else 0.16, 0), (math.pi / 2, 0, 0)))
    # 鬃毛、额发、尾巴：一绺一绺
    rr = random.Random(4)
    for i in range(15):
        t = i / 14; q = spline([(1.06, 2.56, 0), (0.88, 2.42, 0), (0.68, 2.08, 0), (0.42, 1.76, 0)], 15)[i]; s = 1 if i % 2 else -1; L = 0.3 + 0.1 * math.sin(t * 3)
        p.append(tube([q, q + Vector((-0.1, 0.02, s * 0.1)), q + Vector((-0.14 + rr.uniform(-0.03, 0.03), -L * 0.55, s * 0.19)), q + Vector((-0.04, -L, s * 0.2))], lambda t: 0.052 * math.sin(math.pi * min(1, 0.22 + t * 0.78)) + 0.004, MATS['mane'], 7, 10, flat=0.6))
    for i in range(3): p.append(tube([(1.06, 2.54, (i - 1) * 0.03), (1.2, 2.52, (i - 1) * 0.05), (1.27, 2.4, (i - 1) * 0.05)], lambda t: 0.035 * (1 - t) + 0.006, MATS['mane'], 6, 8))
    for i in range(9):
        a = i / 9 * math.tau; dy, dz = math.sin(a) * 0.05, math.cos(a) * 0.05
        p.append(tube([(-0.62, 1.56 + dy * 0.6, dz * 0.6), (-0.96, 1.7 + dy * 1.4, dz * 1.4), (-1.32, 1.36 + dy * 2, dz * 2.2), (-1.3, 1.02 + dy, dz * 2), (-1.4 - 0.02 * i, 0.8, dz)], lambda t: 0.05 * math.sin(math.pi * min(1, 0.2 + t * 0.8)) + 0.004, MATS['mane'], 7, 14))
    # 马鞍、鞍垫、笼头
    def drape(x0, x1, y, rx, down, m, th):
        bm = bmesh.new(); G = [[bm.verts.new((x0 + (x1 - x0) * i / 10 + 0, 1.43 + math.cos(a) * (rx + (0.07 * (2 * i / 10 - 1) ** 2 if th > 0.05 else 0)), math.sin(a) * rx * 0.98)) for a in [(-down + 2 * down * j / 20) for j in range(21)]] for i in range(11)]
        for A, C in zip(G, G[1:]):
            for j in range(20): bm.faces.new((A[j], A[j + 1], C[j + 1], C[j]))
        from kit import _obj
        return mod(mod(_obj(bm, m), 'SOLIDIFY', thickness=th, offset=1), 'BEVEL', width=0.012, segments=2, limit_method='ANGLE')
    p.append(drape(-0.4, 0.34, 0, 0.352, 1.85, MATS['gold'], 0.012)); p.append(drape(-0.36, 0.3, 0, 0.36, 1.75, MATS['leather'], 0.022)); p.append(drape(-0.24, 0.2, 0, 0.385, 0.85, MATS['hoof'], 0.06))
    for x in (0.27,): p.append(cyl(0.028, 0.028, 0.46, MATS['gold'], 10, (0.98, 2.1, 0), (math.pi / 2, 0, 0), 0.005)); [p.append(ball(0.045, MATS['gold'], (0.98, 2.1, s * 0.24), seg=12)) for s in (-1, 1)]
    for c, r0, r1, tl in (((1.36, 2.17), 0.115, 0.105, 0.85), ((1.05, 2.36), 0.19, 0.145, 0.35)):
        ax = Vector((math.cos(-tl), math.sin(-tl), 0)); up = Vector((-ax.y, ax.x, 0)); p.append(tube([Vector((c[0], c[1], 0)) + up * math.cos(a) * r0 + Vector((0, 0, math.sin(a) * r1)) for a in [i / 20 * math.tau for i in range(20)]], 0.016, MATS['leather'], 6, closed=True))
    return slim(join(p, 'rockinghorse'), 0.5)


def wheel(r, w, m, pos, spokes=5):
    out = [lathe([(r * 0.8, -w / 2), (r, -w / 2), (r, w * 0.3), (r * 1.1, w * 0.34), (r * 1.1, w / 2), (r * 0.8, w / 2), (r * 0.8, -w / 2)], m, 22, pos, (0, 0, math.pi / 2)), cyl(r * 0.24, r * 0.24, w * 1.2, MATS['gold'], 10, pos, (0, 0, math.pi / 2), 0.004)]
    return out + [box(w * 0.4, r * 1.7, r * 0.13, m, pos, (i / spokes * math.pi, 0, 0), r=0) for i in range(spokes)]


def train_parts():
    """车头朝 +z，车宽约 0.44，铁轨面在 y=0.02"""
    mat('red', '#b51e28', 0.3, 0.1); mat('green', '#1f5a40', 0.35, 0.1); mat('navy', '#23406e', 0.35, 0.1); mat('cream', '#efe0c0', 0.5); mat('black', '#1b1a1d', 0.42, 0.35); mat('gold', '#d8a840', 0.3, 0.85); mat('glow', '#ffdf9a', 0.5, emit='#ffb850', emit_k=1.0); mat('coal', '#141416', 0.55); mat('paperA', '#f1e7d5', 0.55); mat('paperB', '#c79a4a', 0.5)
    M = MATS; out = []
    chassis = lambda L: [box(0.34, 0.06, L, M['black'], (0, 0.19, 0), r=0.01), *[lathe([(0, 0), (0.035, 0), (0.035, 0.03), (0.02, 0.05), (0, 0.05)], M['gold'], 10, (s * 0.1, 0.19, e * L / 2), (e * math.pi / 2, 0, 0)) for s in (-1, 1) for e in (-1, 1)]]
    p = chassis(0.86)
    p += [cyl(0.165, 0.165, 0.5, M['red'], 28, (0, 0.4, 0.14), (math.pi / 2, 0, 0)), cyl(0.18, 0.18, 0.13, M['black'], 28, (0, 0.4, 0.42), (math.pi / 2, 0, 0), 0.015), lathe([(0, 0.05), (0.05, 0.045), (0.12, 0.02), (0.145, 0)], M['black'], 24, (0, 0.4, 0.485), (math.pi / 2, 0, 0)), cyl(0.02, 0.02, 0.05, M['gold'], 10, (0, 0.4, 0.545), (math.pi / 2, 0, 0))]
    p += [cyl(0.172, 0.172, 0.022, M['gold'], 28, (0, 0.4, z), (math.pi / 2, 0, 0)) for z in (-0.06, 0.12, 0.3)]
    p += [lathe([(0.045, 0), (0.05, 0.03), (0.045, 0.05), (0.04, 0.16), (0.075, 0.24), (0.085, 0.25), (0.085, 0.275), (0.06, 0.275), (0.05, 0.2), (0, 0.2)], M['black'], 20, (0, 0.55, 0.42)), cyl(0.087, 0.087, 0.015, M['gold'], 20, (0, 0.808, 0.42)), lathe([(0.065, 0), (0.07, 0.02), (0.06, 0.07), (0.035, 0.105), (0, 0.115)], M['gold'], 18, (0, 0.55, 0.2)), lathe([(0.045, 0), (0.05, 0.02), (0.045, 0.06), (0.02, 0.085), (0, 0.09)], M['gold'], 16, (0, 0.55, 0.02))]
    p += [cyl(0.055, 0.045, 0.06, M['gold'], 18, (0, 0.63, 0.5), (math.pi / 2, 0, 0), 0.008), cyl(0.045, 0.045, 0.012, M['glow'], 18, (0, 0.63, 0.534), (math.pi / 2, 0, 0))]
    # 驾驶室：四根柱、窗、拱顶
    p += [box(0.4, 0.24, 0.3, M['red'], (0, 0.36, -0.26), r=0.012), *[box(0.035, 0.24, 0.035, M['red'], (sx * 0.18, 0.58, z), r=0.005, seg=1) for sx in (-1, 1) for z in (-0.39, -0.13)], box(0.36, 0.2, 0.01, M['glow'], (0, 0.57, -0.14), r=0), box(0.41, 0.022, 0.31, M['gold'], (0, 0.485, -0.26), r=0.004, seg=1)]
    roof = plate([(math.sin(a) * 0.27, math.cos(a) * 0.27) for a in [(-0.98 + 1.96 * i / 14) for i in range(15)]] + [(math.sin(a) * 0.245, math.cos(a) * 0.245) for a in [(0.98 - 1.96 * i / 14) for i in range(15)]], 0.42, M['black'], r=0.004, seg=1, pos=(0, 0.52, -0.26)); p.append(roof)
    for z, r in ((0.32, 0.075), (0.14, 0.105), (-0.1, 0.105), (-0.32, 0.105)):
        for s in (-1, 1): p += wheel(r, 0.035, M['red'], (s * 0.19, r + 0.03, z))
    for s in (-1, 1): p += [box(0.014, 0.024, 0.5, M['gold'], (s * 0.222, 0.115, -0.09), r=0.003, seg=1), cyl(0.045, 0.045, 0.16, M['black'], 14, (s * 0.2, 0.2, 0.36), (math.pi / 2, 0, 0), 0.006), tube([(s * 0.18, 0.47, -0.1), (s * 0.18, 0.47, 0.44)], 0.007, M['gold'], 5, 4)]
    for i in range(7): x = (i - 3) * 0.045; p.append(tube([(x, 0.2, 0.46), (x * 1.35, 0.05, 0.6 - abs(i - 3) * 0.035)], 0.009, M['gold'], 5, 4))
    p.append(tube([(-0.21, 0.05, 0.5), (0, 0.05, 0.605), (0.21, 0.05, 0.5)], 0.012, M['gold'], 5, 10)); out.append(join(p, 'loco'))
    # 煤水车
    p = chassis(0.56) + [box(0.38, 0.24, 0.52, M['red'], (0, 0.34, 0), r=0.02), box(0.4, 0.025, 0.54, M['gold'], (0, 0.465, 0), r=0.006, seg=1)]
    rr = random.Random(9)
    for i in range(38):
        bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=1, radius=rr.uniform(0.035, 0.06)); a, q = rr.random() * 6.28, math.sqrt(rr.random()); x, z = math.cos(a) * q * 0.15, math.sin(a) * q * 0.21; o = move(_o(bm, 'coal'), (x, 0.48 + 0.07 * (1 - q), z), (rr.random() * 3, rr.random() * 3, 0)); o.data.shade_flat(); p.append(o)
    for z in (-0.16, 0.16):
        for s in (-1, 1): p += wheel(0.08, 0.035, M['red'], (s * 0.19, 0.11, z))
    out.append(join(p, 'tender'))
    # 客车厢：亮着灯的窗
    p = chassis(0.74) + [box(0.38, 0.17, 0.68, M['green'], (0, 0.3, 0), r=0.015), box(0.385, 0.02, 0.69, M['gold'], (0, 0.39, 0), r=0.004, seg=1), box(0.33, 0.19, 0.62, M['glow'], (0, 0.49, 0), r=0), box(0.4, 0.03, 0.7, M['cream'], (0, 0.595, 0), r=0.008, seg=1)]
    for s in (-1, 1): p += [box(0.03, 0.2, 0.035, M['green'], (s * 0.175, 0.49, -0.325 + i * 0.13), r=0.004, seg=1) for i in range(6)]
    p += [box(0.11, 0.2, 0.03, M['green'], (x, 0.49, e * 0.325), r=0.004, seg=1) for x in (-0.13, 0.13) for e in (-1, 1)]
    p.append(plate([(math.sin(a) * 0.25, math.cos(a) * 0.14) for a in [(-1.5 + 3 * i / 16) for i in range(17)]], 0.76, M['navy'], r=0.006, seg=1, pos=(0, 0.6, 0)))
    for z in (-0.24, 0.24):
        for s in (-1, 1): p += wheel(0.08, 0.035, M['black'], (s * 0.19, 0.11, z))
    out.append(join(p, 'coach'))
    # 平板车：拉着礼物
    p = chassis(0.62) + [box(0.38, 0.05, 0.6, M['navy'], (0, 0.24, 0), r=0.01)]
    for s in (-1, 1): p += [box(0.025, 0.035, 0.6, M['navy'], (s * 0.18, y, 0), r=0.004, seg=1) for y in (0.31, 0.38)] + [box(0.03, 0.19, 0.03, M['gold'], (s * 0.182, 0.33, z), r=0.004, seg=1) for z in (-0.28, 0, 0.28)]
    for x, z, w, h, c, k in ((-0.06, 0.14, 0.2, 0.2, 'paperA', 'red'), (0.07, -0.1, 0.17, 0.26, 'red', 'gold'), (-0.09, -0.17, 0.14, 0.13, 'paperB', 'green')):
        p += [box(w, h, w, M[c], (x, 0.265 + h / 2, z), r=0.008), box(w + 0.006, h + 0.004, 0.03, M[k], (x, 0.267 + h / 2, z), r=0), box(0.03, h + 0.004, w + 0.006, M[k], (x, 0.267 + h / 2, z), r=0)] + [ribbon([(x, 0.27 + h, z), (x + s * 0.05, 0.31 + h, z + 0.01), (x + s * 0.075, 0.29 + h, z), (x, 0.272 + h, z)], 0.026, M[k], 12, 0.004) for s in (-1, 1)]
    for z in (-0.2, 0.2):
        for s in (-1, 1): p += wheel(0.08, 0.035, M['black'], (s * 0.19, 0.11, z))
    out.append(join(p, 'wagon')); return out


def bows():
    """两款蝴蝶结：带长飘带的缎面双圈、层层叠叠的花球结。宽约 1"""
    m = mat('ribbon', '#ffffff', 0.34); p = []
    for s in (-1, 1):
        for k, (L, H, z) in enumerate(((0.52, 0.27, 0.0), (0.36, 0.2, 0.05))):
            p.append(ribbon([(0, 0.07, z), (s * L * 0.45, 0.1 + H * 0.75, z + 0.02), (s * L * 0.9, 0.09 + H, z), (s * L * 1.06, 0.1 + H * 0.45, z), (s * L * 0.72, 0.06, z), (s * L * 0.3, 0.05, z), (0, 0.07, z)], 0.24, m, 34, 0.018, lambda t, s=s: (0.05 * s, 0.12, 1), lambda t: 0.42 + 0.7 * math.sin(math.pi * t) ** 0.6))
        o = ribbon([(0, 0.08, 0.06), (s * 0.14, 0.07, 0.24), (s * 0.27, 0.015, 0.42), (s * 0.36, 0.03, 0.56), (s * 0.47, 0.012, 0.72)], 0.2, m, 26, 0.016, (1, 0.05, -s * 0.55), lambda t: 0.5 + 0.55 * t); p.append(o)
    p.append(ball(0.1, m, (0, 0.1, 0.03), (0.85, 0.8, 1.1), 16)); A = slim(join(p, 'bowA'), 0.45); p = []
    for ring, (n, L, up) in enumerate(((8, 0.46, 0.1), (7, 0.36, 0.42), (5, 0.24, 0.75))):
        for i in range(n):
            a = i / n * math.tau + ring * 0.4; d = Vector((math.cos(a), 0, math.sin(a))); u = Vector((0, 1, 0)); D = d * math.cos(up) + u * math.sin(up); q = u * math.cos(up) - d * math.sin(up); b = Vector((0, 0.05 + ring * 0.05, 0)); side = d.cross(u)
            p.append(ribbon([b, b + D * L * 0.5 + q * L * 0.3, b + D * L * 0.95 + q * L * 0.26, b + D * L * 1.04 + q * L * 0.04, b + D * L * 0.6 - q * L * 0.05, b], 0.15, m, 18, 0.012, side, lambda t: 0.35 + 0.75 * math.sin(math.pi * t) ** 0.6))
    p.append(ball(0.075, m, (0, 0.27, 0), seg=14)); return [A, slim(join(p, 'bowB'), 0.4)]


def lantern():
    mat('iron', '#2a2422', 0.45, 0.7); mat('wax', '#f6ead2', 0.55); mat('gold', '#d8a840', 0.3, 0.85); M = MATS; p = []; I = M['iron']
    p += [box(0.56, 0.05, 0.56, I, (0, 0.045, 0), r=0.015), box(0.48, 0.05, 0.48, I, (0, 0.09, 0), r=0.015), box(0.52, 0.04, 0.52, I, (0, 0.92, 0), r=0.012)]
    p += [ball(0.035, I, (x * 0.23, 0.015, z * 0.23), seg=10) for x in (-1, 1) for z in (-1, 1)] + [cyl(0.02, 0.02, 0.82, I, 8, (x * 0.21, 0.5, z * 0.21)) for x in (-1, 1) for z in (-1, 1)]
    for i in range(4):
        a = i * math.pi / 2; T = lambda q: (q[0] * math.cos(a) + q[2] * math.sin(a), q[1], -q[0] * math.sin(a) + q[2] * math.cos(a))
        p.append(tube([T((math.cos(t) * 0.2, 0.7 + math.sin(t) * 0.19, 0.21)) for t in [k / 12 * math.pi for k in range(13)]], 0.011, I, 6, 20)); p.append(tube([T((0, 0.1, 0.212)), T((0, 0.89, 0.212))], 0.009, I, 6, 3)); p.append(tube([T((-0.2, 0.38, 0.212)), T((0.2, 0.38, 0.212))], 0.008, I, 6, 3))
    p.append(lathe([(0.36, 0), (0.33, 0.03), (0.2, 0.12), (0.12, 0.22), (0.1, 0.24), (0.1, 0.3), (0.13, 0.31), (0.08, 0.37), (0.02, 0.4), (0, 0.4)], I, 4, (0, 0.93, 0), (0, math.pi / 4, 0), 0.3)); p.append(tube([(math.cos(a) * 0.1, 1.41 + math.sin(a) * 0.1, 0) for a in [k / 20 * math.tau for k in range(20)]], 0.014, M['gold'], 6, closed=True))
    p.append(lathe([(0, 0), (0.1, 0), (0.1, 0.33), (0.085, 0.36), (0.05, 0.345), (0, 0.34)], M['wax'], 18, (0, 0.11, 0), wob=lambda a, y: 1 + 0.05 * math.sin(a * 5) * (y > 0.1))); p += [tube([(math.cos(a) * 0.098, 0.46, math.sin(a) * 0.098), (math.cos(a) * 0.108, 0.46 - L, math.sin(a) * 0.108)], lambda t: 0.012 + 0.008 * t, M['wax'], 6, 6) for a, L in ((0.4, 0.14), (1.7, 0.09), (2.6, 0.2), (4.2, 0.12), (5.3, 0.17))]
    p.append(cyl(0.006, 0.006, 0.06, I, 5, (0, 0.48, 0))); return join(p, 'lantern')


def carousel_parts():
    """八音盒旋转木马。底座和顶篷分两件：转的部分单独一件"""
    mat('red', '#b51e28', 0.3, 0.1); mat('cream', '#f3e6cc', 0.45); mat('gold', '#d8a840', 0.3, 0.85); mat('green', '#1f5a40', 0.35, 0.1); M = MATS
    p = [lathe([(0, 0), (0.62, 0), (0.64, 0.03), (0.6, 0.07), (0.6, 0.13), (0.63, 0.15), (0.63, 0.18), (0, 0.18)], M['red'], 48), lathe([(0.605, 0.085), (0.615, 0.085), (0.615, 0.12), (0.605, 0.12)], M['gold'], 48)] + [ball(0.022, M['gold'], (math.cos(a) * 0.615, 0.1, math.sin(a) * 0.615), seg=8) for a in [i / 24 * math.tau for i in range(24)]]
    base = join(p, 'carobase'); p = [lathe([(0, 0), (0.58, 0), (0.58, 0.02), (0, 0.02)], M['cream'], 40, (0, 0.18, 0)), lathe([(0.1, 0.2), (0.12, 0.24), (0.08, 0.3), (0.085, 0.8), (0.12, 0.88), (0.12, 0.95)], M['gold'], 20)]
    # 顶篷：红白相间的伞面，边上一圈波浪垂边
    n = 12; bm = {'red': bmesh.new(), 'cream': bmesh.new()}
    for i in range(n):
        b = bm['red' if i % 2 else 'cream']; pr = [(0.03, 1.5), (0.16, 1.37), (0.36, 1.2), (0.6, 1.08), (0.66, 1.05), (0.665, 0.97)]; G = []
        for j, (r, y) in enumerate(pr): G.append([b.verts.new((math.cos(a) * r, y - (0.055 * math.sin(math.pi * k / 6) if j == 5 else 0) + (0.018 * abs(math.sin(math.pi * k / 6)) - 0.018 if 0 < j < 4 else 0), math.sin(a) * r)) for k, a in enumerate([(i + k / 6) / n * math.tau for k in range(7)])])
        for A, B in zip(G, G[1:]):
            for k in range(6): b.faces.new((A[k], A[k + 1], B[k + 1], B[k]))
    for k, b in bm.items(): o = _o(b, k); p.append(mod(o, 'SOLIDIFY', thickness=0.012, offset=-1))
    p += [tube([(math.cos(a) * 0.668, 1.045, math.sin(a) * 0.668) for a in [k / 48 * math.tau for k in range(48)]], 0.012, M['gold'], 6, closed=True), lathe([(0, 0), (0.05, 0), (0.06, 0.03), (0.03, 0.06), (0.05, 0.1), (0.03, 0.15), (0.008, 0.18), (0, 0.24)], M['gold'], 16, (0, 1.48, 0))]
    top = join(p, 'carotop')
    # 小马：细节够看就好
    mat('hide', '#f6efe2', 0.35); mat('mane', '#c9963c', 0.5); H = M['hide'] if 'hide' in M else MATS['hide']; q = []
    q.append(skin([((-0.1, 0, 0), 0.052, (0.08, 0, 0), 0.05), ((0.08, 0, 0), 0.05, (0.15, 0.09, 0), 0.034), ((0.15, 0.09, 0), 0.034, (0.18, 0.15, 0), 0.03), ((0.18, 0.15, 0), 0.03, (0.25, 0.11, 0), 0.018)], H, 1))
    for s in (-1, 1): q += [tube([(0.08, -0.02, s * 0.028), (0.15, -0.07, s * 0.032), (0.12, -0.14, s * 0.032)], lambda t: 0.02 - 0.009 * t, H, 6, 8), tube([(-0.1, -0.02, s * 0.028), (-0.14, -0.09, s * 0.032), (-0.2, -0.13, s * 0.032)], lambda t: 0.024 - 0.012 * t, H, 6, 8)]
    q += [tube([(0.19, 0.19, 0), (0.12, 0.14, 0), (0.07, 0.06, 0)], 0.017, MATS['mane'], 6, 8), tube([(-0.14, 0.03, 0), (-0.2, 0.02, 0), (-0.22, -0.07, 0)], lambda t: 0.018 * (1 - t) + 0.005, MATS['mane'], 6, 8), ball(0.057, M['red'], (0, 0.018, 0), (0.95, 0.85, 1.02), 12), cyl(0.009, 0.009, 0.86, M['gold'], 8, (0, 0.05, 0))]
    return [base, top, join(q, 'pony')]


if __name__ == '__main__':
    reset(); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/chalet.glb'; objs = []
    f = fireplace(); bake_ao([f], 0.5, 48); objs.append(f)
    h = horse(); bake_ao([h], 0.45, 48); objs.append(h)
    t = train_parts(); bake_ao(t, 0.12, 48, k=0.62); objs += t
    b = bows(); bake_ao(b, 0.2, 48); objs += b
    l = lantern(); bake_ao([l], 0.25, 48); objs.append(l)
    c = carousel_parts(); bake_ao(c, 0.2, 48, ground=False); objs += c
    export(out, objs)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath='/tmp/chalet.blend')
