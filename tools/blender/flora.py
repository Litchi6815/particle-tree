"""树：樱树、枫树、阔叶树、松、垂柳、竹丛、棕榈、雪杉、老枝（梅、柿），外加远景用的小树。
枝干用“空间占领”算法往树冠里长，粗细按分枝汇流算；枝叶是贴了 leaves.webp 的小叶片。
用法：python3 tools/blender/flora.py /tmp/flora.glb [--save]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj

TAU = math.tau; V = Vector; UP = V((0, 1, 0))
mixl = lambda a, b, k: tuple(a[i] + (b[i] - a[i]) * max(0, min(1, k)) for i in range(3))
TILE = {n: i for i, n in enumerate(('cherry', 'broad', 'maple', 'willow', 'bamboo', 'pine', 'snowfir', 'palm'))}


def colonize(R, trunk, attr, step=0.2, reach=1.6, kill=0.3, droop=0.0, n=130):
    """trunk 是主干上的点；attr 是树冠里的吸引点。返回 [位置, 父节点]"""
    P = [V(p) for p in trunk]; par = [-1] + list(range(len(P) - 1)); A = np.array(attr, float)
    for _ in range(n):
        if not len(A): break
        Q = np.array(P); d = np.linalg.norm(A[:, None] - Q[None], axis=2); near = d.argmin(1); dm = d[np.arange(len(A)), near]
        pull = {}
        for i in np.nonzero(dm < reach)[0]: pull.setdefault(int(near[i]), []).append(A[i])
        if not pull: reach *= 1.3; continue
        for k, l in pull.items():
            v = sum(((V(a) - P[k]).normalized() for a in l), V()); w = v.normalized() + V((R.gauss(0, 0.22), R.gauss(0, 0.16) - droop, R.gauss(0, 0.22)))
            q = P[k] + w.normalized() * step
            if min((q - P[c]).length for c in range(max(0, len(P) - 400), len(P))) > step * 0.35: P.append(q); par.append(k)
        A = A[dm > kill]
    return P, par


def wood(P, par, m, r0, tip=0.012, gam=2.4, seg=9, low=False, seed=0, knot=0.1):
    """枝干网格；返回（物件，每个节点的粗细，子节点）"""
    n = len(P); kids = [[] for _ in P]
    for i, p in enumerate(par): p >= 0 and kids[p].append(i)
    w = [0.0] * n
    for i in range(n - 1, -1, -1): w[i] = sum(w[c] for c in kids[i]) if kids[i] else 1.0
    f = r0 / w[0] ** (1 / gam); rad = [max(tip, f * x ** (1 / gam)) for x in w]; parts = []; stack = [(0, None)]
    while stack:
        i, frm = stack.pop(); ch = ([frm] if frm is not None else []) + [i]
        while kids[ch[-1]]:
            c = max(kids[ch[-1]], key=lambda k: w[k]); stack += [(k, ch[-1]) for k in kids[ch[-1]] if k != c]; ch.append(c)
        if len(ch) < 2: continue
        rs = [rad[k] for k in ch]
        if frm is not None: rs[0] = rs[1] * 1.15
        if low and rs[0] < 0.028: continue
        pts = [P[k] for k in ch]; k = 2 if len(pts) > 2 and not low else 1; N = max(3, len(pts) * k)
        def rr(t, rs=rs): x = t * (len(rs) - 1); a = min(int(x), len(rs) - 2); return rs[a] + (rs[a + 1] - rs[a]) * (x - a)
        S = seg + 5 if rs[0] > r0 * 0.5 else 6 if rs[0] > 0.06 else 4
        parts.append(tube(pts, rr, m, max(3, S - (3 if low else 0)), N))
    o = join(parts, 'wood')
    for v in o.data.vertices:      # 树根外撇、树皮沟壑
        c = v.co; k = max(0, 1 - c.y / (r0 * 4)); c.x *= 1 + 0.9 * k * k * (1 + 0.4 * math.sin(math.atan2(c.z, c.x) * 5 + seed)); c.z *= 1 + 0.9 * k * k * (1 + 0.4 * math.sin(math.atan2(c.z, c.x) * 5 + seed))
    if not low:
        me = o.data; Ns = [v.normal.copy() for v in me.vertices]
        for v, nn in zip(me.vertices, Ns): v.co += nn * knot * min(0.2, r0) * noise.fractal(V((v.co.x * 5, v.co.y * 1.6, v.co.z * 5)) + V((seed, 0, 0)), 1.0, 2.0, 3)
    return (slim(o, 0.5) if not low and len(o.data.polygons) > 4000 else o), rad, kids


class Cards:
    """贴叶子的小叶片：带贴图坐标、朝外的法线、由里到外的明暗"""
    def __init__(self, tile, name, c, size, light=(0.42, 1.0)): self.t, self.name, self.c, self.size, self.light = tile, name, V(c), V(size), light; self.v, self.f, self.uv, self.n, self.col = [], [], [], [], []
    def shade(self, p):
        q = V(((p.x - self.c.x) / self.size.x, (p.y - self.c.y) / self.size.y, (p.z - self.c.z) / self.size.z)); return q, self.light[0] + (self.light[1] - self.light[0]) * min(1, max(0, 0.75 * q.length ** 1.4 + 0.28 * q.y))
    def add(self, p, d, s, up=UP, w=1.0, bend=0.18, nu=2, u0=0.0, u1=1.0, v0=0.0, v1=1.0, k=1.0, flat=0.45, path=None):
        """p 叶柄处，d 朝向，s 长。path 给定时沿着一串点铺（柳条、棕榈叶）"""
        d = d.normalized(); sd = d.cross(up); sd = (sd if sd.length > 1e-3 else d.orthogonal()).normalized(); n0 = sd.cross(d).normalized(); b = len(self.v); X, Y = self.t % 4, self.t // 4; e = 0.004
        rows = path or [p + d * s * (i / nu) - (n0 * 0.35 + UP * 0.65) * bend * s * (i / nu) ** 2 for i in range(nu + 1)]
        for i, q in enumerate(rows):
            u = u0 + (u1 - u0) * i / (len(rows) - 1)
            for j in (0, 1):
                x = q + sd * (0.5 - j) * s * w * (v1 - v0) - n0 * (0.06 * s if not path else 0); z = v0 + (v1 - v0) * j; h, l = self.shade(x); nn = (V((h.x / self.size.x, h.y / self.size.y, h.z / self.size.z)).normalized() * (1 - flat) + (n0 if n0.y > 0 else -n0) * flat * 0.6 + UP * 0.25).normalized()
                self.v.append(x); self.uv.append(((X + e + u * (1 - 2 * e)) / 4, 1 - (Y + e + (1 - z) * (1 - 2 * e)) / 2)); self.n.append(nn); self.col.append((l * k,) * 3)
        for i in range(len(rows) - 1): a = b + i * 2; self.f.append((a, a + 1, a + 3, a + 2))
    def make(self):
        me = bpy.data.meshes.new(self.name); me.from_pydata([tuple(v) for v in self.v], [], self.f); uv = me.uv_layers.new(name='UVMap')
        for l in me.loops: uv.data[l.index].uv = self.uv[l.vertex_index]
        me.shade_smooth(); me.normals_split_custom_set_from_vertices([tuple(n) for n in self.n]); c = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
        for i, k in enumerate(self.col): c.data[i].color = (*k, 1)
        me.color_attributes.active_color = c; o = bpy.data.objects.new(self.name, me); bpy.context.collection.objects.link(o); me.materials.append(mat('leaf_' + self.name, '#ffffff', 0.7)); return o


def bark(o, a, b, snow=0.0, ring=0):
    A, B, S = lin(a), lin(b), lin('#eef4fb'); N = [v.normal.y for v in o.data.vertices]; col = o.data.color_attributes['Col']
    for i, v in enumerate(o.data.vertices): c = mixl(A, B, 0.5 + 0.9 * noise.fractal(V((v.co.x * 6, v.co.y * (1.4 if not ring else ring), v.co.z * 6)), 1, 2, 3)); col.data[i].color = (*(mixl(c, S, (N[i] - 0.35) * 5) if snow else c), 1)
    return o


def pack(name, w, cards, extra=()):
    """枝干和叶子放在同一个名字下面（多材质网格会丢法线，所以分开存）"""
    w.name = w.data.name = name; e = bpy.data.objects.new(name + '_g', None); bpy.context.collection.objects.link(e)
    out = [w]
    for x in [cards] + list(extra):
        if x: x.name = x.data.name = f'{name}_{len(out)}'; out.append(x)
    for o in out: o.parent = e
    w.name = name + '_0'; e.name = name; return [e] + out


def crown_pts(R, n, c, s, shell=0.5, low=-0.6, lobes=None):
    """树冠里的吸引点：几个大小不一的叶团，不是一个球"""
    L = lobes or [(V(c), V(s))]; out = []
    while len(out) < n:
        lc, ls = R.choice(L); p = V((R.gauss(0, 1), R.gauss(0, 1), R.gauss(0, 1))).normalized() * (shell + (1 - shell) * R.random()) ** 0.5
        if p.y < low: continue
        out.append((lc.x + p.x * ls.x, lc.y + p.y * ls.y, lc.z + p.z * ls.z))
    return out


def tree(name, tile, seed, h, r0, lobes, trunk, ncard, size, barkc=('#3a2a22', '#6a5244'), droop=0.0, attr=1300, low=False, snow=0, bend=0.2, step=0.2, light=(0.4, 1.0), flat=0.45, wide=1.0, up=0.25, gam=2.4, kill=0.3):
    R = random.Random(seed); lobes = [(V(c), V(s)) for c, s in lobes]; P, par = colonize(R, spline(trunk, 9), crown_pts(R, attr, 0, 0, 0.35, -0.55, lobes), step, 0.23 * h if h < 2 else 1.6, 0.055 if h < 2 else kill, droop=droop)
    w, rad, kids = wood(P, par, mat('bark', '#ffffff', 0.95), r0, min(0.012, r0 * 0.1), gam, low=low, seed=seed); bark(w, *barkc, snow)
    lo = V([min(p[i] for p in P[9:]) for i in range(3)]); hi = V([max(p[i] for p in P[9:]) for i in range(3)]); c = (lo + hi) / 2; C = Cards(TILE[tile], name, c, (hi - lo) / 2 * 1.08, light) if ncard else None
    if ncard:
        thin = [i for i in range(9, len(P)) if rad[i] < r0 * 0.3]; tips = [i for i in thin if not kids[i]]; pick = tips + [R.choice(thin) for _ in range(max(0, ncard - len(tips)))]; R.shuffle(pick)
        for i in pick[:ncard]:
            d = (P[i] - P[par[i]]).normalized(); out = P[i] - c; out.y *= 0.4; out = out.normalized() if out.length > 0.01 else UP; dd = d * 0.6 + out * 0.6 + V((R.gauss(0, 0.45), R.gauss(up, 0.35), R.gauss(0, 0.45))); s = size * R.uniform(0.75, 1.25); u = (UP + V((R.gauss(0, 0.6), 0, R.gauss(0, 0.6)))).normalized(); C.add(P[i] - dd.normalized() * s * 0.12, dd, s, u, wide, bend, 2 if not low else 1, k=R.uniform(0.84, 1.1), flat=flat)
    return w, C, P, par, rad, kids, R


def cherry(): w, C, *_ = tree('cherry', 'cherry', 4, 7, 0.34, [((-1.5, 5.2, 0.2), (1.7, 1.15, 1.5)), ((1.4, 5.8, -0.3), (1.8, 1.2, 1.6)), ((0.1, 6.7, 0.1), (1.5, 0.95, 1.4)), ((2.6, 4.4, 0.6), (1.2, 0.75, 1.1)), ((-2.7, 4.3, -0.3), (1.1, 0.7, 1.0)), ((0.2, 5.2, 1.6), (1.2, 0.8, 0.9))], [(0, 0, 0), (0.12, 0.9, 0), (-0.1, 1.8, 0.1), (0.15, 2.8, 0)], 760, 0.98, ('#33241f', '#6d5148'), 0.02, 1400, light=(0.55, 1.0)); return pack('cherry', w, C.make())
def maple(): w, C, *_ = tree('maple', 'maple', 9, 7, 0.32, [((-1.4, 4.6, 0.3), (1.6, 0.9, 1.4)), ((1.6, 5.3, -0.3), (1.7, 0.95, 1.4)), ((0.0, 6.5, 0), (1.5, 1.05, 1.4)), ((0.3, 4.2, 1.5), (1.4, 0.7, 0.9)), ((-2.5, 3.7, -0.4), (1.0, 0.55, 0.9))], [(0, 0, 0), (-0.12, 1.0, 0.05), (0.15, 2.0, 0), (0.05, 3.0, 0.05)], 760, 0.95, ('#3a2c26', '#75604f'), 0.0, 1400, light=(0.38, 1.02), flat=0.55); return pack('maple', w, C.make())
def broad(): w, C, *_ = tree('broad', 'broad', 15, 7, 0.36, [((-1.2, 4.7, 0.1), (1.6, 1.25, 1.4)), ((1.3, 5.0, -0.2), (1.6, 1.3, 1.4)), ((0.0, 6.2, 0), (1.6, 1.2, 1.4)), ((0.1, 4.4, 1.2), (1.3, 0.9, 0.9))], [(0, 0, 0), (0.1, 0.9, 0), (0, 1.8, 0.1), (0.1, 2.8, 0)], 760, 0.92, ('#3c3026', '#7a6a56'), 0.0, 1400, light=(0.36, 1.0)); return pack('broad', w, C.make())
def pine():
    lob = [((-1.9, 3.6, 0.3), (1.5, 0.3, 1.0)), ((1.8, 4.5, -0.1), (1.7, 0.32, 1.1)), ((-1.2, 5.4, -0.2), (1.4, 0.32, 1.0)), ((0.9, 6.3, 0.1), (1.4, 0.36, 1.0)), ((2.9, 3.2, 0.4), (0.9, 0.24, 0.7))]
    w, C, *_ = tree('pine', 'pine', 21, 7, 0.32, lob, [(0, 0, 0), (0.5, 1.1, 0), (0.1, 2.3, 0.1), (0.35, 3.6, 0)], 620, 0.8, ('#3d2a22', '#8a5f48'), 0.0, 1100, light=(0.45, 1.05), flat=0.7, bend=0.0, up=0.3); return pack('pine', w, C.make())
def bare(name, seed, lobes, trunk, snow=1, bc=('#2c2220', '#5a4740'), h=6.5):
    w, C, P, par, rad, kids, R = tree(name, 'cherry', seed, h, 0.3, lobes, trunk, 0, 1, bc, 0.0, 1000, snow=snow, step=0.24, gam=2.1); return w, P, par, rad, kids, R
def plum():
    """梅：横斜的老枝，花贴着枝条开"""
    w, P, par, rad, kids, R = bare('plum', 33, [((-1.7, 3.9, 0.2), (1.6, 0.9, 1.1)), ((1.5, 4.8, 0), (1.6, 0.9, 1.1)), ((0.1, 5.8, 0), (1.2, 0.7, 0.9)), ((2.7, 3.7, 0.3), (0.9, 0.5, 0.8))], [(0, 0, 0), (0.45, 0.9, 0), (-0.05, 1.8, 0.1), (0.4, 2.8, 0)])
    C = Cards(TILE['cherry'], 'plum', (0, 4.6, 0), (3.4, 2.2, 2.2), (0.62, 1.0)); thin = [i for i in range(9, len(P)) if rad[i] < 0.07]
    for i in thin:
        if R.random() < 0.85: d = P[i] - P[par[i]] + V((R.gauss(0, 0.1), R.gauss(0.05, 0.08), R.gauss(0, 0.1))); C.add(P[par[i]], d, 0.62 * R.uniform(0.8, 1.2), (UP + V((R.gauss(0, 0.9), 0, R.gauss(0, 0.9)))).normalized(), 0.75, 0, 1, k=R.uniform(0.8, 1.08))
    return pack('plum', w, C.make())
def persimmon():
    """柿子：叶子落尽，红柿子顶着雪"""
    w, P, par, rad, kids, R = bare('persimmon', 41, [((-1.6, 4.4, 0.2), (1.6, 1.2, 1.3)), ((1.6, 4.9, 0), (1.6, 1.2, 1.3)), ((0, 6.1, 0), (1.4, 0.9, 1.2))], [(0, 0, 0), (0.15, 1, 0), (-0.1, 2, 0.1), (0.15, 3, 0)], bc=('#332a26', '#6a5a50'))
    M, K, S = mat('fruit', '#ee6a1c', 0.35), mat('calyx', '#5a4a2c', 0.9), mat('snowcap', '#f4f8fd', 0.9); q = []; cand = [i for i in range(9, len(P)) if rad[i] < 0.06]; R.shuffle(cand); used = []
    for i in cand:
        if len(used) >= 58: break
        p = P[i] - UP * 0.2
        if any((p - u).length < 0.42 for u in used): continue
        used.append(p); r = R.uniform(0.125, 0.16); q += [ball(r, M, p, (1.05, 0.88, 1.05), 10), tube([P[i], p + UP * r * 0.8], 0.012, K, 4, 3), cyl(r * 0.5, r * 0.42, 0.025, K, 5, p + UP * r * 0.84), ball(r * 0.72, S, p + UP * r * 0.86, (1.05, 0.38, 1.05), 7)]
    return pack('persimmon', w, None, [join(q, 'persimmon_f')])
def willow():
    w, C0, P, par, rad, kids, R = tree('willow', 'willow', 52, 7, 0.36, [((-1.5, 5.4, 0), (1.5, 1.0, 1.3)), ((1.4, 5.7, 0), (1.5, 1.0, 1.3)), ((0, 6.4, 0), (1.3, 0.8, 1.2))], [(0, 0, 0), (0.35, 1.0, 0), (0.1, 2.1, 0.1), (0.3, 3.3, 0)], 0, 1, ('#3a3626', '#74704c'), 0.0, 900, gam=2.3)
    C = Cards(TILE['willow'], 'willow', (0, 4.6, 0), (3.6, 3.0, 3.2), (0.5, 1.02)); thin = [i for i in range(9, len(P)) if rad[i] < 0.09]
    tops = sorted(thin, key=lambda i: -P[i].y)[:len(thin) // 4]
    for k in range(520):
        i = R.choice(tops if k % 3 == 0 else thin); d = P[i] - P[par[i]]; o = V((P[i].x, 0, P[i].z)); o = (o.normalized() * 0.7 if o.length > 0.1 else V()) + d.normalized() * 0.5 + V((R.gauss(0, 0.3), 0, R.gauss(0, 0.3))); o.y = 0.35; L = min(P[i].y - R.uniform(0.5, 1.6), R.uniform(2.2, 4.4)); n = 7; rows = []
        for j in range(n + 1): t = j / n; e = 1 - math.exp(-3.2 * t); rows.append(P[i] + V((o.x, 0, o.z)) * 0.75 * e + UP * (0.35 * math.sin(min(1, t * 4) * math.pi) * 0.6 - L * max(0, t - 0.06) ** 1.12) + V((math.sin(t * 3 + k) * 0.05, 0, math.cos(t * 2.4 + k) * 0.05)))
        sd = V((R.gauss(0, 1), 0.001, R.gauss(0, 1))).normalized(); z = R.choice((0.02, 0.52)); f = V((-sd.z, 0, sd.x)); C.add(P[i], UP, 0.92, f, 1.0, path=rows, v0=z, v1=z + 0.46, u1=R.choice((1.0, 1.0, 0.98)), k=R.uniform(0.78, 1.12), flat=0.2)
    for k in range(300):      # 树顶的短枝，盖住光秃的枝干
        i = R.choice(tops if k % 2 else thin); o = V((P[i].x, 0, P[i].z)); d = (o.normalized() if o.length > 0.1 else V((1, 0, 0))) + V((R.gauss(0, 0.6), R.gauss(0.1, 0.4), R.gauss(0, 0.6))); z = R.choice((0.02, 0.52)); C.add(P[i] - d.normalized() * 0.1, d, 1.15, (UP + V((R.gauss(0, 0.6), 0, R.gauss(0, 0.6)))).normalized(), 1.0, 0.65, 3, v0=z, v1=z + 0.46, k=R.uniform(0.85, 1.1), flat=0.4)
    return pack('willow', w, C.make())
def bamboo():
    R = random.Random(61); M = mat('culm', '#ffffff', 0.45); parts = []; C = Cards(TILE['bamboo'], 'bamboo', (0, 5.2, 0), (2.6, 4.2, 2.2), (0.5, 1.02)); spots = []
    while len(spots) < 15:
        p = V((R.gauss(0, 0.8), 0, R.gauss(0, 0.55)))
        if all((p - q).length > 0.26 for q in spots): spots.append(p)
    for k, p in enumerate(spots):
        h = R.uniform(6.2, 9.4); a = math.atan2(p.z, p.x) + R.gauss(0, 0.6); L = R.uniform(0.8, 2.2); r = R.uniform(0.05, 0.078); f = lambda t: p + V((math.cos(a), 0, math.sin(a))) * L * t ** 2.4 + UP * h * (t - 0.06 * t ** 4); n = 17; c0, c1 = lin(R.choice(('#6b9a3c', '#86ad4a', '#9ab558'))), lin('#4d7a30')
        for i in range(n):
            t0, t1 = i / n, (i + 1) / n; rr = r * (1 - 0.72 * t0); o = tube([f(t0), f((t0 + t1) / 2), f(t1)], lambda t: rr * (1.13 if t < 0.1 or t > 0.95 else 0.97), M, 7 if i < 8 else 5, 4); y0, y1 = f(t0).y, f(t1).y; tint(o, lambda c: mixl(lin('#d8e0b0'), mixl(c0, c1, (c.y - y0) / (y1 - y0) * 0.7), min(1, abs(c.y - y0) / 0.05))); parts.append(o)
            if i >= 6:
                for j in range(R.choice((3, 3, 4)) + (1 if i > 11 else 0)): b = R.random() * TAU; d = V((math.cos(b), R.uniform(-0.25, 0.4), math.sin(b))); s = R.uniform(0.75, 1.15) * (1.1 - 0.35 * (i / n)); C.add(f(t0) + d * rr, d, s, (UP + V((R.gauss(0, 0.5), 0, R.gauss(0, 0.5)))).normalized(), 1.0, 0.42, 2, k=R.uniform(0.75, 1.12), flat=0.4)
    return pack('bamboo', join(parts, 'bamboo'), C.make())
def palm():
    R = random.Random(71); f = lambda t: V((0.9 * t ** 1.8, 6.4 * t, 0.15 * math.sin(t * 3))); pts = [f(i / 10) for i in range(11)]; w = tube(pts, lambda t: (0.2 - 0.075 * t + 0.13 * max(0, 1 - t * 9) ** 2) * (1 + 0.07 * (1 - 2 * ((t * 38) % 1))), mat('bark', '#ffffff', 0.95), 14, 115); w = join([w], 'palm'); bark(w, '#5c4736', '#a08466', ring=4); top = f(1.0); C = Cards(TILE['palm'], 'palm', top - UP * 0.4, (3.0, 1.9, 3.0), (0.55, 1.05))
    for i in range(23):
        a = i * 2.39996; e = 1.0 - i / 22 * 1.45; L = R.uniform(2.7, 3.4); h = V((math.cos(a), 0, math.sin(a))); rows = []
        for j in range(8): t = j / 7; rows.append(top + h * L * (t * math.cos(e * 0.75) + 0.0) * (1 - 0.14 * t * t) + UP * L * (t * math.sin(e * 0.75) * 1.0 - 0.62 * t * t))
        for s in (0, 1):      # 沿叶轴对折的两半
            sd = h.cross(UP).normalized(); C.add(top, h, 1.9, UP, 1, path=[p + sd * (0.25 if s == 0 else -0.25) * 1.9 - UP * 0.16 * (1 if 0 < j < 7 else 0.4) for j, p in enumerate(rows)], v0=0.5 * s, v1=0.5 * s + 0.5, k=R.uniform(0.8, 1.08) * (0.8 if e < -0.2 else 1), flat=0.6)
    nut = mat('nut', '#6a4a2c', 0.8); co = join([ball(0.15, nut, top + V((math.cos(i * 1.6) * 0.24, -0.2 - 0.06 * (i % 2), math.sin(i * 1.6) * 0.24)), (1, 1.12, 1), 14) for i in range(5)], 'palm_nut'); return pack('palm', w, C.make(), [co])
def fir(name, tile, seed, n, rings, size, light):
    """雪杉：一层层往下垂的枝，越往下越长。高 1"""
    R = random.Random(seed); w = join([tube([(0, 0, 0), (0, 0.5, 0), (0, 0.98, 0)], lambda t: 0.018 * (1 - 0.9 * t), mat('bark', '#ffffff', 0.95), 6, 6)], name); bark(w, '#2c201a', '#5a4436'); C = Cards(TILE[tile], name, (0, 0.3, 0), (0.3, 0.62, 0.3), light)
    for i in range(rings):
        t = i / (rings - 1); y = 0.08 + 0.87 * t ** 0.78; L = size * (1 - t) ** 0.9 + 0.055; m = max(4, round(n * (1 - t * 0.55)))
        for j in range(m): a = (j + (i % 2) * 0.5 + R.uniform(-0.18, 0.18)) / m * TAU; d = V((math.cos(a), 0.05 + 1.0 * t ** 3 - 0.32 * (1 - t), math.sin(a))); C.add(V((0, y + R.uniform(-0.008, 0.008), 0)), d, L * R.uniform(0.86, 1.12), UP, 0.92, 0.2, 2, k=R.uniform(0.86, 1.08), flat=0.5)
    return pack(name, w, C.make())
def far(name, tile, seed, n=95, size=0.27):
    """远景小树，高 1：几十片叶子就够"""
    w, C, *_ = tree(name, tile, seed, 1, 0.045, [((-0.16, 0.6, 0), (0.24, 0.17, 0.22)), ((0.17, 0.66, 0.02), (0.24, 0.18, 0.22)), ((0, 0.8, 0), (0.22, 0.14, 0.2))], [(0, 0, 0), (0.02, 0.14, 0), (0, 0.28, 0), (0.01, 0.4, 0)], n, size, ("#3a2c26", "#6a5648"), 0, 160, low=True, step=0.09, light=(0.5, 1.0)); return pack(name, w, C.make())


if __name__ == '__main__':
    reset(); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/flora.glb'; objs = []
    for f in (cherry, maple, broad, pine, plum, persimmon, willow, bamboo, palm, lambda: fir('snowfir', 'snowfir', 81, 13, 22, 0.35, (0.45, 1.0)), lambda: fir('snowfir2', 'snowfir', 82, 8, 13, 0.36, (0.5, 1.0)), lambda: far('cherryfar', 'cherry', 91), lambda: far('maplefar', 'maple', 92), lambda: far('broadfar', 'broad', 93), lambda: far('mapletiny', 'maple', 94, 40, 0.4), lambda: far('broadtiny', 'broad', 95, 40, 0.4)): objs += f()
    objs = [slim(o, 0.22) if o.data and o.name.startswith(('mapletiny', 'broadtiny')) and 'bark' in o.data.materials[0].name else o for o in objs]
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=True, export_yup=False, export_vertex_color='ACTIVE', export_texcoords=True, export_animations=False, export_apply=False)
    for o in objs: o.type == 'MESH' and print(f'{o.name:14s} {sum(len(p.vertices) - 2 for p in o.data.polygons):6d} 面')
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath='/tmp/flora.blend')
