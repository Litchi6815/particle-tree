"""花草树木：每一片叶子、每一朵花都是立体的小面，不贴图。树分三档：近处（名字）、中间（名字2）、远处（名字3）。
叶子的法线跟着整团树冠走，明暗是一大块一大块的，不会碎。原点在根部，朝上 +y，树高 7 左右，草和花按真实大小。
用法：python3 tools/blender/plants.py /tmp/plant.glb [只做这几种…]"""
import sys, os, random, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from arch import L, dim
from xmas import mix, sst
from mathutils import noise
V = Vector; TAU = math.tau; UP = V((0, 1, 0))
GA = 2.39996
# 叶形：y 是叶尖方向，x 是两侧，z 朝叶面外。每种给出顶点、三角、每个顶点的明暗
SHAPE = {
    'oval': ([(0, 0, 0), (-.27, .42, .10), (0, 1, -.06), (.27, .42, .10)], [(0, 3, 2), (0, 2, 1)], (.80, 1.0, 1.10, .94)),
    'long': ([(0, 0, 0), (-.12, .40, .04), (0, 1, -.10), (.12, .40, .04)], [(0, 3, 2), (0, 2, 1)], (.82, 1.0, 1.12, .92)),
    'round': ([(0, 0, 0), (-.36, .34, .08), (-.26, .82, .04), (0, 1, 0), (.26, .82, .04), (.36, .34, .08)], [(0, 5, 4), (0, 4, 3), (0, 3, 2), (0, 2, 1)], (.8, .96, 1.05, 1.1, 1.0, .92)),
    'fan': ([(0, 0, 0), (-.52, .66, .10), (-.30, .96, .02), (0, .88, .06), (.30, .96, .02), (.52, .66, .10)], [(0, 5, 4), (0, 4, 3), (0, 3, 2), (0, 2, 1)], (.72, 1.0, 1.1, 1.0, 1.1, .96)),
    'maple': ([(0, .30, .05), (0, 0, 0), (.16, .16, 0), (.50, .18, -.06), (.28, .42, .02), (.46, .72, -.06), (.15, .62, .02), (0, 1.0, -.06), (-.15, .62, .02), (-.46, .72, -.06), (-.28, .42, .02), (-.50, .18, -.06), (-.16, .16, 0)], [(0, i, i + 1 if i < 12 else 1) for i in range(1, 13)], (.90, .8, .9, 1.1, .92, 1.12, .92, 1.15, .92, 1.12, .92, 1.1, .9)),
    'maple2': ([(0, 0, 0), (.50, .30, -.04), (.20, .52, .04), (0, 1.0, -.04), (-.20, .52, .04), (-.50, .30, -.04)], [(0, 1, 2), (0, 2, 3), (0, 3, 4), (0, 4, 5)], (.85, 1.05, .95, 1.12, .95, 1.05)),
    'blade': ([(-.035, 0, 0), (.035, 0, 0), (-.030, .5, .02), (.030, .5, .02), (0, 1, -.06)], [(0, 1, 3), (0, 3, 2), (2, 3, 4)], (.62, .62, .92, .92, 1.15)),
}
FIVE2 = lambda w=.52, cup=.16: ([(0, 0, 0)] + [(math.sin(a + e) * r, math.cos(a + e) * r, z) for a in [i / 5 * TAU for i in range(5)] for e, r, z in ((-w, .74, cup * .8), (0, 1.0, cup), (w, .74, cup * .8))], [t for i in range(5) for b in [1 + i * 3] for t in ((0, b, b + 1), (0, b + 1, b + 2))])
FIVE = lambda w=.40, cup=.18: ([(0, 0, 0)] + [(math.sin(a + e) * r, math.cos(a + e) * r, z) for a in [i / 5 * TAU for i in range(5)] for e, r, z in ((-w, .62, cup * .7), (-.12, .98, cup), (.12, .98, cup), (w, .62, cup * .7))], [t for i in range(5) for b in [1 + i * 4] for t in ((0, b, b + 1), (0, b + 1, b + 2), (0, b + 2, b + 3))])
SIX = lambda w=.42, cup=.6, r0=1.0: ([(0, 0, 0)] + [(math.sin(a + e) * r, math.cos(a + e) * r, z) for a in [i / 6 * TAU for i in range(6)] for e, r, z in ((-w, .42 * r0, cup * .55), (0, .46 * r0, cup), (w, .42 * r0, cup * .55))], [t for i in range(6) for b in [1 + i * 3] for t in ((0, b, b + 1), (0, b + 1, b + 2))])


