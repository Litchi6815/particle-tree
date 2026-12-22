"""端午：龙舟（龙头、龙鳞、龙尾）、坐在舱里划桨的人、鼓手、舵手、大鼓、粽子。
船头朝 +x，y=0 是水线。用法：python3 tools/blender/duanwu.py /tmp/duanwu.glb [--save]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj

TAU = math.tau; V = Vector; H = 4.7
mixl = lambda a, b, k: tuple(a[i] + (b[i] - a[i]) * max(0, min(1, k)) for i in range(3))
wid = lambda t: 0.6 * (1 - abs(t) ** 2.7) + 0.075
top = lambda t: 0.44 + 0.62 * abs(t) ** 3.2          # 船舷上沿
bot = lambda t: -0.3 + 0.66 * abs(t) ** 3.0


def sect(t, a, k=1.0):
    """船身截面：a 从左舷 0 到右舷 1"""
    u = a * 2 - 1; w = wid(t) * k; y0, y1 = bot(t) + (1 - k) * 0.7, top(t); s = abs(u) ** 2.1
    return V((t * H, y0 + (y1 - y0) * s, math.copysign(w * abs(math.sin(u * math.pi / 2)) ** 0.75, u) * (0.9 + 0.1 * s)))


def hull():
    red, gold, wood_ = mat('hull', '#ffffff', 0.32), mat('trim', '#ffffff', 0.35, 0.25), mat('plank', '#a8733f', 0.6); N, M = 64, 22; parts = []
    for inner in (0, 1):
        bm = bmesh.new(); g = [[bm.verts.new(sect(i / N * 2 - 1, j / M, 0.9 if inner else 1)) for j in range(M + 1)] for i in range(N + 1)]
        for i in range(N):
            for j in range(M): f = (g[i][j], g[i][j + 1], g[i + 1][j + 1], g[i + 1][j]); bm.faces.new(f if inner else f[::-1])
        o = _obj(bm, wood_ if inner else red)
        if not inner: A, B, C_ = lin('#7a1c16'), lin('#ffffff'), lin('#d9d2c4'); tint(o, lambda c: mixl(A, B, (c.y - bot(c.x / H) - 0.1) / 0.3) if c.y > 0.02 else mixl(A, B, 0.0))
        parts.append(o)
    for s in (0, 1): parts.append(tube([sect(i / 40 * 2 - 1, s) + V((0, 0.015, 0)) for i in range(41)], 0.042, gold, 8, 70))
    for s in (0.13, 0.87): parts.append(tube([sect(i / 40 * 1.9 - 0.95, s) * 1.0 + V((0, 0, (0.015 if s > 0.5 else -0.015))) for i in range(41)], 0.016, gold, 6, 60))
    # 鳞片：两排半圆片贴在船身外侧
    sc = mat('scale', '#ffffff', 0.35, 0.15)
    for row in range(3):
        for i in range(46):
            t = (i + (row % 2) * 0.5) / 46 * 1.72 - 0.86
            for s in (-1, 1):
                a = 0.5 + s * (0.455 - row * 0.034); p = sect(t, a); q = sect(t, a - s * 0.03); dn = (q - p).normalized(); fx = V((1, 0, 0)); n = fx.cross(dn) * -s; n = n if n.z * s > 0 else -n; bm = bmesh.new(); r = 0.078
                vs = [bm.verts.new(p + fx * math.cos(b) * r + dn * math.sin(b) * r * 1.25 + n * (0.012 + 0.018 * math.sin(b))) for b in [k / 6 * math.pi for k in range(7)]]; bm.faces.new(vs); o = _obj(bm, sc); y0 = p.y; tint(o, lambda c, y0=y0: mixl(lin('#ffffff'), lin('#e8b24a'), (y0 - c.y) / 0.1)); parts.append(o)
    for i in range(7): t = -0.62 + i * 0.2; parts.append(box(0.2, 0.045, wid(t) * 1.75, wood_, (t * H + 0.02, 0.26, 0), r=0.012))
    parts.append(box(H * 1.5, 0.03, 0.5, wood_, (0, -0.1, 0), r=0.01))
    return join(parts, 'boat')


def dragon():
    """龙头：昂起的脖子、张开的嘴、鹿角、火焰鬃、龙须、龙珠；另有卷起的龙尾"""
    red, gold, ivory, ink, tong, jade = mat('hull'), mat('trim'), mat('ivory', '#fff6e2', 0.4), mat('ink', '#15100e', 0.2), mat('tongue', '#d8404a', 0.4), mat('mane', '#2f9a72', 0.5); p = []
    nk = spline([(3.9, 0.75, 0), (4.55, 1.05, 0), (4.85, 1.7, 0), (4.95, 2.35, 0), (5.3, 2.8, 0)], 40); o = tube(nk, lambda t: 0.36 - 0.13 * t, red, 18, 46, flat=0.82); W_ = lin('#ffffff'); D = lin('#e8a8a0'); tint(o, lambda c: mixl(W_, D, 0.5 + 0.5 * math.sin(c.y * 16 + abs(c.z) * 9))); p.append(o)
    for i in range(2, 38, 2):      # 肚皮上的横纹甲
        t = i / 39; q = nk[i]; d = (nk[i + 1] - nk[i - 1]).normalized(); f = V((d.y, -d.x, 0)); r = (0.36 - 0.13 * t); p.append(tube([q + f * r * 0.62 + V((0, 0, -r * 0.62)), q + f * r * 1.02, q + f * r * 0.62 + V((0, 0, r * 0.62))], 0.035, gold, 6, 9))
    for i in range(3, 37, 3):      # 颈侧鳞片
        t = i / 39; q = nk[i]; d = (nk[i + 1] - nk[i - 1]).normalized(); b = V((-d.y, d.x, 0)); r = (0.36 - 0.13 * t)
        for s in (-1, 1):
            for e in (0.1, 0.75): c = q + b * r * e * 0.75 + V((0, 0, s * r * 0.86 * math.sqrt(max(0.1, 1 - (e * 0.8) ** 2)))); p.append(ball(0.075, gold, c, (0.35 if e > 0.5 else 1, 1.0, 0.35), 8))
    # 头：几块融在一起，再修出眼窝和嘴
    bm = bmesh.new()
    for x, y, z, sx, sy, sz in ((5.42, 2.92, 0, 0.42, 0.33, 0.33), (5.72, 2.96, 0, 0.34, 0.24, 0.27), (6.02, 2.95, 0, 0.3, 0.17, 0.23), (6.24, 2.99, 0, 0.16, 0.15, 0.22), (5.62, 3.16, 0.2, 0.2, 0.11, 0.12), (5.62, 3.16, -0.2, 0.2, 0.11, 0.12), (5.5, 2.72, 0.24, 0.2, 0.2, 0.14), (5.5, 2.72, -0.24, 0.2, 0.2, 0.14), (6.3, 3.06, 0.11, 0.09, 0.08, 0.09), (6.3, 3.06, -0.11, 0.09, 0.08, 0.09), (5.95, 2.79, 0.17, 0.3, 0.07, 0.07), (5.95, 2.79, -0.17, 0.3, 0.07, 0.07)):
        g = bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1); bmesh.ops.scale(bm, vec=(sx, sy, sz), verts=g['verts']); bmesh.ops.translate(bm, vec=(x, y, z), verts=g['verts'])
    o = _obj(bm, red); mod(o, 'REMESH', mode='VOXEL', voxel_size=0.035, use_smooth_shade=True); mod(o, 'SMOOTH', factor=0.5, iterations=4); tint(o, lambda c: mixl(lin('#c8584e'), W_, (c.y - 2.7) / 0.35)); p.append(o)
    bm = bmesh.new()
    for x, y, sx, sy, sz in ((5.45, 2.56, 0.24, 0.13, 0.2), (5.72, 2.45, 0.28, 0.085, 0.17), (5.98, 2.42, 0.2, 0.08, 0.14)): g = bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1); bmesh.ops.scale(bm, vec=(sx, sy, sz), verts=g['verts']); bmesh.ops.translate(bm, vec=(x, y, 0), verts=g['verts'])
    o = _obj(bm, gold); mod(o, 'REMESH', mode='VOXEL', voxel_size=0.035, use_smooth_shade=True); mod(o, 'SMOOTH', factor=0.5, iterations=3); p.append(o)
    p += [tube([(5.5, 2.6, 0), (5.85, 2.56, 0), (6.15, 2.62, 0), (6.3, 2.75, 0)], lambda t: 0.075 * (1 - 0.8 * t), tong, 8, 14, flat=1.0), ball(0.12, mat('pearl', '#ffe9a8', 0.12, 0.3), (5.83, 2.66, 0), seg=16)]
    for s in (-1, 1):
        for i in range(6): x = 5.68 + i * 0.1; p += [lathe([(0.026, 0), (0.018, -0.05), (0, -0.1 if i < 5 else -0.17)], ivory, 7, (x, 2.79, s * (0.21 - 0.012 * i))), lathe([(0.02, 0), (0.012, 0.045), (0, 0.08)], ivory, 7, (x - 0.02, 2.5, s * (0.14 - 0.012 * i)))]
        p += [ball(0.105, ivory, (5.76, 3.1, s * 0.215), seg=18), ball(0.055, ink, (5.82, 3.115, s * 0.285), seg=12), ball(0.018, ivory, (5.85, 3.145, s * 0.33), seg=8), ball(0.035, ink, (6.41, 3.07, s * 0.1), (0.5, 0.7, 0.8), 10)]
        p.append(tube([(5.98, 3.12, s * 0.2), (5.82, 3.26, s * 0.27), (5.6, 3.3, s * 0.3), (5.38, 3.42, s * 0.38)], lambda t: 0.05 * math.sin(math.pi * (0.15 + 0.8 * t)) + 0.008, gold, 8, 16))
        # 鹿角
        h = [(5.42, 3.18, s * 0.17), (5.2, 3.5, s * 0.25), (4.92, 3.72, s * 0.3), (4.72, 4.02, s * 0.3)]; p += [tube(h, lambda t: 0.055 * (1 - 0.7 * t) + 0.004, ivory, 8, 18), tube([(5.2, 3.5, s * 0.25), (5.18, 3.72, s * 0.32), (5.08, 3.88, s * 0.36)], lambda t: 0.036 * (1 - 0.75 * t) + 0.003, ivory, 7, 8), tube([(4.95, 3.7, s * 0.3), (4.78, 3.72, s * 0.38), (4.6, 3.8, s * 0.42)], lambda t: 0.03 * (1 - 0.75 * t) + 0.003, ivory, 7, 8)]
        # 龙须
        p.append(tube([(6.32, 2.96, s * 0.2), (6.58, 2.86, s * 0.42), (6.5, 2.55, s * 0.6), (6.72, 2.3, s * 0.72), (6.95, 2.36, s * 0.74)], lambda t: 0.024 * (1 - 0.85 * t) + 0.003, gold, 6, 30))
        # 耳朵、腮鬃：一片片向后飘的火焰
        for i in range(7):
            a = -0.9 + i * 0.3; b = V((5.3 - 0.03 * i, 2.62 + i * 0.09, s * 0.25)); L = 0.42 + 0.12 * math.sin(i * 2.1); q = plate([(0, -0.075), (L * 0.45, -0.1), (L, 0.05), (L * 0.55, 0.05), (0, 0.075)], 0.03, jade, 0.01, 1); tint(q, lambda c, L=L: mixl(lin('#d8efe0'), lin('#f4e39a'), c.x / L)); move(q, (0, 0, 0), (0, 0, 0)); q.data.transform(Matrix.Translation(b) @ Matrix.Rotation(-s * 0.45, 4, 'Y') @ Matrix.Rotation(math.pi - a, 4, 'Z')); p.append(q)
        for i in range(5): q = tube([(5.45 - i * 0.05, 2.5, s * 0.12), (5.42 - i * 0.07, 2.28, s * 0.16), (5.5 - i * 0.09, 2.1, s * 0.13)], lambda t: 0.028 * (1 - 0.85 * t) + 0.003, jade, 6, 10); p.append(q)
    for i in range(11):      # 背鬃
        t = i / 10; k = 38 - int(t * 33); q = nk[k]; d = (nk[k + 1] - nk[k - 1]).normalized(); b = V((-d.y, d.x, 0)); r = (0.36 - 0.13 * k / 39); L = 0.42 - 0.12 * t; o = plate([(-0.1, 0), (0.1, 0), (0.02, L * 0.5), (-0.13, L), (-0.12, L * 0.45)], 0.05 + (i % 3) * 0.01, jade, 0.015, 1); tint(o, lambda c, L=L: mixl(lin('#cfe8da'), lin('#f4e39a'), c.y / L)); o.data.transform(Matrix.Translation(q + b * r * 0.85) @ Matrix.Rotation(math.atan2(-b.x, b.y), 4, 'Z')); p.append(o)
    # 龙尾
    tl = [(-3.9, 0.8, 0), (-4.6, 1.2, 0), (-4.85, 1.85, 0), (-4.6, 2.45, 0), (-4.95, 3.0, 0)]; o = tube(tl, lambda t: 0.3 * (1 - 0.72 * t), red, 14, 40, flat=0.8); tint(o, lambda c: mixl(W_, D, 0.5 + 0.5 * math.sin(c.y * 16))); p.append(o); T = spline(tl, 40)
    for i in range(6, 38, 4): d = (T[i + 1] - T[i - 1]).normalized(); b = V((-d.y, d.x, 0)); r = 0.3 * (1 - 0.72 * i / 39); o = plate([(-0.09, 0), (0.09, 0), (0.0, 0.26), (-0.1, 0.24)], 0.045 + (i // 4 % 2) * 0.01, jade, 0.012, 1); tint(o, lambda c: mixl(lin('#cfe8da'), lin('#f4e39a'), c.y / 0.26)); o.data.transform(Matrix.Translation(T[i] + b * r * 0.85) @ Matrix.Rotation(math.atan2(-b.x, b.y), 4, 'Z')); p.append(o)
    for i in range(7): a = 0.2 + i * 0.36; L = 0.75 - 0.05 * abs(i - 3); o = plate([(0, -0.05), (L * 0.5, -0.1), (L, 0.02), (L * 0.55, 0.08), (0, 0.05)], 0.035 + (i % 3) * 0.01, jade, 0.01, 1); tint(o, lambda c, L=L: mixl(lin('#cfe8da'), lin('#f4e39a'), c.x / L)); o.data.transform(Matrix.Translation(T[39] - V((0, 0.04, 0))) @ Matrix.Rotation(a + 0.5, 4, 'Z')); p.append(o)
    return join(p, 'dragon')


def person(p, paddle=None, sit=True, hat=False):
    """一个人：胯部是原点，面朝 +x"""
    sk, vest, pant, hair, band, ink = mat('skin', '#e0a883', 0.55), mat('vest', '#ffffff', 0.7), mat('pants', '#2a2f3a', 0.8), mat('hair', '#1d1815', 0.5), mat('band', '#ffffff', 0.6), mat('ink'); q = []
    b = lathe([(0.0, -0.09), (0.12, -0.08), (0.145, 0.0), (0.135, 0.12), (0.155, 0.28), (0.15, 0.36), (0.09, 0.43), (0.045, 0.455), (0.0, 0.46)], vest, 22, smooth_angle=3)
    for v in b.data.vertices: v.co.x *= 0.78; v.co.z *= 1.14; v.co.x += v.co.y * 0.16
    q.append(b); q.append(lathe([(0.143, -0.02), (0.15, 0.015), (0.146, 0.05)], band, 22)); move(q[-1], (0.003, 0, 0), scale=(0.8, 1, 1.16))
    q.append(tube([(0.07, 0.42, 0), (0.09, 0.52, 0)], 0.047, sk, 10, 5)); hx = V((0.115, 0.6, 0)); q.append(ball(0.105, sk, hx, (0.95, 1.12, 0.92), 20)); hr = ball(0.113, hair, hx + V((-0.014, 0.016, 0)), (0.98, 1.1, 0.98), 20)
    for v in hr.data.vertices:
        if v.co.x > hx.x + 0.035 and v.co.y < hx.y + 0.062: v.co.x = hx.x + 0.02
    q.append(hr); q.append(tube([hx + V((math.cos(a) * 0.112 - 0.004, 0.047 + 0.012 * math.cos(a), math.sin(a) * 0.109)) for a in [i / 24 * TAU for i in range(24)]], 0.013, band, 6, closed=True)); q.append(ribbon([hx + V((-0.115, 0.04, 0)), hx + V((-0.2, 0.0, 0.03)), hx + V((-0.27, -0.06, 0.0))], 0.03, band, 8, 0.006, (0, 1, 0)))
    for s in (-1, 1):
        q += [ball(0.012, ink, hx + V((0.094, 0.012, s * 0.036)), (0.6, 1.2, 1), 8), tube([hx + V((0.09, 0.042, s * 0.02)), hx + V((0.092, 0.047, s * 0.04)), hx + V((0.08, 0.04, s * 0.06))], 0.0045, ink, 5, 6), ball(0.022, sk, hx + V((0.0, -0.005, s * 0.1)), (0.6, 1, 0.5), 8)]
        if sit: q.append(tube([(0.0, -0.03, s * 0.08), (0.2, 0.0, s * 0.1), (0.38, -0.02, s * 0.1), (0.42, -0.22, s * 0.1)], lambda t: 0.078 - 0.02 * t, pant, 10, 14))
        else: q += [tube([(0.0, -0.02, s * 0.07), (0.03, -0.3, s * 0.09), (-0.0, -0.62, s * 0.1)], lambda t: 0.085 - 0.028 * t, pant, 10, 12), ball(0.06, hair, (0.035, -0.66, s * 0.1), (1.5, 0.7, 0.9), 10)]
    q.append(ball(0.014, sk, hx + V((0.106, -0.012, 0)), (0.8, 1.2, 0.8), 8)); q.append(tube([hx + V((0.09, -0.045, -0.028)), hx + V((0.097, -0.053, 0)), hx + V((0.09, -0.045, 0.028))], 0.0045, mat('lip', '#a8443c', 0.5), 5, 8))
    def arm(sh, el, ha):
        q.append(tube([sh, V(sh).lerp(V(el), 0.5), el], lambda t: 0.055 - 0.012 * t, sk, 10, 8)); q.append(tube([el, V(el).lerp(V(ha), 0.5), ha], lambda t: 0.043 - 0.012 * t, sk, 10, 8)); q.append(ball(0.04, sk, ha, seg=10)); q.append(ball(0.066, vest, V(sh) + V((0, 0.005, 0)), seg=12)); q.append(ball(0.043, sk, el, seg=8))
    p.append(q); return q, arm


def rower():
    ps = []; q, arm = person(ps); wd, tr = mat('oar', '#c8945a', 0.5), mat('trim'); a, b = V((0.36, 0.66, 0.16)), V((0.5, -0.42, 0.56)); d = (b - a).normalized(); arm((0.06, 0.37, -0.17), (0.2, 0.42, -0.1), a + d * 0.05); arm((0.06, 0.37, 0.17), (0.24, 0.24, 0.32), a + d * 0.62)
    q.append(tube([a - d * 0.02, a.lerp(b, 0.5), b], 0.017, wd, 7, 6)); s = V((0, 0, 1)).cross(d).normalized(); q.append(tube([a - s * 0.06, a + s * 0.06], 0.02, wd, 7, 3)); bl = plate([(-0.035, 0), (-0.085, -0.1), (-0.095, -0.34), (-0.06, -0.42), (0.06, -0.42), (0.095, -0.34), (0.085, -0.1), (0.035, 0)], 0.022, tr, 0.008, 1); bl.data.transform(Matrix.Translation(b) @ Matrix((s, -d, s.cross(-d))).transposed().to_4x4()); q.append(bl); return join(q, 'rower')


def drummer():
    ps = []; q, arm = person(ps); wd = mat('oar'); 
    for s, h in ((-1, V((0.42, 0.36, -0.16))), (1, V((0.34, 0.66, 0.24)))): arm((0.06, 0.37, s * 0.17), (0.2, 0.26 if s < 0 else 0.42, s * 0.28), h); q.append(tube([h - V((0.05, 0.05, 0)), h + V((0.24, 0.02 if s < 0 else 0.16, -s * 0.07))], 0.014, wd, 6, 4))
    return join(q, 'drummer')


def steer():
    ps = []; q, arm = person(ps, sit=False); wd, tr = mat('oar'), mat('trim'); a, b = V((0.3, 0.42, 0.1)), V((-1.7, -1.05, 0.62)); d = (b - a).normalized(); arm((0.06, 0.37, -0.17), (0.2, 0.2, -0.12), a + d * 0.05); arm((0.06, 0.37, 0.17), (0.02, 0.14, 0.32), a + d * 0.34)
    q.append(tube([a, a.lerp(b, 0.5), b], 0.022, wd, 7, 6)); s = V((0, 0, 1)).cross(d).normalized(); bl = plate([(-0.04, 0), (-0.1, -0.12), (-0.1, -0.5), (0.1, -0.5), (0.1, -0.12), (0.04, 0)], 0.026, tr, 0.008, 1); bl.data.transform(Matrix.Translation(b) @ Matrix((s, -d, s.cross(-d))).transposed().to_4x4()); q.append(bl); return join(q, 'steer')


def drum(name='drum', r=0.3, h=0.42, seg=28):
    R_, G, S_, W_ = mat('drumred', '#a81a18', 0.3), mat('gold', '#d9a840', 0.35, 0.6), mat('hide', '#efe0c2', 0.7), mat('plank'); q = [lathe([(r * 0.86 + r * 0.2 * math.sin(i / 14 * math.pi), i / 14 * h) for i in range(15)], R_, seg)]
    for y in (0, h): q += [lathe([(r * 0.87, y - 0.012), (r * 0.9, y), (r * 0.87, y + 0.012)], G, seg), lathe([(0, y + (0.016 if y else -0.016)), (r * 0.5, y + (0.015 if y else -0.015)), (r * 0.84, y + (0.01 if y else -0.01)), (r * 0.86, y)], S_, seg)]
    for y in (0.05, h - 0.05):
        for i in range(24): a = i / 24 * TAU; q.append(ball(r * 0.04, G, (math.cos(a) * r * 0.93, y, math.sin(a) * r * 0.93), seg=6))
    return join(q, name)


def zongzi():
    """粽子：四角圆润，粽叶一层层斜着包，扎五彩线；另做一个剥开的，露出糯米和红枣"""
    out = []; lf, rice, jj = mat('zleaf', '#ffffff', 0.55), mat('rice', '#fbf3df', 0.45), mat('jujube', '#8a2418', 0.3); cs = [V((0, 0.62, 0.02)), V((-0.42, 0, -0.26)), V((0.42, 0, -0.26)), V((0, 0, 0.5))]
    def body(m, k=1.0):
        bm = bmesh.new(); vs = [bm.verts.new(c * k) for c in cs]
        for f in ((0, 1, 2), (0, 2, 3), (0, 3, 1), (1, 3, 2)): bm.faces.new([vs[i] for i in f])
        o = _obj(bm, m); mod(o, 'BEVEL', width=0.085, segments=4, limit_method='ANGLE'); mod(o, 'SUBSURF', levels=2, render_levels=2, subdivision_type='SIMPLE'); mod(o, 'SMOOTH', factor=0.5, iterations=3); return o
    o = body(lf); N = [v.normal.copy() for v in o.data.vertices]
    for v, n in zip(o.data.vertices, N): a = v.co.dot(V((0.55, 0.8, 0.2))) * 26; v.co += n * (0.006 * math.sin(a) + 0.02 * max(0, 1 - abs((v.co.dot(V((0.8, -0.35, 0.5))) * 3.1) % 1 - 0.5) * 9))
    tint(o, lambda c: mixl(lin('#4a6a30'), lin('#93a856'), 0.5 + 0.35 * math.sin(c.dot(V((0.55, 0.8, 0.2))) * 26) + 0.5 * noise.noise(c * 4))); q = [o]
    from mathutils.bvhtree import BVHTree
    bvh = BVHTree.FromPolygons([v.co for v in o.data.vertices], [p.vertices for p in o.data.polygons])
    for (n, d), c in zip(((V((0, 1, 0.1)), 0.2), (V((0.1, 1, -0.08)), 0.27), (V((0.75, 0.5, 0.2)), 0.12), (V((-0.75, 0.5, 0.2)), 0.12)), ('#d8323a', '#f0c23a', '#2f7ac0', '#ffffff')):
        n = n.normalized(); ce = V((0, 0.2, 0)); ce += n * (d - ce.dot(n)); u = n.orthogonal().normalized(); w = n.cross(u); ring = []
        for i in range(40): a = i / 40 * TAU; r = u * math.cos(a) + w * math.sin(a); h = bvh.ray_cast(ce + r * 2, -r)[0]; ring.append((h if h else ce) + r * 0.008)
        q.append(tube(ring, 0.014, mat('silk' + c[1:], c, 0.6), 6, closed=True))
    for s in (-1, 1): q.append(tube([(0, 0.26, 0.24), (s * 0.12, 0.36, 0.32), (s * 0.18, 0.28, 0.36), (s * 0.05, 0.25, 0.27)], 0.011, mat('silkd8323a'), 6, 14))
    out.append(join(q, 'zongzi')); q = [body(rice, 0.86)]; rough(q[0], 0.02, 9); R = random.Random(4)
    for i in range(3): q.append(ball(0.07, jj, V((-0.06 + i * 0.09, 0.3 - i * 0.05, 0.17 + i * 0.03)), (1.3, 0.8, 0.7), 12))
    for a, L in ((0.3, 0.75), (2.2, 0.8), (3.6, 0.7), (5.1, 0.78)): b = V((math.cos(a), 0, math.sin(a))); o = ribbon([b * 0.1 + V((0, -0.01, 0)), b * L * 0.55 + V((0, 0.02, 0)), b * L + V((0, 0.1, 0))], 0.34, lf, 14, 0.008, V((-b.z, 0, b.x)), lambda t: math.sin(math.pi * min(1, 0.25 + 0.75 * t)) ** 0.8 + 0.02); tint(o, lambda c: mixl(lin('#5f7f3a'), lin('#a3b562'), 0.5 + noise.noise(c * 8))); q.append(o)
    out.append(join(q, 'zongziopen')); return out


if __name__ == '__main__':
    reset(); random.seed(1); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/duanwu.glb'; objs = []
    b, d = hull(), dragon(); bake_ao([b], 0.5, 32, ground=False, k=0.75); bake_ao([d], 0.3, 32, ground=False, k=0.8); objs += [b, d]
    for o, r in ((rower(), 0.7), (drummer(), 0.7), (steer(), 0.7), (drum(), 1), (drum('bigdrum', 1.0, 1.15, 48), 1), *[(z, 0.7) for z in zongzi()]): bake_ao([o], 0.25, 32, ground=False, k=0.7); objs.append(slim(o, r) if r < 1 else o)
    export(out, objs)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath='/tmp/duanwu.blend')
