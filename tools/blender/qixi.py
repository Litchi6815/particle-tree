"""七夕：云团、玫瑰（喜鹊和仙岛在 extra.py）。
用法：python3 tools/blender/qixi.py /tmp/qixi.glb [--save]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj

TAU = math.tau
mixl = lambda a, b, k: tuple(a[i] + (b[i] - a[i]) * max(0, min(1, k)) for i in range(3))
V = Vector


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
    c = clouds(); bake_ao(c, 0.9, 32, ground=False, k=0.45, warm=(0.85, 0.8, 1.0)); objs += c; objs += [low(o, o.name.split('.')[0] + 'low', 0.22) for o in c]
    r = rose(); bake_ao(r, 0.06, 32, ground=False, k=0.7); objs += r
    export(out, objs)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath='/tmp/qixi.blend')
