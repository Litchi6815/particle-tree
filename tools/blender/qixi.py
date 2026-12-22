"""七夕：牛郎织女、喜鹊、云团、玫瑰。
用法：python3 tools/blender/qixi.py /tmp/qixi.glb [--save]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj

TAU = math.tau
mixl = lambda a, b, k: tuple(a[i] + (b[i] - a[i]) * max(0, min(1, k)) for i in range(3))
V = Vector


def grad(o, a, b, y0, y1, wave=0.0):
    A, B = lin(a), lin(b); return tint(o, lambda c: mixl(A, B, (c.y - y0) / (y1 - y0) + wave * noise.noise(c * 3)))


def robe(prof, folds, depth, m, lean=(0, 0), seg=120, train=0.0):
    """裙摆：越往下褶子越深，褶子有宽有窄；lean 让人站出一点弧度"""
    top = max(y for _, y in prof)
    def w(a, y):
        k = max(0, 1 - y / top) ** 0.8; return 1 + depth * k * (math.cos(a * folds + 1.3 * math.sin(a * 2)) * 0.7 + 0.3 * math.cos(a * folds * 0.5 + 2))
    o = lathe(prof, m, seg, wob=w, smooth_angle=3)
    for v in o.data.vertices:
        t = v.co.y / top; v.co.x += lean[0] * math.sin(t * math.pi); v.co.z = v.co.z * 0.82 + lean[1] * math.sin(t * math.pi)
        if v.co.z < 0: v.co.z -= train * max(0, 0.35 - v.co.y) ** 1.4 * -v.co.z * 6
    return o


def sleeve(pts, m, trim, w0=0.085, h0=0.082, w1=0.12, h1=0.4, n=26, seg=28):
    """大袖：上沿顺着手臂，下沿垂下来，袖口敞开，镶一道边"""
    P = spline(pts, n); bm = bmesh.new(); rings = []
    for i, p in enumerate(P):
        t = i / (n - 1); d = (P[min(i + 1, n - 1)] - P[max(i - 1, 0)]).normalized(); dn = V((0, -1, 0)); dn = (dn - d * dn.dot(d)).normalized(); s = d.cross(dn)
        k = t ** 1.7; w, h = w0 + (w1 - w0) * k, h0 + (h1 - h0) * k; c = p + dn * (h - h0)
        rings.append([bm.verts.new(c + dn * math.cos(a) * h * -1 + s * math.sin(a) * w * (1 + 0.16 * math.cos(a * 5 + t * 4) * k) + d * 0.1 * k * (1 - math.cos(a)) * -0.5) for a in [j / seg * TAU for j in range(seg)]])
    inner = [bm.verts.new(v.co * 0.985 + P[-1] * 0.015 - (P[-1] - P[-2]).normalized() * 0.09) for v in rings[-1]]; rings.append(inner)
    for i in range(len(rings) - 1):
        for j in range(seg): bm.faces.new((rings[i][j], rings[i][(j + 1) % seg], rings[i + 1][(j + 1) % seg], rings[i + 1][j])).material_index = 1 if i >= n - 3 else 0
    bm.faces.new(rings[-1]).material_index = 1
    o = _obj(bm, m); o.data.materials.append(trim); return o


def hand(p, d, m, r=0.034):
    d = V(d).normalized(); p = V(p); up = V((0, 1, 0)); s = d.cross(up).normalized(); q = [ball(r * 1.15, m, p, (1, 0.8, 1), 14)]
    for k in range(4): b = p + s * (k - 1.5) * r * 0.5 + d * r * 0.6; q.append(tube([b, b + d * r * 1.3 - up * r * 0.1, b + d * r * 2.2 - up * r * 0.55], lambda t: r * 0.3 * (1 - 0.35 * t), m, 7, 7))
    q.append(tube([p + up * r * 0.5, p + up * r * 0.95 + d * r * 0.8, p + up * r * 0.75 + d * r * 1.5], r * 0.3, m, 7, 6)); return q


def head(skin, hair, girl):
    """头：以下巴底为原点附近，正面朝 +z"""
    q = []; f = ball(0.165, skin, (0, 0.17, 0), (0.94, 1.12, 0.98), 36)
    for v in f.data.vertices:      # 下巴收尖，脸颊饱满
        k = max(0, 0.17 - v.co.y) / 0.185; v.co.x *= 1 - 0.36 * k ** 1.6; v.co.z *= 1 - 0.16 * k
        if v.co.z > 0.1: v.co.z += 0.004 * math.exp(-((abs(v.co.x) - 0.07) ** 2 + (v.co.y - 0.115) ** 2) / 0.0016)
    q.append(f); K, W = mat('ink', '#22151a', 0.35), mat('eyewhite', '#fffaf5', 0.3); lip = mat('lip', '#c8323e' if girl else '#b8705f', 0.4)
    surf = lambda x, y: 0.158 * math.sqrt(max(0.02, 1 - (x / 0.15) ** 2 - ((y - 0.17) / 0.186) ** 2)) + 0.003
    for s in (-1, 1):
        ex, ey = s * 0.058, 0.165; z = surf(ex, ey); q += [ball(0.021, K, (ex, ey, z - 0.006), (0.95, 1.05, 0.45), 16), ball(0.0055, W, (ex + 0.006, ey + 0.008, z + 0.004), seg=8)]
        q.append(tube([(s * 0.032, ey + 0.014, surf(0.032, ey) + 0.002), (ex, ey + 0.026, z + 0.003), (s * 0.084, ey + 0.013, surf(0.084, ey) + 0.002), (s * 0.095, ey + 0.012, surf(0.095, ey) + 0.002)], lambda t: 0.0045 * math.sin(math.pi * (0.2 + 0.7 * t)) + 0.0012, K, 6, 14))
        q.append(tube([(s * 0.032, ey + 0.055, surf(0.032, ey + 0.055) + 0.002), (s * 0.062, ey + (0.066 if girl else 0.062), surf(0.062, ey + 0.064) + 0.002), (s * 0.095, ey + 0.054, surf(0.095, ey + 0.054) + 0.002)], lambda t: (0.0034 if girl else 0.006) * math.sin(math.pi * (0.25 + 0.65 * t)) + 0.001, K, 6, 12))
        q.append(ball(0.03, mat('blush', '#f3a3a0', 0.9), (s * 0.083, 0.118, surf(0.083, 0.118) - 0.004), (1, 0.62, 0.22), 16)); q.append(ball(0.03, skin, (s * 0.152, 0.16, -0.01), (0.4, 1, 0.75), 14))
    q += [ball(0.013, skin, (0, 0.128, 0.165), (0.85, 0.85, 0.8), 12), tube([(-0.024, 0.09, surf(0.024, 0.09) + 0.001), (0, 0.086, surf(0, 0.086) + 0.004), (0.024, 0.09, surf(0.024, 0.09) + 0.001)], lambda t: 0.0068 * math.sin(math.pi * (0.08 + 0.84 * t)), lip, 8, 14)]
    # 头发：后脑整块，额前中分
    h = ball(0.182, hair, (0, 0.195, -0.022), (0.98, 1.06, 1.0), 72); bm = bmesh.new(); bm.from_mesh(h.data)
    for v in bm.verts:
        c = v.co; line = 0.255 - 0.5 * abs(c.x) ** 1.25 - (0 if girl else -0.012)
        k = max(0, min(1, (line - c.y) / 0.028)) * max(0, min(1, c.z / 0.03)); k = k * k * (3 - 2 * k)
        if k > 0: v.co = V((c.x * (1 - 0.2 * k), c.y + (0.03 - 0.2 * c.y) * k, c.z * (1 - 0.45 * k)))
        elif c.z > -0.02: v.co += V((0, 0, 0.006 * math.sin(c.x * 160)))
    bm.to_mesh(h.data); bm.free(); q.append(h); return q


def zhinv():
    """织女"""
    S, H, G = mat('skin', '#fbe3d2', 0.42), mat('hair', '#1d1420', 0.3), mat('gold', '#e0b050', 0.26, 0.85); A, T = mat('silk', '#ffffff', 0.42), mat('sash', '#e8709c', 0.4); R = mat('veil', '#ffd3e2', 0.35); p = []
    sk = robe([(0.0, 0.0), (0.5, 0.0), (0.47, 0.06), (0.4, 0.25), (0.31, 0.55), (0.215, 0.85), (0.15, 1.05), (0.128, 1.13), (0, 1.13)], 15, 0.13, A, (0.03, 0.03), train=1.0); p.append(grad(sk, '#fff2f5', '#ea7fa6', 0.05, 1.05, 0.06))
    ov = robe([(0.0, 0.34), (0.402, 0.34), (0.375, 0.42), (0.3, 0.62), (0.22, 0.86), (0.16, 1.05), (0.137, 1.13), (0, 1.13)], 11, 0.2, mat('gauze', '#ffffff', 0.4), (0.03, 0.03)); p.append(grad(ov, '#ffc6d9', '#d9588a', 0.34, 1.0))
    tor = lathe([(0, 1.08), (0.132, 1.1), (0.128, 1.17), (0.15, 1.28), (0.162, 1.36), (0.15, 1.43), (0.1, 1.475), (0.05, 1.49), (0, 1.49)], A, 40); tor.data.transform(Matrix.Diagonal((1, 1, 0.78, 1))); p.append(grad(tor, '#fbd7e2', '#fff4f6', 1.1, 1.45))
    for s in (-1, 1): p.append(ribbon([(s * 0.105, 1.462, 0.045), (s * 0.055, 1.37, 0.124), (-s * 0.03, 1.27, 0.125), (-s * 0.075, 1.18, 0.112)], 0.036, T, 24, 0.012, (0.8, 0.35 * s, 0.3)))      # 交领
    p += [lathe([(0.128, 1.09), (0.143, 1.1), (0.146, 1.16), (0.137, 1.2), (0.12, 1.2)], T, 44), tube([(math.cos(a) * 0.147, 1.147, math.sin(a) * 0.147) for a in [i / 40 * TAU for i in range(40)]], 0.0075, G, 6, closed=True)]; p[-2].data.transform(Matrix.Diagonal((1, 1, 0.86, 1))); p[-1].data.transform(Matrix.Diagonal((1, 1, 0.86, 1)))
    for dx, L in ((-0.03, 0.72), (0.035, 0.6)): p.append(ribbon([(dx, 1.13, 0.125), (dx * 1.6, 1.13 - L * 0.4, 0.235), (dx * 2.6 + 0.03, 1.13 - L * 0.75, 0.34), (dx * 3 - 0.02, 1.13 - L, 0.4)], 0.05, T, 30, 0.008, (1, 0, 0.1)))
    p += [ball(0.032, G, (0, 1.14, 0.132), (1, 1, 0.5), 16), tube([(0, 1.12, 0.14), (0.0, 1.0, 0.175), (0.005, 0.86, 0.235)], 0.0045, G, 5, 10), ball(0.024, mat('jade', '#7fc9a4', 0.2), (0.006, 0.84, 0.243), (1, 1.2, 0.6), 14)]
    # 右手伸向牛郎（-x 一侧），左手轻抬在胸前
    p += [sleeve([(-0.07, 1.4, 0.0), (-0.15, 1.385, 0.01), (-0.29, 1.29, 0.07), (-0.43, 1.215, 0.13), (-0.53, 1.235, 0.17)], A, T, h1=0.3, w1=0.1), sleeve([(0.07, 1.4, 0.0), (0.15, 1.385, 0.0), (0.27, 1.23, 0.03), (0.26, 1.14, 0.17), (0.16, 1.2, 0.25)], A, T, h1=0.27, w1=0.1)]
    for o in p[-2:]: grad(o, '#f6a9c4', '#fff4f6', 0.75, 1.35)
    p += hand((-0.565, 1.235, 0.18), (-1, 0.12, 0.2), S) + hand((0.135, 1.225, 0.262), (-0.7, 0.5, 0.2), S) + [cyl(0.047, 0.052, 0.13, S, 20, (0, 1.505, 0.0))]
    # 头和飞仙髻
    q = head(S, H, True)
    for s in (-1, 1):
        q.append(tube([(s * 0.03, 0.36, -0.03), (s * 0.05, 0.5, -0.04), (s * 0.13, 0.575, -0.04), (s * 0.205, 0.52, -0.04), (s * 0.17, 0.4, -0.04), (s * 0.07, 0.35, -0.03)], lambda t: 0.032 - 0.008 * math.sin(math.pi * t), H, 14, 40))
        q.append(tube([(s * 0.142, 0.24, 0.07), (s * 0.158, 0.12, 0.06), (s * 0.15, 0.0, 0.05), (s * 0.165, -0.1, 0.06)], lambda t: 0.015 * (1 - t) + 0.003, H, 8, 18)); q += [tube([(s * 0.155, 0.13, 0.0), (s * 0.158, 0.09, 0.005), (s * 0.156, 0.06, 0.0)], 0.0035, G, 5, 6), ball(0.0105, mat('pearl', '#fff6ee', 0.12), (s * 0.156, 0.052, 0), seg=10)]
        q.append(tube([(s * 0.05, 0.38, 0.09), (s * 0.13, 0.4, 0.07), (s * 0.21, 0.385, 0.03)], 0.005, G, 6, 12)); q += [tube([(s * 0.21, 0.385, 0.03), (s * 0.212, 0.34, 0.03), (s * 0.21, 0.3, 0.032)], 0.0028, G, 5, 6)] + [ball(0.009, mat('pearl'), (s * 0.21, 0.3 - i * 0.02, 0.032), seg=8) for i in range(3)]
    for i in range(6): a = i / 6 * TAU; q.append(ball(0.03, mat('petal', '#f58fb0', 0.55), (math.cos(a) * 0.033, 0.372 + math.sin(a) * 0.033, 0.108), (1, 1, 0.42), 14))
    q += [ball(0.017, G, (0, 0.372, 0.125), seg=12), ball(0.011, mat('ruby', '#c02038', 0.15), (0, 0.298, 0.168), (1, 1.3, 0.5), 12)]
    q.append(tube([(0, 0.27, -0.15), (0, 0.1, -0.19), (0.01, -0.14, -0.16), (0.02, -0.42, -0.2), (0.0, -0.62, -0.22)], lambda t: 0.105 * math.sin(math.pi * (0.24 + 0.7 * t)) + 0.006, H, 18, 40, flat=0.5))
    p += [move(o, (0, 1.5, 0.012), (0.04, -0.5, 0.05)) for o in q]
    # 披帛：绕过两臂，在身后高高扬起
    p.append(ribbon([(-0.72, 0.42, 0.25), (-0.58, 0.8, 0.3), (-0.4, 1.17, 0.16), (-0.42, 1.55, -0.18), (-0.24, 2.08, -0.38), (0.18, 2.26, -0.42), (0.5, 1.9, -0.32), (0.44, 1.42, -0.1), (0.34, 1.17, 0.08), (0.56, 0.86, 0.12), (0.86, 0.72, -0.08), (1.05, 0.92, -0.25)], 0.13, R, 130, 0.006, lambda t: (math.sin(t * 9) * 0.35, 0.35 + 0.3 * math.cos(t * 7), 1), lambda t: 0.45 + 0.55 * math.sin(math.pi * min(1, t * 1.02)) ** 0.5))
    return join(p, 'zhinv')


def niulang():
    """牛郎"""
    S, H, G = mat('skin', '#fbe3d2', 0.42), mat('hair', '#1d1420', 0.3), mat('gold', '#e0b050', 0.26, 0.85); A, T = mat('silk', '#ffffff', 0.42), mat('indigo', '#27406f', 0.5); B = mat('leather', '#7a4a2c', 0.55); p = []
    p.append(grad(robe([(0.0, 0.05), (0.375, 0.05), (0.36, 0.1), (0.31, 0.35), (0.25, 0.68), (0.19, 0.96), (0.168, 1.12), (0, 1.12)], 11, 0.11, A, (-0.02, 0.02)), '#e4eefb', '#5d86bf', 0.05, 1.05, 0.05))
    p.append(grad(robe([(0.0, 0.42), (0.33, 0.42), (0.315, 0.48), (0.26, 0.72), (0.2, 0.98), (0.176, 1.12), (0, 1.12)], 9, 0.13, mat('gauze', '#ffffff', 0.4), (-0.02, 0.02)), '#87aad6', '#365d96', 0.42, 1.0))
    tor = lathe([(0, 1.08), (0.172, 1.1), (0.172, 1.2), (0.19, 1.34), (0.2, 1.42), (0.185, 1.5), (0.12, 1.55), (0.055, 1.57), (0, 1.57)], A, 40); tor.data.transform(Matrix.Diagonal((1, 1, 0.76, 1))); p.append(grad(tor, '#6f97cb', '#a9c4e4', 1.1, 1.5))
    for s in (-1, 1): p += [ribbon([(s * 0.12, 1.54, 0.05), (s * 0.062, 1.43, 0.15), (-s * 0.035, 1.3, 0.155), (-s * 0.09, 1.19, 0.137)], 0.046, T, 24, 0.013, (0.8, 0.35 * s, 0.3)), ribbon([(s * 0.095, 1.555, 0.055), (s * 0.045, 1.45, 0.144), (-s * 0.03, 1.36, 0.15)], 0.022, mat('linen', '#fbf6ea', 0.6), 18, 0.012, (0.8, 0.35 * s, 0.3))]
    b = lathe([(0.165, 1.08), (0.186, 1.09), (0.188, 1.15), (0.176, 1.17), (0.16, 1.17)], B, 44); b.data.transform(Matrix.Diagonal((1, 1, 0.84, 1))); p += [b, box(0.075, 0.066, 0.02, G, (0, 1.12, 0.163), r=0.012, seg=3)]
    # 腰间一支短笛
    p.append(cyl(0.017, 0.017, 0.52, mat('bamboo', '#a9b45c', 0.4), 14, (0.17, 1.03, 0.11), (0.25, 0, 0.55), 0.004)); p += [move(cyl(0.0185, 0.0185, 0.018, B, 14, (0, y, 0)), (0.17, 1.03, 0.11), (0.25, 0, 0.55)) for y in (-0.2, 0.2)]
    p.append(tube([(0.3, 0.83, 0.06), (0.31, 0.74, 0.08), (0.3, 0.64, 0.09)], lambda t: 0.006 + 0.01 * t, mat('sash', '#e8709c', 0.4), 8, 12))
    p += [sleeve([(0.09, 1.465, 0.0), (0.185, 1.45, 0.01), (0.32, 1.33, 0.07), (0.45, 1.25, 0.13), (0.54, 1.255, 0.17)], A, T, 0.098, 0.095, 0.11, 0.25), sleeve([(-0.09, 1.465, 0.0), (-0.185, 1.45, 0.0), (-0.27, 1.26, -0.03), (-0.25, 1.06, 0.06), (-0.19, 0.97, 0.16)], A, T, 0.098, 0.095, 0.1, 0.2)]
    for o in p[-2:]: grad(o, '#5f89c2', '#a9c4e4', 0.85, 1.45)
    p += hand((0.585, 1.255, 0.18), (1, 0.05, 0.2), S, 0.039) + hand((-0.175, 0.96, 0.19), (0.5, -0.1, 0.8), S, 0.038) + [cyl(0.056, 0.062, 0.13, S, 20, (0, 1.585, 0.0))]
    for s in (-1, 1): p.append(ball(0.075, T, (s * 0.09, 0.045, 0.24), (0.9, 0.6, 1.6), 18))
    q = head(S, H, False); q += [ball(0.078, H, (0, 0.425, -0.045), (1, 0.95, 1), 24), lathe([(0.045, 0.355), (0.066, 0.36), (0.066, 0.392), (0.045, 0.397)], T, 28, (0, 0, -0.045)), tube([(-0.12, 0.405, -0.045), (0, 0.415, -0.045), (0.12, 0.405, -0.045)], 0.0075, G, 8, 10)]
    for s in (-1, 1): q.append(ribbon([(s * 0.02, 0.375, -0.11), (s * 0.06 + 0.03, 0.27, -0.23), (s * 0.05 - 0.08, 0.12, -0.27), (s * 0.08 - 0.16, 0.0, -0.33)], 0.034, T, 24, 0.006, (1, 0.2, 0.2)))
    p += [move(o, (0, 1.58, 0.012), (0.1, 0.5, -0.04)) for o in q]
    return join(p, 'niulang')


def magpie():
    """喜鹊：身体一件，翅膀一件（网页里扇动）。朝 +x 飞。只用一种材质，方便成批画"""
    M = mat('feather', '#ffffff', 0.38); K, W, U, B = lin('#141826'), lin('#f7f7fb'), lin('#2a55a8'), lin('#17162a'); p = []
    b = ball(0.2, M, (0, 0, 0), (1.75, 0.88, 0.86), 30); p.append(tint(b, lambda c: mixl(K, W, max(0, min(1, (0.02 - c.y) * 22)) * max(0, min(1, (0.2 - c.x) * 12)))))
    p += [tint(ball(0.135, M, (0.33, 0.11, 0), (1.12, 0.96, 0.95), 24), lambda c: K), tint(lathe([(0, 0.19), (0.012, 0.17), (0.03, 0.08), (0.042, 0.0), (0, 0)], M, 14, (0.455, 0.105, 0), (0, 0, -math.pi / 2 - 0.08)), lambda c: B)]
    for s in (-1, 1): p += [tint(ball(0.021, M, (0.4, 0.145, s * 0.103), seg=10), lambda c: lin('#0a0708')), tint(ball(0.006, M, (0.411, 0.153, s * 0.118), seg=6), lambda c: (1, 1, 1))]
    for i, L in ((0, 0.86), (-1, 0.74), (1, 0.74), (-2, 0.58), (2, 0.58), (-3, 0.42), (3, 0.42)):      # 长尾一根根羽
        o = plate([(0, -0.03), (-L * 0.8, -0.042), (-L * 0.95, -0.03), (-L, 0), (-L * 0.95, 0.03), (-L * 0.8, 0.042), (0, 0.03)], 0.012, M, 0.004, 1); tint(o, lambda c, L=L: mixl(K, U, -c.x / L * 1.3)); p.append(move(move(o, rot=(math.pi / 2, 0, 0)), (-0.26, 0.03 - abs(i) * 0.008, i * 0.02), (0, i * 0.085, -0.06)))
    body = join(p, 'magbody'); q = [tint(rough(ball(0.17, M, (0.02, 0, 0.17), (1.0, 0.2, 1.15), 18), 0.003, 9), lambda c: mixl(W, K, (c.z - 0.2) * 9))]
    for i in range(10):      # 初级飞羽白，外缘黑蓝
        t = i / 9; a = -0.15 + t * 1.05; L = 0.6 - 0.18 * abs(t - 0.25); x0, z0 = 0.13 - t * 0.28, 0.2 + 0.1 * (1 - t); o = plate([(-0.028, 0), (0.028, 0), (0.04, L * 0.75), (0.02, L * 0.97), (0, L), (-0.03, L * 0.93), (-0.04, L * 0.7)], 0.009, M, 0.003, 1); tint(o, lambda c, L=L, t=t: mixl(W, mixl(K, U, t), (c.y / L - 0.5) * 7 + abs(c.x) * 14 - 0.2) if t < 0.62 else mixl(K, U, 0.35 + 0.5 * c.y / L)); q.append(move(move(o, rot=(math.pi / 2, 0, 0)), (x0, -0.004 * i, z0), (0, -a, 0)))
    return [body, join(q, 'magwing')]


def cloud(name, balls, seed, vox=0.075):
    """一团云：许多球融成一体，表面圆润；底平顶鼓。颜色在网页里按朝向和环境光走"""
    M = mat('cloud', '#ffffff', 1.0); bm = bmesh.new()
    for x, y, z, r in balls:
        g = bmesh.ops.create_icosphere(bm, subdivisions=3, radius=r); bmesh.ops.translate(bm, vec=(x, y, z), verts=g['verts'])
    o = _obj(bm, M, name); mod(o, 'REMESH', mode='VOXEL', voxel_size=vox, use_smooth_shade=True); mod(o, 'SMOOTH', factor=0.6, iterations=7); rough(o, 0.035, 2.2, seed); mod(o, 'SMOOTH', factor=0.5, iterations=2); slim(o, 0.5); o.data.shade_smooth()
    lo, hi = min(v.co.y for v in o.data.vertices), max(v.co.y for v in o.data.vertices); A, B = lin('#b3a0dc'), lin('#fff6fb'); tint(o, lambda c: mixl(A, B, ((c.y - lo) / (hi - lo)) ** 0.8)); return join([o], name)


def clouds():
    R = random.Random(5); out = []
    for name, n, W, H in (('cloudA', 15, 1.5, 0.75), ('cloudB', 12, 1.15, 0.85), ('cloudC', 18, 2.0, 0.55)):
        b = []
        for i in range(n): a = R.uniform(0, TAU); k = math.sqrt(R.random()); r = (0.62 - 0.3 * k) * R.uniform(0.8, 1.2) * (H / 0.75); b.append((math.cos(a) * k * W, r * 0.75 + (1 - k) * H * 0.55, math.sin(a) * k * W * 0.6, r))
        out.append(cloud(name, b, len(out)))
    return out


def rose():
    """一朵玫瑰：花瓣层层旋开。颜色由网页给"""
    M = mat('rosepetal', '#ffffff', 0.55); p = []
    for i in range(13):
        t = i / 12; a = i * 2.39996; r = 0.028 + 0.115 * t; h = 0.15 - 0.055 * t; bm = bmesh.new(); g = []; nu, nv = 5, 4; sp = 1.25 - 0.35 * t
        for u in range(nu + 1):
            for v in range(nv + 1):
                U, Q = u / nu * 2 - 1, v / nv; rr = r * (0.35 + 0.65 * Q ** 0.7) + 0.035 * t * max(0, Q - 0.7) * 3; aa = a + U * sp * (0.55 + 0.45 * math.sin(math.pi * (0.2 + 0.6 * Q))); g.append(bm.verts.new((math.cos(aa) * rr, h * Q * (1 - 0.18 * U * U) - 0.05 * t * max(0, Q - 0.75) * 3 - 0.02 * t, math.sin(aa) * rr)))
        for u in range(nu):
            for v in range(nv): k = u * (nv + 1) + v; bm.faces.new((g[k], g[k + 1], g[k + nv + 2], g[k + nv + 1]))
        o = _obj(bm, M); c0 = 0.62 + 0.38 * t; tint(o, lambda c, c0=c0: tuple([c0 * (0.8 + 1.6 * max(0, c.y))] * 3)); p.append(o)
    o = join(p, 'rose'); L = mat('roseleaf', '#ffffff', 0.6); q = []
    for a in (0.3, 2.3, 4.4):
        l = plate([(0, 0), (0.05, 0.06), (0.055, 0.13), (0.0, 0.24), (-0.055, 0.13), (-0.05, 0.06)], 0.006, L, 0.002, 1); tint(l, lambda c: mixl(lin('#2f6a48'), lin('#6fae78'), c.y / 0.24)); q.append(move(l, (math.cos(a) * 0.08, -0.02, math.sin(a) * 0.08), (-1.25, 0, 0))); q[-1].data.transform(Matrix.Rotation(-a + math.pi / 2, 4, 'Y'))
    return [o, join(q, 'roseleaf')]


if __name__ == '__main__':
    reset(); random.seed(2); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/qixi.glb'; objs = []
    for o, r in ((zhinv(), 1), (niulang(), 1)): bake_ao([o], 0.25, 48, k=0.7); objs.append(o)
    m = magpie(); bake_ao(m, 0.12, 32, ground=False, k=0.5); m = [slim(m[0], 0.45), slim(m[1], 0.6)]; objs += m
    c = clouds(); bake_ao(c, 0.9, 32, ground=False, k=0.45, warm=(0.85, 0.8, 1.0)); objs += c; objs += [low(o, o.name.split('.')[0] + 'low', 0.22) for o in c]
    r = rose(); bake_ao(r, 0.06, 32, ground=False, k=0.7); objs += r
    export(out, objs)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath='/tmp/qixi.blend')
