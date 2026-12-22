"""八种枝叶，从正上方渲染成一张透明贴图（4×2 格），树、竹子、棕榈的叶片都从里面取。
格子顺序：樱花、阔叶、枫叶、柳条 / 竹叶、松针、带雪冷杉、棕榈叶。枝条都从格子左边中间长向右边。
用法：python3 tools/blender/leaves.py 输出.png"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj

s = reset(); R = random.Random(8); TAU = math.tau; UP = Vector((0, 1, 0))


class Tile:
    """一格：局部坐标 x 0~1 向右，z -0.5~0.5；每种材质攒进一个网格"""
    def __init__(self, i): self.o = Vector((i % 4, 0, i // 4)); self.bm = {}
    def b(self, m): return self.bm.setdefault(m, bmesh.new())
    def leaf(self, p, d, L, W, m, shape, up=UP, fold=0.25, droop=0.2):
        """一片叶：shape=[(沿长 0~1, 半宽 0~1)]，中脉对折一点"""
        d = d.normalized(); sd = d.cross(up).normalized(); n = sd.cross(d).normalized(); bm = self.b(m); C, A, B = [], [], []
        for t, w in shape:
            q = p + d * L * t - UP * droop * L * t * t; C.append(bm.verts.new(q + self.o))
            A.append(bm.verts.new(q + sd * w * W + n * abs(w) * W * fold + self.o)); B.append(bm.verts.new(q - sd * w * W + n * abs(w) * W * fold + self.o))
        for i in range(len(shape) - 1):
            for X in (A, B): bm.faces.new((C[i], C[i + 1], X[i + 1], X[i]))
    def stem(self, pts, r, m, seg=5, n=16):
        return tube([Vector(p) + self.o for p in pts], r, m, seg, n)
    def done(self):
        for m, bm in self.bm.items(): bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); _obj(bm, m)


def dirv(a, up=0.0): return Vector((math.cos(a), up, math.sin(a)))
def path(pts, n): return spline(pts, n)

bark, twig = mat('bark', '#5b4334', 0.9), mat('twig', '#7a6a4a', 0.9)
OV = [(0, 0.02), (0.15, 0.55), (0.35, 0.95), (0.55, 1), (0.78, 0.62), (1, 0.02)]
LANCE = [(0, 0.05), (0.1, 0.7), (0.3, 1), (0.6, 0.72), (0.85, 0.3), (1, 0.01)]

# 1 樱花：一簇簇五瓣花、花苞
T = Tile(0); P = [mat(f'p{i}', c, 0.6) for i, c in enumerate(('#ffd3e0', '#ffbdd2', '#f79dbd', '#ffe6ee'))]; hc = mat('heart', '#d8608a', 0.6); st = mat('sta', '#ffe9a0', 0.5)
PET = [(0, 0.12), (0.3, 0.7), (0.62, 1), (0.88, 0.8), (0.97, 0.35)]
def blossom(c, sz, up):
    up = up.normalized(); a0 = R.random() * TAU; e = up.orthogonal().normalized(); f = up.cross(e); m = P[R.choice((0, 0, 1, 1, 2, 3))]
    for k in range(5): a = a0 + k * TAU / 5; T.leaf(c, e * math.cos(a) + f * math.sin(a) + up * 0.28, sz, sz * 0.46, m, PET, up, 0.15, 0)
    ball(sz * 0.16, hc, c + T.o + up * sz * 0.05, seg=8)
    for k in range(7): a = k * 0.9; ball(sz * 0.05, st, c + T.o + (e * math.cos(a) + f * math.sin(a)) * sz * 0.3 + up * sz * 0.3, seg=6)
B = [[(0, 0, 0), (0.35, 0.02, 0.03), (0.68, 0, -0.03), (0.93, 0, 0.02)], [(0.22, 0, 0.02), (0.42, 0.02, 0.2), (0.62, 0, 0.34)], [(0.4, 0, 0.02), (0.6, 0.02, -0.18), (0.78, 0, -0.33)], [(0.12, 0, 0.0), (0.26, 0.02, -0.18), (0.42, 0, -0.33)], [(0.58, 0, 0), (0.76, 0.02, 0.14), (0.9, 0, 0.24)]]
for bi, b in enumerate(B):
    T.stem(b, lambda t: 0.011 * (1 - 0.6 * t) * (1 if bi == 0 else 0.6), bark); Q = path(b, 60)
    for i in range(30 if bi == 0 else 24):
        q = Q[R.randrange(6, 60)]; o = dirv(R.random() * TAU) * R.random() ** 0.6 * 0.085; blossom(q + o + UP * R.uniform(0.0, 0.07), R.uniform(0.042, 0.062), Vector((R.uniform(-0.5, 0.5), 1, R.uniform(-0.5, 0.5))) + o * 5)
T.done()

# 2 阔叶、3 枫叶：颜色浅而中性，网页里再染成绿、金、红
N = [mat(f'n{i}', c, 0.55) for i, c in enumerate(('#d9dcc8', '#c6cdb0', '#eceadb', '#b4bd9c'))]
def spray(T, bs, fn, n, r=0.009):
    for bi, b in enumerate(bs):
        T.stem(b, lambda t: r * (1 - 0.6 * t) * (1 if bi == 0 else 0.6), twig); Q = path(b, 60); c = n if bi == 0 else int(n * 0.62)
        for i in range(c): k = 5 + int(54 * (i + R.random()) / c); ax = (Q[min(59, k + 1)] - Q[k - 1]).normalized(); fn(Q[k], ax, 1 if i % 2 else -1, k / 59)
BR = [[(0, 0, 0), (0.35, 0.02, 0.02), (0.7, 0, -0.02), (0.9, 0, 0)], [(0.18, 0, 0), (0.4, 0.02, 0.17), (0.62, 0, 0.32)], [(0.34, 0, 0), (0.55, 0.02, -0.17), (0.75, 0, -0.31)], [(0.08, 0, 0), (0.22, 0.02, -0.18), (0.38, 0, -0.35)], [(0.52, 0, 0), (0.7, 0.02, 0.13), (0.86, 0, 0.22)]]
T = Tile(1)
def lf(q, ax, sd, t): a = math.atan2(ax.z, ax.x) + sd * R.uniform(0.5, 1.2); L = R.uniform(0.09, 0.135); T.leaf(q + UP * R.uniform(0, 0.06), dirv(a, R.uniform(-0.2, 0.35)), L, L * 0.3, R.choice(N), OV, UP + dirv(R.random() * TAU) * 0.4, 0.3, 0.3)
spray(T, BR, lf, 34); T.done()
T = Tile(2)
def mp(q, ax, sd, t):
    a = math.atan2(ax.z, ax.x) + sd * R.uniform(0.3, 1.2); L = R.uniform(0.075, 0.115); m = R.choice(N); d0 = dirv(a, R.uniform(-0.1, 0.3)); c = q + d0 * 0.045 + UP * R.uniform(0, 0.07); up = (UP + dirv(R.random() * TAU) * 0.45).normalized()
    T.stem([q, c], 0.0022, twig, 4, 4)
    for k, l in ((0, 1), (0.72, 0.88), (-0.72, 0.88), (1.5, 0.58), (-1.5, 0.58)): d = Matrix.Rotation(k, 3, up) @ d0; T.leaf(c, d, L * l, L * 0.21 * (0.7 + 0.3 * l), m, [(0, 0.55), (0.25, 0.75), (0.42, 1), (0.6, 0.62), (0.7, 0.66), (1, 0.01)], up, 0.12, 0.25)
spray(T, BR, mp, 24); T.done()

# 4 柳条：上下两缕，横着放，网页里竖着挂
T = Tile(3); W = [mat(f'w{i}', c, 0.55) for i, c in enumerate(('#8fb558', '#a9cc6c', '#7aa348', '#c4de8a'))]
for z0 in (-0.25, 0.25):
    for j in range(2):
        b = [(0, 0.0, z0 + (j - 0.5) * 0.05), (0.35, 0.01, z0 + (j - 0.5) * 0.11), (0.7, 0, z0 + (j - 0.5) * 0.06), (1, 0, z0 + (j - 0.5) * 0.05)]; T.stem(b, 0.0035, twig); Q = path(b, 100)
        for i in range(52): k = int(98 * (i + R.random()) / 52); L = R.uniform(0.11, 0.17); a = (1 if i % 2 else -1) * R.uniform(0.18, 0.62); q = Q[k].copy(); L = min(L, 0.995 - q.x); L > 0.03 and T.leaf(q, dirv(a, R.uniform(-0.1, 0.25)), L, 0.0125, R.choice(W), LANCE, UP + dirv(R.random() * TAU) * 0.5, 0.3, 0.1)
T.done()

# 5 竹叶：几簇细长的叶子往外撇
T = Tile(4); BB = [mat(f'b{i}', c, 0.5) for i, c in enumerate(('#6da33e', '#8abb52', '#578a34', '#a9cd6c'))]; stem = mat('bst', '#93ad5a', 0.6)
bs = [[(0, 0, 0), (0.3, 0.02, 0.02), (0.55, 0, 0.0)], [(0.12, 0, 0), (0.3, 0.02, 0.16), (0.46, 0, 0.24)], [(0.2, 0, 0), (0.38, 0.02, -0.15), (0.52, 0, -0.24)], [(0.05, 0, 0), (0.14, 0.02, -0.16), (0.24, 0, -0.27)]]
for b in bs:
    T.stem(b, lambda t: 0.006 * (1 - 0.6 * t), stem); Q = path(b, 40)
    for c in (0.45, 0.72, 1.0):
        q = Q[int(39 * c)]; ax = (Q[min(39, int(39 * c) + 1)] - Q[int(39 * c) - 1]); a0 = math.atan2(ax.z, ax.x)
        for k in range(6): a = a0 + (k - 2.5) * 0.36 + R.uniform(-0.12, 0.12); L = R.uniform(0.24, 0.4) * (1 - 0.1 * abs(k - 2.5)); e = q + dirv(a) * L; L *= min(1, max(0.35, min((0.49 - abs(q.z)) / max(1e-3, abs(e.z - q.z)), (0.99 - q.x) / max(1e-3, e.x - q.x)))); T.leaf(q + UP * R.uniform(0, 0.03), dirv(a, R.uniform(0, 0.25)), L, L * 0.066, R.choice(BB), LANCE, UP + dirv(R.random() * TAU) * 0.4, 0.3, 0.3)
T.done()

# 6 松针：一团团短针
T = Tile(5); G = [mat(f'g{i}', c, 0.55) for i, c in enumerate(('#2e5f38', '#3f7a45', '#5a9654', '#7fae66'))]
bs = [[(0, 0, 0), (0.4, 0.02, 0.02), (0.86, 0, 0)], [(0.2, 0, 0), (0.42, 0.02, 0.19), (0.62, 0, 0.35)], [(0.35, 0, 0), (0.55, 0.02, -0.18), (0.76, 0, -0.32)], [(0.08, 0, 0), (0.22, 0.02, -0.2), (0.36, 0, -0.36)], [(0.55, 0, 0), (0.72, 0.02, 0.16), (0.86, 0, 0.26)]]
for b in bs:
    T.stem(b, lambda t: 0.01 * (1 - 0.6 * t), bark); Q = path(b, 40)
    for c in (0.42, 0.62, 0.8, 1.0):
        q = Q[int(39 * c)]
        for k in range(120): v = Vector((R.gauss(0, 1), abs(R.gauss(0, 0.8)), R.gauss(0, 1))).normalized(); T.leaf(q, v + dirv(math.atan2((Q[39] - Q[30]).z, (Q[39] - Q[30]).x)) * 0.5, R.uniform(0.07, 0.115), 0.0028, G[min(3, int(v.y * 3 + R.random()))], [(0, 0.8), (0.5, 1), (1, 0.05)], UP, 0, 0.1)
T.done()

# 7 带雪冷杉：针叶上压着一坨坨雪
T = Tile(6); sn = mat('snow', '#f4f8ff', 0.8); bs = [[(0, 0, 0), (0.5, 0.02, 0), (0.93, 0, 0)]] + [[(0.06 + i * 0.075, 0, 0), (0.06 + i * 0.075 + 0.17 * (1 - i * 0.075), 0.01, (1 if i % 2 else -1) * 0.2 * (1 - i * 0.07)), (0.06 + i * 0.075 + 0.3 * (1 - i * 0.075), 0, (1 if i % 2 else -1) * 0.42 * (1 - i * 0.075))] for i in range(11)]
for b in bs:
    T.stem(b, lambda t: 0.009 * (1 - 0.7 * t), bark); Q = path(b, 60); L0 = (Q[59] - Q[0]).length; n = int(L0 * 300)
    for i in range(n): k = int(58 * (i + R.random()) / n); ax = (Q[k + 1] - Q[k]).normalized(); a = R.uniform(-1, 1) + (math.pi if i % 2 else 0); o = (ax.cross(UP) * math.cos(a) + UP * abs(math.sin(a)) * 0.7 + ax * R.uniform(0.5, 0.9)); T.leaf(Q[k], o, R.uniform(0.06, 0.09), 0.0042, G[min(2, int(R.random() * 2.6))], [(0, 0.8), (0.5, 1), (1, 0.05)], UP, 0, 0.1)
    for i in range(int(L0 * 60)): k = R.randrange(8, 60); q = Q[k]; ball(R.uniform(0.009, 0.026), sn, q + T.o + UP * 0.035 + dirv(R.random() * TAU) * 0.018, (1.5, 0.6, 1.0), 10, (0, -math.atan2((Q[59] - Q[0]).z, (Q[59] - Q[0]).x), 0))
T.done()

# 8 棕榈叶：一根长叶轴，两边排满细长的小叶
T = Tile(7); PG = [mat(f'pg{i}', c, 0.45) for i, c in enumerate(('#4c8a3a', '#6aa548', '#3d7434', '#93bf5c'))]
b = [(0, 0, 0), (0.5, 0.03, 0), (0.98, 0, 0)]; T.stem(b, lambda t: 0.012 * (1 - 0.85 * t), stem); Q = path(b, 100)
for i in range(124):
    t = 0.07 + 0.92 * (i // 2) / 62; q = Q[int(99 * t)]; sd = 1 if i % 2 else -1; L = 0.47 * math.sin(math.pi * min(1, 0.16 + t * 0.86)) ** 0.7 * R.uniform(0.88, 1.0); a = sd * (1.12 - 0.72 * t + R.uniform(-0.06, 0.06)); L = min(L, (0.995 - q.x) / max(0.05, math.cos(a)), 0.485 / max(0.05, abs(math.sin(a))))
    T.leaf(q, dirv(a, 0.12), max(0.02, L), 0.0125, R.choice(PG), LANCE, UP + dirv(R.random() * TAU) * 0.2, 0.4, 0.15)
T.done()

d = bpy.data.lights.new('sun', 'SUN'); d.energy = 1.9; d.angle = 1.0; o = bpy.data.objects.new('sun', d); s.collection.objects.link(o); o.rotation_euler = Vector((0.4, -1, 0.3)).to_track_quat('-Z', 'Y').to_euler()
s.world.use_nodes = True; bg = s.world.node_tree.nodes['Background']; bg.inputs[1].default_value = 0.55; bg.inputs[0].default_value = (1, 1, 1, 1)
s.render.film_transparent = True; s.view_settings.view_transform = 'Standard'; s.cycles.samples = 40; s.render.resolution_x, s.render.resolution_y = 2048, 1024
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); s.collection.objects.link(cam); s.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 4
x, y, z = Vector((1, 0, 0)), Vector((0, 0, -1)), UP; cam.matrix_world = Matrix.Translation((2, 5, 0.5)) @ Matrix((x, y, z)).transposed().to_4x4()
s.render.filepath = sys.argv[1]; s.render.image_settings.color_mode = 'RGBA'; bpy.ops.render.render(write_still=True)

# 透明处填上附近叶子的颜色，缩小时边缘不发黑
from PIL import Image, ImageFilter
im = Image.open(sys.argv[1]).convert('RGBA'); a = np.asarray(im).astype(np.float32) / 255; pm = Image.fromarray((np.dstack([a[..., :3] * a[..., 3:], a[..., 3]]) * 255).astype(np.uint8), 'RGBA')
f = a[..., :3].copy(); k = a[..., 3] > 0.6
for r in (4, 16, 64):
    q = np.asarray(pm.filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255; n = (~k) & (q[..., 3] > 0.03); f[n] = q[n][:, :3] / q[n][:, 3:]; k |= n
out = np.dstack([np.clip(f, 0, 1), a[..., 3]]); Image.fromarray((out * 255).astype(np.uint8), 'RGBA').save(sys.argv[1].replace('.png', '.webp'), quality=86, exact=True, method=6)