class Grow:
    """一株植物。每个面都不和别的面共用顶点，颜色和法线自己给"""
    def __init__(s, seed=1): s.R = random.Random(seed); s.m = {}
    def bag(s, m): return s.m.setdefault(m, dict(v=[], f=[], c=[], n=[]))
    def put(s, P, F, C, N, m='leafy'):
        b = s.bag(m); k = len(b['v']); b['v'] += P; b['c'] += C; b['n'] += N; b['f'] += [tuple(i + k for i in f) for f in F]
    def card(s, p, x, y, w, h, cell, C, N, foot=False):
        """一簇叶子：一张小面，图案取自 clumps.webp 第 cell 格。C、N 是左下、右下、右上、左上四角的颜色和法线；foot 时 p 在底边中间"""
        b = s.bag('leafcard'); b.setdefault('u', []); u0, v0 = cell % 4 / 4, 1 - (cell // 4 + 1) / 4; e = .002; a, c = (0, 1) if foot else (-.5, .5)
        b['u'] += [(u0 + e, v0 + e), (u0 + .25 - e, v0 + e), (u0 + .25 - e, v0 + .25 - e), (u0 + e, v0 + .25 - e)]; s.put([p - x * (w / 2) + y * (h * a), p + x * (w / 2) + y * (h * a), p + x * (w / 2) + y * (h * c), p - x * (w / 2) + y * (h * c)], [(0, 1, 2), (0, 2, 3)], C, N, 'leafcard')
    def puff(s, c, r, n, size, cell, lo, hi, cc, sq=.85, var=.08, core=True, flat=.55, top=None, dark=.16):
        """一团叶子（远一些的树）：里面一层暗的，外面 n 张叶簇朝各个方向错开。颜色和受光都跟着整团树冠走，看不出是一张张的"""
        R = s.R; o = R.random() * 9; A, B = L(lo), L(hi)
        if core: s.blob(c, r * .44, dim(mix(A, B, dark * .5), .74), 1, sq, cc)
        for i in range(n):
            y = 1 - 2 * (i + .5) / n * .94; a = i * GA + o; e = math.sqrt(max(0, 1 - y * y)); d = V((math.cos(a) * e, y, math.sin(a) * e)); rr = r * R.uniform(.44, .72); p = c + V((d.x * rr, d.y * rr * sq, d.z * rr)); t = V((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-1, 1)))
            nz = (d * flat + t * .62).normalized(); y_ = (UP + t * .55); y_ = (y_ - nz * y_.dot(nz)); y_ = y_.normalized() if y_.length > .05 else nz.orthogonal().normalized(); x_ = y_.cross(nz); w = size * R.uniform(.86, 1.16); j = R.uniform(-var, var); C, N = [], []
            for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                q = p + (x_ * u + y_ * v) * w * .5; g = (q - cc).normalized(); l = (q - c) / r; k = .46 + .34 * max(-1, min(1, l.y / sq)) + .32 * g.y + j; C.append(mix(mix(A, B, min(1.1, max(0, k))), L(top), max(0, k - .8) * 1.4) if top else mix(A, B, min(1.12, max(0, k)))); N.append((g * .85 + l.normalized() * .35 + UP * .12).normalized())
            s.card(p, x_, y_, w, w, cell, C, N)
    def leaf(s, kind, p, d, nz, size, col, tip=None, nrm=None, w=1, k=1):
        """在 p 处长一片叶：尖朝 d，叶面朝 nz；col 到 tip 是根到尖的颜色，nrm 是受光用的法线"""
        P, F, K = SHAPE[kind]; d = d.normalized(); x = d.cross(nz); x = x.normalized() if x.length > 1e-4 else d.orthogonal().normalized(); z = x.cross(d); a, b = L(col), L(tip or col); n = (nrm or z).normalized()
        s.put([p + x * (q[0] * size * w) + d * (q[1] * size) + z * (q[2] * size) for q in P], F, [dim(mix(a, b, min(1, max(0, q[1]))), e * k) for q, e in zip(P, K)], [(n + x * (q[0] * .5)).normalized() for q in P])
    def flower(s, shape, p, nz, size, c0, c1, nrm=None, roll=None, eye=None, k=1):
        """一朵花：c0 花心 c1 花瓣，nz 朝哪边开"""
        P, F = shape; nz = nz.normalized(); x = nz.orthogonal().normalized(); a = s.R.random() * TAU if roll is None else roll; x = x * math.cos(a) + nz.cross(x) * math.sin(a); y = nz.cross(x); A, B = L(c0), L(c1); n = nrm or nz
        s.put([p + (x * q[0] + y * q[1] + nz * q[2]) * size for q in P], F, [dim(mix(A, B, sst(.05, .62, math.hypot(q[0], q[1]))), k) for q in P], [(n * 1.2 + (x * q[0] + y * q[1]) * .7).normalized() for q in P])
        if eye: r = size * .20; Q = [p + nz * (size * .10)] + [p + (x * math.cos(i * TAU / 5) + y * math.sin(i * TAU / 5)) * r + nz * size * .06 for i in range(5)]; s.put(Q, [(0, i + 1, (i + 1) % 5 + 1) for i in range(5)], [L(eye)] * 6, [nz] * 6)
    def limb(s, pts, r0, r1, c0='#6a4a44', c1='#a8806c', seg=7, n=8, m='bark', knob=.10):
        """一根枝：弯的管子，越往上越细"""
        Q = spline(pts, n) if len(pts) > 2 else [V(p) for p in pts]; n = len(Q); T = [(Q[min(i + 1, n - 1)] - Q[max(i - 1, 0)]).normalized() for i in range(n)]; x = T[0].orthogonal().normalized(); P, N, C, F = [], [], [], []; A, B = L(c0), L(c1)
        for i in range(n):
            t = i / (n - 1); x = (x - T[i] * x.dot(T[i])).normalized(); y = T[i].cross(x); r = r0 + (r1 - r0) * t
            for j in range(seg): a = j / seg * TAU; e = x * math.cos(a) + y * math.sin(a); q = Q[i] + e * r * (1 + knob * noise.noise(Q[i] * 3.1 + e * 1.4) * 2); P.append(q); N.append(e); C.append(mix(A, B, .45 + .55 * noise.noise(q * 2.3) + .35 * e.y + .25 * t))
        for i in range(n - 1):
            for j in range(seg): k = (j + 1) % seg; F += [(i * seg + j, i * seg + k, (i + 1) * seg + k), (i * seg + j, (i + 1) * seg + k, (i + 1) * seg + j)]
        P.append(Q[-1] + T[-1] * r1 * .6); N.append(T[-1]); C.append(B); F += [((n - 1) * seg + j, (n - 1) * seg + (j + 1) % seg, len(P) - 1) for j in range(seg)]; s.put(P, F, C, N, m); return Q
    def blob(s, c, r, col, sub=1, sq=1.0, cc=None):
        """叶团里面那一层暗的，从叶缝里看不穿"""
        bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1); bm.verts.ensure_lookup_table(); P = []; N = []
        for v in bm.verts: d = v.co.normalized(); P.append(c + V((d.x, d.y * sq, d.z)) * r * (1 + .16 * noise.noise(d * 2.2 + c))); N.append((d + ((c - cc) * .5 if cc else V((0, 0, 0)))).normalized())
        s.put(P, [tuple(v.index for v in f.verts) for f in bm.faces], [dim(col, .86 + .22 * p.y / 8 + .12 * n.y) for p, n in zip(P, N)], N); bm.free()
    def clump(s, c, r, n, size, kind, lo, hi, cc, sq=.82, top=None, core=None, sub=1, hang=.25, w=1, bloom=None, share=0, var=.12, cover=0):
        """一团叶子：lo 是背阴和靠里的颜色，hi 是朝天的颜色；bloom(位置, 朝向, 明暗) 有 share 的机会换成一朵花"""
        R = s.R; o = R.random() * 9
        if core is not False: s.blob(c, r * .70, core or mix(L(lo), L(hi), .16), sub, sq, cc)
        for i in range(n):
            y = 1 - 2 * (i + .5) / n * (1 - cover * .5); a = i * GA + o; e = math.sqrt(max(0, 1 - y * y)); d = V((math.cos(a) * e, y, math.sin(a) * e)); rr = r * (R.uniform(.66, 1.06) + .16 * noise.noise(d * 2.4 + c)); p = c + V((d.x * rr, d.y * rr * sq, d.z * rr)); q = (d * .55 + (p - cc).normalized() * .75 + UP * .12).normalized()
            k = .5 + .42 * d.y + .30 * ((p - cc).normalized().y) + R.uniform(-var, var) * 1.6; f = mix(L(lo), L(hi), min(1.15, max(0, k)))
            if bloom and R.random() < share: bloom(p, q, k); continue
            t = V((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-1, 1))); t = (t - d * t.dot(d)).normalized(); s.leaf(kind, p - d * size * .1, t * .85 + d * .42 - UP * hang, (d + t * R.uniform(-.3, .3)).normalized(), size * R.uniform(.78, 1.22), f, top and mix(f, L(top), .5), q, w)
    def done(s, name):
        parts = []
        for m, b in s.m.items():
            me = bpy.data.meshes.new(name); me.from_pydata(b['v'], [], b['f']); me.shade_smooth(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); me.materials.append(mat(m, '#ffffff', .85))
            if b.get('u'): uv = me.uv_layers.new(name='UV'); uv.data.foreach_set('uv', [e for l in me.loops for e in b['u'][l.vertex_index]])
            a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', [x for c in b['c'] for x in (*c, 1)]); me.normals_split_custom_set_from_vertices([tuple(n) for n in b['n']]); parts.append(o)
        bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in parts]; bpy.context.view_layer.objects.active = parts[0]
        if len(parts) > 1: bpy.ops.object.join()
        o = bpy.context.view_layer.objects.active; o.name = o.data.name = name; return o


# ---------- 树 ----------
def crown(R, n, env, gap=.55):
    """在树冠的外形（几个椭球）里挑 n 个叶团的中心：先占外面一圈，彼此隔开"""
    out = []
    for t in range(n * 60):
        c, r = env[R.randrange(len(env))]; y = R.uniform(-.55, 1); a = R.random() * TAU; e = math.sqrt(1 - y * y) if abs(y) < 1 else 0; k = R.uniform(.62, .86) if len(out) % 5 else R.uniform(.1, .5); p = V((c[0] + math.cos(a) * e * r[0] * k, c[1] + y * r[1] * k, c[2] + math.sin(a) * e * r[2] * k))
        if all((p - q).length > gap * (1 - t / (n * 70)) * r[0] for q in out): out.append(p)
        if len(out) >= n: break
    return out


CELL = {'oval': 0, 'round': 1, 'maple': 2, 'fan': 3, 'long': 8}


