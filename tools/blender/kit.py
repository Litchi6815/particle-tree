"""用 Blender（pip install bpy）建模的小工具箱：基本形、倒角、细分、把接触阴影烤进顶点色、导出 glb。
坐标直接按网页里的来：y 向上，z 朝前。"""
import math, random
import bpy, bmesh
import numpy as np
from mathutils import Vector, Matrix, noise

MATS = {}


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    MATS.clear()
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    s.cycles.device = 'CPU'
    s.world = bpy.data.worlds.new('w')
    return s


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]


def mat(name, color='#ffffff', rough=0.7, metal=0.0, emit=None, emit_k=1.0):
    """材质按名字复用；网页里可以按名字换颜色"""
    if name in MATS: return MATS[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*lin(color), 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emit:
        b.inputs['Emission Color'].default_value = (*lin(emit), 1)
        b.inputs['Emission Strength'].default_value = emit_k
    MATS[name] = m
    return m


def _obj(bm, m, name='p', smooth=True):
    me = bpy.data.meshes.new(name)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    me.materials.append(m)
    if smooth: me.shade_smooth()
    return o


def mod(o, kind, **kw):
    """加一个修改器并立刻应用"""
    md = o.modifiers.new(kind, kind)
    for k, v in kw.items(): setattr(md, k, v)
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), depsgraph=dg)
    old = o.data
    o.modifiers.clear(); o.data = me
    bpy.data.meshes.remove(old)
    return o


def move(o, pos=(0, 0, 0), rot=(0, 0, 0), scale=1):
    """rot 与 three.js 的 Euler 'XYZ' 一致"""
    s = (scale,) * 3 if isinstance(scale, (int, float)) else scale
    r = Matrix.Rotation(rot[0], 4, 'X') @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[2], 4, 'Z')
    o.data.transform(Matrix.Translation(pos) @ r @ Matrix.Diagonal((*s, 1)))
    return o


