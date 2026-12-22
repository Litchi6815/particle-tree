"""圣诞客厅：古典壁炉、拱形大窗、丝绒窗帘、靠窗坐榻。原点都在墙面与地面的交线上，朝 +z。
用法：python3 tools/blender/parlor.py /tmp/parlor.glb"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj
from memo import moulding, mixl, V, TAU
cream = lambda: mat('mantel', '#e9dfcc', 0.55); gild = lambda: mat('gild', '#d9a946', 0.35, 0.6); iron = lambda: mat('iron', '#1d1b1d', 0.45, 0.6); wood = lambda: mat('wood', '#6a3d24', 0.5)
R = random.Random(4)


def strip(w, prof, m, x=0.0, y=0.0, z=0.0, ret=True):
    """横线脚：prof=[(往上, 往前)] 沿 x 拉 w，两端随出挑转角"""
    bm = bmesh.new(); A = []; B = []
    for u, f in prof: e = f if ret else 0; A.append(bm.verts.new((-w / 2 - e, u, f))); B.append(bm.verts.new((w / 2 + e, u, f)))
    A0 = [bm.verts.new((v.co.x, v.co.y, 0)) for v in A]; B0 = [bm.verts.new((v.co.x, v.co.y, 0)) for v in B]
    for k in range(len(prof) - 1): bm.faces.new((A[k], B[k], B[k + 1], A[k + 1])); bm.faces.new((A0[k], A[k], A[k + 1], A0[k + 1])); bm.faces.new((B[k], B0[k], B0[k + 1], B[k + 1]))
    bm.faces.new((A[-1], B[-1], B0[-1], A0[-1])); bm.faces.new((A0[0], B0[0], B[0], A[0])); o = _obj(bm, m); mod(o, 'EDGE_SPLIT', split_angle=0.5); return move(o, (x, y, z))


def mantel():
    """壁炉：总宽 5.2，台面高 4.05，炉膛口宽 2.5 高 2.35。炉膛往墙里凹 1.0，网页里墙要留洞"""
    q = []; c = cream(); ow, oh, d = 1.25, 2.35, 0.62
    for s in (-1, 1):      # 方柱：柱础、凹槽柱身、柱头
        x = s * 2.02; q += [box(0.98, 0.3, d + 0.1, c, (x, 0.15, d / 2), r=0.02), box(0.88, 0.1, d + 0.05, c, (x, 0.35, d / 2), r=0.03), box(0.78, 2.5, d - 0.06, c, (x, 1.65, d / 2 - 0.03), r=0.012)]
        for i in range(5): q.append(cyl(0.05, 0.05, 2.1, c, 12, (x + (i - 2) * 0.135, 1.62, d - 0.075), bev=0.04))
        q += [box(0.9, 0.09, d + 0.03, c, (x, 2.86, d / 2), r=0.03), move(moulding(0.42, 0.42, [(0, 0), (0, 0.04), (0.05, 0.05), (0.07, 0)], c), (x, 3.27, d + 0.01)), lathe([(0, 0.06), (0.07, 0.05), (0.09, 0.01), (0.11, 0.0)], gild(), 20, (x, 3.27, d), (math.pi / 2, 0, 0))]
        for k in range(8): a = k / 8 * TAU; q.append(ball(0.055, c, (x + math.cos(a) * 0.13, 3.27 + math.sin(a) * 0.13, d + 0.02), (1.3, 0.75, 0.5), 10, (0, 0, a)))
    q += [box(3.1, 0.5, d - 0.08, c, (0, 2.68, d / 2 - 0.04), r=0.012), box(5.0, 0.82, d, c, (0, 3.3, d / 2), r=0.015)]
    q += [move(moulding(2.9, 0.42, [(0, 0), (0, 0.035), (0.04, 0.045), (0.06, 0)], c), (0, 3.27, d))]
    # 横楣中央的花环和两侧垂下来的花穗
    for k in range(26): a = k / 26 * TAU; q.append(ball(0.045, c, (math.cos(a) * 0.17, 3.27 + math.sin(a) * 0.15, d + 0.03), (1.5, 0.7, 0.8), 8, (0, 0, a + 0.9)))
    for s in (-1, 1):
        for k in range(20): t = k / 19; q.append(ball(0.03 + 0.03 * math.sin(t * math.pi), c, (s * (0.24 + t * 1.08), 3.36 - 0.17 * math.sin(t * math.pi), d + 0.02), (1.35, 0.85, 0.7), 8))
    q.append(strip(5.0, [(0, 0.62), (0.05, 0.66), (0.1, 0.67), (0.13, 0.74), (0.2, 0.8), (0.24, 0.8), (0.24, 0.92), (0.36, 0.92), (0.36, 0.9)], c, y=3.69))
    for i in range(33): q.append(box(0.085, 0.07, 0.1, c, (-2.5 + i * 5.0 / 32, 3.73, 0.67), r=0.008, seg=1))      # 齿饰
    # 炉口黑铁边、炉膛砖墙
    q.append(move(moulding(ow * 2 - 0.04, oh - 0.14, [(0, 0.0), (0, 0.06), (0.07, 0.07), (0.09, 0.0)], iron()), (0, oh / 2 + 0.05, 0.56)))
    br = mat('firebrick', '#ffffff', 0.95); cols = [lin(k) for k in ('#6b3a2a', '#7c4632', '#5a3026', '#84533c')]; parts = []
    def brick(w, h, p, ry=0.0): k = R.choice(cols); f = R.uniform(0.85, 1.1); o = box(w - 0.02, h - 0.018, 0.08, br, p, (0, ry, 0), r=0.012, seg=1); parts.append(tint(o, lambda c, k=k, f=f: tuple(min(1, x * f * (0.45 + 0.4 * (1 - min(1, c.y / 2.2)))) for x in k)))
    for j in range(14):
        y = 0.1 + j * 0.175; n = 8
        for i in range(-n // 2, n // 2 + 1): brick(0.33, 0.175, (i * 0.33 + (j % 2) * 0.165, y, -0.98))
        for s in (-1, 1):
            for i in range(5): brick(0.33, 0.175, (s * (ow + 0.03), y, 0.45 - i * 0.33 - (j % 2) * 0.165), math.pi / 2)
    q += parts; q += [box(ow * 2 + 0.2, 0.08, 1.6, mat('soot', '#241a17', 1), (0, 0.04, -0.25), r=0), box(ow * 2 + 0.4, 0.1, 1.7, mat('soot', '#241a17', 1), (0, oh + 0.2, -0.3), r=0)]
    # 石台、铁柴架、木柴
    st = mat('hearth', '#8a8078', 0.8); q += [tint(box(1.02, 0.14, 0.86, st, ((i - 2.5) * 1.04, 0.07, 1.05), r=0.025), lambda c, k=R.uniform(0.82, 1.05): (k, k, k)) for i in range(6)]
    for s in (-1, 1): q += [cyl(0.035, 0.05, 0.75, iron(), 12, (s * 0.78, 0.5, 0.42)), ball(0.085, gild(), (s * 0.78, 0.95, 0.42), seg=16), tube([(s * 0.95, 0.08, 0.5), (s * 0.86, 0.22, 0.45), (s * 0.78, 0.26, 0.42), (s * 0.7, 0.22, 0.45), (s * 0.61, 0.08, 0.5)], 0.03, iron(), 8, 14), box(0.05, 0.05, 1.0, iron(), (s * 0.78, 0.3, -0.05), r=0.01)]
    bark = mat('bark', '#ffffff', 0.95); A, B = lin('#3a2418'), lin('#6e4a32')
    for x, y, z, l, r, a, b in ((0, 0.45, 0.12, 1.9, 0.13, 0.05, 0.02), (0.05, 0.44, -0.2, 1.8, 0.14, -0.06, 0.0), (-0.1, 0.68, -0.05, 1.7, 0.12, 0.22, 0.05), (0.2, 0.86, -0.1, 1.2, 0.09, -0.4, 0.2)):
        o = lathe([(0, -l / 2), (r - 0.02, -l / 2)] + [(r, -l / 2 + 0.02 + (l - 0.04) * k / 14) for k in range(15)] + [(r - 0.02, l / 2), (0, l / 2)], bark, 16, (0, 0, 0), (0, 0, math.pi / 2)); rough(o, 0.02, 5, x); q.append(move(tint(o, lambda c, l=l: mixl(lin('#c89a68'), mixl(A, B, 0.5 + noise.noise(V((c.x * 2, c.y * 14, c.z * 14)))), 0 if abs(c.x) > l / 2 - 0.012 else 1)), (x, y, z), (0, a, b)))
    return join(q, 'mantel')


def archwin():
    """拱窗：洞口宽 3.8，窗台高 1.5，直边到 5.0，上面半圆 r=1.9。墙洞略大于洞口，窗套盖住边"""
    q = []; W = mat('sash', '#f0e8d8', 0.5); w, y0, ys, r = 1.9, 1.5, 5.0, 1.9; N = 28
    path = [V((-w, y0, 0)), V((-w, ys, 0))] + [V((-math.cos(i / N * math.pi) * r, ys + math.sin(i / N * math.pi) * r, 0)) for i in range(1, N)] + [V((w, ys, 0)), V((w, y0, 0))]
    out = [V((-1, 0, 0)), V((-1, 0, 0))] + [V((-math.cos(i / N * math.pi), math.sin(i / N * math.pi), 0)) for i in range(1, N)] + [V((1, 0, 0)), V((1, 0, 0))]
    def sweep(prof, m):
        bm = bmesh.new(); rows = [[bm.verts.new(p + n * o + V((0, 0, z))) for o, z in prof] for p, n in zip(path, out)]
        for A, B in zip(rows, rows[1:]):
            for k in range(len(prof) - 1): bm.faces.new((A[k], A[k + 1], B[k + 1], B[k]))
        o = _obj(bm, m); mod(o, 'EDGE_SPLIT', split_angle=0.5); return o
    q += [sweep([(-0.02, -0.5), (-0.02, 0.06), (0.05, 0.1), (0.12, 0.09), (0.16, 0.13), (0.34, 0.15), (0.38, 0.11), (0.42, 0.0)], W), sweep([(-0.16, -0.36), (-0.16, -0.24), (0.0, -0.24), (0.0, -0.36), (-0.16, -0.36)], W)]
    bar = lambda a, b, t=0.075: q.append(box((V(b) - V(a)).length, t, 0.09, W, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -0.3), (0, 0, math.atan2(b[1] - a[1], b[0] - a[0])), r=0.012, seg=1, cuts=5))
    for x in (-0.95, 0.95): bar((x, y0, 0), (x, ys, 0))
    bar((0, y0, 0), (0, ys, 0), 0.13)
    for y in (y0 + 1.17, y0 + 2.34): bar((-w, y, 0), (w, y, 0))
    bar((-w, ys, 0), (w, ys, 0), 0.14); bar((-w, y0 + 0.07, 0), (w, y0 + 0.07, 0), 0.16)
    for k in (1, 2, 3, 4, 5): a = k / 6 * math.pi; bar((math.cos(a) * 0.62, ys + math.sin(a) * 0.62, 0), (math.cos(a) * 1.85, ys + math.sin(a) * 1.85, 0))
    for rr in (0.62, 1.25): q.append(tube([(math.cos(i / 24 * math.pi) * rr, ys + math.sin(i / 24 * math.pi) * rr, -0.3) for i in range(25)], 0.038, W, 6, 30))
    q += [box(0.4, 0.62, 0.2, W, (0, ys + r + 0.22, 0.1), r=0.03), box(4.9, 0.14, 0.72, W, (0, y0 - 0.03, 0.2), r=0.035), box(4.5, 0.2, 0.14, W, (0, y0 - 0.2, 0.09), r=0.03)]
    sn = mat('snow', '#eef4fb', 0.95)
    for i in range(4): x = -1.42 + i * 0.95; q.append(rough(ball(0.5, sn, (x, y0 + 0.14, -0.42), (0.95, 0.24 + 0.08 * (i % 2), 0.2), 16), 0.03, 4, i))
    return join(q, 'archwin')


def curtain():
    """丝绒窗帘一幅（挂在左边，右边镜像）：高 7.6，褶子一道道，中间用金绳束起。x 从 0 往右收"""
    q = []; H = 7.6; nx, ny = 110, 40; bm = bmesh.new(); g = []; tie = 0.36
    for j in range(ny + 1):
        t = j / ny; y = H * (1 - t); d = (t - (1 - tie)) ; k = math.exp(-(d / 0.13) ** 2); wd = 1.75 - 1.05 * k - 0.25 * (1 if t > 1 - tie else 0) * min(1, abs(d) * 4); amp = 0.13 - 0.06 * k + 0.03 * t; row = []
        for i in range(nx + 1):
            u = i / nx; ph = u * 9 * TAU + 0.7 * math.sin(u * 5 + 1); f = math.sin(ph)
            row.append(bm.verts.new((u * wd + 0.02 * math.sin(ph * 2), y, amp * (f if f > -0.6 else -0.6 + (f + 0.6) * 0.3) + 0.05 * math.sin(t * 7 + u * 4))))
        g.append(row)
    for A, B in zip(g, g[1:]):
        for i in range(nx): bm.faces.new((A[i], A[i + 1], B[i + 1], B[i]))
    vel = mat('velvet', '#8c1c28', 0.9); q.append(mod(_obj(bm, vel), 'SOLIDIFY', thickness=0.02, offset=0))
    y = H * tie; q.append(tube([(math.cos(a) * 0.46 + 0.35, y + 0.1 * math.sin(a), math.sin(a) * 0.23) for a in [i / 30 * TAU for i in range(30)]], 0.055, gild(), 8, closed=True))
    for dx in (0.0, 0.13): q += [ball(0.075, gild(), (0.78 + dx * 0.4, y - 0.22 - dx, 0.2), seg=12), lathe([(0.03, 0), (0.08, -0.08), (0.095, -0.5), (0, -0.48)], gild(), 16, (0.78 + dx * 0.4, y - 0.27 - dx, 0.2), wob=lambda a, y: 1 + 0.12 * math.cos(a * 8)), tube([(0.72, y, 0.2), (0.78 + dx * 0.4, y - 0.2 - dx, 0.2)], 0.02, gild(), 6, 3)]
    for i in range(9): q.append(tube([(0.1 + i * 0.19 + math.cos(a) * 0.0, H + 0.1 + math.cos(a) * 0.13, math.sin(a) * 0.13) for a in [k / 16 * TAU for k in range(16)]], 0.022, gild(), 6, closed=True))
    return join(q, 'curtain')


def windowseat():
    """靠窗坐榻：宽 4.6，高 0.95，抽屉柜身、厚坐垫"""
    q = []; W = wood()
    q += [box(4.6, 0.78, 1.3, W, (0, 0.44, 0.65), r=0.02), box(4.7, 0.07, 1.38, W, (0, 0.85, 0.68), r=0.02), box(4.5, 0.1, 1.2, W, (0, 0.05, 0.62), r=0)]
    for i in range(3): x = (i - 1) * 1.5; q += [move(moulding(1.2, 0.42, [(0, 0), (0.0, 0.03), (0.05, 0.03), (0.07, 0)], W), (x, 0.45, 1.3)), ball(0.05, gild(), (x, 0.45, 1.36), seg=12)]
    c = box(4.5, 0.26, 1.26, mat('cloth', '#b9a37c', 1), (0, 1.0, 0.68), r=0.11, seg=4, cuts=8); q.append(rough(c, 0.02, 1.6, 2)); return join(q, 'windowseat')


if __name__ == '__main__':
    reset(); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/parlor.glb'
    objs = [f() for f in (mantel, archwin, curtain, windowseat)]
    bake_ao(objs, 0.5, 24, ground=False, k=0.75); export(out, objs)