def tree(name, seed, env, n, cr, size, kind, lo, hi, per, top=None, trunk=(.26, .15), fork=2.2, lean=(0, 0), bark=('#6a4a44', '#b08a74'), sq=.82, hang=.25, bloom=None, share=0, core=None, far=None, w=1, gap=.55, flare=1.5, twist=.25, limbs=True, cell=None, tone=None):
    """一棵树的四档，第四档给远处成片的林子。env 树冠外形；n 团叶、每团半径 cr、每团 per 片叶；fork 是分叉的高度"""
    def f(lod):
        s = Grow(seed); R = s.R; P = crown(R, n, env, gap); cc = V((sum(p.x for p in P) / n, sum(p.y for p in P) / n - .6, sum(p.z for p in P) / n)); r0, r1 = trunk; T = [V((0, -.15, 0)), V((lean[0] * .25 + twist * R.uniform(-.5, .5), fork * .5, lean[1] * .25 + twist * R.uniform(-.5, .5))), V((lean[0] * .6, fork, lean[1] * .6)), V((cc.x * .8 + lean[0] * .4, (fork + cc.y) * .52, cc.z * .8 + lean[1] * .4))]; seg = (9, 7, 4, 3)[lod]
        Q = s.limb(T, r0, r1 * .72, *bark, seg=seg, n=(12, 8, 4, 2)[lod])
        if lod == 0:      # 树根张开
            for i in range(5): a = i / 5 * TAU + R.random(); s.limb([(math.cos(a) * r0 * .30, .72, math.sin(a) * r0 * .30), (math.cos(a) * r0 * .86, .20, math.sin(a) * r0 * .86), (math.cos(a) * r0 * flare * 1.4, -.06, math.sin(a) * r0 * flare * 1.4)], r0 * .34, r0 * .18, *bark, seg=5, n=5)
        if limbs and lod < 3:
            for i, p in enumerate(sorted(P, key=lambda q: q.y)):
                if lod == 2 and i % 3: continue
                b = Q[min(len(Q) - 1, max(int(len(Q) * .52), round((len(Q) - 1) * min(1, .5 + .5 * (p.y - fork) / max(.1, cc.y + 1.5 - fork)))))]; h = p - b; m = b + h * .5 + V((0, -.10 * h.length, 0)) + V((R.uniform(-.1, .1), R.uniform(-.1, .1), R.uniform(-.1, .1))) * h.length; s.limb([b, m, p], r1 * min(.62, .34 + .10 * h.length), .025, *bark, seg=5 if lod == 0 else 4 - lod // 2, n=6 if lod == 0 else 5 - lod)
        if lod:
            a, b = tone or (lo, hi); K = CELL[kind] if cell is None else cell; ax = max(e[1][0] for e in env)
            if lod == 3:
                P = crown(R, 6, env, .8); K = 15 if cell is None else cell
                for p in P: s.puff(p, cr * 1.45 * R.uniform(.86, 1.12), 4, cr * 2.45, K, mix(L(a), L(b), .16), b, cc, sq, .12, True, .7, top, .5)
            else:
                for p in P: s.puff(p, cr * R.uniform(.9, 1.15), (19, 8)[lod - 1], cr * (1.24, 1.66)[lod - 1], K, a, b, cc, sq, .10, True, .5, top); lod == 1 and share and name == 'osman' and s.puff(p, cr, 4, cr * 1.2, 10, '#ffa820', '#ffd058', cc, sq, 0, False)
            return s.done(name + ('', '2', '3', '4')[lod])
        a, b = tone or (lo, hi); K = CELL[kind] if cell is None else cell
        for p in P: r = cr * R.uniform(.82, 1.18); s.puff(p, r, 30, cr * 1.02, K, a, b, cc, sq, .10, True, .5, top); s.clump(p, r * 1.06, per // 5, size * .66, {'maple': 'maple2'}.get(kind, kind), lo, hi, cc, sq, top, False, 1, hang, w, bloom and (lambda p, q, k: bloom(s, p, q, k, .55, 0)), share)
        return s.done(name + ('', '2', '3')[lod])
    return {name: lambda: f(0), name + '2': lambda: f(1), name + '3': lambda: f(2), name + '4': lambda: f(3)}


def blossom(c0, c1, c2, size, eye='#ffe08a'):
    def f(s, p, q, k, ss, lod):
        n = (q + V((s.R.uniform(-.5, .5), s.R.uniform(-.3, .5), s.R.uniform(-.5, .5)))).normalized(); c = mix(L(c1), L(c2), min(1, max(0, k)))
        if lod == 0: s.flower(FIVE2(), p, n, size * ss * s.R.uniform(.85, 1.15), c0, c, q)
        else: s.leaf('round', p, n.orthogonal(), n, size * ss * 1.5, c, c, q)
    return f


def dots(cols, size):
    """小碎花、小果子：一颗颗小四面体"""
    def f(s, p, q, k, ss, lod):
        c = L(s.R.choice(cols)); e = size * ss * .8; x = q.orthogonal().normalized(); y = q.cross(x)
        s.put([p + q * e, p + x * e * .7, p - x * e * .35 + y * e * .6, p - x * e * .35 - y * e * .6], [(0, 1, 2), (0, 2, 3), (0, 3, 1)], [dim(c, 1.1), c, c, dim(c, .9)], [q] * 4)
    return f


E = lambda x, y, z, a, b, c: ((x, y, z), (a, b, c))
TREES = {}
TREES.update(tree('camphor', 3, [E(0, 5.0, 0, 2.5, 1.9, 2.4), E(-1.0, 4.4, .5, 1.9, 1.3, 1.8), E(1.1, 4.6, -.4, 1.9, 1.4, 1.8)], 17, 1.02, .30, 'oval', '#1f6a50', '#a4d060', 300, '#d0e880', (.30, .22), 2.3, (.2, .1), ('#5f4a4c', '#a88a78')))
TREES.update(tree('broad', 8, [E(0, 4.6, 0, 2.2, 2.2, 2.2), E(.5, 5.6, 0, 1.4, 1.2, 1.4)], 15, .98, .27, 'round', '#25805c', '#b0dc68', 250, '#dcf08c', (.24, .17), 2.0, (-.15, .1), ('#6a5048', '#b89478')))
TREES.update(tree('maple', 5, [E(0, 4.6, 0, 2.7, 1.5, 2.5), E(-1.2, 4.0, .3, 1.9, 1.0, 1.7), E(1.3, 4.2, -.3, 1.9, 1.0, 1.8)], 18, .92, .27, 'maple', '#c23a34', '#ff9a48', 150, '#ffc860', (.24, .18), 1.7, (.35, .1), ('#544048', '#9a7a74'), .62, .30, twist=.6))
TREES.update(tree('ginkgo', 11, [E(0, 4.4, 0, 1.6, 2.5, 1.6), E(0, 5.9, 0, 1.1, 1.3, 1.1)], 16, .88, .23, 'fan', '#e09a28', '#ffe46c', 230, '#fff2a0', (.24, .17), 1.7, (0, 0), ('#6a5450', '#b49a88'), .92, .35, gap=.62))
TREES.update(tree('osman', 13, [E(0, 3.6, 0, 1.9, 1.9, 1.9)], 13, .98, .24, 'oval', '#1f6a50', '#90cc6c', 330, '#b8e088', (.17, .13), 1.2, (0, 0), ('#6a5450', '#a88e7c'), .9, .2, dots(['#ffb030', '#ffd058'], .055), .34))
TREES.update(tree('cherry', 21, [E(0, 4.3, 0, 2.7, 1.6, 2.6), E(-1.3, 3.8, .4, 1.8, 1.1, 1.7), E(1.4, 4.0, -.3, 1.9, 1.1, 1.8)], 18, .92, .22, 'oval', '#d88ab0', '#fff0f4', 190, None, (.26, .19), 1.6, (-.3, .1), ('#58404c', '#a07a80'), .72, .3, blossom('#f8a0b8', '#f8b0cc', '#fff0f6', .150), .93, '#e090b4', twist=.7, cell=9, tone=('#e88cba', '#ffe6f0')))
TREES.update(tree('peach', 23, [E(0, 3.6, 0, 2.2, 1.4, 2.1), E(.9, 3.2, .4, 1.5, .9, 1.5)], 15, .84, .22, 'long', '#c85880', '#ffb0c8', 190, None, (.20, .15), 1.2, (.3, 0), ('#5a3c44', '#a07470'), .74, .3, blossom('#e04878', '#f07aa0', '#ffc0d4', .135), .86, '#c8608c', twist=.6, cell=4, tone=('#dc5a88', '#ffbcd2')))

# 雾凇：枝条上结满霜花的阔叶树，冬天湖边那一排
TREES.update(tree('rime', 17, [E(0, 4.3, 0, 2.2, 2.0, 2.2), E(-.8, 3.8, .5, 1.7, 1.3, 1.6), E(.9, 4.9, -.3, 1.5, 1.4, 1.5)], 17, .92, .20, 'long', '#aac6ec', '#ffffff', 90, '#ffffff', (.20, .14), 1.7, (.2, .1), ('#6a7a98', '#e4eefa'), .84, .2, gap=.6, cell=5))


def plum(name, seed, c, snow=0):
    """老梅：弯折的黑枝条，花一朵朵开在枝上，不是一团"""
    def f(lod):
        s = Grow(seed); R = s.R; B = ('#40303c', '#8a6a70'); twigs = []
        def grow(p, d, l, r, dep):
            q = [p]; e = d.copy(); m = 4
            for i in range(m): e = (e + V((R.uniform(-.45, .45), R.uniform(-.18, .30), R.uniform(-.45, .45)))).normalized(); q.append(q[-1] + e * l / m)
            s.limb(q, r, r * .52, *B, seg=(7, 5, 4)[lod] if dep > 1 else (5, 4, 3)[lod], n=(8, 6, 4)[lod]); dep < 3 and twigs.append((q, dep))
            if dep: [grow(q[-1 - (i > 1)], (e * .7 + V((math.cos(a), R.uniform(.1, .7), math.sin(a))) * .8).normalized(), l * R.uniform(.62, .84), r * .56, dep - 1) for i in range(3 if dep > 1 else 2) for a in [R.random() * TAU]]
        grow(V((0, -.1, 0)), V((.25, 1, .1)).normalized(), 1.9, .20, 4); n = (12, 6, 2)[lod]; size = (.100, .17, .34)[lod]
        for q, dep in twigs:
            Q = spline(q, 9)
            for i in range(n if dep else n + 2):
                p = Q[R.randrange(1, 9)]; d = V((R.uniform(-1, 1), R.uniform(-.4, 1), R.uniform(-1, 1))).normalized(); k = .4 + .5 * d.y + R.uniform(-.1, .2); col = mix(L(c[0]), L(c[1]), min(1, max(0, k)))
                if lod == 0: s.flower(FIVE(.50, .24), p + d * .06, d, size * R.uniform(.7, 1.1), c[2], col, eye='#ffe490')
                else: s.leaf('round', p, d.orthogonal(), d, size * 1.5, col, col, (d + UP * .4))
            if snow and dep < 2 and lod < 2:
                for i in range(3): p = Q[2 + i * 2]; s.blob(p + V((0, .05, 0)), .085, '#f4f6ff', 1, .5)
        return s.done(name + ('', '2', '3')[lod])
    return {name: lambda: f(0), name + '2': lambda: f(1), name + '3': lambda: f(2)}
TREES.update(plum('plum', 31, ('#d8204c', '#ff7a94', '#a01038'), 1)); TREES.update(plum('plumw', 35, ('#f0b8d0', '#fffafc', '#f08cb0')))


def willow():
    """垂柳：伞一样的树冠，一条条柳丝从四周垂下来"""
    def f(lod):
        s = Grow(41); R = s.R; B = ('#5a4a48', '#a08c78'); Q = s.limb([(0, -.15, 0), (.32, 1.2, .1), (.05, 2.5, 0), (.25, 3.7, .1)], .34, .20, *B, seg=(9, 7, 4, 3)[lod], n=(12, 7, 4, 3)[lod], knob=.16); cc = V((.2, 3.6, 0)); P = [V((.2 + math.cos(i * GA) * 1.95 * math.sqrt((i + .3) / 13), 5.5 - 1.25 * ((i + .3) / 13), .1 + math.sin(i * GA) * 1.95 * math.sqrt((i + .3) / 13))) for i in range(13)]
        for i, p in enumerate(P):
            lod < 3 and s.limb([Q[-1 - i % 3], Q[-1] + (p - Q[-1]) * .5 + V((0, .25, 0)), p], .10, .03, *B, seg=(5, 4, 3, 3)[lod], n=(6, 4, 3, 2)[lod])
            if lod: (lod < 3 or i % 2 == 0) and s.puff(p, (.86, .86, 1.15)[lod - 1], (12, 5, 3)[lod - 1], (1.15, 1.5, 2.2)[lod - 1], 8, '#4f9448', '#d4ec80', cc, .66, .08, True, .55, '#eaf6a0'); continue
            s.clump(p, .80, (150, 44, 14)[lod], (.27, .46, .85)[lod], 'long', '#4a8e48', '#d0ea78', cc, .62, '#eaf6a0', '#5f9c4c', 1, .75, (1.3, 1.5, 1.8)[lod])
        if lod:
            for i in range((54, 26, 13)[lod - 1]):
                a = i * GA; k = R.uniform(.52, 1.0); o = V((math.cos(a), 0, math.sin(a))); p = V((.2, 5.35 - .9 * k * k + R.uniform(-.1, .2), .1)) + o * 2.5 * k; h = R.uniform(2.0, 3.9) * (.6 + .4 * k); t = R.uniform(-1.1, 1.1); nz = (o * math.cos(t) + UP.cross(o) * math.sin(t)).normalized(); y_ = (UP - o * .16).normalized(); x_ = y_.cross(nz).normalized(); g = R.uniform(-.12, .12); lo_, hi_ = mix(L('#5a9a48'), L('#dcee80'), .80 + g), mix(L('#5a9a48'), L('#dcee80'), .42 + g); n0 = (o + UP * .5).normalized(); n1 = (o + UP * 1.1).normalized(); wd = (.95, 1.3, 1.9)[lod - 1]; s.card(p - y_ * h * .5, x_, y_, wd, h, 7, [lo_, lo_, hi_, hi_], [n0, n0, n1, n1])
            return s.done('willow' + ('', '2', '3', '4')[lod])
        for i in range((190, 80, 34)[lod]):
            a = i * GA; k = R.uniform(.45, 1.0); p = V((.2 + math.cos(a) * 2.55 * k, 5.15 - 1.0 * k * k + R.uniform(-.1, .25), .1 + math.sin(a) * 2.55 * k)); h = R.uniform(1.4, 3.7) * (.55 + .45 * k); n = (15, 6, 3)[lod]; o = V((math.cos(a), 0, math.sin(a))) * R.uniform(.10, .42); ps = R.random() * TAU
            for e in range(n):
                t = (e + .5) / n; q = p + o * math.sin(t * 1.7) + V((0, -h * t, 0)); d = V((math.cos(e * GA + ps), -1.5, math.sin(e * GA + ps))); nn = V((q.x, .5, q.z)).normalized(); c = mix(L('#5a9a48'), L('#dcee80'), .35 + .5 * t + R.uniform(-.2, .2)); s.leaf('long', q, d, nn, (.25, .60, 1.25)[lod], c, mix(c, L('#eef8a0'), .4), nn, (1.15, 1.2, 1.35)[lod])
        return s.done('willow' + ('', '2', '3')[lod])
    return {'willow': lambda: f(0), 'willow2': lambda: f(1), 'willow3': lambda: f(2), 'willow4': lambda: f(3)}
TREES.update(willow())


def pinecn():
    """黄山松：弯弯的红褐树干，一层层平着伸出去的松针云"""
    def f(lod):
        s = Grow(47); R = s.R; B = ('#6a3c38', '#c88462'); T = [(0, -.2, 0), (.5, 1.2, .1), (.1, 2.6, -.2), (.7, 4.0, 0), (.5, 5.3, .1)]; Q = s.limb(T, .30, .10, *B, seg=(9, 7, 4, 3)[lod], n=(16, 10, 6, 4)[lod], knob=.18); pads = [(1.9, 2.5, .3, 1.25), (-1.7, 3.1, .5, 1.3), (.3, 3.6, -1.7, 1.15), (2.2, 4.2, -.5, 1.1), (-1.0, 4.6, -.7, 1.1), (.9, 4.9, 1.3, 1.05), (.4, 5.75, .1, 1.15), (-1.5, 3.9, -1.3, .9), (.9, 3.1, 1.7, .95)]
        for x, y, z, r in (pads if lod < 3 else pads[:7]):
            b = min(Q, key=lambda q: abs(q.y - (y - .55))); c = V((x, y, z)); s.limb([b, b + (c - b) * .5 + V((0, -.12, 0)), c - V((0, .1, 0))], .085, .035, *B, seg=(5, 4, 3, 3)[lod], n=(6, 4, 3, 2)[lod], knob=.2)
            if lod:      # 针叶簇平着铺一层，边上再斜着翘起来，侧面看也有一根根的针
                m = (24, 12, 5)[lod - 1]; w = r * (.90, 1.08, 1.5)[lod - 1]; s.blob(c - UP * r * .06, r * .62, '#1c4a44', 1, .26); a0, b0 = L('#256a54'), L('#b4dc80')
                for e in range(m):
                    t = (e + .5) / m; a = e * GA + x; q = c + V((math.cos(a), 0, math.sin(a))) * r * .86 * math.sqrt(t) + V((0, r * (.30 - .30 * t) + R.uniform(-.04, .06), 0)); o = V((math.cos(a), 0, math.sin(a))); nz = (UP * (1.25 - .75 * t) + o * (.30 + .9 * t) + V((R.uniform(-.3, .3), 0, R.uniform(-.3, .3)))).normalized(); y_ = (o - nz * o.dot(nz)).normalized(); x_ = y_.cross(nz); C = []; g = R.uniform(-.10, .12)
                    for v in (-1, -1, 1, 1): C.append(mix(a0, b0, min(1, max(0, .62 - .25 * t + .10 * v * (1 - t) + g))))
                    s.card(q, x_, y_, w, w, 5, C, [(UP * 1.1 + o * .55 * t + y_ * v * .25).normalized() for v in (-1, -1, 1, 1)])
                continue
            for e in range((4, 3, 2)[lod]):
                g = c + V((math.cos(e * GA + x) * r * .52, R.uniform(-.10, .16), math.sin(e * GA + x) * r * .52)) * (e > 0); w = r * R.uniform(.60, .78); s.blob(g, w * .82, '#235c50', 1, .34); N_ = (42, 15, 7)[lod]
                for i in range(N_):
                    u = 1 - 1.18 * (i + .5) / N_; a = i * GA + e; k = math.sqrt(max(0, 1 - u * u)); up = V((math.cos(a) * k, .35 + u * .8, math.sin(a) * k)).normalized(); p = g + V((math.cos(a) * k * w * .86, u * w * .38, math.sin(a) * k * w * .86)); q_ = (8, 5, 4)[lod]; sz = (.27, .42, .72)[lod]; kk = .30 + .55 * max(0, u) + R.uniform(-.15, .2); x_ = up.orthogonal().normalized()
                    for j in range(q_): b_ = j / q_ * TAU + i; d = (x_ * math.cos(b_) + up.cross(x_) * math.sin(b_)) * .75 + up * .8; c_ = mix(L('#2a7058'), L('#b0d878'), min(1, max(0, kk))); s.leaf('long', p, d, up, sz * R.uniform(.8, 1.1), dim(c_, .78), c_, (up + UP * .6).normalized(), (.62, .9, 1.4)[lod])
        return s.done('pinecn' + ('', '2', '3', '4')[lod])
    return {'pinecn': lambda: f(0), 'pinecn2': lambda: f(1), 'pinecn3': lambda: f(2), 'pinecn4': lambda: f(3)}
TREES.update(pinecn())


def bamboo():
    def f(lod):
        s = Grow(53); R = s.R
        for i in range((9, 8, 5, 4)[lod]):
            a = i * GA; r = .18 + .11 * i; x, z = math.cos(a) * r, math.sin(a) * r; h = R.uniform(5.2, 7.4); tx, tz = math.cos(a) * h * .16, math.sin(a) * h * .16; pt = lambda t: V((x + tx * t ** 2.2, h * t - .1, z + tz * t ** 2.2)); m = (13, 7, 4, 2)[lod]; r0 = R.uniform(.045, .065)
            for j in range(m):
                p, q = pt(j / m), pt((j + 1) / m); w = r0 * (1 - .75 * j / m); s.limb([p, q], w, w * .94, '#5a9a4c', '#b8dc70', seg=(7, 5, 3, 3)[lod], n=2, m='bark', knob=0)
                if lod == 0: s.limb([q - V((0, .025, 0)), q + V((0, .02, 0))], w * 1.22, w * 1.18, '#8ab860', '#e4f0a8', seg=7, n=2, knob=0)
            if lod:
                for j in range((11, 6, 4)[lod - 1]):
                    t = .34 + .66 * (j + R.random()) / (11, 6, 4)[lod - 1]; p = pt(min(1, t)); b = j * GA + i; o = V((math.cos(b), 0, math.sin(b))); l = R.uniform(.25, .62) * (1.3 - t * .7); q = p + o * l - UP * .10; g = R.uniform(-.12, .14); lo_, hi_ = mix(L('#3a8a54'), L('#c8e478'), .30 + .3 * t + g), mix(L('#3a8a54'), L('#d8ee90'), .62 + .3 * t + g); r = R.uniform(-1.2, 1.2); nz = (o * math.cos(r) + UP.cross(o) * math.sin(r) + UP * .35).normalized(); y_ = (UP - nz * nz.y).normalized(); wd = (1.05, 1.45, 1.9)[lod - 1] * (1.25 - .45 * t); s.card(q, y_.cross(nz), y_, wd, wd, 6, [lo_, lo_, hi_, hi_], [(o + UP * .5).normalized()] * 2 + [(o + UP * 1.2).normalized()] * 2)
                continue
            for j in range((26, 12, 6)[lod]):
                t = R.uniform(.38, 1.0); p = pt(t); b = R.random() * TAU; l = R.uniform(.35, .95) * (1.25 - t * .6); e = p + V((math.cos(b) * l, R.uniform(-.05, .35), math.sin(b) * l)); lod == 0 and s.limb([p, e], .010, .005, '#6aa054', '#a8d068', seg=3, n=2, knob=0)
                for k in range((8, 4, 3)[lod]): c = b + R.uniform(-1.3, 1.3); d = V((math.cos(c), R.uniform(-1.1, -.1), math.sin(c))); q = p + (e - p) * R.uniform(.35, 1); g = mix(L('#3a8a54'), L('#c0e070'), R.uniform(.1, 1)); nn = (V((q.x, .8, q.z))).normalized(); s.leaf('long', q, d, UP, (.40, .66, 1.05)[lod] * R.uniform(.8, 1.2), g, mix(g, L('#e0f0a0'), .4), nn, (.95, 1.2, 1.5)[lod])
        return s.done('bamboo' + ('', '2', '3', '4')[lod])
    return {'bamboo': lambda: f(0), 'bamboo2': lambda: f(1), 'bamboo3': lambda: f(2), 'bamboo4': lambda: f(3)}
TREES.update(bamboo())


# ---------- 矮的：灌木、花、草 ----------
def bush(name, seed, n, r, per, size, kind, lo, hi, bloom=None, share=0, sq=.8, spread=.5, top=None, core=None):
    def f():
        s = Grow(seed); R = s.R; P = [V((math.cos(i * GA) * spread * math.sqrt(i / n), r * sq * (.80 + .35 * (1 - i / n)), math.sin(i * GA) * spread * math.sqrt(i / n))) for i in range(n)]; cc = V((0, -.1, 0))
        for p in P: s.clump(p, r * R.uniform(.85, 1.1), per, size, kind, lo, hi, cc, sq, top, core, 1, .1, 1, bloom and (lambda a, b, k: bloom(s, a, b, k, 1, 0)), share)
        return s.done(name)
    return {name: f}


def ruffle(c0, c1, c2, size, rings=3):
    """重瓣花：几圈花瓣一层层套着（山茶、月季、牡丹、菊）"""
    def f(s, p, q, k, ss, lod):
        n = (q + V((s.R.uniform(-.4, .4), s.R.uniform(-.1, .5), s.R.uniform(-.4, .4)))).normalized(); z = size * s.R.uniform(.85, 1.15); p = p + n * z * .25
        for i in range(rings): t = i / rings; s.flower(FIVE(.56, .10 + .42 * t), p + n * z * .10 * i, n, z * (1 - .30 * i), mix(L(c0), L(c1), t), mix(L(c1), L(c2), .25 + .6 * (1 - t)), (q + n) * .5, roll=i * .63 + s.R.random())
    return f


SMALL = {}
SMALL.update(bush('camellia', 61, 7, .34, 170, .135, 'oval', '#16503c', '#5cb060', ruffle('#fff0a0', '#e03050', '#ff7a88', .105), .11, .95, .36))
SMALL.update(bush('boxball', 62, 1, .50, 900, .085, 'round', '#1f6048', '#9ad068', None, 0, 1.0, 0))
SMALL.update(bush('azalea', 63, 8, .32, 150, .10, 'oval', '#c03a78', '#ff9cc0', blossom('#c83070', '#f0609a', '#ffb4d0', .085, '#ffe0f0'), .66, .72, .52, None, '#2a6a4c'))
SMALL.update(bush('rose', 64, 7, .30, 160, .11, 'oval', '#1f6048', '#80c068', ruffle('#ffd0a0', '#f07a90', '#ffd4d8', .095), .16, .95, .34))
SMALL.update(bush('shrub', 65, 8, .36, 190, .13, 'oval', '#1f6a50', '#a4d468', None, 0, .85, .55, '#d0e880'))


def hydrangea():
    """绣球：大叶子里顶着几个花球"""
    s = Grow(66); R = s.R; cc = V((0, 0, 0)); s.clump(V((0, .36, 0)), .52, 150, .24, 'round', '#1f6a50', '#80c868', cc, .72, None, None, 1, .1); B = [('#5a78e0', '#a8c4ff'), ('#8a68e0', '#d0b8ff'), ('#e07ab8', '#ffc4e0')]
    for i in range(9):
        a = i * GA; r = .13 + .16 * math.sqrt(i); c = V((math.cos(a) * r, .78 - .13 * i * .28 + R.uniform(-.05, .05), math.sin(a) * r)); a0, a1 = B[i % 3]; s.blob(c, .115, a0, 1, .85, cc)
        for j in range(46): y = 1 - 2 * (j + .5) / 46 * .82; e = math.sqrt(max(0, 1 - y * y)); d = V((math.cos(j * GA) * e, y, math.sin(j * GA) * e)); s.flower(([(0, 0, 0)] + [(math.sin(b) * 1.0, math.cos(b) * 1.0, .1) for k in range(4) for b in (k * TAU / 4 - .42, k * TAU / 4 + .42)], [(0, 1 + 2 * k, 2 + 2 * k) for k in range(4)]), c + V((d.x, d.y * .85, d.z)) * .145, d, .052, '#f4f0ff', mix(L(a0), L(a1), .5 + .5 * d.y), (d + UP * .3).normalized())
    return s.done('hydrangea')


def tuft(name, seed, n, h, r, lo, hi, w=1, lean=.35, extra=None, seg=1):
    """一丛草：每根草叶三片小面，往外弯"""
    def f():
        s = Grow(seed); R = s.R
        for i in range(n):
            a = i * GA; q = r * math.sqrt((i + .5) / n); p = V((math.cos(a) * q, -.02, math.sin(a) * q)); b = a + R.uniform(-1, 1); l = h * R.uniform(.6, 1.12); d = V((math.cos(b) * lean * R.uniform(.3, 1.3), 1, math.sin(b) * lean * R.uniform(.3, 1.3))); c = mix(L(lo), L(hi), R.uniform(.25, 1)); s.leaf('blade', p, d, V((math.cos(b), .2, math.sin(b))) if R.random() < .5 else V((-math.sin(b), .2, math.cos(b))), l, dim(lo, .9), c, V((math.cos(b) * .25, 1, math.sin(b) * .25)), w)
        extra and extra(s); return s.done(name)
    return {name: f}


def stems(n, h, r, make, col=('#4a9054', '#98cc60'), th=.0055, bend=.12, leaves=0, leaf=('long', .16)):
    """几枝带花的茎，make(s, 位置, 方向, 第几枝) 画顶上的花"""
    def f(s):
        R = s.R
        for i in range(n):
            a = i * GA + 1; q = r * math.sqrt((i + .5) / n); b = R.random() * TAU; l = h * R.uniform(.75, 1.1); p = V((math.cos(a) * q, -.02, math.sin(a) * q)); e = p + V((math.cos(b) * bend * l, l, math.sin(b) * bend * l)); m = p + (e - p) * .5 + V((-math.cos(b), 0, -math.sin(b))) * bend * l * .25; s.limb([p, m, e], th, th * .7, *col, seg=3, n=4, m='leafy', knob=0)
            for j in range(leaves): t = (j + .6) / (leaves + .6) * .8; c = R.random() * TAU; g = mix(L(col[0]), L(col[1]), R.uniform(.2, 1)); s.leaf(leaf[0], p + (e - p) * t, V((math.cos(c), .9, math.sin(c))), V((-math.cos(c), 1, -math.sin(c))), leaf[1] * R.uniform(.8, 1.2), g, None, (UP + V((math.cos(c), 0, math.sin(c))) * .4).normalized())
            make(s, e, (e - m).normalized(), i)
    return f


G0, G1 = '#3f9060', '#b4dc6c'
SMALL.update(tuft('grass', 71, 26, .34, .20, G0, G1)); SMALL.update(tuft('grass2', 72, 11, .42, .30, G0, G1, 2.4)); SMALL.update(tuft('grasslong', 73, 30, .85, .22, G0, G1, 1.1, .55))
DAISY = ([(0, 0, 0)] + [(math.sin(a + e) * r, math.cos(a + e) * r, z) for a in [i / 9 * TAU for i in range(9)] for e, r, z in ((-.22, .72, .04), (0, 1, .10), (.22, .72, .04))], [t for i in range(9) for b in [1 + i * 3] for t in ((0, b, b + 1), (0, b + 1, b + 2))])
SMALL.update(tuft('daisy', 74, 12, .22, .15, G0, G1, 1, .4, stems(5, .34, .13, lambda s, p, d, i: s.flower(DAISY, p, (d + UP * .3 + V((math.cos(i * 2.1), 0, math.sin(i * 2.1))) * .7), .068, '#fff4d8', '#ffffff', UP, eye='#ffc030'))))
SMALL.update(tuft('poppy', 75, 10, .22, .13, G0, G1, 1, .4, stems(3, .46, .11, lambda s, p, d, i: [s.flower(FIVE(.60, .42), p, d + V((math.cos(i * 2.1), 0, math.sin(i * 2.1))) * .5, .085, '#6a1830', ('#ff5a3c', '#ff8a50', '#f83c48')[i], UP, eye='#40203c'), s.flower(FIVE(.60, .55), p, d + V((math.cos(i * 2.1), 0, math.sin(i * 2.1))) * .5, .066, '#6a1830', '#ff7a50', UP)])))
SMALL.update(tuft('nemo', 76, 9, .15, .16, '#3f9068', '#a4dc90', 1, .5, stems(8, .20, .17, lambda s, p, d, i: s.flower(FIVE(.60, .26), p, (d + UP * .5 + V((math.cos(i * 2.1), 0, math.sin(i * 2.1))) * .6), .058, '#ffffff', ('#5a94f4', '#74acff', '#4a80ec')[i % 3], UP, eye='#f4f8ff'))))
SMALL.update(tuft('pansy', 77, 14, .14, .17, '#2f7a50', '#8cc868', 1.7, .7, stems(7, .20, .16, lambda s, p, d, i: s.flower(FIVE(.66, .10), p, (d + UP * .3 + V((0, 0, .5))), .068, ('#40205c', '#6a3010', '#401848')[i % 3], ('#9a6cf0', '#ffc83c', '#f4f0ff', '#e85a78')[i % 4], UP, eye='#ffe060'))))
SMALL.update(tuft('tulip', 78, 0, .1, .1, G0, G1, 1, .4, stems(5, .44, .13, lambda s, p, d, i: [s.flower(SIX(.52, 1.25, 1.0), p - d * .01, d, .070, ('#ffb040', '#ff7090', '#fff0a0', '#ff5050', '#ffa8c8')[i], ('#ffd050', '#ff9cb4', '#fff8d0', '#ff6a5a', '#ffd0e4')[i], (UP + d) * .5, roll=k * .52) for k in (0, 1)], leaves=3, leaf=('long', .34))))
SMALL.update(tuft('rape', 79, 6, .24, .10, G0, G1, 1.2, .4, stems(5, .66, .14, lambda s, p, d, i: [s.flower(([(0, 0, 0)] + [(math.sin(b), math.cos(b), .15) for k in range(4) for b in (k * TAU / 4 - .4, k * TAU / 4 + .4)], [(0, 1 + 2 * k, 2 + 2 * k) for k in range(4)]), p + V((math.cos(j * GA) * .055 * (j % 7 + 1) / 5, -.020 * j + .03, math.sin(j * GA) * .055 * (j % 7 + 1) / 5)), V((math.cos(j * GA), .9, math.sin(j * GA))), .036, '#f4a820', '#ffdc30', UP) for j in range(14)], leaves=3, leaf=('oval', .17))))
SMALL.update(tuft('lavender', 80, 12, .26, .12, '#5a8a78', '#a8c898', .8, .5, stems(9, .50, .13, lambda s, p, d, i: [s.leaf('oval', p - d * (.022 * j) + V((math.cos(j * GA), 0, math.sin(j * GA))) * .012, V((math.cos(j * GA), .9, math.sin(j * GA))), UP, .038, '#6a4cc8', '#b89cff', (UP + V((math.cos(j * GA), 0, math.sin(j * GA)))).normalized(), 1.4) for j in range(9)])))


def plume(s, p, d, i, c0='#e8b890', c1='#fff6e0', L_=.52, n=9):
    """芒花：一把往一边垂的绒穗，每一缕是一条细长的弯片"""
    R = s.R; a = R.random() * TAU; side = V((math.cos(a), 0, math.sin(a)))
    for j in range(n):
        b = a + R.uniform(-.9, .9); o = V((math.cos(b), 0, math.sin(b))); l = L_ * R.uniform(.7, 1.05); q0 = p - d * .10 * (j % 3); pts = [q0, q0 + d * l * .42 + o * l * .16, q0 + d * l * .62 + o * l * .46, q0 + d * l * .50 + o * l * .80]; x = d.cross(o).normalized(); wd = (.012, .034, .034, .004); P = []; C = []; N = []
        for k, (q, w) in enumerate(zip(pts, wd)): P += [q - x * w, q + x * w]; c = mix(L(c0), L(c1), k / 3 * .9 + R.uniform(0, .2)); C += [dim(c, .94), c]; N += [(UP + o * .5 - x * .3).normalized(), (UP + o * .5 + x * .3).normalized()]
        s.put(P, [t for k in range(3) for t in ((2 * k, 2 * k + 1, 2 * k + 3), (2 * k, 2 * k + 3, 2 * k + 2))], C, N)
SMALL.update(tuft('silvergrass', 81, 34, 1.25, .20, '#6a8a58', '#d8c878', .8, .55, stems(8, 1.75, .17, plume, ('#a89458', '#e0cc88'), .010, .16)))
SMALL.update(tuft('silvergrass2', 82, 9, 1.35, .26, '#6a8a58', '#d8c878', 2.4, .5, stems(4, 1.75, .22, lambda s, p, d, i: plume(s, p, d, i, n=4, L_=.62), ('#a89458', '#e0cc88'), .016, .16)))
SMALL.update(tuft('reed', 83, 26, 1.5, .22, '#3f8a5c', '#b8d870', .75, .32, stems(4, 1.85, .16, lambda s, p, d, i: s.limb([p - d * .22, p], .030, .028, '#8a5438', '#c8865c', seg=7, n=3, m='leafy', knob=0), ('#6a9a54', '#b0cc70'), .012, .06)))
SMALL.update(tuft('calamus', 84, 30, 1.0, .20, '#2f8058', '#a0d868', 1.0, .22)); SMALL.update(tuft('riceyoung', 85, 18, .42, .10, '#4aa060', '#c0ec78', .9, .35)); SMALL.update(tuft('riceyoung2', 86, 7, .46, .16, '#4aa060', '#c0ec78', 2.2, .35))
def ear(s, p, d, i):
    a = s.R.random() * TAU; o = V((math.cos(a), 0, math.sin(a)))
    for j in range(16): t = j / 15; q = p + d * (.16 * t) * (1 - t * .3) + o * (.20 * t * t) - UP * (.17 * t ** 2.4); b = j * GA; s.leaf('oval', q, d * .6 + V((math.cos(b), .2, math.sin(b))) * .6 - UP * t, UP, .045, '#d89a30', '#ffe084', (UP + V((math.cos(b), 0, math.sin(b))) * .5).normalized(), 1.1)
SMALL.update(tuft('ricegold', 87, 16, .62, .10, '#a89a40', '#f0d468', .9, .4, stems(6, .66, .09, ear, ('#b0a044', '#ecd070'), .008, .10)))
SMALL.update(tuft('chrys', 88, 10, .16, .12, '#2f7050', '#80b868', 1.6, .7, stems(4, .30, .12, lambda s, p, d, i: [s.flower(DAISY, p + d * .012 * k, (d + UP * .5), .092 * (1 - .24 * k), ('#e88a20', '#d06a30', '#e0a020', '#c85a80')[i], ('#ffd040', '#ffa858', '#fff0a0', '#ffb8d0')[i], UP, roll=k * .35) for k in range(4)], leaves=4, leaf=('oval', .13))))
SMALL.update(tuft('spiderlily', 89, 0, .1, .1, G0, G1, 1, .4, stems(4, .55, .12, lambda s, p, d, i: [(lambda b: [s.leaf('long', p, V((math.cos(b), .9, math.sin(b))), V((-math.cos(b), 1, -math.sin(b))), .15, '#c01830', '#ff5a50', UP, .9), s.leaf('long', p + V((math.cos(b) * .06, .10, math.sin(b) * .06)), V((math.cos(b), -.35, math.sin(b))), UP, .09, '#e03040', '#ff8a78', UP, .8), s.limb([p, p + V((math.cos(b + .3) * .13, .06, math.sin(b + .3) * .13)), p + V((math.cos(b + .3) * .20, .20, math.sin(b + .3) * .20))], .004, .003, '#e03040', '#ff9080', seg=3, n=4, m='leafy', knob=0)])(k / 8 * TAU + i) for k in range(8)], ('#4a9a54', '#8cc868'), .011, .05)))
def sunf(s, p, d, i):
    n = (d * .4 + V((0, .35, .9))).normalized(); q = p + n * .02
    for r, k, z in ((.24, 0, 0), (.215, .17, .012)):
        for j in range(16): a = j / 16 * TAU + k; x = n.orthogonal().normalized(); e = x * math.cos(a) + n.cross(x) * math.sin(a); s.leaf('oval', q + e * .09 + n * z, e + n * .15, n, r - .08, '#f8a020', '#ffe048', (n + UP * .4).normalized(), 1.0)
    c = Grow(1); s.put(*[(lambda P: (P, [(0, a + 1, (a + 1) % 14 + 1) for a in range(14)], [L('#a05a28')] + [L('#5a3020')] * 14, [n] * 15))([q + n * .035] + [q + n * .012 + (n.orthogonal().normalized() * math.cos(a / 14 * TAU) + n.cross(n.orthogonal().normalized()) * math.sin(a / 14 * TAU)) * .10 for a in range(14)])][0])
SMALL.update(tuft('sunflower', 90, 0, .1, .1, G0, G1, 1, .4, stems(1, 1.55, .02, sunf, ('#4a9050', '#98cc60'), .024, .06, 7, ('round', .34))))
SMALL.update(tuft('fern', 91, 0, .1, .1, G0, G1, 1, .4, lambda s: [s.leaf('long', V((math.cos(a) * .42 * t, .05 + .34 * t - .30 * t * t, math.sin(a) * .42 * t)), V((-math.sin(a) * e, .1, math.cos(a) * e)) + V((math.cos(a), 0, math.sin(a))) * .5, UP, .15 * (1 - t * .85) + .02, '#2f7a54', '#a4d870', (UP + V((math.cos(a), 0, math.sin(a))) * .4).normalized(), 1.3) for i in range(9) for a in [i / 9 * TAU + s.R.random() * .3] for j in range(11) for t in [(j + .5) / 11] for e in (-1, 1)]))
SMALL.update(tuft('dandelion', 92, 9, .13, .13, G0, G1, 1.8, .9, stems(3, .26, .11, lambda s, p, d, i: [s.limb([p, p + n * .055], .0016, .0008, '#f4f4f0', '#ffffff', seg=3, n=2, m='leafy', knob=0) or s.leaf('round', p + n * .05, n.orthogonal(), n, .022, '#ffffff', '#ffffff', (n + UP).normalized()) for j in range(26) for y in [1 - 2 * (j + .5) / 26] for n in [V((math.cos(j * GA) * math.sqrt(1 - y * y), y, math.sin(j * GA) * math.sqrt(1 - y * y)))]] if i else s.flower(DAISY, p, UP, .05, '#ffb020', '#ffe040', UP, eye='#ffb020'))))


def lotusleaf():
    """荷叶：一片大圆叶，边上起伏，叶脉从中心放射；一片高的一片贴水的"""
    s = Grow(95); R = s.R
    for x, z, h, r, tilt in ((0, 0, .85, .58, .28), (.75, .45, .04, .50, .03), (-.62, .55, .45, .40, .35)):
        c = V((x, h, z)); t = R.random() * TAU; ax = V((math.cos(t), 0, math.sin(t))); M = Matrix.Rotation(tilt, 3, ax); n = 22; P = [c + M @ V((0, -.05 if h > .1 else 0, 0))]; C = [L('#c8e890')]; N = [M @ UP]
        for k, rr in enumerate((.35, .72, 1.0)):
            for i in range(n): a = i / n * TAU; w = rr * r * (1 + .03 * math.sin(a * 7)); y = (.10 * rr ** 2 + (.05 * math.sin(a * 5 + 1) + .03 * math.sin(a * 9)) * rr ** 3) * (1 if h > .1 else .25); P.append(c + M @ V((math.cos(a) * w, y, math.sin(a) * w))); C.append(dim(mix(L('#2f8a60'), L('#a4dc80'), .35 + .35 * (i % 2) + .3 * (k == 2)), 1)); N.append((M @ V((-math.cos(a) * .3 * rr, 1, -math.sin(a) * .3 * rr))).normalized())
        F = [(0, 1 + (i + 1) % n, 1 + i) for i in range(n)] + [t_ for k in range(2) for i in range(n) for j in [(i + 1) % n] for t_ in ((1 + k * n + i, 1 + k * n + j, 1 + (k + 1) * n + j), (1 + k * n + i, 1 + (k + 1) * n + j, 1 + (k + 1) * n + i))]; s.put(P, F, C, N)
        if h > .1: s.limb([(x * .8, -.6, z * .8), (x * .95, h * .5, z * .95), tuple(c)], .018, .014, '#4a9058', '#98cc68', seg=5, n=5, m='leafy', knob=0)
    return s.done('lotusleaf')


def lotus(name, open_, h, pod=0):
    def f():
        s = Grow(96); p = V((0, h, 0)); s.limb([(0, -.6, 0), (.05, h * .5, 0), (0, h, 0)], .018, .014, '#4a9058', '#98cc68', seg=5, n=5, m='leafy', knob=0)
        for k, (n, el, l) in enumerate(((6, 1.35, .20), (8, 1.05, .24), (9, .70, .27), (9, .34, .26)) if open_ else ((4, 1.52, .22), (5, 1.42, .25))):
            for i in range(n):
                a = i / n * TAU + k * .4; o = V((math.cos(a), 0, math.sin(a))); d = o * math.cos(el) + UP * math.sin(el); u = (UP * math.cos(el) - o * math.sin(el)); x = d.cross(u).normalized(); P = []; C = []; N = []; b = p + o * .022
                for t, w in ((0, .03), (.35, .085), (.70, .078), (1, .004)): q = b + d * l * t + u * (.10 * t * t * l * 2); P += [q - x * w + u * .022 * (w > .05), q, q + x * w + u * .022 * (w > .05)]; c = mix(L('#fff2f4'), L('#ff7aa8'), max(0, t - .15) ** 1.5 * 1.2); C += [c, dim(c, .97), c]; N += [(u + UP * .5 - x * .4).normalized(), (u + UP * .5).normalized(), (u + UP * .5 + x * .4).normalized()]
                s.put(P, [t_ for r in range(3) for e in range(2) for t_ in ((3 * r + e, 3 * r + e + 1, 3 * r + e + 4), (3 * r + e, 3 * r + e + 4, 3 * r + e + 3))], C, N)
        if open_: s.limb([p, p + V((0, .075, 0))], .030, .050, '#d8c840', '#c8e070', seg=10, n=3, m='leafy', knob=0); [s.limb([p + V((0, .03, 0)), p + V((math.cos(a) * .085, .10, math.sin(a) * .085))], .003, .004, '#ffb820', '#ffe070', seg=3, n=2, m='leafy', knob=0) for a in [i / 14 * TAU for i in range(14)]]
        return s.done(name)
    return f
SMALL.update(hydrangea=hydrangea, lotusleaf=lotusleaf, lotus=lotus('lotus', 1, 1.05), lotusbud=lotus('lotusbud', 0, .95))


def ivy():
    """一面爬藤：两米宽三米高，贴着 z=0 的墙往 +z 长"""
    s = Grow(97); R = s.R
    for i in range(7):
        x = -.8 + i * .27; P = [V((x + .25 * math.sin(k * 1.3 + i), .5 * k * R.uniform(.9, 1.1), .03)) for k in range(4 + i % 4)]; Q = s.limb([tuple(p) for p in P], .018, .006, '#5a4038', '#8a6a54', seg=4, n=len(P) * 3)
        for q in Q:
            for j in range(9): d = V((R.uniform(-1, 1), R.uniform(-1, .4), .25)); k = R.uniform(.1, 1); c = mix(L('#1f6048'), L('#90cc6c'), k); s.leaf('maple2', q + V((R.uniform(-.16, .16), R.uniform(-.14, .14), .02 + R.random() * .09)), d, V((R.uniform(-.3, .3), .35, 1)), .15 * R.uniform(.7, 1.2), c, None, V((R.uniform(-.2, .2), .45, 1)).normalized())
    return s.done('ivy')


def lawn(name, w, n, h, lo=G0, hi=G1, wide=1.6):
    """一整块草皮，铺在花盆、花槽里当底"""
    def f():
        s = Grow(98); R = s.R
        for i in range(n): a = R.random() * TAU; s.leaf('blade', V((R.uniform(-w[0] / 2, w[0] / 2), -.01, R.uniform(-w[1] / 2, w[1] / 2))), V((math.cos(a) * .45, 1, math.sin(a) * .45)), V((math.sin(a), .2, math.cos(a))), h * R.uniform(.6, 1.1), dim(lo, .85), mix(L(lo), L(hi), R.uniform(.2, 1)), V((math.cos(a) * .2, 1, math.sin(a) * .2)), wide)
        return s.done(name)
    return {name: f}
PENTA = lambda w=.52: ([(0, 0, 0)] + [(math.sin(a + e) * .96, math.cos(a + e) * .96, .12) for a in [i / 5 * TAU for i in range(5)] for e in (-w, w)], [(0, 1 + 2 * i, 2 + 2 * i) for i in range(5)])
DIAM = ([(-1, 0, 0), (0, -1, 0), (1, 0, 0), (0, 1, 0)], [(0, 1, 2), (0, 2, 3)])
def patch(name, seed, r, nf, h, size, cols, eye, nl, lo, hi, shape=None, lh=.16, c0='#ffffff', tilt=.8, col0=None):
    """一小片花毯：远一点用的，花是平平几瓣，底下垫一层叶子"""
    def f():
        s = Grow(seed); R = s.R
        for i in range(nl): a = i * GA; q = r * math.sqrt((i + .5) / nl); b = R.random() * TAU; s.leaf('blade', V((math.cos(a) * q, -.03, math.sin(a) * q)), V((math.cos(b) * .8, 1, math.sin(b) * .8)), V((-math.sin(b), .2, math.cos(b))), lh * R.uniform(.7, 1.3), dim(lo, .9), mix(L(lo), L(hi), R.uniform(.2, 1)), V((math.cos(b) * .2, 1, math.sin(b) * .2)), 3.2)
        for i in range(nf):
            a = i * GA + .5; q = r * math.sqrt((i + .5) / nf); b = R.random() * TAU; p = V((math.cos(a) * q, h * R.uniform(.7, 1.15), math.sin(a) * q)); n = UP + V((math.cos(b), 0, math.sin(b))) * tilt * R.random(); s.flower(shape or PENTA(), p, n.normalized(), size * R.uniform(.85, 1.15), c0 if col0 is None else col0[i % len(col0)], cols[i % len(cols)], UP, **(dict(eye=eye) if eye else {}))
        return s.done(name)
    return {name: f}
NB = ('#5a94f4', '#74acff', '#4a80ec')
SMALL.update(patch('nemo2', 101, .52, 24, .17, .078, NB, None, 16, '#3f9068', '#a4dc90')); SMALL.update(patch('nemo3', 102, 1.15, 34, .17, .150, ('#6aa2f8', '#84b6ff', '#5688ee'), None, 10, '#3f9068', '#9ad48c', DIAM, .30, '#a8ccff', .5))
SMALL.update(patch('daisy2', 103, .50, 18, .26, .080, ('#ffffff', '#fff8f0'), None, 18, G0, G1, PENTA(.60), .22, '#ffd050')); SMALL.update(patch('rape2', 104, .55, 40, .58, .070, ('#ffdc30', '#ffe860', '#f8c828'), None, 26, G0, G1, DIAM, .55, '#f4b820', .9)); SMALL.update(patch('rape3', 105, 1.2, 44, .60, .165, ('#ffdc30', '#ffe860', '#f8c828'), None, 14, G0, G1, DIAM, .60, '#f4b820', .6))
SMALL.update(patch('tulip2', 106, .55, 22, .42, .085, ('#ffffff',), None, 16, G0, '#a8d878', PENTA(.62), .40, '#e8e0e0', .3)); SMALL.update(patch('tulip3', 107, 1.2, 34, .42, .16, ('#ffffff',), None, 10, G0, '#a8d878', DIAM, .44, '#f0e8e8', .3))
def tufts(name, seed, n, w, h, cell, lo, hi, spread=.25, lean=.22, y0=-.07):
    """几张立着的草簇围成一丛"""
    def f():
        s = Grow(seed); R = s.R; A, B = L(lo), L(hi)
        for i in range(n): a = i / n * math.pi + R.uniform(-.2, .2); o = V((-math.sin(a), 0, math.cos(a))) * (1 if i % 2 else -1); x = V((math.cos(a), 0, math.sin(a))); y = (UP + o * lean).normalized(); g = R.uniform(.92, 1.08); s.card(o * spread * w * R.uniform(.2, 1) + UP * y0, x, y, w * R.uniform(.9, 1.1), h * R.uniform(.88, 1.12), cell, [dim(A, g)] * 2 + [dim(B, g)] * 2, [(UP + o * .10).normalized()] * 2 + [(UP + o * .25).normalized()] * 2, True)
        return s.done(name)
    return {name: f}


def blooms(name, seed, n, w, y0, cell, k0=.86, spread=.42, lean=.5):
    """草面上的一片小花：几张斜着的面，花朵一朵朵分开"""
    def f():
        s = Grow(seed); R = s.R
        for i in range(n): a = i * GA; o = V((math.cos(a), 0, math.sin(a))); nz = (UP + V((R.uniform(-1, 1), 0, R.uniform(-1, 1))) * lean).normalized(); y = (o - nz * o.dot(nz)).normalized(); s.card(o * spread * w * math.sqrt((i + .4) / n) + UP * (y0 * R.uniform(.8, 1.2)), y.cross(nz), y, w, w, cell, [L('#%02x%02x%02x' % ((int(255 * k0),) * 3))] * 2 + [L('#ffffff')] * 2, [UP] * 4)
        return s.done(name)
    return {name: f}


def hedge(name, seed, n, r, m, lo, hi, cell=0, sq=.8, sx=1.0, top=None):
    def f():
        s = Grow(seed); R = s.R; cc = V((0, -.2, 0))
        for i in range(n): a = i * GA; q = math.sqrt((i + .3) / n); s.puff(V((math.cos(a) * r * 1.15 * q * sx, r * sq * (.62 + .30 * (1 - q)), math.sin(a) * r * 1.0 * q)), r * R.uniform(.72, .95), m, r * 1.35, cell, lo, hi, cc, sq, .08, True, .6, top)
        return s.done(name)
    return {name: f}
SMALL.update(tufts('turf', 121, 3, 1.15, .50, 12, '#cfd8c8', '#ffffff')); SMALL.update(tufts('turf2', 122, 2, 2.3, .62, 12, '#cfd8c8', '#ffffff', .16)); SMALL.update(tufts('turflow', 126, 3, 1.3, .36, 12, '#cfd8c8', '#ffffff', .30, .3))
SMALL.update(tufts('hay', 123, 3, 1.35, .86, 13, '#cfd8c8', '#ffffff')); SMALL.update(tufts('hay2', 124, 2, 2.6, 1.0, 13, '#cfd8c8', '#ffffff', .16)); SMALL.update(tufts('plume2', 125, 3, 1.7, 2.1, 14, '#b8ae98', '#fff6ea', .2, .16))
SMALL.update(blooms('dots', 131, 4, 1.15, .30, 10)); SMALL.update(blooms('dots2', 132, 3, 2.4, .36, 10, spread=.36, lean=.36)); SMALL.update(blooms('litter', 133, 1, 2.6, .035, 11, spread=0, lean=.02))
SMALL.update(hedge('shrub2', 141, 5, .74, 5, '#1f6a50', '#a4d468', top='#d0e880')); SMALL.update(hedge('shrub3', 142, 2, 1.0, 4, '#1f6a50', '#a4d468', top='#d0e880')); SMALL.update(hedge('azalea2', 143, 5, .74, 5, '#d83a6c', '#ffb4cc', 4)); SMALL.update(hedge('heath2', 144, 4, .70, 5, '#ffffff', '#ffffff', 4)); SMALL.update(hedge('bush2', 145, 5, .74, 6, '#8a8c90', '#ffffff')); SMALL.update(hedge('bush3', 146, 2, 1.0, 4, '#8a8c90', '#ffffff'))
SMALL.update(ivy=ivy); ALL = {**TREES, **SMALL}
if __name__ == '__main__':
    reset(); out, only = sys.argv[1], sys.argv[2:]; export(out, [f() for n, f in ALL.items() if not only or n in only])