def box(w, h, d, m, pos=(0, 0, 0), rot=(0, 0, 0), r=0.03, seg=2, cuts=0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: v.co = Vector((v.co.x * w, v.co.y * h, v.co.z * d))
    if cuts: bmesh.ops.subdivide_edges(bm, edges=bm.edges, cuts=cuts, use_grid_fill=True)
    o = _obj(bm, m)
    if r: mod(o, 'BEVEL', width=min(r, min(w, h, d) * 0.45), segments=seg, limit_method='ANGLE', harden_normals=True)
    return move(o, pos, rot)


def lathe(profile, m, seg=32, pos=(0, 0, 0), rot=(0, 0, 0), smooth_angle=0.7, wob=None, cap=True):
    """profile=[(半径, 高)] 绕 y 轴转一圈；cap=False 两头不封口"""
    bm = bmesh.new(); rings = []
    for r, y in profile:
        if r < 1e-5: rings.append([bm.verts.new((0, y, 0))]); continue
        rings.append([bm.verts.new((math.cos(a) * r * (wob(a, y) if wob else 1), y, math.sin(a) * r * (wob(a, y) if wob else 1))) for a in [i / seg * math.tau for i in range(seg)]])
    for A, B in zip(rings, rings[1:]):
        for i in range(seg):
            j = (i + 1) % seg
            q = [A[i % len(A)], A[j % len(A)], B[j % len(B)], B[i % len(B)]]
            u = list(dict.fromkeys(q))
            if len(u) > 2: bm.faces.new(u)
    for R in (rings[0], rings[-1]):
        if cap and len(R) > 2: bm.faces.new(R)
    o = _obj(bm, m)
    mod(o, 'EDGE_SPLIT', split_angle=smooth_angle, use_edge_sharp=False)
    return move(o, pos, rot)


def cyl(rt, rb, h, m, seg=20, pos=(0, 0, 0), rot=(0, 0, 0), bev=0.0):
    b = min(bev, h * 0.4)
    p = [(rb - b, -h / 2), (rb, -h / 2 + b), (rt, h / 2 - b), (rt - b, h / 2)] if b else [(rb, -h / 2), (rt, h / 2)]
    return lathe([(0, p[0][1])] + p + [(0, p[-1][1])], m, seg, pos, rot)


def ball(r, m, pos=(0, 0, 0), scale=(1, 1, 1), seg=20, rot=(0, 0, 0)):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=max(6, seg * 2 // 3), radius=r)
    return move(_obj(bm, m), pos, rot, scale)


def spline(pts, n):
    P = [Vector(p) for p in pts]; P = [P[0] * 2 - P[1]] + P + [P[-1] * 2 - P[-2]]
    out = []
    for i in range(n):
        t = i / (n - 1) * (len(P) - 3); k = min(int(t), len(P) - 4); f = t - k
        a, b, c, d = P[k:k + 4]
        out.append(0.5 * ((2 * b) + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3))
    return out


def tube(pts, r, m, seg=8, n=24, closed=False, flat=1.0):
    """沿曲线的管子；r 可以是数或 t 的函数；flat<1 压扁"""
    P = spline(pts, n) if not closed else [Vector(p) for p in pts]
    n = len(P); bm = bmesh.new(); rings = []; up = None
    for i in range(n):
        t = (P[(i + 1) % n] - P[i - 1]) if closed else (P[min(i + 1, n - 1)] - P[max(i - 1, 0)])
        t.normalize()
        if up is None: up = t.orthogonal().normalized()
        up = (up - t * up.dot(t)).normalized(); s = t.cross(up)
        rr = r(i / (n - 1)) if callable(r) else r
        rings.append([bm.verts.new(P[i] + up * math.cos(a) * rr + s * math.sin(a) * rr * flat) for a in [k / seg * math.tau for k in range(seg)]])
    for i in range(n if closed else n - 1):
        A, B = rings[i], rings[(i + 1) % n]
        for k in range(seg): bm.faces.new((A[k], A[(k + 1) % seg], B[(k + 1) % seg], B[k]))
    if not closed: bm.faces.new(rings[0]); bm.faces.new(rings[-1])
    return _obj(bm, m)


def ribbon(pts, w, m, n=40, th=0.012, side=None, wfn=None):
    """缎带：沿曲线的一条带子，有厚度。side 是带宽的方向（可以是 t 的函数）"""
    P = spline(pts, n); bm = bmesh.new(); rows = []
    for i, p in enumerate(P):
        t = i / (n - 1); s = Vector(side(t) if callable(side) else (side or (0, 0, 1))).normalized()
        k = w * (wfn(t) if wfn else 1) / 2
        rows.append([bm.verts.new(p + s * k * u) for u in (-1, -0.5, 0, 0.5, 1)])
    for A, B in zip(rows, rows[1:]):
        for k in range(4): bm.faces.new((A[k], A[k + 1], B[k + 1], B[k]))
    return mod(_obj(bm, m), 'SOLIDIFY', thickness=th, offset=0)


def plate(poly, d, m, r=0.02, seg=2, pos=(0, 0, 0), rot=(0, 0, 0)):
    """平面多边形（xy）沿 z 拉出厚度并倒角"""
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, y, -d / 2)) for x, y in poly])
    e = bmesh.ops.extrude_face_region(bm, geom=[f])
    bmesh.ops.translate(bm, vec=(0, 0, d), verts=[v for v in e['geom'] if isinstance(v, bmesh.types.BMVert)])
    o = _obj(bm, m)
    if r: mod(o, 'BEVEL', width=r, segments=seg, limit_method='ANGLE', harden_normals=True)
    return move(o, pos, rot)


