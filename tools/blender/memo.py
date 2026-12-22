"""墙上的木相框，以及椅子、条凳、鼓凳。别的放照片的小物件在 snap.py。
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


def moulding(w, h, prof, m, cuts=1):
    """带斜接角的线脚框：prof=[(往外, 往前)]，w×h 是内口。cuts 是每边分几段（角上有花饰时多分几段，暗部才不会拉成一长条）"""
    bm = bmesh.new(); C = [(-1, -1), (1, -1), (1, 1), (-1, 1)]; rows = [[bm.verts.new((sx * (w / 2 + o), sy * (h / 2 + o), z)) for o, z in prof] for sx, sy in C]
    for i in range(4):
        A, Z = rows[i], rows[(i + 1) % 4]
        for j in range(1, cuts + 1):
            B = Z if j == cuts else [bm.verts.new(a.co.lerp(z.co, j / cuts)) for a, z in zip(rows[i], Z)]
            for k in range(len(prof)): bm.faces.new((A[k], A[(k + 1) % len(prof)], B[(k + 1) % len(prof)], B[k]))
            A = B
    o = _obj(bm, m); mod(o, 'EDGE_SPLIT', split_angle=0.6); return o
PROF = [(-0.02, 0), (-0.02, 0.05), (0.0, 0.075), (0.03, 0.08), (0.045, 0.065), (0.07, 0.075), (0.1, 0.11), (0.135, 0.115), (0.155, 0.09), (0.16, 0.0)]
def frame_parts(z=0.0):
    inner = [(-0.02, 0.045), (-0.02, 0.07), (0.015, 0.082), (0.02, 0.05)]
    q = [box(1.14, 1.14, 0.03, matte(), (0, 0, 0.028), r=0), moulding(1.14, 1.14, PROF, fr()), moulding(1.13, 1.13, inner, gild())]; return [move(o, (0, 0, z)) for o in q]
def frame(): return join(frame_parts(), 'frame')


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
    objs = [f() for f in (frame, chair, bench, drumstool)]
    bake_ao(objs, 0.4, 24, ground=False, k=0.7); export(out, objs)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath=out.replace('.glb', '.blend'))
