"""一根真的冷杉枝：主梗、侧枝、一根根松针，从正上方渲染成透明贴图，网页里贴在弯曲的小叶片上。
用法：python3 tools/blender/fir.py 输出.png"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

s = reset(); R = random.Random(11); bark = mat('bark', '#6b4a30', 0.9)
greens = [mat(f'g{i}', c, 0.55) for i, c in enumerate(('#2f6b41', '#3b7d4a', '#4c9156', '#6aa863'))]
bms = [bmesh.new() for _ in greens]


def needle(p, d, up, L, k):
    """一根松针：细长的菱形，中间略鼓"""
    side = d.cross(up).normalized() * 0.0048; tip = p + d * L; mid = p + d * L * 0.45; bm = bms[k]
    a, b, c, e, f = (bm.verts.new(v) for v in (p, mid + side, tip, mid - side, mid + up * 0.004))
    for t in ((a, b, f), (b, c, f), (c, e, f), (e, a, f)): bm.faces.new(t)


def twig(p0, d, L, r, dens, curl):
    P = [p0 + d * L * t + Vector((0, curl * t * t, 0)) for t in (0, 0.33, 0.66, 1)]; Q = spline(P, 40)
    tube(P, lambda t: r * (1 - 0.7 * t), bark, 6, 20)
    n = int(L * dens)
    for i in range(n):
        t = (i + R.random()) / n; q = Q[min(38, int(t * 39))]; ax = (Q[min(39, int(t * 39) + 1)] - q).normalized()
        a = R.uniform(-1.15, 1.15) + (math.pi if i % 2 else 0); out = (ax.cross(Vector((0, 1, 0))) * math.cos(a) + Vector((0, 1, 0)) * abs(math.sin(a)) * 0.7).normalized()
        dd = (out * 0.86 + ax * R.uniform(0.45, 0.8)).normalized(); needle(q, dd, Vector((0, 1, 0)), R.uniform(0.072, 0.1) * (1 - 0.35 * t), min(3, max(0, int(t * 2.4 + R.uniform(0, 1.3)))))
    for i in range(16): a = i * 2.4; needle(Q[39], (d + Vector((math.sin(a) * 0.35, 0.1, math.cos(a) * 0.35)) * R.uniform(0.4, 1)).normalized(), Vector((0, 1, 0)), 0.06, 3)


twig(Vector((0, 0, 0)), Vector((1, 0, 0)), 0.92, 0.011, 330, 0.02)
for i in range(13):
    x = 0.07 + i * 0.061; L = 0.4 * (1 - (x - 0.05) * 0.86) * R.uniform(0.86, 1.08); k = 1 if i % 2 else -1; a = R.uniform(0.75, 0.95)
    twig(Vector((x, 0.004, 0)), Vector((math.cos(a), 0, k * math.sin(a))), L, 0.007, 330, R.uniform(-0.02, 0.05))
from kit import _obj
for bm, m in zip(bms, greens): _obj(bm, m, smooth=False)

d = bpy.data.lights.new('sun', 'SUN'); d.energy = 2.2; d.angle = 1.2; o = bpy.data.objects.new('sun', d); s.collection.objects.link(o); o.rotation_euler = Vector((0.3, -1, -0.35)).to_track_quat('-Z', 'Y').to_euler()
s.world.use_nodes = True; s.world.node_tree.nodes['Background'].inputs[1].default_value = 0.9; s.world.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1)
s.render.film_transparent = True; s.view_settings.view_transform = 'Standard'; s.cycles.samples = 48; s.render.resolution_x, s.render.resolution_y = 1024, 768
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); s.collection.objects.link(cam); s.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 1.04
x, y, z = Vector((1, 0, 0)), Vector((0, 0, -1)), Vector((0, 1, 0)); cam.matrix_world = Matrix.Translation((0.5, 5, 0)) @ Matrix((x, y, z)).transposed().to_4x4()
s.render.filepath = sys.argv[1]; s.render.image_settings.color_mode = 'RGBA'; bpy.ops.render.render(write_still=True)