def skin(bones, m, sub=2):
    """骨架 → 圆润的身体。bones=[(点a, 半径a, 点b, 半径b)]，端点重合的自动连起来"""
    bm = bmesh.new(); idx = {}; rad = []
    def v(p, r):
        k = tuple(round(c, 4) for c in p)
        if k not in idx: idx[k] = bm.verts.new(p); rad.append(r)
        return idx[k]
    for a, ra, b, rb in bones: bm.edges.new((v(a, ra), v(b, rb)))
    o = _obj(bm, m)
    o.modifiers.new('SKIN', 'SKIN')
    for d, r in zip(o.data.skin_vertices[0].data, rad): d.radius = (r, r) if isinstance(r, (int, float)) else r
    o.data.skin_vertices[0].data[0].use_root = True
    o.modifiers.new('SUBSURF', 'SUBSURF').levels = sub
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), depsgraph=dg)
    o.modifiers.clear(); o.data = me; me.materials.clear(); me.materials.append(m); me.shade_smooth()
    return o


def rough(o, amp, freq, seed=0):
    """噪声起伏：手工凿过的木头、天然石头"""
    off = Vector((seed * 7.3, seed * 3.1, seed * 5.7)); me = o.data
    N = [v.normal.copy() for v in me.vertices]
    for v, nn in zip(me.vertices, N): v.co += nn * amp * noise.fractal(v.co * freq + off, 1.0, 2.0, 3)
    return o


def slim(o, ratio):
    """减面，外形基本不变"""
    return mod(mod(o, 'TRIANGULATE'), 'DECIMATE', ratio=ratio)


def low(o, name, ratio):
    """远处用的简化版：并上重合的点再减面，保留顶点颜色"""
    c = o.copy(); c.data = o.data.copy(); bpy.context.collection.objects.link(c); c.name = c.data.name = name
    mod(c, 'WELD', merge_threshold=0.001); return slim(c, ratio)


def tint(o, fn):
    """逐顶点颜色（线性）；fn(co) -> (r,g,b)"""
    a = o.data.color_attributes.get('Col') or o.data.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for i, v in enumerate(o.data.vertices): a.data[i].color = (*fn(v.co), 1)
    return o


def join(parts, name):
    for o in parts:
        if not o.data.color_attributes.get('Col'): tint(o, lambda c: (1, 1, 1))
    bpy.ops.object.select_all(action='DESELECT')
    for o in parts: o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    if len(parts) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active; o.name = name; o.data.name = name
    return o


def bake_ao(objs, dist=0.6, samples=48, ground=True, floor=0.0, k=0.85, warm=(1.0, 0.82, 0.7)):
    """烤接触阴影，乘进顶点色。其他物件先藏起来，互不影响"""
    s = bpy.context.scene; s.cycles.samples = samples; s.world.light_settings.distance = dist
    plane = None
    if ground:
        bm = bmesh.new(); bm.faces.new([bm.verts.new(p) for p in ((-9, floor, -9), (-9, floor, 9), (9, floor, 9), (9, floor, -9))]); plane = _obj(bm, mat('_ground')); plane.name = '_ground'
    every = [o for o in bpy.data.objects if o.type == 'MESH' and o is not plane]
    for o in every: o.hide_render = True
    for o in objs:
        o.hide_render = False
        me = o.data; ao = me.color_attributes.new('AO', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = ao
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
        bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
        col = me.color_attributes['Col']; n = len(me.vertices)
        A = np.empty(n * 4, np.float32); ao.data.foreach_get('color', A); A = A.reshape(-1, 4)[:, 0]
        B = np.empty(n * 4, np.float32); col.data.foreach_get('color', B); B = B.reshape(-1, 4)
        a = np.clip(1 - k * (1 - np.clip(A * 1.08, 0, 1)), 0.05, 1)
        for c in range(3): B[:, c] *= a ** (1 / warm[c])      # 暗处偏暖一点，不发灰
        col.data.foreach_set('color', B.ravel()); me.color_attributes.remove(ao); me.color_attributes.active_color = me.color_attributes['Col']
        o.hide_render = True
    if plane: bpy.data.objects.remove(plane)


def export(path, objs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_yup=False, export_vertex_color='ACTIVE', export_texcoords=any('UV' in o.data.uv_layers for o in objs), export_animations=False, export_apply=False)
    for o in objs: print(f'{o.name:12s} {sum(len(p.vertices) - 2 for p in o.data.polygons):6d} 面')
