"""圣诞雪坡的模型，全部是有厚度的真几何体，不贴图：
枝叶（frondA-C 细、frondlow 粗、frondfar 远处用）和枝头积雪（puffA-C）由网页里的 boughs() 拼成圣诞树和松林；
木屋四面都做完整；路灯、篱笆、拱桥、带雪的石头、山谷里的小房子和教堂、脚印、礼盒上的浮雕花样。
用法：python3 tools/blender/xmas.py /tmp/xmas.glb [只做这几件…]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj
TAU = math.tau; V = Vector; _box = box
box = lambda *a, **k: _box(*a, **{'seg': 1, **k})      # 小件多，倒角一段就够
mix = lambda a, b, t: tuple(x + (y - x) * max(0, min(1, t)) for x, y in zip(a, b))
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(max(0, min(1, (x - a) / (b - a))))
snow = lambda: mat('snow', '#ffffff', 0.9); wood = lambda: mat('timber', '#ffffff', 0.8); rock = lambda: mat('rock', '#ffffff', 0.95); iron = lambda: mat('ironwork', '#3c3a56', 0.45); ice = lambda: mat('icicle', '#cfe6ff', 0.12)
pane = lambda: mat('paper', '#ffffff', 0.5, 0, '#ffffff', 1); green = lambda: mat('ever', '#ffffff', 0.9); red = lambda: mat('ribbonred', '#d8303c', 0.4); gold = lambda: mat('brass', '#f0b848', 0.25)
SN0, SN1 = lin('#c9d2f4'), lin('#ffffff')


def paint(o, a, b=None, ax=1, lo=0, hi=1):
    """沿一个方向从 a 色过渡到 b 色"""
    A, B = lin(a), lin(b or a); return tint(o, lambda c: mix(A, B, (c[ax] - lo) / (hi - lo)))


def grain(o, a, b, ax=0, f=1.0, seed=0):
    A, B = lin(a), lin(b); s = [11 * f] * 3; s[ax] = 0.7 * f
    return tint(o, lambda c: mix(A, B, 0.5 + 0.8 * noise.noise(V((c.x * s[0] + seed, c.y * s[1], c.z * s[2])))))


def snowy(o, lo=None, hi=None):
    """雪：底下偏蓝紫，顶上白"""
    ys = [v.co.y for v in o.data.vertices]; a, b = lo if lo is not None else min(ys), hi if hi is not None else max(ys)
    return tint(o, lambda c: mix(SN0, SN1, 0.15 + 0.95 * (c.y - a) / max(1e-4, b - a)))


def fuse(parts, size, name='p', ratio=None, smooth=3):
    """几团叠在一起的东西融成一整块圆润的（雪堆、雪檐）"""
    o = join(parts, name) if len(parts) > 1 else parts[0]
    while o.data.color_attributes: o.data.color_attributes.remove(o.data.color_attributes[0])
    m = o.data.materials[0]; mod(o, 'REMESH', mode='VOXEL', voxel_size=size, use_smooth_shade=True)
    if smooth: mod(o, 'SMOOTH', factor=0.6, iterations=smooth)
    if ratio: mod(mod(o, 'TRIANGULATE'), 'DECIMATE', ratio=ratio)
    o.data.materials.clear(); o.data.materials.append(m); o.data.shade_smooth(); return o


# ---------- 针叶枝：从根到尖长 1，朝 +x，微微下垂；一片片叶子是有中脊的厚叶片 ----------
def frond(name, seed, pairs, rings, under):
    R = random.Random(seed); bm = bmesh.new(); cl = bm.loops.layers.float_color.new('x'); P = {}
    rib = lambda t: V((t, 0.07 * math.sin(t * 2.6) - 0.20 * t * t, 0.03 * math.sin(t * 3 + seed)))
    def blade(p, d, L, w, k, lift):
        """一片叶：根细、中间宽、尖头，中脊鼓起，往下弯"""
        d = d.normalized(); side = d.cross(V((0, 1, 0))).normalized(); up = side.cross(d).normalized(); rows = []
        for i in range(rings):
            t = i / rings; ww = w * (0.45 + 1.7 * t - 2.15 * t * t) if rings > 2 else w * (0.62 + 0.76 * t) if rings > 1 else w; c = p + d * L * t + up * (lift * L * t) - V((0, 1, 0)) * L * 0.34 * t * t
            r = [bm.verts.new(c - side * ww - up * ww * 0.35), bm.verts.new(c + up * ww * 0.55), bm.verts.new(c + side * ww - up * ww * 0.35)]; rows.append(r)
            for v in r: P[v] = k * (0.42 + 0.58 * (t + 0.1) ** 0.8)
        tip = bm.verts.new(p + d * L + up * lift * L - V((0, 1, 0)) * L * 0.36); P[tip] = k * 1.12
        for a, b in zip(rows, rows[1:]):
            for j in (0, 1): bm.faces.new((a[j], a[j + 1], b[j + 1], b[j]))
        for j in (0, 1): bm.faces.new((rows[-1][j], rows[-1][j + 1], tip))
    for i in range(pairs):
        t = 0.05 + 0.86 * i / (pairs - 1); L = (0.17 + 0.27 * math.sin(math.pi * min(1, t * 0.9 + 0.12)) ** 0.8) * (1 - 0.30 * t); a = 1.10 - 0.50 * t
        for s in (-1, 1): aa = a + R.uniform(-0.1, 0.1); blade(rib(t), V((math.cos(aa), 0.02, s * math.sin(aa))), L * R.uniform(0.9, 1.1), 0.020 + 0.18 / pairs, 0.62 + 0.38 * t, R.uniform(0.02, 0.16))
    blade(rib(0.86), V((1, -0.25, 0.02)), 0.22, 0.040, 1.05, 0.05)
    for i in range(under):      # 下面一层短一点、暗一点，填住缝
        t = 0.12 + 0.7 * i / max(1, under - 1); s = 1 if i % 2 else -1; aa = 0.8 - 0.4 * t; blade(rib(t) - V((0, 0.05, 0)), V((math.cos(aa), -0.2, s * math.sin(aa))), 0.34 * (1 - 0.3 * t), 0.075, 0.42, 0.0)
    for v in bm.verts: v.co.z *= 1.02
    bm.verts.ensure_lookup_table(); bm.verts.index_update(); col = [P[v] for v in bm.verts]
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); me.materials.append(mat('needles', '#ffffff', 0.9)); me.shade_smooth()
    a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for i, k in enumerate(col): a.data[i].color = (k, k, k, 1)
    x = me.color_attributes.get('x'); x and me.color_attributes.remove(x); return o


def puff(name, seed, low=False):
    """压在枝头的一团雪：上面圆鼓鼓，边缘几个小圆舌头垂下来"""
    R = random.Random(seed); q = [ball(1, snow(), (0.50, 0.045, 0), (0.36, 0.105, 0.21), 18)]
    for i in range(7): a = i / 7 * TAU + R.uniform(-0.3, 0.3); q.append(ball(1, snow(), (0.50 + math.cos(a) * 0.30, 0.0 - 0.03 * R.random() - 0.10 * max(0, math.cos(a)) , math.sin(a) * 0.17), (R.uniform(0.10, 0.16), 0.075, R.uniform(0.085, 0.13)), 12))
    q.append(ball(1, snow(), (0.44, 0.10, R.uniform(-0.04, 0.04)), (0.2, 0.08, 0.13), 12))
    return snowy(fuse(q, 0.026, name, 0.006 if low == 'far' else 0.020 if low else 0.075, 3), -0.08, 0.16)


def named(o, n): o.name = o.data.name = n; return o


# ---------- 木屋 ----------
def snow_strip(a, b, w, h, seed=0, over=0.5):
    """一条压在梁、栏杆、窗台上的雪"""
    a, b = V(a), V(b); L = (b - a).length; n = max(3, int(L / 0.16)); R = random.Random(seed)
    o = tube([a.lerp(b, i / (n - 1)) + V((0, h * (0.25 + 0.16 * R.random()), 0)) for i in range(n)], lambda t: 1, snow(), 8, n * 2)
    me = o.data; ax = (b - a).normalized(); sd = ax.cross(V((0, 1, 0))).normalized()
    for v in me.vertices:
        t = max(0, min(1, (v.co - a).dot(ax) / L)); c = a + ax * (t * L); d = v.co - c; r = min(1, (min(t, 1 - t) * L / (w * 0.6)) ** 0.5 if min(t, 1 - t) > 0 else 0); s = d.dot(sd); y = d.y
        v.co = c + ax * 0 + sd * s * w * 0.5 * r + V((0, max(-0.02, y * h * (0.8 + 0.3 * noise.noise(c * 3 + V((seed, 0, 0)))) * r), 0))
    return snowy(o)


def icicles(p, d, n, L, seed):
    R = random.Random(seed); p, d = V(p), V(d); q = []
    for i in range(n): k = R.uniform(0.25, 1) ** 1.5 * L; r = 0.018 + 0.03 * k; q.append(lathe([(r, 0.02), (r * 0.72, -k * 0.35), (r * 0.36, -k * 0.7), (0, -k)], ice(), 6, p + d * ((i + R.uniform(0.2, 0.8)) / n)))
    return q


def window(w, h, bars=(2, 2), sill=True, shutters=True, box_=True, seed=0, arch=False):
    """朝 +z 的一扇窗：外框、凹进去的玻璃、窗帘、窗格、窗板、花箱、窗台雪"""
    R = random.Random(seed); fr = lambda o, ax=0: grain(o, '#f0dcc0', '#fff2dc', ax, 0.8, seed); q = []
    g = box(w, h, 0.02, pane(), (0, 0, 0.01), r=0, cuts=6); W0, W1 = lin('#ffb347'), lin('#fff0b8'); tint(g, lambda c: mix(W1, W0, ((c.x / w) ** 2 * 2.2 + ((c.y + h * 0.16) / h) ** 2 * 2.4) ** 0.8)); q.append(g)
    for s in (-1, 1):      # 窗帘：收在两边的布褶
        n = 5
        for i in range(n): x = s * (w / 2 - 0.035 - i * 0.045); q.append(tint(tube([(x, h / 2, 0.05), (x + s * 0.01 * i, 0, 0.055), (s * (w / 2 - 0.02 - i * 0.02), -h * 0.24, 0.05), (x, -h / 2, 0.05)], 0.028, mat('curtain', '#ffffff', 0.9), 6, 8), lambda c: mix(lin('#d8704c'), lin('#f09a68'), 0.5 + 0.5 * math.sin(c.y * 3))))
    t = 0.10; q += [fr(box(w + 2 * t, t, 0.2, wood(), (0, s * (h / 2 + t / 2), 0.05), r=0.018)) for s in (-1, 1)] + [fr(box(t, h, 0.2, wood(), (s * (w / 2 + t / 2), 0, 0.05), r=0.018), 1) for s in (-1, 1)]
    q += [fr(box(0.045, h, 0.06, wood(), (-w / 2 + w * i / bars[0], 0, 0.10), r=0.01), 1) for i in range(1, bars[0])] + [fr(box(w, 0.045, 0.06, wood(), (0, -h / 2 + h * i / bars[1], 0.10), r=0.01)) for i in range(1, bars[1])]
    q += [fr(box(w + 0.44, 0.09, 0.26, wood(), (0, h / 2 + t + 0.03, 0.08), r=0.025)), snow_strip((-w / 2 - 0.2, h / 2 + t + 0.07, 0.09), (w / 2 + 0.2, h / 2 + t + 0.07, 0.09), 0.26, 0.13, seed)]
    if shutters:
        for s in (-1, 1):
            x = s * (w / 2 + t + 0.23)
            for i in range(3): q.append(grain(box(0.135, h + 0.12, 0.05, wood(), (x + (i - 1) * 0.142, 0, 0.05), r=0.015), '#2c7a70', '#48a08c', 1, 1, seed + i))
            for e in (-1, 1): q += [grain(box(0.40, 0.075, 0.035, wood(), (x, e * h * 0.32, 0.09), r=0.01), '#256a62', '#3a8a7c')]
            q.append(plate([(0.05 * 16 / 13 * math.sin(a) ** 3, 0.05 * (13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a)) / 13) for a in [i / 18 * TAU for i in range(18)]], 0.03, mat('cream', '#fff0d8', 0.7), 0.004, 1, (x, 0.02, 0.085)))
    if box_:
        y = -h / 2 - t - 0.17; q.append(grain(box(w + 0.3, 0.24, 0.30, wood(), (0, y, 0.2), r=0.03), '#8c4a34', '#b06a48'))
        q += foliage([V((-w / 2 - 0.05 + (w + 0.1) * i / 9, y + 0.15 + 0.03 * R.random(), 0.22)) for i in range(10)], 0.17, seed, down=0.3)
        for i in range(6): q.append(ball(0.045, mat('berries', '#e8333c', 0.25), (-w / 2 + 0.05 + w * (i + R.random() * 0.6) / 6, y + 0.2 + R.random() * 0.06, 0.30 + R.random() * 0.06), seg=8))
        q.append(snow_strip((-w / 2, y + 0.14, 0.13), (w / 2, y + 0.14, 0.13), 0.16, 0.1, seed + 3))
    elif sill: q += [fr(box(w + 0.4, 0.08, 0.24, wood(), (0, -h / 2 - t - 0.03, 0.09), r=0.02)), snow_strip((-w / 2 - 0.16, -h / 2 - t + 0.01, 0.1), (w / 2 + 0.16, -h / 2 - t + 0.01, 0.1), 0.2, 0.09, seed + 5)]
    return q


def foliage(pts, r, seed=0, down=0.0, n=7):
    """一丛丛厚叶片的松枝：花环、门楣、花箱都用它"""
    R = random.Random(seed); bm = bmesh.new(); P = {}; A, B = lin('#1f5a4c'), lin('#58a878')
    for p in pts:
        for i in range(n):
            d = V((R.uniform(-1, 1), R.uniform(-0.6 - down, 0.9), R.uniform(-0.25, 1))).normalized(); s = d.orthogonal().normalized(); u = d.cross(s); L = r * R.uniform(0.75, 1.25); w = r * 0.17; k = R.uniform(0.2, 1)
            a, b, c, e, f = [bm.verts.new(V(p) + v) for v in (d * L * 0.02, d * L * 0.45 + s * w, d * L * 0.45 - s * w, d * L * 0.45 + u * w * 0.8, d * L)]
            for v, z in ((a, 0), (b, k), (c, k), (e, k), (f, k + 0.3)): P[v] = z
            for t in ((a, b, e), (a, e, c), (b, f, e), (e, f, c), (a, c, b), (b, c, f)): bm.faces.new(t)
    bm.verts.index_update(); col = [P[v] for v in bm.verts]; o = _obj(bm, green(), smooth=False); a = o.data.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for i, k in enumerate(col): a.data[i].color = (*mix(A, B, k), 1)
    return [o]


def bow(p, s, m=None, rot=(0, 0, 0)):
    """缎带蝴蝶结，朝 +z"""
    m = m or red(); q = []
    for e in (-1, 1):
        q.append(ribbon([(0, 0, 0.02), (e * 0.16, 0.13, 0.06), (e * 0.33, 0.10, 0.03), (e * 0.30, -0.05, 0.0), (e * 0.14, -0.05, 0.05), (0, 0, 0.03)], 0.13, m, 18, 0.016, (0, 0.25, 1)))
        q.append(ribbon([(0, 0, 0.03), (e * 0.08, -0.14, 0.05), (e * 0.17, -0.28, 0.03), (e * 0.16, -0.46, 0.05)], 0.12, m, 12, 0.014, (1, 0.15 * e, 0.1)))
    q.append(ball(0.06, m, (0, 0, 0.055), (1, 1.05, 0.75), 12)); return [move(o, p, rot, s) for o in q]


def wreath(p, r, seed=0, rot=(0, 0, 0)):
    q = foliage([V((math.cos(i / 20 * TAU) * r, math.sin(i / 20 * TAU) * r, 0.05)) for i in range(20)], r * 0.42, seed, n=8)
    q += [ball(r * 0.10, mat('berries', '#e8333c', 0.25), (math.cos(a) * r, math.sin(a) * r, 0.05 + r * 0.27), seg=8) for a in [0.3, 0.55, 2.2, 2.45, 3.6, 5.6, 5.85]] + bow((0, -r * 0.95, 0.05 + r * 0.25), r * 1.5)
    return [move(o, p, rot) for o in q]


def lantern_(p, s=1.0, bracket=True):
    q = [box(0.17, 0.24, 0.17, mat('lampglass', '#ffe0a0', 0.4, 0, '#ffc060', 1.2), (0, 0, 0), r=0.02), lathe([(0.17, 0.0), (0.15, 0.05), (0.05, 0.13), (0.03, 0.17), (0, 0.17)], iron(), 6, (0, 0.12, 0)), box(0.23, 0.035, 0.23, iron(), (0, -0.135, 0), r=0.01), ball(0.10, snow(), (0, 0.20, 0), (1.25, 0.5, 1.25), 10)]
    q += [box(0.018, 0.25, 0.018, iron(), (a * 0.088, 0, b * 0.088), r=0) for a in (-1, 1) for b in (-1, 1)]
    if bracket: q += [tube([(0, 0.28, 0), (0, 0.38, 0), (0, 0.42, -0.12), (0, 0.33, -0.26)], 0.016, iron(), 6, 12), box(0.09, 0.2, 0.03, iron(), (0, 0.33, -0.26), r=0.01)]
    for o in q:
        if o.data.materials[0].name == 'snow': snowy(o)
    return [move(o, p, scale=s) for o in q]


def stones(cells, seed, cols=('#8d86a8', '#b9aebf', '#a096ac', '#c8bcc4')):
    """一块块圆角石头：cells=[(中心, 宽, 高, 厚)]"""
    R = random.Random(seed); q = []
    for c, w, h, d in cells:
        o = box(w * 0.96, h * 0.94, d, rock(), r=min(w, h, d) * 0.26); a = lin(cols[R.randrange(len(cols))]); k = R.uniform(0.85, 1.08); rough(o, 0.012, 3, R.random() * 9); tint(o, lambda v, a=a, k=k, h=h: tuple(x * k * (0.86 + 0.2 * (v.y / h + 0.5)) for x in a)); q.append(move(o, c, (0, 0, R.uniform(-0.03, 0.03))))
    return q


def roof_snow(L, D, al, apex, seed, th=0.40, over=0.10):
    """整片屋面的厚雪：檐口圆鼓鼓地垂下来，边缘有波浪。两坡各一片，屋脊连在一起"""
    q = []
    for s in (-1, 1):
        NU, NV = 18, 36; bm = bmesh.new(); top, bot = [], []
        for u in range(NU + 1):
            A, B = [], []
            for v in range(NV + 1):
                zz = v / NV; wav = 0.13 * noise.noise(V((zz * 5.2, s * 3 + seed, 0))) + 0.06 * math.sin(zz * 19 + seed + s); LL = L + over + wav; uu = u / NU; x = uu * LL; e = min(1, (1 - uu) / 0.13); ez = min(1, min(zz, 1 - zz) / 0.06)
                h = th * (0.82 + 0.30 * noise.noise(V((uu * 2.6, zz * 3.4, s + seed)))) * (1 - (1 - e) ** 2.4) ** 0.5 * (1 - (1 - ez) ** 2.4) ** 0.5; sag = 0.10 * (1 - e) ** 2
                A.append(bm.verts.new((s * x, 0.05 + h - sag, (zz - 0.5) * (D + 0.16)))); B.append(bm.verts.new((s * x, 0.02 - sag * 1.5, (zz - 0.5) * (D + 0.16) * 0.995)))
            top.append(A); bot.append(B)
        for g in (top, bot):
            for a, b in zip(g, g[1:]):
                for v in range(NV): bm.faces.new((a[v], a[v + 1], b[v + 1], b[v]))
        for v in range(NV): bm.faces.new((top[-1][v], top[-1][v + 1], bot[-1][v + 1], bot[-1][v]))
        for v in (0, NV):
            for a, b, c, d in zip(top, top[1:], bot, bot[1:]): bm.faces.new((a[v], b[v], d[v], c[v]))
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.0005); o = _obj(bm, snow()); tint(o, lambda c: mix(SN0, SN1, 0.25 + 1.2 * sst(0.0, th * 0.9, c.y))); o.data.transform(Matrix.Translation((0, apex, 0)) @ Matrix.Rotation(-s * al, 4, 'Z')); q.append(o)
    n = 26; r = tube([(0, apex + th * 0.72 / math.cos(al) + 0.04 * noise.noise(V((i * 0.4, seed, 0))), (i / (n - 1) - 0.5) * (D + 0.12)) for i in range(n)], lambda t: 0.25 * min(1, min(t, 1 - t) * 14 + 0.25), snow(), 10, 40); tint(r, lambda c: SN1); q.append(r); return q


def lodge():
    """木屋。原点在正面大门口的地面，屋身往 -z；四面都能看"""
    W, D, H, A = 6.4, 5.8, 2.75, 6.5; F = 0.55; R = random.Random(8); q = []; r = 0.165; st = r * 1.82; al = math.atan2(A - H, W / 2 + 0.05); ca, cb = '#7c4530', '#b87450'
    def lg(p0, p1, seed):
        p0, p1 = V(p0), V(p1); d = p1 - p0; n = max(4, int(d.length / 0.7)); k = R.uniform(0.95, 1.04)
        o = tube([p0.lerp(p1, i / (n - 1)) for i in range(n)], lambda t: r * k * (1 + 0.025 * math.sin(t * 9 + seed)), wood(), 9, n * 2); return grain(o, ca, cb, 0 if abs(d.x) > abs(d.z) else 2, 1, seed)
    cap = lambda p, ax, s: [tint(lathe([(0, 0.022), (r * 0.42, 0.022), (r * 0.44, 0.012), (r * 0.78, 0.012), (r * 0.80, 0.022), (r * 0.94, 0.012), (r * 1.0, -0.01)], mat('logend', '#ffffff', 0.8), 14, p, (math.pi / 2 * s, 0, 0) if ax == 'z' else (0, 0, -math.pi / 2 * s)), lambda c: mix(lin('#d89a68'), lin('#f0c492'), 0.5 + 0.5 * math.sin(c.length * 90)))]
    # 石头墙基
    cells = []
    for z0, sx in ((0.06, 1), (-D - 0.06, 1)):
        for row in range(2):
            x = -W / 2 - 0.12
            while x < W / 2 + 0.05: w = R.uniform(0.34, 0.62); cells.append(((x + w / 2, 0.14 + row * 0.27, z0), w, 0.29, 0.34)); x += w
    for s in (-1, 1):
        for row in range(2):
            z = -D - 0.05
            while z < 0.05: w = R.uniform(0.34, 0.62); cells.append(((s * (W / 2 + 0.06), 0.14 + row * 0.27, z + w / 2), 0.34, 0.29, w)); z += w
    q += stones(cells, 4); n = int((H - F) / st)
    for i in range(n + 1):
        y = F + r + i * st
        for z, s in ((0, 1), (-D, -1)): q.append(lg((-W / 2 - 0.34, y, z), (W / 2 + 0.34, y, z), i * 3 + z)); q += cap((W / 2 + 0.34, y, z), 'x', 1) + cap((-W / 2 - 0.34, y, z), 'x', -1)
        for x in (-1, 1): q.append(lg((x * W / 2, y + st / 2, -D - 0.34), (x * W / 2, y + st / 2, 0.34), i * 5 + x)); q += cap((x * W / 2, y + st / 2, 0.34), 'z', 1) + cap((x * W / 2, y + st / 2, -D - 0.34), 'z', -1)
    top = F + r * 2 + n * st; q.append(box(W - 0.12, top - F, D - 0.12, mat('inner', '#4a2c30', 0.9), (0, (top + F) / 2, -D / 2), r=0)); hw = lambda y: (A - y) / math.tan(al)
    # 山墙：竖板，中间一道横梁和斜撑
    for z, s in ((0.02, 1), (-D - 0.02, -1)):
        x = -hw(top) + 0.02; j = 0
        while x < hw(top): w = 0.27; y1 = A - (abs(x + w / 2) + w * 0.42) * math.tan(al); y1 > top + 0.12 and q.append(grain(box(w * 0.95, y1 - top, 0.1, wood(), (x + w / 2, (top + y1) / 2, z), r=0.018), '#a8623e', '#d2925f', 1, 1, j)); x += w; j += 1
        q.append(plate([(-hw(top), top), (hw(top), top), (0, A - 0.05)], 0.06, mat('inner'), 0, 1, (0, 0, z - s * 0.06)))
        q += [grain(box(W + 0.5, 0.24, 0.24, wood(), (0, top + 0.05, z + s * 0.1), r=0.04), '#5e3428', '#86503a')]
        for e in (-1, 1): q.append(grain(tube([(e * 2.3, top + 0.15, z + s * 0.1), (e * 1.75, top + 0.62, z + s * 0.12), (e * 1.55, top + 1.35, z + s * 0.1)], 0.075, wood(), 7, 8), '#5e3428', '#86503a', 1))
    # 屋架、檐板、檩头
    ov = 0.95; L = (W / 2 + ov) / math.cos(al); DZ = D + 2.2; zc = -D / 2 + 0.2
    for s in (-1, 1):
        m = Matrix.Translation((0, A + 0.10, 0)) @ Matrix.Rotation(-s * al, 4, 'Z')
        for k in range(16): o = grain(box(L / 16 * 0.97, 0.09, DZ, wood(), (s * (k + 0.5) / 16 * L, 0, zc), r=0.012), '#6e4030', '#90583e', 2, 1, k); o.data.transform(m); q.append(o)
        for z in (zc + DZ / 2 - 0.02, zc - DZ / 2 + 0.02):      # 博风板，下沿一排圆齿
            o = grain(box(L + 0.12, 0.30, 0.10, wood(), (s * (L / 2 - 0.02), -0.08, z), r=0.03), '#d8b088', '#f4d8b4'); o.data.transform(m); q.append(o)
            for k in range(17): o = grain(cyl(0.085, 0.085, 0.07, wood(), 10, (s * (0.35 + k * (L - 0.5) / 16), -0.24, z), (math.pi / 2, 0, 0)), '#d8b088', '#f4d8b4'); o.data.transform(m); q.append(o)
        for zz in range(9): o = grain(box(0.6, 0.11, 0.10, wood(), (s * (L - 0.42), -0.11, zc - DZ / 2 + 0.25 + zz * (DZ - 0.5) / 8), r=0.015), '#5e3428', '#86503a'); o.data.transform(m); q.append(o)
        ex, ey = s * (L + 0.02) * math.cos(al), A + 0.10 - L * math.sin(al); q += icicles((ex, ey - 0.02, zc - DZ / 2 + 0.2), (0, 0, DZ - 0.4), 30, 0.42, 5 + s)
    for z in (0.75, -D - 0.65): q += [grain(cyl(0.12, 0.12, 1.2, wood(), 10, (x, y, z), (math.pi / 2, 0, 0)), '#6e4030', '#90583e', 2) for x, y in ((0, A - 0.12), (W / 2 - 0.05, H + 0.3), (-W / 2 + 0.05, H + 0.3))]
    sn = roof_snow(L, DZ, al, A + 0.15, 2); [o.data.transform(Matrix.Translation((0, 0, zc))) for o in sn]; q += sn
    # 窗：正面两扇，山墙圆窗；背面两扇；两侧各一扇
    at = lambda l, p, ry=0: [move(o, p, (0, ry, 0)) for o in l]
    for i, x in enumerate((-2.05, 2.05)): q += at(window(0.98, 1.10, seed=i + 1), (x, 1.98, 0.17))
    q += at(window(1.0, 1.05, seed=5, box_=False), (-1.5, 1.95, -D - 0.17), math.pi) + at(window(1.0, 1.05, seed=6, box_=True), (1.5, 1.95, -D - 0.17), math.pi) + at(window(1.05, 1.05, (3, 2), seed=7), (-W / 2 - 0.17, 1.95, -D / 2 + 1.35), -math.pi / 2) + at(window(0.9, 1.0, seed=8, box_=False), (W / 2 + 0.17, 1.98, -D / 2 + 1.75), math.pi / 2)
    for z, ry in ((0.10, 0), (-D - 0.10, math.pi)):
        c = [tint(lathe([(0, 0.0), (0.24, 0.0), (0.46, 0.0)], pane(), 28, (0, 0, 0.0), (math.pi / 2, 0, 0)), lambda c: mix(lin('#fff0b8'), lin('#ffb347'), c.length * 1.9)), grain(tube([(math.cos(i / 28 * TAU) * 0.52, math.sin(i / 28 * TAU) * 0.52, 0.03) for i in range(28)], 0.075, wood(), 8, closed=True), '#f0dcc0', '#fff2dc')] + [grain(box(*wh, 0.05, wood(), (0, 0, 0.04), r=0.01), '#f0dcc0', '#fff2dc') for wh in ((0.98, 0.05), (0.05, 0.98))]
        q += at(c, (0, 4.75, z), ry); y = 4.75 + 0.50; q += at([snow_strip((-0.36, 0.0, 0.05), (0.36, 0.0, 0.05), 0.2, 0.13, 9)], (0, y, z), ry)
    # 门廊：小披檐、柱子、栏杆、台阶
    q += [grain(box(0.225, 2.05, 0.09, wood(), (-0.46 + i * 0.23, F + 1.05, 0.2), r=0.02), '#b03a34', '#d8564a', 1, 1, i) for i in range(5)] + [grain(box(0.16, 2.35, 0.24, wood(), (s * 0.68, F + 1.12, 0.17), r=0.03), '#f0dcc0', '#fff2dc', 1) for s in (-1, 1)] + [grain(box(1.62, 0.18, 0.26, wood(), (0, F + 2.26, 0.17), r=0.03), '#f0dcc0', '#fff2dc'), ball(0.05, gold(), (0.40, F + 1.0, 0.29), seg=12)]
    q += [box(0.07, 0.24, 0.03, gold(), (0.40, F + 1.0, 0.25), r=0.01)] + wreath((0, F + 1.5, 0.24), 0.27, 3)
    for i in range(11): q.append(grain(box(0.29, 0.10, 1.5, wood(), (-1.5 + i * 0.30, F - 0.10, 0.9), r=0.02), '#a87450', '#cf9c70', 2, 1, i))
    q += [grain(box(3.4, 0.22, 0.12, wood(), (0, F - 0.26, 1.6), r=0.02), '#6e4030', '#90583e')] + stones([((x, 0.12, 1.5), 0.36, 0.36, 0.36) for x in (-1.5, 1.5)], 9)
    for i in range(3): q += [grain(box(1.5 + i * 0.1, 0.10, 0.36, wood(), (0, F - 0.22 - i * 0.16, 1.82 + i * 0.30), r=0.02), '#a87450', '#cf9c70'), snow_strip((-0.68, F - 0.17 - i * 0.16, 1.90 + i * 0.30), (-0.32, F - 0.17 - i * 0.16, 1.90 + i * 0.30), 0.22, 0.08, i), snow_strip((0.36, F - 0.17 - i * 0.16, 1.90 + i * 0.30), (0.70, F - 0.17 - i * 0.16, 1.90 + i * 0.30), 0.22, 0.08, i + 7)]
    q += [grain(box(1.8, 0.6, 1.0, wood(), (0, 0.18, 1.9), r=0.02), '#5e3428', '#6e4030')]
    PX = 1.5; PY = F + 2.45
    for s in (-1, 1):
        q += [grain(box(0.17, 2.4, 0.17, wood(), (s * PX, F + 1.2, 1.5), r=0.03), '#7c4530', '#a8663f', 1), grain(tube([(s * PX, PY - 0.65, 1.5), (s * (PX - 0.24), PY - 0.28, 1.5), (s * (PX - 0.62), PY - 0.06, 1.5)], 0.06, wood(), 7, 8), '#7c4530', '#a8663f')]
        q += [grain(box(0.09, 0.09, 1.3, wood(), (s * PX, F + y, 0.85), r=0.02), '#7c4530', '#a8663f', 2) for y in (0.28, 0.85)] + [grain(box(0.06, 0.55, 0.06, wood(), (s * PX, F + 0.57, 0.3 + k * 0.2), r=0.01), '#a8663f', '#c88a5c', 1) for k in range(6)] + [snow_strip((s * PX, F + 0.90, 0.3), (s * PX, F + 0.90, 1.4), 0.16, 0.12, 4)]
        q += [grain(box(0.72, 0.09, 0.09, wood(), (s * (PX - 0.38), F + y, 1.5), r=0.02), '#7c4530', '#a8663f') for y in (0.28, 0.85)] + [grain(box(0.06, 0.55, 0.06, wood(), (s * (PX - 0.18 - k * 0.2), F + 0.57, 1.5), r=0.01), '#a8663f', '#c88a5c', 1) for k in range(3)] + [snow_strip((s * (PX - 0.1), F + 0.90, 1.5), (s * (PX - 0.7), F + 0.90, 1.5), 0.16, 0.11, 5)] + [grain(box(0.13, 1.05, 0.13, wood(), (s * (PX - 0.74), F + 0.5, 1.5), r=0.02), '#7c4530', '#a8663f', 1), ball(0.10, snow(), (s * (PX - 0.74), F + 1.05, 1.5), (1, 0.7, 1), 10)]
        q += lantern_((s * 0.98, F + 1.6, 0.44), 1.0)
    q.append(grain(box(3.5, 0.18, 0.18, wood(), (0, PY, 1.5), r=0.03), '#7c4530', '#a8663f')); pal = 0.62; PL = 2.0 / math.cos(pal)
    for s in (-1, 1):
        m = Matrix.Translation((0, PY + 1.32, 0)) @ Matrix.Rotation(-s * pal, 4, 'Z')
        o = grain(box(PL, 0.08, 1.95, wood(), (s * PL / 2, 0, 0.98), r=0.012), '#6e4030', '#90583e', 2); o.data.transform(m); q.append(o); o = grain(box(PL + 0.05, 0.22, 0.09, wood(), (s * PL / 2, -0.05, 1.95), r=0.025), '#d8b088', '#f4d8b4'); o.data.transform(m); q.append(o)
        q += icicles((s * (PL + 0.05) * math.cos(pal), PY + 1.32 - PL * math.sin(pal) - 0.02, 0.2), (0, 0, 1.7), 9, 0.3, 30 + s)
    q.append(plate([(-1.55, PY + 0.06), (1.55, PY + 0.06), (0, PY + 1.2)], 0.06, wood(), 0.01, 1, (0, 0, 1.55))); grain(q[-1], '#a8623e', '#d2925f', 1)
    sn = roof_snow(PL, 2.0, pal, PY + 1.36, 7, 0.26, 0.05); [o.data.transform(Matrix.Translation((0, 0, 0.98))) for o in sn]; q += sn
    q += [plate([(0.21 * (1 if k % 2 == 0 else 0.45) * math.sin(k * TAU / 10), 0.21 * (1 if k % 2 == 0 else 0.45) * math.cos(k * TAU / 10)) for k in range(10)], 0.05, gold(), 0.01, 1, (0, PY + 0.55, 1.62))]
    q += foliage([V((-1.5 + 3.0 * i / 26, PY - 0.10 - 0.16 * abs(math.sin(i / 26 * TAU)), 1.62)) for i in range(27)], 0.20, 11, 0.3, 7) + bow((0, PY - 0.06, 1.70), 0.75) + bow((-1.5, PY - 0.06, 1.70), 0.6) + bow((1.5, PY - 0.06, 1.70), 0.6)
    # 檐下的彩灯
    for s in (-1, 1):
        for k in range(13): t = (k + 0.6) / 13; x = s * t * (W / 2 + ov - 0.1); y = A + 0.02 - abs(x) * math.tan(al) - 0.33 - 0.07 * (k % 2); q.append(ball(0.062, mat(f'bulb{k % 4}', '#ffffff', 0.3, 0, ('#ffc24a', '#ff5a4a', '#58d890', '#5aa8ff')[k % 4], 1.6), (x, y, zc + DZ / 2 + 0.06), (0.85, 1.25, 0.85), 8))
        q.append(tube([(s * t * (W / 2 + ov - 0.1), A - 0.24 - t * (W / 2 + ov - 0.1) * math.tan(al) - 0.02 * math.sin(t * 40), zc + DZ / 2 + 0.05) for t in [i / 13 for i in range(14)]], 0.012, iron(), 4, 28))
    # 石头烟囱，在右墙外
    cells = []; cz = -D / 2 - 0.9; cx = W / 2 + 0.42
    for i in range(23):
        y = 0.16 + i * 0.32; w = 1.35 if y < 1.8 else 1.35 - 0.45 * sst(1.8, 2.8, y); d = 0.86 if y < 1.8 else 0.80; o = (i % 2) * 0.12
        for k in range(3): ww = w / 3 * (1.18 if (k + i) % 2 else 0.82) if k != 1 else w / 3; cells.append(((cx, y, cz + (k - 1) * w / 3 + (o - 0.06) * (k == 1)), d, 0.33, w / 3 * 1.02))
    q += stones(cells, 21); q += stones([((cx, 7.56, cz), 1.12, 0.17, 1.14)], 22, ('#c8bcc4',)); q += [box(0.5, 0.3, 0.5, mat('clay', '#c8694a', 0.9), (cx, 7.78, cz), r=0.05)] + [snowy(fuse([ball(1, snow(), (cx + a * 0.36, 7.70, cz + b * 0.36), (0.26, 0.15, 0.26), 12) for a in (-1, 0, 1) for b in (-1, 0, 1) if a or b], 0.05, 'p', 0.4))]
    # 左边柴棚，背面木桶、梯子、雪橇板
    lx = -W / 2 - 0.95; q += [grain(box(0.12, 1.75, 0.12, wood(), (lx - 0.42, 0.87, z), r=0.02), '#7c4530', '#a8663f', 1) for z in (-D + 0.35, -D / 2 - 0.55)]; o = grain(box(1.6, 0.08, 2.4, wood(), (0, 0, 0), r=0.015), '#6e4030', '#90583e', 2); q.append(move(o, (lx + 0.05, 1.93, -D + 1.3), (0, 0, 0.30)))
    s0 = fuse([ball(1, snow(), (a * 0.36, 0.12 + 0.02 * R.random(), b * 0.33), (0.36, 0.17, 0.34), 12) for a in (-2, -1, 0, 1, 2) for b in range(-3, 4)], 0.06, 'p', 0.3); snowy(s0); q.append(move(s0, (lx + 0.05, 1.95, -D + 1.3), (0, 0, 0.30)))
    for row in range(6):
        for k in range(11 - row % 2):
            z = -D + 0.42 + (k + 0.5 * (row % 2)) * 0.185; y = 0.12 + row * 0.165; x = lx - 0.02 + R.uniform(-0.05, 0.05); rr = R.uniform(0.078, 0.095); q += [grain(cyl(rr, rr, 0.72, wood(), 8, (x, y, z), (0, 0, math.pi / 2)), '#6a3e2e', '#96603f'), tint(cyl(rr * 0.86, rr * 0.86, 0.75, mat('logend'), 8, (x, y, z), (0, 0, math.pi / 2)), lambda c: lin('#eec08c'))]
    for e, (x, z) in enumerate(((2.75, -D - 0.62), (2.15, -D - 0.72))):
        q += [grain(lathe([(0, 0), (0.26, 0), (0.33, 0.28), (0.34, 0.42), (0.33, 0.56), (0.27, 0.84), (0.24, 0.84), (0.24, 0.80), (0, 0.80)], wood(), 16, (x, 0, z)), '#8c5236', '#c08256', 1, 1, e)] + [lathe([(rr + 0.015, y - 0.03), (rr + 0.02, y), (rr + 0.015, y + 0.03)], iron(), 16, (x, 0, z), cap=False) for y, rr in ((0.18, 0.31), (0.66, 0.31))] + [snowy(ball(1, snow(), (x, 0.84, z), (0.27, 0.13, 0.27), 12))]
    for s in (-1, 1): q += [grain(box(0.13, 1.95, 0.035, wood(), (W / 2 + 0.36, 0.98, -0.55 - 0.1 + s * 0.13), (0, 0, 0.09), r=0.015), '#d84848' if s > 0 else '#c83c40', '#f07060', 1)]
    for s in (-1, 1): q += [grain(tube([(s * 0.25 - 0.4, 0, -D - 1.0), (s * 0.23 - 0.4, 1.6, -D - 0.62), (s * 0.21 - 0.4, 3.2, -D - 0.28)], 0.045, wood(), 7, 10), '#a87450', '#cf9c70', 1)]
    q += [grain(cyl(0.035, 0.035, 0.5, wood(), 7, (-0.4, 0.35 + k * 0.37, -D - 0.92 + k * 0.085), (0, 0, math.pi / 2)), '#a87450', '#cf9c70') for k in range(8)]
    return join(q, 'lodge')


# ---------- 院子里的 ----------
def lamppost():
    m = iron(); q = [lathe([(0, 0), (0.24, 0), (0.24, 0.10), (0.17, 0.16), (0.15, 0.34), (0.10, 0.40), (0.085, 0.55), (0.06, 0.62), (0.055, 2.55), (0.085, 2.6), (0.085, 2.66), (0.05, 2.7), (0.06, 2.86), (0.13, 2.92), (0.16, 2.96), (0, 2.96)], m, 16)]
    q += [lathe([(0.14, 2.97), (0.23, 3.42), (0, 3.42)], mat('lampglass', '#ffe0a0', 0.4, 0, '#ffc060', 1.2), 6, smooth_angle=0.3)] + [tube([(math.sin(a) * 0.15, 2.95, math.cos(a) * 0.15), (math.sin(a) * 0.245, 3.44, math.cos(a) * 0.245)], 0.017, m, 5, 3) for a in [i / 6 * TAU for i in range(6)]]
    q += [lathe([(0.30, 3.42), (0.31, 3.46), (0.20, 3.60), (0.08, 3.68), (0.05, 3.74), (0.07, 3.80), (0.03, 3.88), (0, 3.94)], m, 12), snowy(fuse([ball(1, snow(), (0, 3.57, 0), (0.27, 0.15, 0.27), 16)] + [ball(1, snow(), (math.sin(a) * 0.2, 3.52, math.cos(a) * 0.2), (0.12, 0.09, 0.12), 10) for a in [i / 6 * TAU for i in range(6)]], 0.03, 'p', 0.3))]
    for s in (-1, 1): q += [tube([(s * 0.05, 2.62, 0), (s * 0.28, 2.66, 0), (s * 0.44, 2.58, 0), (s * 0.40, 2.46, 0), (s * 0.32, 2.50, 0)], 0.018, m, 6, 18)]
    q += foliage([V((math.sin(t * 15) * 0.09, 0.7 + t * 1.8, math.cos(t * 15) * 0.09)) for t in [i / 30 for i in range(31)]], 0.13, 5, 0.1, 5) + [ball(0.032, mat('berries', '#e8333c', 0.25), (math.sin(t * 15) * 0.17, 0.7 + t * 1.8, math.cos(t * 15) * 0.17), seg=7) for t in [i / 12 for i in range(13)]] + bow((0, 2.44, 0.12), 0.95)
    base = fuse([ball(1, snow(), (math.sin(a) * 0.22, 0.0, math.cos(a) * 0.22), (0.26, 0.13, 0.26), 12) for a in [i / 7 * TAU for i in range(7)]], 0.05, 'p', 0.4); q.append(snowy(base)); return join(q, 'lamppost')


def rail():
    """一段 2.4 米的木篱笆，两头接得上"""
    q = []; R = random.Random(3)
    for x in (-1.2,): q += [grain(tube([(x, -0.5, 0), (x + 0.01, 0.4, 0.01), (x, 1.12, 0)], 0.10, wood(), 9, 8), '#7c4a38', '#ac7452', 1), snowy(fuse([ball(1, snow(), (x, 1.13, 0), (0.17, 0.12, 0.17), 12), ball(1, snow(), (x + 0.05, 1.09, 0.05), (0.12, 0.07, 0.12), 10)], 0.03, 'p', 0.5))]
    for y in (0.45, 0.86): q += [grain(tube([(-1.32, y + 0.02, 0.09), (-0.3, y - 0.03, 0.10), (0.5, y + 0.02, 0.09), (1.32, y, 0.09)], 0.065, wood(), 8, 14), '#8c5640', '#bc8460', 0, 1, y), snow_strip((-1.05, y + 0.05, 0.09), (1.12, y + 0.05, 0.09), 0.17, 0.13, y * 9)]
    return join(q, 'rail')


def bridge():
    """小拱桥，沿 x 跨过溪流，跨度 4.4"""
    q = []; f = lambda x: 0.12 + 0.62 * (1 - (x / 2.3) ** 2); n = 19
    for i in range(n): x = -2.2 + 4.4 * i / (n - 1); a = math.atan(-0.62 * 2 * x / 2.3 ** 2); q.append(grain(box(0.235, 0.09, 1.7, wood(), (x, f(x), 0), (0, 0, a), r=0.02), '#a06a4a', '#cc9468', 2, 1, i))
    for s in (-1, 1):
        q += [grain(tube([(x, f(x) - 0.14, s * 0.72) for x in [-2.35 + 4.7 * i / 10 for i in range(11)]], 0.10, wood(), 8, 24), '#6e4030', '#90583e'), grain(tube([(x, f(x) + 0.92, s * 0.82) for x in [-2.1 + 4.2 * i / 10 for i in range(11)]], 0.065, wood(), 8, 24), '#8c4a34', '#b87450'), grain(tube([(x, f(x) + 0.50, s * 0.82) for x in [-2.1 + 4.2 * i / 10 for i in range(11)]], 0.045, wood(), 7, 24), '#8c4a34', '#b87450')]
        for k, x in enumerate((-2.1, -1.05, 0, 1.05, 2.1)): q += [grain(box(0.13, 1.25, 0.13, wood(), (x, f(x) + 0.42, s * 0.82), r=0.025), '#7c4530', '#a8663f', 1), snowy(ball(1, snow(), (x, f(x) + 1.06, s * 0.82), (0.12, 0.085, 0.12), 10))]
        for a, b in ((-2.0, -1.12), (-0.95, -0.1), (0.1, 0.95), (1.12, 2.0)): q.append(snow_strip((a, f(a) + 0.96, s * 0.82), (b, f(b) + 0.96, s * 0.82), 0.16, 0.12, a * 3))
        q += [snowy(fuse([ball(1, snow(), (x, f(x) + 0.05, s * 0.60), (0.24, 0.09, 0.15), 10) for x in [-2.1 + 4.2 * i / 14 for i in range(15)]], 0.045, 'p', 0.35))]
        q += foliage([V((-2.1 + 4.2 * i / 40, f(-2.1 + 4.2 * i / 40) + 0.80 - 0.10 * abs(math.sin(i / 40 * TAU * 2)), s * 0.90)) for i in range(41)], 0.15, 7, 0.3, 5)
        for x in (-2.1, -1.05, 0, 1.05, 2.1): q += [move(o, (x, f(x) + 0.82, s * 0.93), (0, 0 if s > 0 else math.pi, 0)) for o in bow((0, 0, 0), 0.55)]
    for sx in (-1, 1): q += stones([((sx * 2.35, 0.02 - row * 0.28, z), 0.5, 0.3, 0.55) for row in range(2) for z in (-0.6, 0, 0.6)], 5 + sx)
    return join(q, 'bridge')


def boulder(name, seed):
    R = random.Random(seed); q = []
    for i in range(3):
        o = ball(1, rock(), seg=16); rough(o, 0.30, 0.9, seed + i * 3); o = slim(o, 0.5); o.data.shade_flat(); s = (0.62, 0.40, 0.31)[i]; mod(o, 'BEVEL', width=0.02, segments=1, limit_method='ANGLE', angle_limit=0.35); move(o, (i and R.uniform(-0.75, 0.75), s * 0.42, i and R.uniform(-0.3, 0.6)), (0, R.random() * 6, 0), (s * 1.15, s, s)); tint(o, lambda c: mix(lin('#6f6a98'), lin('#b4a8c0'), c.y / 0.8 + 0.3 * noise.noise(c * 2))); q.append(o)
        bb = [v.co for v in o.data.vertices]; cx, cz, ty = sum(v.x for v in bb) / len(bb), sum(v.z for v in bb) / len(bb), max(v.y for v in bb)
        q.append(snowy(fuse([ball(1, snow(), (cx + math.cos(a) * s * 0.36, ty - s * 0.20, cz + math.sin(a) * s * 0.34), (s * 0.46, s * 0.27, s * 0.42), 14) for a in [k / 6 * TAU for k in range(6)]], 0.05, 'p', 0.4)))
    return join(q, name)


def boot():
    """雪地上的一个脚印：中间压下去，边上翻起一圈。原点在雪面"""
    n = 26; bm = bmesh.new(); rows = []
    def shape(a):      # 鞋底：前掌宽、足弓收、后跟圆
        t = -math.cos(a); w = 0.088 * (1 + 0.16 * t) * (1 - 0.26 * math.exp(-((t + 0.22) / 0.26) ** 2)); return (w * math.sin(a), 0.205 * t)
    for k, y in ((0.0, -0.028), (0.80, -0.028), (0.98, -0.014), (1.12, -0.006), (1.32, -0.012), (1.55, -0.04)):
        rows.append([bm.verts.new((0, y, 0))] if k == 0 else [bm.verts.new((shape(i / n * TAU)[0] * (k if k < 1 else 1 + (k - 1) * 1.7), y, shape(i / n * TAU)[1] * k)) for i in range(n)])
    for A, B in zip(rows, rows[1:]):
        for i in range(n): j = (i + 1) % n; bm.faces.new((A[0], B[j], B[i]) if len(A) == 1 else (A[i], A[j], B[j], B[i]))
    o = _obj(bm, snow()); return named(tint(o, lambda c: mix(lin('#a9b2ee'), lin('#fbfaff'), max(sst(-0.027, -0.010, c.y), 1.0 if abs(c.x) > 0.14 else 0))), 'boot')


# ---------- 山谷里的小镇：石基、木架墙、厚雪檐、老虎窗、门廊，四面都做完整 ----------
glow0, glow1 = '#ffa53c', '#ffe9a0'
def pane_(w, h, p, ry=0, arch=False):
    """亮着灯的窗：玻璃中间亮四周暖，外面有框、窗格、窗板和一条窗台雪。朝 +z 做好再转"""
    q = []; W0, W1 = lin(glow0), lin(glow1); fr = lambda o: paint(o, '#f3e2cc')
    g = plate([(-w / 2, -h / 2), (w / 2, -h / 2)] + [(w / 2 * math.cos(a), h / 2 - w * 0.32 + w * 0.5 * math.sin(a)) for a in [i / 6 * math.pi for i in range(7)]], 0.02, pane(), 0, 1, (0, 0, 0.03)) if arch else box(w, h, 0.02, pane(), (0, 0, 0.03), r=0, cuts=2)
    q.append(tint(g, lambda c: mix(W1, W0, (c.x / w) ** 2 * 2.6 + ((c.y + h * 0.1) / h) ** 2 * 2.6)))
    if not arch: q += [fr(box(w + 0.16, 0.09, 0.12, wood(), (0, s * (h / 2 + 0.03), 0.05), r=0)) for s in (-1, 1)] + [fr(box(0.09, h, 0.12, wood(), (s * (w / 2 + 0.03), 0, 0.05), r=0)) for s in (-1, 1)]
    q += [fr(box(0.045, h, 0.07, wood(), (0, 0, 0.05), r=0)), fr(box(w, 0.045, 0.07, wood(), (0, h * 0.12, 0.05), r=0)), snowy(ball(1, snow(), (0, -h / 2 - 0.015, 0.12), (w * 0.62, 0.075, 0.12), 8), -h / 2 - 0.06, -h / 2 + 0.05)]
    m = Matrix.Translation(V(p)) @ Matrix.Rotation(ry, 4, 'Y')
    for o in q: o.data.transform(m)
    return q


def shutters_(w, h, p, col, ry=0):
    q = []; m = Matrix.Translation(V(p)) @ Matrix.Rotation(ry, 4, 'Y')
    for s in (-1, 1): q += [paint(box(w * 0.42, h + 0.1, 0.05, wood(), (s * (w * 0.5 + 0.08 + w * 0.21), 0, 0.04), r=0), col), paint(box(w * 0.42, 0.06, 0.07, wood(), (s * (w * 0.5 + 0.08 + w * 0.21), -h * 0.25, 0.045), r=0), '#f3e2cc')]
    for o in q: o.data.transform(m)
    return q


def snow_roof(W, D, H, A, over=0.42, th=0.34, seed=1, nu=18, nv=9, back=None):
    """人字屋顶：木板垫底，上面整整一床厚雪，从屋脊一直搭到檐口外面圆圆地垂下来。屋脊沿 z"""
    al = math.atan2(A - H, W / 2); L = (W / 2 + over) / math.cos(al); z0, z1 = (-(D / 2 + over) if back is None else back), D / 2 + over; q = []; n = V((0, 0, 0))
    for s in (-1, 1):
        o = box(L, 0.13, z1 - z0, wood(), r=0); o.data.transform(Matrix.Translation((s * math.cos(al) * L / 2, A - math.sin(al) * L / 2 + 0.03, (z0 + z1) / 2)) @ Matrix.Rotation(-s * al, 4, 'Z')); q.append(paint(o, '#6b4034'))
        for z in (z0, z1): o = box(L + 0.06, 0.24, 0.10, wood(), r=0); o.data.transform(Matrix.Translation((s * math.cos(al) * L / 2, A - math.sin(al) * L / 2 - 0.03, z)) @ Matrix.Rotation(-s * al, 4, 'Z')); q.append(paint(o, '#9c5f44'))
    bm = bmesh.new(); top = []; bot = []; ca, sa = math.cos(al), math.sin(al)
    for i in range(nu + 1):
        u = -1 + 2 * i / nu; r = abs(u); s = 1 if u > 0 else -1; T = []; B = []
        for j in range(nv + 1):
            v = j / nv; z = z0 - 0.07 + (z1 - z0 + 0.14) * v; wob = noise.noise(V((u * 2.4 + seed, z * 0.8, seed * 3)))
            ed = (1 - max(0, (r - 0.72) / 0.28) ** 3) * (1 - 0.55 * max(0, (abs(v - 0.5) * 2 - 0.80) / 0.20) ** 2); e = 0.16 * noise.noise(V((z * 1.1, seed * 5 + s, 0))) if r > 0.9 else 0
            l = r * (L + 0.10 + e); h = 0.09 + th * max(0.12, ed) * (1 + 0.35 * wob); rd = 0.13 * math.exp(-(r / 0.10) ** 2)
            x, y = s * l * ca, A - l * sa - rd; T.append(bm.verts.new((x + s * sa * h * min(1, r * 6), y + ca * h + 0.06, z))); B.append(bm.verts.new((x - s * sa * 0.0, y + 0.02 - 0.10 * (r > 0.98), z)))
        top.append(T); bot.append(B)
    for i in range(nu):
        for j in range(nv): bm.faces.new((top[i][j], top[i][j + 1], top[i + 1][j + 1], top[i + 1][j]))
        for j in (0, nv): bm.faces.new((top[i][j], top[i + 1][j], bot[i + 1][j], bot[i][j]) if j == 0 else (top[i + 1][j], top[i][j], bot[i][j], bot[i + 1][j]))
    for j in range(nv): bm.faces.new((top[0][j + 1], top[0][j], bot[0][j], bot[0][j + 1])); bm.faces.new((top[nu][j], top[nu][j + 1], bot[nu][j + 1], bot[nu][j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); o = _obj(bm, snow()); o.data.shade_smooth()
    lo = A - L * sa; q.append(tint(o, lambda c: mix(SN0, SN1, 0.55 + 0.6 * (c.y - lo) / (A - lo) + 0.3 * noise.noise(V((c.x * 0.8 + seed, c.z * 0.8, 0))))))
    R = random.Random(seed)
    for s in (-1, 1):      # 檐口的冰凌
        for k in range(5): z = z0 + (z1 - z0) * (k + R.uniform(0.15, 0.85)) / 5; g = R.uniform(0.16, 0.42); q.append(tint(lathe([(0.045, 0), (0.028, -g * 0.5), (0, -g)], snow(), 4, (s * (L + 0.02) * ca, A - L * sa + 0.02, z)), lambda c: lin('#cfe0fb')))
    return q


def chimney(x, z, y, top, seed=0):
    q = [grain(box(0.56, top - y, 0.56, wood(), (x, (y + top) / 2, z), r=0, cuts=2), '#8b7fa6', '#b9a9b4', 0, 1.2, seed), paint(box(0.72, 0.14, 0.72, wood(), (x, top, z), r=0), '#a294ae'), snowy(ball(1, snow(), (x, top + 0.10, z), (0.42, 0.19, 0.42), 10))]
    return q


def house(name, W, D, H, A, wall, trim, shut, door, seed, floors=2, dormer=0, porch=True, wing=None):
    q = []; R = random.Random(seed); al = math.atan2(A - H, W / 2); dk = tuple(c * 0.80 for c in lin(wall))
    def body(W, D, H, A, m=None, flat_=False):
        l = []; b = box(W, H, D, wood(), (0, H / 2, 0), r=0, cuts=2); l.append(tint(b, lambda c: mix(dk, lin(wall), c.y / H * 1.5)))
        for z in (D / 2, -D / 2): l.append(paint(plate([(-W / 2, H), (W / 2, H), (0, A)], 0.06, wood(), 0, 1, (0, 0, z * 0.985)), wall))
        l += [grain(box(W + 0.18, 0.46, D + 0.18, wood(), (0, 0.10, 0), r=0, cuts=4), '#7c7398', '#b0a4b4', 1, 1.4, seed)]
        bar = lambda *a, **k: paint(box(*a, r=0, **k), trim); fl = [0.36, H] + ([H * 0.53] if floors > 1 else [])
        for z, s in ((D / 2, 1), (-D / 2, -1)):
            l += [bar(W + 0.14, 0.15, 0.12, wood(), (0, y, z + s * 0.03)) for y in fl] + [bar(0.16, H - 0.3, 0.14, wood(), (x, H / 2 + 0.15, z + s * 0.03)) for x in (-W / 2 + 0.02, W / 2 - 0.02)] + [bar(0.12, A - H - 0.1, 0.1, wood(), (0, (A + H) / 2, z + s * 0.03))]
            for e in (-1, 1):      # 斜撑
                o = box(0.11, (A - H) * 0.62, 0.09, wood(), r=0); o.data.transform(Matrix.Translation((e * W * 0.17, H + (A - H) * 0.27, z + s * 0.03)) @ Matrix.Rotation(-e * 0.55, 4, 'Z')); l.append(paint(o, trim))
        for s in (-1, 1): l += [bar(0.12, 0.15, D, wood(), (s * (W / 2 + 0.03), y, 0)) for y in fl] + [bar(0.12, H - 0.3, 0.13, wood(), (s * (W / 2 + 0.03), H / 2 + 0.15, z)) for z in (-D * 0.18, D * 0.18)]
        return l
    q += body(W, D, H, A); ww, wh = 0.52, 0.72; ys = [H * 0.31, H * 0.77] if floors > 1 else [H * 0.56]
    for k, y in enumerate(ys):
        for z, ry in ((D / 2, 0), (-D / 2, math.pi)):
            for x in (-W * 0.31, W * 0.31) + (() if k == 0 and ry == 0 else (0,) if W > 4 or k else ()): q += pane_(ww, wh, (x, y, z), ry) + (shutters_(ww, wh, (x, y, z), shut, ry) if W > 4 or x or k == 0 else [])
        for s in (-1, 1):
            for z in (-D * 0.34, 0, D * 0.34): q += pane_(0.46, 0.66, (s * W / 2, y, z), s * math.pi / 2)
    for z, ry in ((D / 2, 0), (-D / 2, math.pi)): q += pane_(0.46, 0.56, (0, H + (A - H) * 0.30, z + (0.05 if ry == 0 else -0.05)), ry)
    q += snow_roof(W, D, H, A, 0.42, 0.32, seed)
    # 门：石阶、圆把手、门灯，上面一个小雨棚
    z = D / 2; q += [paint(box(0.80, 1.28, 0.10, wood(), (0, 0.92, z + 0.06), r=0), door), paint(box(0.98, 0.10, 0.16, wood(), (0, 1.60, z + 0.07), r=0), '#f3e2cc')] + [paint(box(0.09, 1.34, 0.16, wood(), (s * 0.44, 0.93, z + 0.07), r=0), '#f3e2cc') for s in (-1, 1)] + [paint(box(1.3 - i * 0.2, 0.15, 0.62 - i * 0.24, wood(), (0, 0.07 + i * 0.15, z + 0.38 - i * 0.12), r=0), '#a99cb6') for i in range(2)] + [tint(ball(0.085, pane(), (0.66, 1.42, z + 0.16), seg=6), lambda c: lin('#ffd98a'))]
    for i in range(9): a = i / 9 * TAU; q.append(paint(ball(0.065, wood(), (0.17 * math.cos(a), 1.12 + 0.17 * math.sin(a), z + 0.14), seg=5), '#2f7a5a' if i % 3 else '#d8303c'))
    if porch:
        r = snow_roof(1.35, 0.75, 1.72, 2.18, 0.12, 0.17, seed + 3, 8, 3, -0.30)
        for o in r: o.data.transform(Matrix.Translation((0, 0, z + 0.36)))
        q += r + [paint(box(0.09, 1.55, 0.09, wood(), (s * 0.62, 0.95, z + 0.66), r=0), trim) for s in (-1, 1)]
    for k in range(dormer):      # 老虎窗
        s = 1 if k % 2 == 0 else -1; zz = (k // 2 - (dormer - 1) // 2 / 2) * D * 0.42; r0 = [paint(box(0.95, 0.95, 1.5, wood(), (0, 0.35, 0), r=0), wall)] + [paint(plate([(-0.475, 0.82), (0.475, 0.82), (0, 1.24)], 0.06, wood(), 0, 1, (0, 0, 0.73)), wall)] + pane_(0.46, 0.56, (0, 0.44, 0.75)) + snow_roof(0.95, 1.5, 0.82, 1.26, 0.14, 0.20, seed + 7 + k, 8, 4)
        m = Matrix.Translation((s * W * 0.25, H + (A - H) * 0.42, zz)) @ Matrix.Rotation(s * math.pi / 2, 4, 'Y')
        for o in r0: o.data.transform(m)
        q += r0
    if wing:      # 侧面接出来的一间
        w, d, h, a = wing; r0 = body(w, d, h, a) + snow_roof(w, d, h, a, 0.34, 0.28, seed + 11, 12, 6, 0) + pane_(0.56, 0.74, (-w * 0.2, h * 0.55, d / 2)) + pane_(0.56, 0.74, (w * 0.2, h * 0.55, d / 2)) + pane_(0.44, 0.5, (0, h + (a - h) * 0.3, d / 2 + 0.05)); m = Matrix.Translation((W / 2 + d / 2 - 0.25, 0, -D * 0.12)) @ Matrix.Rotation(math.pi / 2, 4, 'Y')
        for o in r0: o.data.transform(m)
        q += r0
    q += chimney(-W * 0.24, -D * 0.22, A - (A - H) * 0.75, A + 0.55, seed)
    # 墙脚被风吹成一溜的雪
    for i in range(12): a = (i + R.uniform(-0.3, 0.3)) / 12 * TAU; x, zz = math.cos(a), math.sin(a); k = 1 / max(abs(x) / (W / 2 + 0.12), abs(zz) / (D / 2 + 0.12)); if_door = abs(x * k) < 0.8 and zz > 0; if_door or q.append(snowy(ball(1, snow(), (x * k, 0.02, zz * k), (R.uniform(0.6, 0.95), R.uniform(0.22, 0.42), R.uniform(0.6, 0.95)), 10)))
    return join(q, name)


def chapel():
    """小镇中间的教堂：高塔、钟室、尖顶，长窗和圆花窗"""
    W, D, H, A = 4.8, 8.0, 3.8, 7.4; wall = '#f7e6d4'; q = []; dk = tuple(c * 0.80 for c in lin(wall)); z = D / 2 + 0.95; TW = 2.3
    q += [tint(box(W, H, D, wood(), (0, H / 2, 0), r=0, cuts=3), lambda c: mix(dk, lin(wall), c.y / H * 1.5))] + [paint(plate([(-W / 2, H), (W / 2, H), (0, A)], 0.06, wood(), 0, 1, (0, 0, s * D / 2 * 0.985)), wall) for s in (-1, 1)] + [grain(box(W + 0.24, 0.6, D + 0.24, wood(), (0, 0.12, 0), r=0, cuts=4), '#7c7398', '#b0a4b4', 1, 1.4, 2)]
    for s in (-1, 1):
        for i in range(4):
            zz = -D / 2 + D * (i + 0.5) / 4; q += pane_(0.62, 1.9, (s * W / 2, 2.05, zz), s * math.pi / 2, True)
        for i in range(5): zz = -D / 2 + D * i / 4; q += [paint(box(0.5, 2.7, 0.34, wood(), (s * (W / 2 + 0.2), 1.35, zz), r=0), '#cdbcc4'), snowy(ball(1, snow(), (s * (W / 2 + 0.24), 2.74, zz), (0.34, 0.15, 0.27), 8))]
        q += pane_(0.62, 1.9, (s * W * 0.27, 2.05, -D / 2), math.pi, True)
    q += snow_roof(W, D, H, A, 0.4, 0.34, 21, 18, 11)
    T = 8.6; q += [tint(box(TW, T, TW, wood(), (0, T / 2, z), r=0, cuts=3), lambda c: mix(dk, lin(wall), c.y / T * 1.6)), grain(box(TW + 0.24, 0.7, TW + 0.24, wood(), (0, 0.15, z), r=0, cuts=3), '#7c7398', '#b0a4b4', 1, 1.4, 5)]
    for y in (3.3, 6.0, T): q.append(paint(box(TW + 0.26, 0.18, TW + 0.26, wood(), (0, y, z), r=0), '#b98f86'))
    for sx in (-1, 1):
        for sz in (-1, 1): q.append(paint(box(0.26, T, 0.26, wood(), (sx * TW / 2, T / 2, z + sz * TW / 2), r=0), '#dcc6c4'))
    for ry in (0, math.pi / 2, math.pi, -math.pi / 2):
        d = V((math.sin(ry), 0, math.cos(ry))); q += [o for sx in (-0.42, 0.42) for o in pane_(0.52, 1.35, V((0, 7.2, z)) + d * (TW / 2) + V((math.cos(ry), 0, -math.sin(ry))) * sx, ry, True)] + (pane_(0.6, 1.3, V((0, 4.6, z)) + d * (TW / 2), ry, True) if ry != math.pi else [])
        g = plate([(-TW / 2, 0), (TW / 2, 0), (0, 1.35)], 0.10, wood(), 0, 1, (0, T, TW / 2 + 0.04)); g.data.transform(Matrix.Translation((0, 0, z)) @ Matrix.Rotation(ry, 4, 'Y')); q.append(paint(g, wall))
        for s in (-1, 1): o = snow_strip((s * (TW / 2 + 0.12), T + 0.02, TW / 2 + 0.10), (0, T + 1.40, TW / 2 + 0.10), 0.34, 0.20, 3 + s); o.data.transform(Matrix.Translation((0, 0, z)) @ Matrix.Rotation(ry, 4, 'Y')); q.append(o)
    n = 8; bm = bmesh.new(); rows = []      # 尖顶：八角，底下外翻，雪一层层挂着
    for k, (r, y) in enumerate(((1.62, 0.0), (1.55, 0.22), (1.12, 0.85), (0.84, 1.9), (0.62, 3.0), (0.40, 4.2), (0.18, 5.4), (0.05, 6.2))): rows.append([bm.verts.new((r * math.cos((i + 0.5) / n * TAU), T + y, z + r * math.sin((i + 0.5) / n * TAU))) for i in range(n)])
    for a, b in zip(rows, rows[1:]):
        for i in range(n): bm.faces.new((a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]))
    bm.faces.new(rows[0]); bm.faces.new(rows[-1][::-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); o = _obj(bm, snow()); o.data.shade_flat(); q.append(tint(o, lambda c: mix(SN0, SN1, 0.45 + (c.y - T) / 6)))
    q += [paint(ball(0.13, wood(), (0, T + 6.3, z), seg=8), '#ffc94a'), paint(box(0.07, 0.95, 0.07, wood(), (0, T + 6.8, z), r=0), '#ffc94a'), paint(box(0.5, 0.07, 0.07, wood(), (0, T + 6.95, z), r=0), '#ffc94a')]
    zf = z + TW / 2; q += [paint(plate([(-0.55, 0), (0.55, 0)] + [(0.55 * math.cos(a), 1.35 + 0.55 * math.sin(a)) for a in [i / 8 * math.pi for i in range(9)]], 0.12, wood(), 0, 1, (0, 0.3, zf + 0.05)), '#a8423a')] + [paint(tube([(0.68 * math.cos(a), 1.65 + 0.68 * math.sin(a), zf + 0.08) for a in [i / 10 * math.pi for i in range(11)]], 0.09, wood(), 5, 12), '#f3e2cc')] + [paint(box(1.9 - i * 0.35, 0.15, 0.8 - i * 0.26, wood(), (0, 0.07 + i * 0.15, zf + 0.42 - i * 0.12), r=0), '#a99cb6') for i in range(2)]
    q.append(tint(plate([(0.5 * math.cos(a), 0.5 * math.sin(a)) for a in [i / 14 * TAU for i in range(14)]], 0.04, pane(), 0, 1, (0, 2.9 - 0.2, zf + 0.03)), lambda c: lin(glow1)))
    for i in range(14): a = (i + 0.4) / 14 * TAU; x, y = math.cos(a), math.sin(a); k = 1 / max(abs(x) / (W / 2 + 0.3), abs(y) / (D / 2 + 0.3)); y < 0.8 and q.append(snowy(ball(1, snow(), (x * k, 0.05, y * k), (0.95, 0.42, 0.95), 10)))
    return join(q, 'chapel')


def soft_ao(objs, k):
    """烤一层接触阴影，但雪不参与：雪被压暗会发黄，看着像茅草"""
    keep = {}
    for o in objs:
        s = {v for p in o.data.polygons if o.data.materials[p.material_index].name.startswith(('snow', 'paper')) for v in p.vertices}; c = o.data.color_attributes['Col'].data; keep[o] = {i: tuple(c[i].color) for i in s}
    bake_ao(objs, 0.9, 32, k=k, warm=(1.0, 0.9, 0.9))
    for o in objs:
        c = o.data.color_attributes['Col'].data
        for i, v in keep[o].items(): c[i].color = v


# ---------- 礼盒上的浮雕花样（贴在盒面上，朝 +z，直径 1） ----------
def reliefs():
    pp = lambda: mat('relief', '#ffffff', 0.5); q = []
    for i in range(6):
        a = i / 6 * TAU; m = Matrix.Rotation(a, 4, 'Z'); l = [box(0.06, 0.48, 0.05, pp(), (0, 0.24, 0), r=0.018)] + [box(0.045, 0.17, 0.045, pp(), (s * 0.055, y, 0), (0, 0, -s * 0.8), r=0.014) for s in (-1, 1) for y in (0.24, 0.38)]
        for o in l: o.data.transform(m)
        q += l
    fl = join(q + [cyl(0.07, 0.07, 0.06, pp(), 6, rot=(math.pi / 2, 0, 0), bev=0.015)], 'flake')
    dot = named(tint(ball(0.5, pp(), scale=(1, 1, 0.16), seg=16), lambda c: (1, 1, 1)), 'dot')
    star = named(tint(plate([(0.5 * (1 if k % 2 == 0 else 0.42) * math.sin(k * TAU / 10), 0.5 * (1 if k % 2 == 0 else 0.42) * math.cos(k * TAU / 10)) for k in range(10)], 0.06, pp(), 0.025, 2), lambda c: (1, 1, 1)), 'starlet')
    tree = named(tint(plate([(-0.07, -0.5), (0.07, -0.5), (0.07, -0.34), (0.36, -0.34), (0.16, -0.08), (0.27, -0.08), (0.1, 0.18), (0.18, 0.18), (0, 0.5), (-0.18, 0.18), (-0.1, 0.18), (-0.27, -0.08), (-0.16, -0.08), (-0.36, -0.34), (-0.07, -0.34)], 0.06, pp(), 0.02, 2), lambda c: (1, 1, 1)), 'pinelet')
    return [fl, dot, star, tree]


if __name__ == '__main__':
    reset(); out = []; only = [a for a in sys.argv[2:] if not a.startswith('--')]; want = lambda n: not only or n in only
    for n, s in (('frondA', 1), ('frondB', 2), ('frondC', 5)): want(n) and out.append(frond(n, s, 13, 2, 8))
    want('frondlow') and out.append(frond('frondlow', 3, 6, 1, 2))
    for n, s in (('puffA', 1), ('puffB', 4), ('puffC', 7)): want(n) and out.append(puff(n, s))
    want('frondfar') and out.append(frond('frondfar', 3, 3, 1, 0))
    want('pufffar') and out.append(puff('pufffar', 4, 'far'))
    want('pufflow') and out.append(puff('pufflow', 2, True))
    bake = []
    for n, f in (('lodge', lodge), ('lamppost', lamppost), ('rail', rail), ('bridge', bridge)): want(n) and bake.append(f())
    for n, s in (('boulderA', 3), ('boulderB', 11), ('boulderC', 17)): want(n) and bake.append(boulder(n, s))
    town = [house(*a, **k) for a, k in (
        (('townA', 4.3, 5.2, 3.7, 6.5, '#f8e2c6', '#7a4636', '#3f8a7c', '#b0383a', 1), dict(dormer=2)), (('townB', 3.8, 4.4, 2.5, 4.9, '#f0a58c', '#6e3c36', '#f3e2cc', '#2f6f7a', 2), dict(floors=1, wing=(3.0, 3.2, 2.1, 3.9))),
        (('townC', 5.4, 4.6, 3.6, 6.2, '#cfd2ee', '#5c4668', '#b8484a', '#8c3a34', 3), dict(dormer=0)), (('townD', 3.6, 4.8, 4.0, 7.0, '#f2c878', '#7a4a32', '#4a7a9c', '#3f7a5a', 5), dict(dormer=2))) if want(a[0])]
    want('chapel') and town.append(chapel())
    if town: soft_ao(town, 0.55); out += town
    if bake: bake_ao(bake, 0.7, 40, k=0.75, warm=(1.0, 0.9, 0.86))
    out += bake; want('boot') and out.append(boot()); want('relief') and out.extend(reliefs())
    export(sys.argv[1], out)
