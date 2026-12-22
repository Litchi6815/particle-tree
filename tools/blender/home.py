"""小屋里的大件家具：扶手椅、沙发、猫和猫窝、钢琴、书柜、脚凳、小熊、抱枕。
用法：python3 tools/blender/home.py /tmp/home.glb [--save]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj

TAU = math.tau


def pad(w, h, d, m, r=0.12, puff=0.05, n=14, tuft=None, pos=(0, 0, 0), rot=(0, 0, 0)):
    """软垫：圆角方块，每个面往外鼓一点。tuft=(横数, 纵数, 深) 在正面和背面以外的 +z 面拉出菱形扣"""
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.subdivide_edges(bm, edges=bm.edges, cuts=n, use_grid_fill=True)
    H = Vector((w / 2, h / 2, d / 2)); inn = Vector([max(0.0, q - r) for q in H])
    for v in bm.verts:
        u = v.co * 2; p = Vector([u[i] * H[i] for i in range(3)]); c = Vector([max(-inn[i], min(inn[i], p[i])) for i in range(3)]); k = p - c
        if k.length > 1e-6 and sum(abs(x) > 1e-5 for x in k) > 0: p = c + k.normalized() * r
        q = Vector([p[i] + (1 if u[i] > 0 else -1) * puff * max(0, 1 - u[(i + 1) % 3] ** 4) * max(0, 1 - u[(i + 2) % 3] ** 4) * (1 if abs(u[i]) > 0.999 else 0) for i in range(3)])
        if tuft and u.z > 0.999:
            nx, ny, dep = tuft; a = (p.x / w + 0.5) * nx; b = (p.y / h + 0.5) * ny; edge = min(1, (1 - abs(u.x)) * 6) * min(1, (1 - abs(u.y)) * 6)
            s, t = a + b, a - b; ds, dt = abs(s - round(s)), abs(t - round(t))                         # 到两组斜缝的距离
            q.z -= edge * dep * (0.55 * math.exp(-(min(ds, dt) / 0.12) ** 2) + 0.7 * math.exp(-(ds * ds + dt * dt) / 0.03))
        v.co = q
    return move(_obj(bm, m), pos, rot)


def buttons(w, h, z, nx, ny, m, pos, rot, r=0.026):
    out = []
    for i in range(0, 2 * nx + 1):
        for j in range(0, 2 * ny + 1):
            if (i + j) % 2: continue
            a, b = i / 2, j / 2
            if 0.3 < a < nx - 0.3 and 0.3 < b < ny - 0.3: out.append(move(ball(r, m, ((a / nx - 0.5) * w, (b / ny - 0.5) * h, z), (1, 1, 0.55), 10), pos, rot))
    return out


def leg(x, z, h, m, g):
    return [lathe([(0.0, 0.035), (0.045, 0.035), (0.052, 0.06), (0.04, h * 0.4), (0.07, h * 0.72), (0.05, h * 0.8), (0.085, h * 0.92), (0.085, h), (0, h)], m, 20, (x, 0, z)), cyl(0.05, 0.04, 0.045, g, 20, (x, 0.022, z), bev=0.012)]


def armchair():
    C, W, G = mat('cloth', '#ffffff', 0.9), mat('dark', '#3a2015', 0.4), mat('gold', '#d8a840', 0.3, 0.85); p = []
    p += [pad(2.2, 0.55, 1.95, C, 0.12, 0.02, 12, None, (0, 0.62, -0.12)), pad(1.52, 0.42, 1.72, C, 0.16, 0.08, 16, None, (0, 1.1, 0.1))]
    B, R = (0, 2.0, -0.92), (-0.17, 0, 0); p.append(pad(1.72, 2.25, 0.5, C, 0.2, 0.06, 38, (4, 5, 0.085), B, R)); p += buttons(1.72, 2.25, 0.235, 4, 5, C, B, R)
    for s in (-1, 1):
        p.append(pad(0.42, 0.95, 1.85, C, 0.14, 0.03, 12, None, (s * 0.98, 0.98, -0.06)))
        p.append(lathe([(0, -0.96), (0.08, -0.96), (0.17, -0.96), (0.215, -0.93), (0.225, -0.85), (0.215, 0.0), (0.23, 0.86), (0.225, 0.95), (0.19, 0.98), (0.14, 0.983), (0.08, 0.985), (0, 0.985)], C, 32, (s * 1.05, 1.5, -0.02), (math.pi / 2, 0, 0)))      # 扶手的圆卷
        p.append(cyl(0.05, 0.05, 0.02, G, 20, (s * 1.05, 1.5, 0.965), (math.pi / 2, 0, 0), 0.008))
        for i in range(18): a = i / 18 * TAU; p.append(ball(0.0165, G, (s * 1.05 + math.cos(a) * 0.175, 1.5 + math.sin(a) * 0.175, 0.962), seg=7))
        # 两侧护翼
        w = plate([(-0.98, 1.5), (0.02, 1.52), (0.02, 1.75), (-0.14, 2.1), (-0.2, 2.55), (-0.32, 2.9), (-0.62, 3.06), (-1.2, 3.02), (-1.3, 2.4)], 0.2, C, 0.09, 4); o = move(w, rot=(0, -math.pi / 2, 0)); p.append(move(o, (s * 0.92, 0, 0.0 ), (0, 0, 0)))
    for i in range(34): p.append(ball(0.0165, G, (-1.0 + i * 2.0 / 33, 0.4, 0.862), seg=7))
    p.append(tube([(-0.72, 1.25, 0.95), (0, 1.27, 0.985), (0.72, 1.25, 0.95)], 0.022, C, 8, 20)); p.append(tube([(-0.72, 0.95, 0.95), (0, 0.95, 0.985), (0.72, 0.95, 0.95)], 0.022, C, 8, 20))
    for x, z in ((-0.95, 0.72), (0.95, 0.72), (-0.9, -0.95), (0.9, -0.95)): p += leg(x, z, 0.38, W, G)
    return join(p, 'armchair')


def sofa():
    C, W, G = mat('cloth', '#ffffff', 0.9), mat('dark', '#3a2015', 0.4), mat('gold', '#d8a840', 0.3, 0.85); p = [pad(5.2, 0.52, 2.1, C, 0.12, 0.02, 12, None, (0, 0.6, -0.02))]
    for i in (-1, 0, 1):
        p.append(pad(1.56, 0.5, 1.66, C, 0.17, 0.07, 14, None, (i * 1.56, 1.17, 0.36)))
        for y in (0.98, 1.36): p.append(tube([(i * 1.56 - 0.66, y, 1.16), (i * 1.56, y, 1.225), (i * 1.56 + 0.66, y, 1.16)], 0.018, C, 7, 16))
        p.append(pad(1.54, 1.22, 0.46, C, 0.2, 0.08, 16, None, (i * 1.56, 2.02, -0.4), (-0.26, 0, 0)))
    p.append(pad(5.0, 1.75, 0.42, C, 0.18, 0.02, 14, None, (0, 1.78, -0.86), (-0.16, 0, 0)))
    for s in (-1, 1):
        p.append(pad(0.44, 1.2, 2.1, C, 0.16, 0.03, 12, None, (s * 2.52, 1.02, -0.02)))
        p.append(lathe([(0, -1.05), (0.2, -1.05), (0.25, -1.02), (0.262, -0.94), (0.25, 0.0), (0.265, 0.96), (0.26, 1.06), (0.22, 1.09), (0.18, 1.092), (0.12, 1.094), (0.06, 1.095), (0, 1.095)], C, 32, (s * 2.56, 1.66, 0.0), (math.pi / 2, 0, 0)))
        p.append(tube([(s * 2.56 + math.cos(a) * 0.215, 1.66 + math.sin(a) * 0.215, 1.09) for a in [k / 36 * TAU for k in range(36)]], 0.017, C, 7, closed=True)); p.append(ball(0.04, C, (s * 2.56, 1.66, 1.1), (1, 1, 0.5), 12))
    for x in (-2.35, 0, 2.35):
        for z in (0.85, -0.9): p += leg(x, z, 0.36, W, G)
    return join(p, 'sofa')


def fur(o, col, seed=0, amp=0.012):
    """细细的毛流：表面起伏 + 深浅"""
    rough(o, amp, 9, seed); return tint(o, col)


def cat():
    F = mat('fur', '#ffffff', 0.95); K, P, N = mat('inkline', '#3a2018', 0.6), mat('pink', '#e89a90', 0.7), mat('whisker', '#fff8ec', 0.6); p = []
    O, D, W = lin('#e09a4c'), lin('#b5652a'), lin('#fdf3e4')
    def coat(c):       # 橘猫：一道道深色虎斑，肚皮、嘴和爪子白
        a = math.atan2(c.z, c.x); s = math.sin(a * 11 + noise.noise(c * 3) * 2.2); k = max(0, min(1, (s - 0.25) * 2.2)) * max(0, min(1, (c.y - 0.22) * 5)); w = max(0, min(1, (0.2 - c.y) * 7)); q = 0.94 + 0.1 * noise.noise(c * 16)
        return tuple(((O[i] * (1 - k) + D[i] * k) * (1 - w) + W[i] * w) * q for i in range(3))
    # 身体蜷成一圈：从臀到肩
    R = 0.5; body = [(math.cos(a) * R, 0.33, math.sin(a) * R * 0.86) for a in [2.5 + i / 9 * 4.3 for i in range(10)]]
    p.append(fur(tube(body, lambda t: 0.36 * math.sin(math.pi * (0.13 + 0.77 * t)) ** 0.55 + 0.02, F, 30, 56, flat=0.92), coat, 1)); p.append(fur(ball(0.42, F, (-0.02, 0.27, 0.0), (1.1, 0.62, 1.0), 28), coat, 2)); p.append(fur(ball(0.36, F, (-0.42, 0.33, 0.3), (1, 0.9, 1), 28), coat, 3))
    # 头枕在爪子上
    hx, hy, hz = 0.44, 0.36, 0.52; h = ball(0.27, F, (0, 0, 0), (1.06, 0.88, 0.95), 34); H = [h]
    def face(c):
        k = max(0, min(1, (math.sin(c.x * 34) - 0.3) * 2)) * max(0, min(1, (c.y - 0.1) * 9)); w = 1 if (c.x / 0.12) ** 2 + ((c.y + 0.1) / 0.1) ** 2 < 1 and c.z > 0.05 else 0; return tuple((O[i] * (1 - k) + D[i] * k) * (1 - w) + W[i] * w for i in range(3))
    fur(h, face, 4, 0.006)
    for s in (-1, 1):
        H += [tint(ball(0.085, F, (s * 0.062, -0.085, 0.215), (1, 0.78, 0.8), 18), lambda c: W), tube([(s * 0.06, 0.03, 0.245), (s * 0.105, 0.008, 0.238), (s * 0.155, 0.032, 0.212)], 0.0085, K, 6, 12)]
        e = plate([(-0.085, 0), (0.085, 0), (0.05, 0.12), (0.0, 0.19), (-0.045, 0.12)], 0.05, F, 0.022, 3); tint(e, lambda c: O); i = plate([(-0.05, 0.02), (0.05, 0.02), (0.0, 0.14)], 0.012, P, 0.005, 2, (0, 0, 0.024)); H += [move(x, (s * 0.155, 0.165, 0.02), (-0.15, s * 0.25, -s * 0.32)) for x in (e, i)]
        for k in range(3): H.append(tube([(s * 0.1, -0.075 - k * 0.018, 0.255), (s * 0.22, -0.06 - k * 0.035, 0.26), (s * 0.34, -0.075 - k * 0.055, 0.22)], 0.0028, N, 4, 8))
        H.append(tube([(0, -0.075, 0.282), (s * 0.025, -0.1, 0.28), (s * 0.055, -0.095, 0.27)], 0.006, K, 5, 8))
    H.append(ball(0.026, P, (0, -0.052, 0.278), (1.2, 0.8, 0.7), 12)); p += [move(o, (hx, hy, hz), (0.22, 0.55, -0.1)) for o in H]
    for x, z in ((0.2, 0.74), (0.62, 0.62)): p.append(tint(rough(ball(0.13, F, (x, 0.13, z), (1.25, 0.68, 0.95), 20), 0.006, 12), lambda c: W))
    # 尾巴绕到身前
    T = [(-0.62, 0.2, 0.42), (-0.52, 0.15, 0.72), (-0.2, 0.13, 0.88), (0.14, 0.13, 0.88)]; t = tube(T, lambda t: 0.105 - 0.03 * t, F, 18, 44); p.append(fur(t, lambda c: W if c.x > 0.02 else (D if math.sin(c.x * 26 + c.z * 10) > 0.35 else O), 6, 0.008)); p.append(tint(ball(0.076, F, (0.14, 0.13, 0.88), (1.3, 1, 1), 16), lambda c: W))
    return join(p, 'cat')


def catbed():
    C = mat('cloth', '#ffffff', 0.95); n = 72; p = []
    ring = tube([(math.cos(a) * 0.98, 0.25, math.sin(a) * 0.98) for a in [i / n * TAU for i in range(n)]], 0.23, C, 18, closed=True)
    for v in ring.data.vertices: a = math.atan2(v.co.z, v.co.x); k = 1 - 0.09 * abs(math.cos(a * 9)) ** 8; c = Vector((math.cos(a) * 0.98, 0.25, math.sin(a) * 0.98)); v.co = c + (v.co - c) * (0.93 + 0.07 * abs(math.sin(a * 9))) * k; v.co.y = max(0.0, v.co.y * (0.9 if 2.2 > a > 1.0 else 1.0))
    p += [ring, rough(lathe([(0, 0.17), (0.4, 0.16), (0.7, 0.13), (0.86, 0.1), (0.86, 0.0), (0, 0.0)], mat('trim', '#f3ece0', 0.95), 48), 0.014, 9)]
    return join(p, 'catbed')


def piano():
    """立式钢琴，宽 3.4；真的一枚枚琴键、烛台、雕花面板"""
    L, G, I, K = mat('lacquer', '#2c1510', 0.16), mat('gold', '#d8a840', 0.28, 0.85), mat('ivory', '#f7f0df', 0.3), mat('ebony', '#15110f', 0.28); F, B = mat('felt', '#8c1f2a', 0.95), mat('burl', '#6a3520', 0.2); p = []; w = 3.4
    p += [box(w, 2.52, 0.56, L, (0, 1.26, -0.38), r=0.03, seg=3), box(w + 0.16, 0.09, 0.8, L, (0, 2.6, -0.32), r=0.035, seg=4), box(w + 0.08, 0.05, 0.7, L, (0, 2.53, -0.34), r=0.02, seg=3), box(w + 0.06, 0.16, 0.66, L, (0, 0.08, -0.34), r=0.03, seg=3), box(w, 0.2, 0.86, L, (0, 1.36, 0.3), r=0.04, seg=4), box(w - 0.44, 0.03, 0.03, F, (0, 1.5, 0.175), r=0.008)]
    for s in (-1, 1):
        p += [box(0.2, 0.3, 0.86, L, (s * (w / 2 - 0.1), 1.56, 0.3), r=0.06, seg=4), lathe([(0, 0), (0.12, 0), (0.13, 0.03), (0.09, 0.08), (0.06, 0.16), (0.1, 0.5), (0.075, 0.86), (0.055, 0.96), (0.1, 1.02), (0.06, 1.07), (0.12, 1.14), (0.12, 1.26), (0, 1.26)], L, 28, (s * (w / 2 - 0.16), 0.02, 0.6))]
        # 烛台
        p += [cyl(0.055, 0.055, 0.02, G, 24, (s * 1.12, 2.08, -0.09), (math.pi / 2, 0, 0), 0.006), tube([(s * 1.12, 2.08, -0.09), (s * 1.12, 2.0, 0.02), (s * 1.14, 1.98, 0.12), (s * 1.16, 2.08, 0.16)], 0.014, G, 8, 20), lathe([(0, 0), (0.05, 0.0), (0.075, 0.03), (0.06, 0.03), (0.035, 0.02), (0.035, 0.07), (0, 0.07)], G, 24, (s * 1.16, 2.08, 0.16)), cyl(0.026, 0.028, 0.26, mat('wax', '#f6ead2', 0.55), 16, (s * 1.16, 2.24, 0.16), bev=0.008), cyl(0.004, 0.004, 0.04, K, 5, (s * 1.16, 2.39, 0.16))]
    for x, ww in ((-1.12, 0.78), (0, 1.2), (1.12, 0.78)):      # 上下两排镶板
        for y, hh in ((2.06, 0.62), (0.74, 0.92)):
            p.append(box(ww, hh, 0.02, B, (x, y, -0.098), r=0.006)); q = [(x - ww / 2, y - hh / 2), (x + ww / 2, y - hh / 2), (x + ww / 2, y + hh / 2), (x - ww / 2, y + hh / 2)]
            for a, b in zip(q, q[1:] + q[:1]): p.append(tube([(*a, -0.088), ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -0.088), (*b, -0.088)], 0.016, L, 8, 3))
    KW = w - 0.44; n = 36; kw = KW / n
    for i in range(n): p.append(box(kw * 0.93, 0.05, 0.46, I, (-KW / 2 + kw * (i + 0.5), 1.487, 0.44), r=0.007, seg=2))
    for i in range(n - 1):
        if i % 7 not in (2, 6): p.append(box(kw * 0.52, 0.06, 0.29, K, (-KW / 2 + kw * (i + 1), 1.53, 0.35), r=0.012, seg=2))
    p += [box(1.35, 0.03, 0.14, L, (0, 1.72, 0.05), r=0.01), box(1.3, 0.05, 0.02, L, (0, 1.75, 0.12), r=0.008)]
    for x in (-0.16, 0, 0.16): p.append(lathe([(0, 0), (0.05, 0.004), (0.045, 0.02), (0, 0.026)], G, 16, (x, 0.13, 0.12))); p.append(box(0.03, 0.018, 0.2, G, (x, 0.13, 0.04), r=0.006))
    # 琴凳：圆的，扣绒面
    st = [lathe([(0, 1.0), (0.42, 0.99), (0.49, 0.95), (0.5, 0.9), (0.46, 0.86), (0, 0.86)], F, 48, wob=lambda a, y: 1 + 0.012 * math.cos(a * 16)), lathe([(0, 0.8), (0.44, 0.8), (0.47, 0.83), (0.47, 0.87), (0, 0.87)], L, 48), lathe([(0.0, 0.3), (0.05, 0.3), (0.09, 0.36), (0.05, 0.44), (0.045, 0.6), (0.08, 0.7), (0.12, 0.8), (0, 0.8)], L, 28)]
    st += [ball(0.016, G, (math.cos(a) * 0.485, 0.862, math.sin(a) * 0.485), seg=7) for a in [i / 40 * TAU for i in range(40)]]
    for i in range(3): a = i * TAU / 3 + 0.5; f = lambda r, y: (math.cos(a) * r, y, math.sin(a) * r); st += [tube([f(0.04, 0.4), f(0.2, 0.36), f(0.34, 0.16), f(0.46, 0.06)], lambda t: 0.045 - 0.012 * t, L, 10, 20), ball(0.05, G, f(0.46, 0.05), seg=12)]
    p += [move(o, (0.1, 0, 1.55)) for o in st]
    return join(p, 'piano')


def bookcase():
    """宽 5.7、高 4.65、深 0.9。书脊有金线，书有高有矮，间或放点小摆件"""
    W, G = mat('oak', '#5f3c28', 0.5), mat('gold', '#d8a840', 0.3, 0.85); BK, PG = mat('bookcloth', '#ffffff', 0.7), mat('pages', '#efe3c8', 0.9); R = random.Random(21); p = []; w, h, d = 5.7, 4.65, 0.9
    p.append(box(w, h, 0.08, W, (0, h / 2, -d / 2 + 0.04), r=0.01)); cols = 3; cw = w / cols
    for i in range(cols + 1):
        x = -w / 2 + i * cw; x = max(-w / 2 + 0.07, min(w / 2 - 0.07, x)); p += [box(0.14, h, d, W, (x, h / 2, 0), r=0.015, seg=2)] + [box(0.022, h - 0.6, 0.02, W, (x + k * 0.035, h / 2, d / 2 + 0.006), r=0.008) for k in (-1, 0, 1)]
    sh = (h - 0.32) / 5
    for i in range(6): p += [box(w - 0.04, 0.075, d - 0.02, W, (0, 0.16 + i * sh, 0), r=0.018, seg=3)]
    for y, o, t in ((h + 0.03, 0.06, 0.08), (h + 0.1, 0.12, 0.07), (h + 0.17, 0.2, 0.08)): p.append(box(w + o * 2, t, d + o * 1.4, W, (0, y, 0.03), r=0.028, seg=4))
    p.append(box(w + 0.14, 0.17, d + 0.1, W, (0, 0.085, 0.03), r=0.025, seg=3))
    pal = ['#7a2226', '#1f3f5e', '#28503a', '#b98a3e', '#56304c', '#cfc3aa', '#33343a', '#a5562c', '#4a6480', '#6d1e24', '#3f5a42', '#e2d6bd']
    def book(x, y, bw, bh, bd, c, lean=0, flat=False):
        q = [box(bw, bh, bd, BK, (0, bh / 2, 0), r=min(0.018, bw * 0.3), seg=2)]; tint(q[0], lambda _, c=lin(c): tuple(c)); q.append(box(bw * 0.72, 0.012, bd * 0.94, PG, (0, bh + 0.001, -0.012), r=0))
        for k in ((0.1, 0.84) if R.random() < 0.6 else (0.12, 0.2, 0.74, 0.82)): q.append(box(bw * 0.96, 0.014, 0.008, G, (0, bh * k, bd / 2 + 0.001), r=0))
        if flat: return [move(o, (x, y, 0.06), (0, 0.2 * R.uniform(-1, 1) + math.pi / 2 * 0, math.pi / 2)) for o in q]
        return [move(o, (x, y, 0.42 - bd / 2 - R.uniform(0, 0.05)), (0, 0, lean)) for o in q]
    deco = 0
    for c in range(cols):
        for i in range(5):
            y0 = 0.2 + i * sh; x = -w / 2 + c * cw + 0.1; end = x + cw - 0.2; spot = R.random() < 0.6; at = x + (cw - 0.2) * R.choice((0.05, 0.38, 0.62))
            while x < end - 0.07:
                if spot and x > at and end - x > 0.62:
                    ox = x + 0.3; k = deco % 5; deco += 1; spot = False
                    if k == 0: p += [lathe([(0, 0), (0.13, 0), (0.13, 0.03), (0.04, 0.05), (0.025, 0.12), (0, 0.12)], G, 24, (ox, y0, 0.12)), tint(ball(0.17, mat('globe', '#ffffff', 0.35), (ox, y0 + 0.3, 0.12), seg=26), lambda v: lin('#7a9a52') if noise.noise(v * 6) > 0.12 else lin('#3b7ea6')), tube([(ox + math.cos(a) * 0.2, y0 + 0.3 + math.sin(a) * 0.2, 0.12) for a in [j / 12 * math.pi - math.pi / 2 for j in range(13)]], 0.01, G, 6, 20)]
                    if k == 1: p.append(lathe([(0, 0), (0.09, 0), (0.15, 0.1), (0.16, 0.2), (0.1, 0.33), (0.06, 0.42), (0.09, 0.48), (0.075, 0.48), (0.045, 0.42), (0, 0.4)], mat('vase', '#3f7488', 0.18), 32, (ox, y0, 0.12)))
                    if k == 2:
                        for j in range(3): p += book(ox + 0.22, y0 + 0.055 + j * 0.105, 0.1, 0.5 - j * 0.05, 0.62 - j * 0.05, pal[(j * 5 + 1) % 12], flat=True)
                    if k == 3: p += [lathe([(0, 0), (0.1, 0), (0.13, 0.17), (0.145, 0.18), (0.145, 0.22), (0, 0.21)], mat('terra', '#b0603c', 0.85), 24, (ox, y0, 0.14))] + [tube([(ox, y0 + 0.2, 0.14), (ox + math.cos(a) * 0.1, y0 + 0.38 + 0.05 * math.sin(a * 3), 0.14 + math.sin(a) * 0.08), (ox + math.cos(a) * 0.24, y0 + 0.3 + 0.08 * math.sin(a * 2), 0.14 + math.sin(a) * 0.2)], lambda t: 0.03 * math.sin(math.pi * (0.1 + 0.88 * t)), mat('leaf', '#3f7a48', 0.6), 6, 10) for a in [j * 0.7 for j in range(9)]]
                    if k == 4: p += [box(0.4, 0.17, 0.3, mat('chest', '#7d4a28', 0.6), (ox, y0 + 0.085, 0.12), r=0.015, seg=2), lathe([(0.0, -0.2), (0.15, -0.2), (0.15, 0.2), (0, 0.2)], mat('chest'), 24, (ox, y0 + 0.17, 0.12), (0, 0, math.pi / 2)), box(0.06, 0.07, 0.02, G, (ox, y0 + 0.16, 0.275), r=0.01)] + [box(0.03, 0.18, 0.305, G, (ox + e * 0.13, y0 + 0.09, 0.12), r=0.006) for e in (-1, 1)]
                    x += 0.62; continue
                bw = R.uniform(0.065, 0.14); bh = sh * R.uniform(0.6, 0.84); lean = -0.2 if R.random() < 0.05 and end - x > 0.35 else 0
                if x + bw > end: break
                p += book(x + bw / 2 + (0.0 if not lean else 0.02), y0, bw, bh, R.uniform(0.55, 0.68), R.choice(pal), lean); x += bw + 0.004 + (bh * 0.2 if lean else 0)
    return join(p, 'bookcase')


def pouf():
    """针织脚凳：一瓣瓣的粗线"""
    C = mat('cloth', '#ffffff', 0.95); return join([lathe([(0, 0.98), (0.12, 0.985), (0.45, 0.97), (0.74, 0.88), (0.9, 0.68), (0.94, 0.46), (0.88, 0.22), (0.7, 0.05), (0, 0.0)], C, 144, wob=lambda a, y: 1 + 0.045 * abs(math.cos(a * 12)) ** 0.7 + 0.012 * math.sin(a * 72)), ball(0.09, C, (0, 1.0, 0), (1, 0.45, 1), 20)], 'pouf')


def pillow():
    C = mat('cloth', '#ffffff', 0.92); n = 26; bm = bmesh.new(); V = {}
    for s in (1, -1):
        for i in range(n + 1):
            for j in range(n + 1):
                u, v = i / n * 2 - 1, j / n * 2 - 1; e = (1 - u ** 4) * (1 - v ** 4); k = 1 - 0.09 * (1 - abs(u * v)); x, y = u * 0.6 * (1 - 0.1 * (1 - v * v) * abs(u)), v * 0.6 * (1 - 0.1 * (1 - u * u) * abs(v))
                if e < 1e-6 and s < 0: V[s, i, j] = V[1, i, j]; continue
                V[s, i, j] = bm.verts.new((x, y, s * 0.26 * e ** 0.55 * (1 + 0.05 * math.sin(u * 7 + v * 4)) if e > 1e-6 else 0))
        for i in range(n):
            for j in range(n):
                q = [V[s, i, j], V[s, i + 1, j], V[s, i + 1, j + 1], V[s, i, j + 1]]; bm.faces.new(q if s > 0 else q[::-1])
    p = [_obj(bm, C)]; e = [(t, -1) for t in range(n)] + [(n, t) for t in range(n)]
    f = lambda u, v: (u * 0.6 * (1 - 0.1 * (1 - v * v) * abs(u)), v * 0.6 * (1 - 0.1 * (1 - u * u) * abs(v)), 0); m = 24
    rim = [f(-1 + 2 * i / m, -1) for i in range(m)] + [f(1, -1 + 2 * i / m) for i in range(m)] + [f(1 - 2 * i / m, 1) for i in range(m)] + [f(-1, 1 - 2 * i / m) for i in range(m)]; p.append(tube(rim, 0.018, C, 8, closed=True))
    for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
        for k in range(7): a = math.atan2(y, x) + (k - 3) * 0.16; p.append(tube([(x * 0.59, y * 0.59, 0), (x * 0.59 + math.cos(a) * 0.07, y * 0.59 + math.sin(a) * 0.07, 0.01 * (k % 3 - 1)), (x * 0.59 + math.cos(a) * 0.14, y * 0.59 + math.sin(a) * 0.14 - 0.01, 0.012 * (k % 3 - 1))], 0.0085, C, 5, 5))
    return join(p, 'pillow')


def teddy():
    """坐着的小熊：绒毛身体，脚掌贴布，鼻子缝线，红领结"""
    F, L = mat('fur', '#ffffff', 0.97), mat('fur2', '#f0dcbc', 0.95); K, R = mat('bead', '#120d0c', 0.08), mat('ribbonred', '#b3202c', 0.45); T = mat('thread', '#3a2018', 0.7); c0 = lin('#b98253'); p = []
    f = lambda o, sd: fur(o, lambda c: tuple(q * (0.86 + 0.3 * noise.noise(c * 12)) for q in c0), sd, 0.014)
    p += [f(ball(0.42, F, (0, 0.46, 0), (1, 1.06, 0.88), 34), 1), f(ball(0.35, F, (0, 1.14, 0.05), (1.06, 0.95, 0.96), 34), 2), rough(ball(0.28, L, (0, 0.46, 0.215), (1, 1.1, 0.72), 28), 0.008, 12, 9), rough(ball(0.165, L, (0, 1.05, 0.33), (1.1, 0.82, 0.82), 24), 0.006, 12, 8)]
    for s in (-1, 1):
        p += [f(ball(0.135, F, (s * 0.28, 1.43, 0.02), (1, 1, 0.55), 20), 3 + s), ball(0.09, L, (s * 0.28, 1.425, 0.078), (1, 1, 0.42), 18), f(tube([(s * 0.3, 0.76, 0.06), (s * 0.48, 0.6, 0.2), (s * 0.47, 0.42, 0.36)], lambda t: 0.135 + 0.012 * math.sin(t * 5), F, 18, 22), 5 + s), f(ball(0.142, F, (s * 0.47, 0.41, 0.37), seg=20), 7), f(tube([(s * 0.2, 0.2, 0.12), (s * 0.3, 0.17, 0.4), (s * 0.35, 0.18, 0.56)], lambda t: 0.18 - 0.015 * t, F, 18, 20), 6 + s), f(ball(0.185, F, (s * 0.36, 0.2, 0.6), (1, 1.12, 0.6), 24), 10), rough(ball(0.13, L, (s * 0.365, 0.2, 0.69), (1, 1.15, 0.4), 22), 0.003, 14), ball(0.04, K, (s * 0.125, 1.2, 0.365), seg=18)]
        for k in (-1, 0, 1): p.append(tube([(s * 0.47 + k * 0.035, 0.33, 0.475), (s * 0.47 + k * 0.035, 0.365, 0.505), (s * 0.47 + k * 0.035, 0.4, 0.512)], 0.006, T, 5, 6))
        p.append(tube([(0, 1.03, 0.468), (s * 0.03, 0.995, 0.465), (s * 0.075, 1.0, 0.445)], 0.0075, T, 6, 10)); p.append(move(ball(0.13, R, (0, 0, 0), (1, 0.66, 0.42), 18), (s * 0.14, 0.83, 0.36), (0, 0, s * 0.22)))
    p += [ball(0.05, K, (0, 1.105, 0.458), (1.25, 0.85, 0.7), 18), tube([(0, 1.08, 0.475), (0, 1.055, 0.476), (0, 1.03, 0.468)], 0.0075, T, 6, 6), ball(0.055, R, (0, 0.83, 0.38), (1, 0.95, 0.75), 16), tube([(math.cos(a) * 0.27, 0.83 + 0.02 * math.sin(a), 0.06 + math.sin(a) * 0.25) for a in [i / 40 * TAU for i in range(40)]], 0.045, R, 10, closed=True)]
    return join(p, 'teddy')


if __name__ == '__main__':
    reset(); random.seed(2); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/home.glb'; objs = []
    for f, d, r in ((armchair, 0.4, 0.62), (sofa, 0.45, 0.8), (cat, 0.2, 0.6), (catbed, 0.2, 0.7), (piano, 0.3, 1), (bookcase, 0.3, 1), (pouf, 0.3, 0.7), (pillow, 0.2, 0.8), (teddy, 0.22, 0.8)):
        o = f(); o = slim(o, r) if r < 1 else o; bake_ao([o], d, 32, ground=f is not pillow, k=0.8); objs.append(o)
    export(out, objs)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath='/tmp/home.blend')
