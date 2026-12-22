"""放照片的家具和坐具：木相框、桌上立式相框、画架、屏风、宫灯、展示栏，以及椅子、条凳、鼓凳。
照片都是 1×1，由网页贴上去：相框中心在原点，照片面在 z=0.05。frame / wood 是留给网页换颜色的材质。
用法：python3 tools/blender/memo.py /tmp/memo.glb [--save]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj
TAU = math.tau; V = Vector
mixl = lambda a, b, k: tuple(a[i] + (b[i] - a[i]) * max(0, min(1, k)) for i in range(3))
wood = lambda: mat('wood', '#7a4a2c', 0.55); fr = lambda: mat('frame', '#7a4a2c', 0.42, 0.0); gild = lambda: mat('gild', '#d9a946', 0.35, 0.6); matte = lambda: mat('mount', '#f4ecdc', 0.9)
def grain(o, f=1.0, ax=1):
    s = [9 * f, 9 * f, 9 * f]; s[ax] = 1.2 * f; return tint(o, lambda c: (lambda k: (k, k * 0.98, k * 0.95))(0.86 + 0.2 * noise.noise(V((c.x * s[0], c.y * s[1], c.z * s[2]))) + 0.07 * noise.noise(c * 26)))


def moulding(w, h, prof, m):
    """带斜接角的线脚框：prof=[(往外, 往前)]，w×h 是内口"""
    bm = bmesh.new(); C = [(-1, -1), (1, -1), (1, 1), (-1, 1)]; rows = [[bm.verts.new((sx * (w / 2 + o), sy * (h / 2 + o), z)) for o, z in prof] for sx, sy in C]
    for i in range(4):
        A, B = rows[i], rows[(i + 1) % 4]
        for k in range(len(prof)): bm.faces.new((A[k], A[(k + 1) % len(prof)], B[(k + 1) % len(prof)], B[k]))
    o = _obj(bm, m); mod(o, 'EDGE_SPLIT', split_angle=0.6); return o
PROF = [(-0.02, 0), (-0.02, 0.05), (0.0, 0.075), (0.03, 0.08), (0.045, 0.065), (0.07, 0.075), (0.1, 0.11), (0.135, 0.115), (0.155, 0.09), (0.16, 0.0)]
def frame_parts(z=0.0):
    inner = [(-0.02, 0.045), (-0.02, 0.07), (0.015, 0.082), (0.02, 0.05)]
    q = [box(1.14, 1.14, 0.03, matte(), (0, 0, 0.028), r=0), moulding(1.14, 1.14, PROF, fr()), moulding(1.13, 1.13, inner, gild())]; return [move(o, (0, 0, z)) for o in q]
def frame(): return join(frame_parts(), 'frame')
def standframe():
    """桌上相框：底边在 y=0，往后微微仰，背后一根支脚"""
    q = [move(o, (0, 0.73, 0)) for o in frame_parts()] + [box(0.22, 1.2, 0.03, fr(), (0, 0.58, -0.02), r=0.01)]
    for o in q: move(o, (0, 0, 0), (-0.17, 0, 0))
    q.append(move(box(0.2, 1.05, 0.03, fr(), (0, 0.5, 0), r=0.01), (0, 0.0, -0.5), (0.32, 0, 0))); return join(q, 'standframe')


def easel():
    """三脚画架，高 3.1；托板在 y=1.02，框靠在上面。照片中心约在 y=1.78"""
    q = []; g = lambda o: grain(o)
    for s in (-1, 1): q.append(g(tube([(s * 0.72, 0.02, 0.32), (s * 0.12, 2.95, -0.22)], 0.042, wood(), 8, 4))); q.append(ball(0.06, wood(), (s * 0.72, 0.04, 0.32), (1, 0.7, 1), 10))
    q += [g(tube([(0, 0.02, -1.0), (0, 2.8, -0.26)], 0.04, wood(), 8, 4)), g(box(0.075, 2.75, 0.05, wood(), (0, 1.72, -0.055), (-0.18, 0, 0), r=0.012)), g(box(1.3, 0.09, 0.05, wood(), (0, 0.62, 0.2), (-0.18, 0, 0), r=0.015)), g(box(0.5, 0.08, 0.05, wood(), (0, 2.6, -0.17), (-0.18, 0, 0), r=0.015))]
    q += [g(box(1.62, 0.07, 0.2, wood(), (0, 1.0, 0.2), r=0.018)), g(box(1.62, 0.1, 0.03, wood(), (0, 1.05, 0.3), r=0.01)), cyl(0.05, 0.05, 0.1, gild(), 14, (0, 0.88, 0.17), (math.pi / 2, 0, 0), 0.01), cyl(0.05, 0.05, 0.1, gild(), 14, (0, 2.52, -0.1), (math.pi / 2, 0, 0), 0.01)]
    return join(q, 'easel')


def screenpanel():
    """屏风的一扇：宽 1.36，高 3.5。上下两个 1×1 的框芯（中心 y=1.42、2.62），下面雕花裙板"""
    q = []; W, H = 1.36, 3.5; g = lambda o: grain(o)
    for s in (-1, 1): q += [g(box(0.1, H, 0.1, wood(), (s * (W / 2 - 0.05), H / 2, 0), r=0.018)), box(0.13, 0.1, 0.14, gild(), (s * (W / 2 - 0.05), 0.05, 0), r=0.015), lathe([(0, 0), (0.05, 0.0), (0.065, 0.05), (0.03, 0.09), (0, 0.13)], gild(), 12, (s * (W / 2 - 0.05), H, 0))]
    for y in (0.2, 0.76, 2.02, 3.24): q.append(g(box(W - 0.1, 0.09, 0.08, wood(), (0, y, 0), r=0.014)))
    q.append(box(W - 0.14, 0.5, 0.03, mat('silkboard', '#e9dcc2', 0.9), (0, 0.48, 0), r=0))
    for s in (-1, 1): q.append(tube([(s * 0.05, 0.48, 0.03), (s * 0.16, 0.6, 0.03), (s * 0.3, 0.52, 0.03), (s * 0.24, 0.42, 0.03), (s * 0.4, 0.38, 0.03), (s * 0.5, 0.52, 0.03)], 0.016, gild(), 6, 24))
    q.append(ball(0.06, gild(), (0, 0.48, 0.03), (1, 1, 0.4), 12))
    for y in (1.42, 2.62): q += [box(1.12, 1.12, 0.03, mat('silkboard', '#e9dcc2', 0.9), (0, y, 0), r=0)] + [move(moulding(1.02, 1.02, [(0, 0.02), (0, 0.05), (0.035, 0.05), (0.035, 0.02)], gild()), (0, y, 0))]
    for i in range(7): x = -0.48 + i * 0.16; q.append(box(0.022, 0.18, 0.03, wood(), (x, 3.36, 0), r=0))
    q.append(g(box(W - 0.1, 0.05, 0.06, wood(), (0, 3.46, 0), r=0.01)))
    return join(q, 'screenpanel')


def palacelamp():
    """落地宫灯：四面 1×1 的画屏（中心 y=2.55，面在 z=±0.56），翘角顶，流苏，雕花底座"""
    q = []; w = wood(); C = 0.54; y0, y1 = 2.0, 3.1
    q += [lathe([(0, 0), (0.62, 0), (0.62, 0.08), (0.5, 0.14), (0.2, 0.2), (0.12, 0.34), (0.1, 0.5)], w, 28), cyl(0.075, 0.095, 1.35, w, 16, (0, 1.05, 0)), lathe([(0.08, 1.0), (0.15, 1.05), (0.15, 1.12), (0.08, 1.17)], gild(), 20), lathe([(0.09, 1.66), (0.2, 1.74), (0.5, 1.84), (0.58, 1.86), (0.58, 1.92), (0, 1.92)], w, 28)]
    for k in range(4): a = k * TAU / 4; q.append(move(tube([(0.1, 1.45, 0), (0.28, 1.5, 0), (0.42, 1.68, 0), (0.55, 1.86, 0)], 0.03, w, 6, 12), (0, 0, 0), (0, a, 0)))
    for y in (y0 - 0.04, y1 + 0.04): q.append(box(1.24, 0.09, 1.24, w, (0, y, 0), r=0.02))
    for sx in (-1, 1):
        for sz in (-1, 1):
            q.append(box(0.08, y1 - y0 + 0.1, 0.08, w, (sx * C * 1.04, (y0 + y1) / 2, sz * C * 1.04), r=0.014))
            q.append(tube([(sx * 0.55, y1 + 0.1, sz * 0.55), (sx * 0.78, y1 + 0.13, sz * 0.78), (sx * 0.92, y1 + 0.34, sz * 0.92)], lambda t: 0.045 - 0.02 * t, gild(), 7, 14)); q.append(ball(0.05, gild(), (sx * 0.92, y1 + 0.36, sz * 0.92), seg=10))
            q += [tube([(sx * 0.9, y1 + 0.3, sz * 0.9), (sx * 0.9, y1 - 0.02, sz * 0.9)], 0.008, gild(), 4, 3), ball(0.045, mat('tassel', '#c8242a', 0.7), (sx * 0.9, y1 - 0.05, sz * 0.9), seg=10), lathe([(0.03, 0), (0.055, -0.08), (0.06, -0.5), (0, -0.5)], mat('tassel', '#c8242a', 0.7), 12, (sx * 0.9, y1 - 0.08, sz * 0.9), wob=lambda a, y: 1 + 0.14 * math.cos(a * 6))]
    bm = bmesh.new(); N = 10; prof = lambda t: 0.72 * (1 - t) ** 1.7      # 四坡顶
    for f in range(4):
        a = f * TAU / 4; rows = [[bm.verts.new(V((math.cos(a) * (0.12 + 0.62 * t) - math.sin(a) * u * (0.12 + 0.62 * t), y1 + 0.1 + prof(t) + 0.1 * abs(u) ** 4 * t, math.sin(a) * (0.12 + 0.62 * t) + math.cos(a) * u * (0.12 + 0.62 * t)))) for u in [(j / 4 - 1) for j in range(9)]] for t in [i / N for i in range(N + 1)]]
        for A, B in zip(rows, rows[1:]):
            for k in range(8): bm.faces.new((A[k], A[k + 1], B[k + 1], B[k]))
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); q.append(mod(_obj(bm, w), 'SOLIDIFY', thickness=0.03, offset=0)); q.append(lathe([(0.2, 0), (0.2, 0.06), (0.1, 0.12), (0.17, 0.24), (0.08, 0.34), (0, 0.5)], gild(), 20, (0, y1 + 0.8, 0)))
    q.append(box(1.0, y1 - y0, 1.0, mat('paper', '#ffe2b4', 0.8, 0, '#ffb870', 0.8), (0, (y0 + y1) / 2, 0), r=0)); return join(q, 'palacelamp')


def board():
    """公园展示栏：两根立柱、小坡顶、一块软木板，能放 2 行 3 列照片（中心 x=-1.15/0/1.15，y=1.62/2.78）"""
    q = []; g = lambda o, a=1: grain(o, 1, a); W = 3.7
    for s in (-1, 1): q += [g(box(0.17, 3.7, 0.17, wood(), (s * (W / 2 + 0.05), 1.85, 0), r=0.025)), box(0.34, 0.16, 0.34, mat('stone', '#a29c94', 0.95), (s * (W / 2 + 0.05), 0.08, 0), r=0.03)]
    q += [g(box(W, 0.14, 0.13, wood(), (0, y, 0), r=0.02), 0) for y in (0.92, 3.48)] + [box(W - 0.04, 2.46, 0.05, mat('cork', '#c49a66', 0.95), (0, 2.2, 0), r=0)]
    tint(q[-1], lambda c: (lambda k: (k, k, k))(0.88 + 0.22 * noise.noise(c * 14)))
    for s in (-1, 1):
        for i in range(9): q.append(g(box(W + 0.7, 0.045, 0.13, mat('roof', '#5a3a2c', 0.8), (0, 3.98 - i * 0.05, s * (0.06 + i * 0.075)), (s * 0.58, 0, 0), r=0.01), 0))
        q.append(g(box(0.1, 0.1, 1.2, wood(), (s * (W / 2 + 0.05), 3.68, 0), r=0.02), 2))
    q.append(g(box(W + 0.74, 0.09, 0.14, wood(), (0, 4.04, 0), r=0.02), 0)); return join(q, 'board')


def chair():
    """木靠背椅：座高 0.62，配 0.95 高的桌子。朝 +z"""
    q = []; g = grain; W, D, H = 0.72, 0.68, 0.62
    q.append(g(box(W, 0.07, D, wood(), (0, H, 0), r=0.03, seg=3), 1, 2))
    for s in (-1, 1): q += [g(tube([(s * 0.29, H, 0.27), (s * 0.32, 0.0, 0.31)], lambda t: 0.036 - 0.01 * t, wood(), 10, 4)), g(tube([(s * 0.33, 0.0, -0.36), (s * 0.3, H, -0.28), (s * 0.3, 1.1, -0.34), (s * 0.29, 1.55, -0.47)], lambda t: 0.028 + 0.012 * math.sin(t * math.pi), wood(), 10, 16)), g(tube([(s * 0.305, 0.24, 0.3), (s * 0.315, 0.24, -0.33)], 0.018, wood(), 8, 3), 1, 2)]
    q += [g(tube([(-0.36, 1.53, -0.45), (0, 1.62, -0.52), (0.36, 1.53, -0.45)], 0.042, wood(), 8, 16, flat=0.7), 1, 0), g(tube([(-0.31, 0.2, 0.3), (0.31, 0.2, 0.3)], 0.018, wood(), 8, 3), 1, 0), g(tube([(-0.3, 0.92, -0.32), (0, 0.92, -0.36), (0.3, 0.92, -0.32)], 0.024, wood(), 8, 8), 1, 0)]
    for i in range(5): x = (i - 2) * 0.115; q.append(g(tube([(x, 0.92, -0.35), (x, 1.25, -0.42 - 0.02 * (2 - abs(i - 2))), (x, 1.56, -0.5)], 0.016, wood(), 6, 8, flat=1.4)))
    q.append(box(W - 0.1, 0.07, D - 0.1, mat('cushion', '#b03a34', 0.95), (0, H + 0.06, 0.01), r=0.035, seg=3)); return join(q, 'chair')
def bench():
    """条凳：长 1.7，座高 0.6"""
    q = [grain(box(1.7, 0.08, 0.4, wood(), (0, 0.6, 0), r=0.02), 1, 0)]
    for s in (-1, 1):
        for z in (-1, 1): q.append(grain(tube([(s * 0.62, 0.58, z * 0.11), (s * 0.74, 0.0, z * 0.22)], 0.04, wood(), 6, 3)))
        q.append(grain(box(0.05, 0.06, 0.3, wood(), (s * 0.69, 0.25, 0), r=0.01)))
    q.append(grain(box(1.3, 0.06, 0.05, wood(), (0, 0.46, 0), r=0.01), 1, 0)); return join(q, 'bench')
def drumstool():
    """鼓凳：座高 0.62，圆鼓身镂空，上下两圈鼓钉，锦垫"""
    q = [lathe([(0, 0.02), (0.3, 0.02), (0.32, 0.06), (0.3, 0.1), (0.27, 0.1)], wood(), 32), lathe([(0.27, 0.52), (0.3, 0.52), (0.33, 0.56), (0.32, 0.6), (0, 0.6)], wood(), 32), lathe([(0, 0.6), (0.29, 0.6), (0.31, 0.63), (0.28, 0.68), (0, 0.7)], mat('cushion', '#b03a34', 0.95), 32)]
    for i in range(8):
        a = i / 8 * TAU; q.append(tube([(math.cos(a) * r, y, math.sin(a) * r) for r, y in ((0.29, 0.08), (0.38, 0.2), (0.41, 0.31), (0.38, 0.42), (0.3, 0.54))], 0.036, wood(), 7, 14))
    for y, r in ((0.075, 0.325), (0.565, 0.335)): q += [ball(0.016, gild(), (math.cos(i / 24 * TAU) * r, y, math.sin(i / 24 * TAU) * r), seg=6) for i in range(24)]
    return join(q, 'drumstool')


if __name__ == '__main__':
    reset(); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/memo.glb'
    objs = [f() for f in (frame, standframe, easel, screenpanel, palacelamp, board, chair, bench, drumstool)]
    bake_ao(objs, 0.4, 24, ground=False, k=0.7); export(out, objs)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath=out.replace('.glb', '.blend'))
