"""拍立得，以及场景里自然会出现照片的东西：大相机、年橘、明信片架、竹格架、爱心灯牌、月亮、留影牌、
老相机、登山包、相册、长椅、皮箱、信箱、秋千，壁炉架上的圣诞小村和木框。
照片由网页贴上去（位置在 src/memo.js 里，要和这里对得上）。相纸宽 1 高 1.2，照片是 0.86 见方，中心在 y=0.08。
用法：python3 tools/blender/snap.py /tmp/snap.glb [--save]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj
from memo import moulding
from fest import bloomy, ico
TAU, PI, V = math.tau, math.pi, Vector; cos, sin = math.cos, math.sin
mixl = lambda a, b, k: tuple(a[i] + (b[i] - a[i]) * max(0, min(1, k)) for i in range(3))
wood = lambda: mat('wood', '#7a4a2c', 0.55); gild = lambda: mat('gild', '#d9a946', 0.35, 0.6); paint = lambda: mat('paint', '#ffffff', 0.55); card = lambda: mat('card', '#ffffff', 0.62)
dye = lambda o, h: tint(o, lambda c, k=lin(h): k)
def grain(o, f=1.0, ax=1):
    s = [9 * f, 9 * f, 9 * f]; s[ax] = 1.2 * f; return tint(o, lambda c: (lambda k: (k, k * 0.98, k * 0.95))(0.86 + 0.2 * noise.noise(V((c.x * s[0], c.y * s[1], c.z * s[2]))) + 0.07 * noise.noise(c * 26)))
def cloth(o, h, amp=0.1, f=9): c0 = lin(h); return tint(o, lambda c: tuple(x * (1 + amp * noise.noise(c * f)) for x in c0))
curl = lambda y: 0.045 * ((0.6 - y) / 1.2) ** 2      # 相纸的弧度：上边贴着，下边微微翘起。src/memo.js 里的照片用同一条


def sheet(w, h, th, m, r=0.04, nx=4, ny=8, bend=lambda y: 0.0):
    """圆角的薄片，可以带弧度；中心在原点，朝 +z"""
    half = lambda y: w / 2 if abs(y) <= h / 2 - r else w / 2 - r + math.sqrt(max(0, r * r - (abs(y) - h / 2 + r) ** 2))
    ys = sorted({round(y, 5) for y in [s * (h / 2 - r * k) for s in (-1, 1) for k in (0, 0.25, 1)] + [-h / 2 + h * i / ny for i in range(2, ny - 1)]})
    bm = bmesh.new(); rows = [[bm.verts.new((half(y) * (k / nx * 2 - 1), y, bend(y))) for k in range(nx + 1)] for y in ys]
    for A, B in zip(rows, rows[1:]):
        for k in range(nx): bm.faces.new((A[k], A[k + 1], B[k + 1], B[k]))
    return mod(_obj(bm, m), 'SOLIDIFY', thickness=th, offset=0)
def washi(a, b, w=0.42, h=0.15, pos=(0, 0, 0), rz=0.0):
    """和纸胶带：淡淡的条纹，两头是锯齿"""
    bm = bmesh.new(); nx, ny = 12, 6; rows = [[bm.verts.new((w * (i / nx - 0.5) + (0.014 * (1 if j % 2 else -1) if i in (0, nx) else 0), h * (j / ny - 0.5), 0)) for i in range(nx + 1)] for j in range(ny + 1)]
    for A, B in zip(rows, rows[1:]):
        for k in range(nx): bm.faces.new((A[k], A[k + 1], B[k + 1], B[k]))
    o = mod(_obj(bm, card()), 'SOLIDIFY', thickness=0.006, offset=0); A, B = lin(a), lin(b); tint(o, lambda c: A if round((c.x / w + 0.5) * nx) % 4 < 2 else B); return move(o, pos, (0, 0, rz))
def snap(name, deco):
    """一张拍立得。0 没有胶带（平放、插着），1–3 贴胶带，4 图钉，5 红绳挂着"""
    A, B = lin('#fbf8f0'), lin('#efe8da'); o = tint(sheet(1, 1.2, 0.018, card(), bend=curl), lambda c: mixl(A, B, 0.9 * max(0, (abs(c.x) - 0.44) / 0.06) + 0.5 * max(0, (abs(c.y) - 0.54) / 0.06))); q = [o]
    q.append(move(dye(sheet(0.89, 0.89, 0.004, card(), r=0.01, bend=lambda y: curl(y + 0.08)), '#8f877a'), (0, 0.08, 0.0095)))   # 照片四周一圈暗边
    if deco == 'pin': q += [dye(ball(0.05, card(), (0, 0.545, 0.06), seg=12), '#d8322e'), dye(cyl(0.03, 0.045, 0.04, card(), 10, (0, 0.545, 0.025), (PI / 2, 0, 0)), '#b02420')]
    elif deco == 'cord': q += [dye(tube([(0.0, 0.52, 0.02), (-0.05, 0.68, 0.02), (0, 0.98, -0.02), (0.05, 0.68, 0.02), (0.0, 0.52, 0.02)], 0.014, card(), 6, 20), '#c8242a'), dye(ball(0.04, card(), (0, 0.53, 0.03), (1.3, 1, 0.8), 10), '#e8b84a')] + [dye(tube([(0, 0.53, 0.035), (s * 0.08, 0.6, 0.045), (s * 0.15, 0.55, 0.04), (s * 0.07, 0.51, 0.035), (0, 0.53, 0.035)], 0.014, card(), 6, 18), '#c8242a') for s in (-1, 1)]
    elif deco: q.append(washi(*deco[:2], pos=(deco[3], 0.585, 0.026), rz=deco[2]))
    return join(q, name)


def bigcam():
    """拍立得相机：机身宽 2，高 1.42，照片从顶上的口子吐出来（口子在 y=1.44，z=-0.02）"""
    cr, sk, bk, si = mat('cream', '#f3ead6', 0.42), mat('skin', '#8a4a30', 0.72), mat('black', '#16161a', 0.35), mat('silver', '#c8ccd2', 0.28, 0.85); q = []
    q += [box(2.0, 1.36, 0.84, cr, (0, 0.72, 0), r=0.17, seg=5), box(2.036, 0.62, 0.876, sk, (0, 0.62, 0), r=0.17, seg=5)]
    cloth(q[-1], '#ffffff', 0.16, 16)
    q += [box(2.045, 0.035, 0.885, gild(), (0, y, 0), r=0.017) for y in (0.31, 0.93)]
    q += [cyl(0.07, 0.08, 0.06, bk, 14, (sx * 0.74, 0.03, sz * 0.26)) for sx in (-1, 1) for sz in (-1, 1)]
    Z = lambda prof, m, x, y, z, seg=40: lathe([(r, h) for r, h in prof], m, seg, (x, y, z), (PI / 2, 0, 0), cap=False)
    q += [Z([(0.55, 0), (0.55, 0.05), (0.51, 0.09), (0.44, 0.09)], si, 0, 0.7, 0.42), Z([(0.45, 0), (0.45, 0.34), (0.42, 0.38), (0.37, 0.38), (0.35, 0.35), (0.29, 0.16), (0.27, 0.15), (0, 0.15)], bk, 0, 0.7, 0.44), Z([(0.462, 0.0), (0.462, 0.035), (0.44, 0.035)], gild(), 0, 0.7, 0.72), Z([(0.318, 0.25), (0.31, 0.262), (0.3, 0.25), (0.296, 0.236)], gild(), 0, 0.7, 0.44)]
    q += [Z([(r * 1.0, -0.0 + i * 0.045) for i, r in enumerate((0.458, 0.47, 0.458, 0.47, 0.458))], bk, 0, 0.7, 0.53)]
    gl = mat('lens', '#ffffff', 0.05, 0.1); g0, g1, g2 = lin('#0c1430'), lin('#2a4f96'), lin('#8a5ac0'); q.append(tint(ball(0.29, gl, (0, 0.7, 0.6), (1, 1, 0.5), 30), lambda c: mixl(mixl(g0, g1, math.hypot(c.x - 0.05, c.y - 0.62) * 3.4), g2, max(0, (0.62 - c.y) * 3 - 0.2)))); q += [move(dye(ball(0.06, card(), seg=12), '#ffffff'), (-0.11, 0.81, 0.716), (0, 0, 0.6), (1.4, 0.8, 0.25)), move(dye(ball(0.028, card(), seg=10), '#dfeaff'), (0.1, 0.6, 0.72), (0, 0, 0), (1, 1, 0.3))]
    q += [box(0.5, 0.3, 0.07, si, (0.66, 1.17, 0.42), r=0.05, seg=3), box(0.42, 0.22, 0.05, mat('flash', '#fdfaf0', 0.25), (0.66, 1.17, 0.45), r=0.03)] + [dye(box(0.016, 0.2, 0.02, card(), (0.5 + i * 0.053, 1.17, 0.473), r=0), '#d8d8dc') for i in range(7)]
    q += [box(0.38, 0.28, 0.07, bk, (-0.7, 1.17, 0.42), r=0.05, seg=3), dye(box(0.27, 0.17, 0.03, gl, (-0.7, 1.17, 0.452), r=0.02), '#22386a')]
    q += [dye(box(0.052, 0.56, 0.016, card(), (-0.86 + i * 0.052, 0.62, 0.44), r=0), h) for i, h in enumerate(('#c8302c', '#e8963a', '#f0cc50', '#4f9a6a', '#3a78a8'))]
    q += [box(1.34, 0.05, 0.26, bk, (0, 1.41, -0.02), r=0.02), box(1.22, 0.02, 0.1, mat('slotdark', '#050506', 0.9), (0, 1.43, -0.02), r=0)]
    q += [cyl(0.105, 0.12, 0.1, mat('button', '#d0302a', 0.35), 24, (0.8, 1.43, 0.1), bev=0.03), cyl(0.145, 0.145, 0.05, si, 24, (0.8, 1.4, 0.1), bev=0.01), lathe([(0.13, 0), (0.13, 0.1), (0.11, 0.12), (0, 0.12)], si, 24, (-0.8, 1.39, 0.08), wob=lambda a, y: 1 + 0.035 * cos(a * 12))]
    q += [move(tube([(cos(a) * 0.075, sin(a) * 0.075, 0) for a in [i / 14 * TAU for i in range(14)]], 0.02, si, 6, closed=True), (sx * 1.04, 1.12, 0), (0, PI / 2, 0)) for sx in (-1, 1)]
    return join(q, 'bigcam')


LEAF = [(-0.5, 0), (-0.18, 0.2), (0.18, 0.17), (0.5, 0)]
def leaves(P, m, size, c0, c1, R, fold=0.05):
    """一片片小叶子（每片折一下），P=[(位置, 朝外的方向)]"""
    bm = bmesh.new()
    for p, n in P:
        n = (n + V((R.gauss(0, 0.45), R.gauss(0.1, 0.4), R.gauss(0, 0.45)))).normalized(); s = n.orthogonal().normalized(); s.rotate(Matrix.Rotation(R.random() * TAU, 3, n)); t = n.cross(s); L = size * R.uniform(0.75, 1.2)
        a, b = bm.verts.new(p - t * L * 0.5), bm.verts.new(p + t * L * 0.55 - n * L * 0.12); mid = bm.verts.new(p - n * L * fold)
        l, r = bm.verts.new(p + s * L * 0.24 + n * L * fold), bm.verts.new(p - s * L * 0.24 + n * L * fold)
        for f in ((a, l, mid), (l, b, mid), (b, r, mid), (r, a, mid)): bm.faces.new(f)
    return tint(_obj(bm, m), lambda c: mixl(c0, c1, 0.35 + 0.8 * noise.noise(c * 5) + 0.35 * noise.noise(c * 17)))
def bow(m, s=1.0, tail=0.5):
    """缎带蝴蝶结，中心在原点，朝 +z"""
    q = [ball(0.075 * s, m, (0, 0, 0.03 * s), (1, 0.85, 0.7), 12)]
    for k in (-1, 1):
        q.append(ribbon([(0, 0, 0.02 * s), (k * 0.2 * s, 0.16 * s, 0.07 * s), (k * 0.42 * s, 0.13 * s, 0.05 * s), (k * 0.43 * s, -0.05 * s, 0.05 * s), (k * 0.2 * s, -0.07 * s, 0.05 * s), (0, 0, 0.02 * s)], 0.15 * s, m, 26, 0.012 * s, side=(0, 0.15, 1)))
        q.append(ribbon([(0, 0, 0.015 * s), (k * 0.1 * s, -0.2 * s * tail * 2, 0.05 * s), (k * 0.2 * s, -0.42 * s * tail * 2, 0.03 * s), (k * 0.3 * s, -0.62 * s * tail * 2, 0.05 * s)], 0.13 * s, m, 16, 0.012 * s, side=(1, 0.3 * k, 0.15)))
    return q


def kumquat():
    """年橘：红釉花盆里一棵挂满金橘的小树，系着红包。高约 2.9，树冠中心 y=1.92，半径 0.86"""
    R = random.Random(5); glz = mat('glaze', '#a8201c', 0.25); q = [lathe([(0, 0.0), (0.34, 0.0), (0.36, 0.05), (0.42, 0.3), (0.5, 0.58), (0.56, 0.62), (0.56, 0.7), (0.5, 0.7), (0.47, 0.62), (0, 0.62)], glz, 40), lathe([(0.4, 0.2), (0.415, 0.2), (0.43, 0.25), (0.41, 0.25)], gild(), 40, cap=False), lathe([(0.55, 0.64), (0.575, 0.64), (0.575, 0.68), (0.55, 0.71)], gild(), 40, cap=False)]
    q += [ball(0.04, gild(), (cos(a) * 0.475, 0.44, sin(a) * 0.475), (1, 1, 1), 8) for a in [i / 18 * TAU for i in range(18)]]; q.append(tint(rough(cyl(0.47, 0.47, 0.06, mat('soil', '#ffffff', 1.0), 28, (0, 0.62, 0)), 0.03, 6), lambda c: mixl(lin('#3a2a1c'), lin('#5f7a38'), 0.5 + noise.noise(c * 6))))
    bk = mat('bark', '#6a4c34', 0.9); q.append(tube([(0, 0.6, 0), (0.05, 0.95, 0.02), (-0.03, 1.25, 0), (0.02, 1.7, 0)], lambda t: 0.075 - 0.03 * t, bk, 10, 14))
    for i in range(7): a = i * 2.4; q.append(tube([(0, 1.0 + i * 0.05, 0), (cos(a) * 0.3, 1.3 + i * 0.07, sin(a) * 0.28), (cos(a) * 0.62, 1.6 + i * 0.09, sin(a) * 0.55)], lambda t: 0.035 - 0.022 * t, bk, 6, 10))
    C = V((0, 1.92, 0)); rad = lambda d: 0.86 * (1 + 0.1 * noise.noise(d * 1.8 + V((3, 0, 0)))) * (1 - 0.16 * max(0, d.y)); lf = mat('shrubgrass', '#ffffff', 0.6)
    core = rough(ball(0.62, lf, C, (1, 1.12, 0.95), 22), 0.08, 3); tint(core, lambda c: lin('#1d3a1a')); q.append(core)
    pts = []
    for i in range(1500): y = 1 - (i + 0.5) / 1500 * 1.86; r = math.sqrt(max(0, 1 - y * y)); a = i * 2.39996; d = V((cos(a) * r, y, sin(a) * r)); pts.append((C + V((d.x, d.y * 1.12, d.z * 0.95)) * rad(d) * R.uniform(0.82, 1.03), d))
    q.append(leaves(pts, lf, 0.2, lin('#2c6228'), lin('#6fa03c'), R)); fr = mat('kumfruit', '#ffffff', 0.4)
    for i in range(58): y = 0.9 - i / 58 * 1.66; r = math.sqrt(1 - y * y); a = i * 2.39996 + 0.7; d = V((cos(a) * r, y, sin(a) * r)); p = C + V((d.x, d.y * 1.12, d.z * 0.95)) * rad(d) * 1.02; q.append(tint(ball(R.uniform(0.075, 0.1), fr, p, (1, 1.12, 1), 10), lambda c, k=R.random(): mixl(lin('#f08a1c'), lin('#ffb62e'), k)))
    red = mat('envelope', '#ffffff', 0.55)
    for a, y in ((0.95, 0.5), (-0.55, 0.62), (0.2, 0.05), (1.55, -0.1), (-1.35, -0.05), (2.6, 0.3), (-2.4, 0.4), (3.4, -0.2)):
        d = V((sin(a) * math.sqrt(1 - y * y * 0.8), y, cos(a) * math.sqrt(1 - y * y * 0.8))); p = C + d * 0.94; e = [dye(box(0.22, 0.32, 0.02, red, (0, -0.24, 0.0), r=0.008), '#d8201c'), dye(box(0.22, 0.012, 0.026, red, (0, -0.15, 0), r=0), '#f0c050'), dye(cyl(0.05, 0.05, 0.03, red, 14, (0, -0.25, 0), (PI / 2, 0, 0)), '#f0c050'), dye(tube([(0, -0.08, 0), (0.01, 0.03, -0.03), (0, 0.12, -0.08)], 0.01, red, 5, 6), '#f0c050')]
        q += [move(o, p, (0, a, 0.12 * sin(a * 5))) for o in e]
    sb = mat('ribbonred', '#c8242a', 0.4); q += [move(o, (0, 0.52, 0.53), (-0.2, 0, 0)) for o in bow(sb, 0.85, 0.36)]; q.append(tube([(cos(a) * 0.51, 0.55, sin(a) * 0.51) for a in [i / 30 * TAU for i in range(30)]], 0.03, sb, 6, closed=True)); return join(q, 'kumquat')


def wire(pts, r, m, closed=False, c=0.05, seg=7):
    """铁丝：直边，拐角处是小圆弧"""
    P = [V(p) for p in pts]; out = []; n = len(P)
    for i, p in enumerate(P):
        if not closed and i in (0, n - 1): out.append(tuple(p)); continue
        a, b = P[i - 1] - p, P[(i + 1) % n] - p; k = min(c, a.length * 0.45, b.length * 0.45); A, B = p + a.normalized() * k, p + b.normalized() * k
        out += [tuple(A * (1 - t) ** 2 + p * 2 * t * (1 - t) + B * t * t) for t in (0, 0.25, 0.5, 0.75, 1)]
    if closed: return tube(out, r, m, seg, closed=True)
    bm = bmesh.new(); Q = [V(p) for p in out]; rings = []; up = None
    for i in range(len(Q)):
        t = (Q[min(i + 1, len(Q) - 1)] - Q[max(i - 1, 0)]).normalized(); up = up or t.orthogonal().normalized(); up = (up - t * up.dot(t)).normalized(); s = t.cross(up); rings.append([bm.verts.new(Q[i] + up * cos(k / seg * TAU) * r + s * sin(k / seg * TAU) * r) for k in range(seg)])
    for A, B in zip(rings, rings[1:]):
        for k in range(seg): bm.faces.new((A[k], A[(k + 1) % seg], B[(k + 1) % seg], B[k]))
    bm.faces.new(rings[0]); bm.faces.new(rings[-1]); return _obj(bm, m)


SPIN = [(1.0, 0.0), (1.86, 0.4), (2.72, 0.0)]      # 明信片架每一层格子的中心高度
def spinfoot(): return join([lathe([(0, 0), (0.46, 0), (0.48, 0.03), (0.46, 0.07), (0.16, 0.12), (0.07, 0.2), (0.055, 0.42), (0, 0.42)], mat('iron', '#2f3338', 0.45, 0.4), 36), cyl(0.04, 0.04, 3.0, mat('iron', '#2f3338', 0.45, 0.4), 12, (0, 1.6, 0)), lathe([(0.04, 0.42), (0.075, 0.43), (0.075, 0.5), (0.04, 0.51)], gild(), 20)], 'spinfoot')
def spinrack():
    """能转的明信片架：三层，每层四面。每面托着一张 0.8 宽的明信片，中心离轴 0.5，微微后仰"""
    ir = mat('rackpaint', '#c8402f', 0.4); q = [lathe([(0.062, 0.56), (0.085, 0.58), (0.085, 0.64), (0.062, 0.66)], ir, 18), lathe([(0.0, 3.36), (0.12, 3.33), (0.3, 3.24), (0.34, 3.2), (0.3, 3.18), (0.0, 3.18)], ir, 32), ball(0.075, gild(), (0, 3.42, 0), seg=14), cyl(0.06, 0.06, 2.6, ir, 12, (0, 1.9, 0))]
    for y in (0.66, 1.52, 2.38):
        for k in range(4): a = k * PI / 2; q.append(wire([(0.05 * sin(a), y, 0.05 * cos(a)), (0.45 * sin(a), y, 0.45 * cos(a))], 0.02, ir))
    sky = [('#7ab8d8', '#f4dcb8', '#4f9a94'), ('#f0a88a', '#fbe6b8', '#5a7a9a'), ('#a8d0b0', '#f6f0d8', '#d8a05a'), ('#b8a8d8', '#fbd8d0', '#6a8a5a'), ('#f4c86a', '#fdf0d0', '#c8644a'), ('#88b4e0', '#eaf4f8', '#6f9a50')]
    for t, y in enumerate((1.0, 1.86, 2.72)):
        for k in range(4):
            a = k * PI / 2; P = []; W, H = 0.86, 0.72
            y0, y1 = -H * 0.56, H * 0.36
            P += [wire([(-W / 2, y0, -0.05), (-W / 2, y1, -0.05), (W / 2, y1, -0.05), (W / 2, y0, -0.05)], 0.02, ir, True), wire([(-W / 2, y0, -0.05), (-W / 2, y0, 0.05), (-W / 2, y0 + 0.13, 0.05), (W / 2, y0 + 0.13, 0.05), (W / 2, y0, 0.05), (W / 2, y0, -0.05)], 0.02, ir, c=0.03)] + [wire([(x, y0, -0.05), (x, y0, 0.05), (x, y0 + 0.13, 0.05)], 0.016, ir, c=0.03, seg=6) for x in (-0.2, 0.2)] + [wire([(0, y0, -0.05), (0, y1, -0.05)], 0.016, ir, seg=6)]
            if k >= 2:      # 背面两列印好的风景明信片
                A, B, D = (lin(h) for h in sky[(t * 2 + k) % 6]); bm_ = tint(sheet(0.74, 0.66, 0.012, card(), r=0.02, ny=12), lambda c, A=A, B=B, D=D: (lin('#fdfaf2') if abs(c.x) > 0.32 or abs(c.y) > 0.28 else (D if c.y < -0.08 + 0.05 * sin(c.x * 9) else mixl(B, A, (c.y + 0.08) * 3)))); P.append(bm_)
            q += [move(move(o, (0, 0, 0), (-0.12, 0, 0)), (sin(a) * 0.5, y, cos(a) * 0.5), (0, a, 0)) for o in P]
    return join(q, 'spinrack')


def bamboo_pole(a, b, r, m):
    a, b = V(a), V(b); n = max(2, int((b - a).length / 0.42)); d = (b - a).normalized(); q = [tube([a, a.lerp(b, 0.5), b], r, m, 9, 6)]; c0, c1 = lin('#a89a4c'), lin('#cfc07a')
    tint(q[0], lambda c: mixl(c0, c1, 0.5 + 0.6 * noise.noise(c * 4)))
    for i in range(1, n):
        p = a.lerp(b, i / n); o = lathe([(r, -0.03), (r * 1.22, -0.008), (r * 1.22, 0.008), (r, 0.03)], m, 9); dye(o, '#8a7a38'); o.data.transform(Matrix.Translation(p) @ V((0, 1, 0)).rotation_difference(d).to_matrix().to_4x4()); q.append(o)
    return q
def sachet(h, h2, p, kind=0, s=1.0):
    """香囊：鼓鼓的小布包，收口打褶，金线扣，下面一条流苏"""
    m = mat('silk', '#ffffff', 0.45); c = lin(h); q = []
    prof = {0: [(0, -0.2), (0.1, -0.19), (0.17, -0.12), (0.185, -0.03), (0.15, 0.06), (0.06, 0.13), (0.045, 0.15), (0.09, 0.21), (0.0, 0.2)], 1: [(0, -0.22), (0.09, -0.21), (0.15, -0.14), (0.15, -0.06), (0.08, 0.02), (0.075, 0.04), (0.1, 0.09), (0.08, 0.16), (0.03, 0.2), (0, 0.21)]}[kind]
    o = lathe(prof, m, 28, wob=lambda a, y: 1 + (0.07 if y > 0.05 else 0.025) * cos(a * 9)); move(o, (0, 0, 0), (0, 0, 0), (1, 1, 0.62)); tint(o, lambda v: tuple(x * (0.85 + 0.3 * (0.5 + 0.5 * cos(math.atan2(v.z, v.x) * 9))) for x in c)); q.append(o)
    q.append(dye(tube([(cos(a) * 0.055, 0.135 if kind == 0 else 0.03, sin(a) * 0.04) for a in [i / 14 * TAU for i in range(14)]], 0.016, m, 6, closed=True), '#e8b84a')); q.append(move(dye(ball(0.045, m, seg=10), '#f0c85a'), (0, -0.06, 0.105), (0, 0, 0), (1, 1, 0.4)))
    for i in range(5): a = i / 5 * TAU; q.append(move(dye(ball(0.032, m, seg=8), h2), (cos(a) * 0.062, -0.06 + sin(a) * 0.062, 0.1), (0, 0, 0), (1, 1, 0.4)))
    q += [dye(tube([(0, 0.18, 0), (0.012, 0.3, 0.0), (0, 0.44, -0.02)], 0.011, m, 6, 6), h2), dye(ball(0.032, m, (0, -0.225, 0), seg=8), '#f0c85a'), tint(lathe([(0.02, -0.24), (0.045, -0.29), (0.05, -0.56), (0, -0.56)], m, 14, wob=lambda a, y: 1 + 0.12 * cos(a * 7)), lambda v: tuple(x * 1.0 for x in lin(h2)))]
    for o in q: move(o, p, (0, 0, 0), s)
    return q
def sachetrack():
    """竹格架：1.7 宽 2.6 高，微微后仰。挂五色香囊，角上扎一把艾草。照片夹在格子上（面在 z=0.05）"""
    m = mat('bamboo', '#ffffff', 0.5); q = []; W, H = 0.84, 2.55
    for s in (-1, 1): q += bamboo_pole((s * W, 0.0, 0.0), (s * W, H + 0.1, 0.0), 0.052, m)
    for y in (0.5, H - 0.08): q += bamboo_pole((-W - 0.14, y, 0.0), (W + 0.14, y, 0.0), 0.046, m)
    for i in range(1, 4): x = -W + i * W * 0.5; q += bamboo_pole((x, 0.5, -0.05), (x, H - 0.08, -0.05), 0.024, m)
    for i in range(1, 4): y = 0.5 + i * (H - 0.58) / 4; q += bamboo_pole((-W, y, -0.01), (W, y, -0.01), 0.024, m)
    rope = mat('rope', '#c8a868', 0.95)
    for s in (-1, 1):
        for y in (0.5, H - 0.08): q += [tube([(s * W + cos(a) * 0.075, y + sin(a) * 0.055 + k * 0.022, 0.052 + 0.012 * cos(a * 2)) for a in [i / 12 * TAU for i in range(12)]], 0.013, rope, 5, closed=True) for k in (-1, 0, 1)]
    q = [move(o, (0, 0, 0), (-0.13, 0, 0)) for o in q]; back = []
    for s in (-1, 1): back += bamboo_pole((s * W * 0.9, 0.0, -1.0), (s * W * 0.92, 2.1, -0.27), 0.04, m)
    back += bamboo_pole((-W, 0.35, -0.88), (W, 0.35, -0.88), 0.03, m)
    P = [move(o, (0, 0, 0), (-0.13, 0, 0)) for a in (('#d8342c', '#f0c050', (-0.6, 2.0, 0.08), 0), ('#3f9a5c', '#f0e0a0', (0.02, 1.02, 0.08), 1), ('#e8b030', '#c8302c', (0.62, 2.02, 0.08), 1), ('#3a78b8', '#f0c050', (-0.62, 0.95, 0.08), 0), ('#8a54a8', '#f0c050', (0.66, 0.98, 0.08), 0)) for o in sachet(*a)]
    R = random.Random(4); lf = mat('shrubgrass', '#ffffff', 0.6); L = []      # 艾草
    for i in range(16):
        a = (i / 15 - 0.5) * 1.7; b = 0.35 * R.random(); tip = V((sin(a) * 0.62, 0.62 * cos(a) - 0.05, 0.12 + b * 0.5)); o = tube([(0, -0.28, 0.03), (sin(a) * 0.1, 0.05, 0.07 + b * 0.2), tuple(tip)], 0.009, lf, 5, 8); L.append(dye(o, '#6a8a4a'))
        for k in range(7):
            t = 0.35 + k * 0.1; p = V((0, 0.02, 0.06)).lerp(tip, t); n = V((cos(a) * (1 if k % 2 else -1), 0.3, 0.5)); L.append(leaves([(p + n.normalized() * 0.05, V((R.gauss(0, 0.3), 0.2, 1)))], lf, 0.2, lin('#5f8a52'), lin('#a8c08a'), R))
    L += [tube([(cos(a) * 0.06, -0.06, 0.05 + sin(a) * 0.05) for a in [i / 12 * TAU for i in range(12)]], 0.022, mat('ribbonred', '#c8242a', 0.4), 6, closed=True)]
    P += [move(move(o, (0, 0, 0), (0, 0, 0.5)), (-0.78, 2.42, -0.2)) for o in L]
    return join(q + back + P, 'sachetrack')


def heart_pts(n=64, k=0.0755):
    return [(k * 16 * sin(t) ** 3, k * (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t))) for t in [i / n * TAU for i in range(n)]]
def heartsign():
    """爱心灯牌：宽 2.42，心的中心在 y=1.72，正面 z=0.09。一圈灯泡，照片贴在里面"""
    face, rim = mat('heartface', '#f8dfe2', 0.7), mat('heartrim', '#d8486c', 0.4); H = heart_pts(); bm = bmesh.new(); rows = [[bm.verts.new((x * k, y * k + 1.72 + 0.1 * (1 - k), 0.07)) for x, y in H] for k in (1, 0.94, 0.85, 0.72, 0.56, 0.38, 0.18)]
    for A, B in zip(rows, rows[1:]):
        for i in range(len(H)): bm.faces.new((A[i], A[(i + 1) % len(H)], B[(i + 1) % len(H)], B[i]))
    bm.faces.new(rows[-1]); q = [_obj(bm, face), plate(H[::-1], 0.1, face, r=0.0, pos=(0, 1.72, 0))]; q.append(tube([(x * 1.0, y + 1.72, 0.05) for x, y in H], 0.085, rim, 10, closed=True)); q.append(tube([(x * 0.93, y * 0.93 + 1.72, 0.085) for x, y in H], 0.014, gild(), 6, closed=True))
    P = [V((x, y)) for x, y in heart_pts(400)]; L = [0]
    for a, b in zip(P, P[1:] + P[:1]): L.append(L[-1] + (b - a).length)
    n = 26; gl = mat('glow', '#fff0c8', 0.4, 0, '#ffd890', 1.0)
    for i in range(n):
        d = L[-1] * i / n; k = next((j for j in range(400) if L[j + 1] >= d), 0); p = P[k] if i else P[0] - V((0, 0.03)); q += [ball(0.05, gl, (p.x, p.y + 1.72, 0.15), seg=12), cyl(0.034, 0.034, 0.05, gild(), 10, (p.x, p.y + 1.72, 0.12), (PI / 2, 0, 0))]
    wh = mat('whitewood', '#f4eee6', 0.6); q += [grain(o, 1, 0) for o in (box(1.9, 0.12, 0.7, wh, (0, 0.06, 0), r=0.04), box(1.5, 0.1, 0.5, wh, (0, 0.17, 0), r=0.03))]
    for s in (-1, 1): q += [grain(box(0.1, 1.55, 0.08, wh, (s * 0.5, 0.95, -0.12), (0, 0, 0), r=0.015)), grain(tube([(s * 0.5, 1.4, -0.14), (s * 0.5, 0.2, -0.62)], 0.035, wh, 7, 3))]
    q.append(grain(box(1.3, 0.09, 0.06, wh, (0, 1.42, -0.13), r=0.01), 1, 0))
    hm = mat('heartrim', '#d8486c', 0.4)
    for x, y, z, s, a in ((-0.68, 0.36, 0.2, 0.012, 0.25), (0.66, 0.42, 0.16, 0.0155, -0.2)): q.append(plate([(px * s / 0.0755, py * s / 0.0755) for px, py in heart_pts(40)][::-1], 0.1, hm, r=0.03, seg=3, pos=(x, y, z), rot=(-0.12, 0, a)))
    return join(q, 'heartsign')


def moonseat():
    """月亮布景：弯弯的月亮立在云里，外径 1.5，中心 y=1.72。左边最厚，可以贴照片（面 z=0.24）"""
    R, r, off = 1.5, 1.16, V((0.62, 0.3)); q = []; d = off.length; ph = math.atan2(off.y, off.x); ca = (d * d + R * R - r * r) / (2 * d * R); A = math.acos(ca); cb = (R * R - d * d - r * r) / (2 * d * r); B = math.acos(max(-1, min(1, cb)))
    m = mat('moon', '#ffffff', 0.6); nu, nv = 60, 10; bm = bmesh.new(); face = {1: [], -1: []}
    for i in range(nu + 1):
        u = i / nu; o = ph + A + (TAU - 2 * A) * u; e = ph + B + (TAU - 2 * B) * u; po, pi_ = V((cos(o) * R, sin(o) * R)), off + V((cos(e) * r, sin(e) * r)); wd = (po - pi_).length; th = 0.26 * min(1, wd / 0.5) ** 0.6
        for sg in (1, -1): face[sg].append([bm.verts.new((*(po.lerp(pi_, k / nv)), sg * th * max(0, 1 - abs(2 * k / nv - 1) ** 3.2) ** 0.5)) for k in range(nv + 1)])
    for sg in (1, -1):
        for a_, b_ in zip(face[sg], face[sg][1:]):
            for k in range(nv): bm.faces.new((a_[k], a_[k + 1], b_[k + 1], b_[k]))
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=2e-3); o = move(_obj(bm, m), (0, 1.72, 0)); c0, c1 = lin('#f8da80'), lin('#e6ad3e'); tint(o, lambda c: mixl(c0, c1, 0.2 + 0.6 * noise.noise(c * 1.6) + 0.3 * max(0, 1.3 - c.y))); q.append(o)
    ink = mat('ink', '#7a4a20', 0.7); Z0 = 0.268
    q += [wire([(-1.2, 1.76, Z0 - 0.03), (-1.13, 1.69, Z0), (-1.04, 1.67, Z0 + 0.004), (-0.94, 1.7, Z0), (-0.88, 1.77, Z0 - 0.02)], 0.021, ink, c=0.06)] + [wire([(x, y, Z0), (x + dx, y - 0.075, Z0)], 0.014, ink, seg=6) for x, y, dx in ((-1.14, 1.695, -0.04), (-1.045, 1.67, -0.004), (-0.95, 1.695, 0.035))]
    q += [wire([(-0.86, 1.33, Z0), (-0.8, 1.275, Z0), (-0.72, 1.265, Z0), (-0.65, 1.31, Z0 - 0.01)], 0.019, ink, c=0.05), move(ball(0.1, mat('blush', '#f0957a', 0.8), seg=16), (-1.05, 1.47, 0.252), (0, 0, 0), (1.25, 0.8, 0.14))]
    cl = mat('cloudw', '#f6f8fc', 0.85)
    for x, z, s, h in ((-0.95, 0.1, 0.42, 0.7), (-0.45, 0.28, 0.5, 0.75), (0.15, 0.2, 0.58, 0.7), (0.72, 0.18, 0.46, 0.75), (1.15, 0.02, 0.32, 0.7), (-0.2, -0.3, 0.55, 0.7), (0.55, -0.32, 0.5, 0.7), (-1.28, -0.05, 0.26, 0.7)): q.append(ball(s, cl, (x, s * 0.42, z), (1.1, h, 0.85), 22))
    st = lambda R_, r_: [((R_ if i % 2 == 0 else r_) * sin(i / 10 * TAU), (R_ if i % 2 == 0 else r_) * cos(i / 10 * TAU)) for i in range(10)][::-1]
    for x, h, z, s, a in ((0.55, 1.28, 0.05, 0.2, 0.2), (1.1, 1.62, -0.05, 0.26, -0.15), (1.42, 0.92, 0.1, 0.16, 0.3)): q += [tube([(x, 0.3, z), (x, h - s * 0.5, z)], 0.017, gild(), 6, 3), plate(st(s, s * 0.52), 0.07, gild(), r=0.02, pos=(x, h, z), rot=(0, 0, a))]
    return join(q, 'moonseat')
def bunny():
    """坐着的布兔子：高 0.95，朝 +z"""
    f, p = mat('fur', '#f8f4ee', 0.95), mat('fur2', '#f0b8b4', 0.95); q = [ball(0.27, f, (0, 0.25, 0), (1, 1.0, 0.9), 26), ball(0.225, f, (0, 0.62, 0.03), (1.08, 0.95, 0.98), 26)]
    for s in (-1, 1):
        q += [move(ball(0.1, f, seg=16), (s * 0.12, 0.93, -0.02), (0.1, 0, -s * 0.2), (0.72, 1.9, 0.5)), move(ball(0.07, p, seg=14), (s * 0.122, 0.93, 0.024), (0.1, 0, -s * 0.2), (0.6, 1.75, 0.3)), move(ball(0.115, f, seg=16), (s * 0.17, 0.1, 0.22), (0, 0, 0), (0.85, 0.7, 1.25)), move(ball(0.055, p, seg=10), (s * 0.17, 0.1, 0.35), (0, 0, 0), (0.9, 0.8, 0.35)), move(ball(0.08, f, seg=14), (s * 0.24, 0.36, 0.1), (0.5, 0, s * 0.7), (0.75, 1.5, 0.75))]
        q += [ball(0.028, mat('eye', '#2a1a16', 0.2), (s * 0.095, 0.65, 0.232), (1, 1.15, 0.6), 10), move(ball(0.04, p, seg=10), (s * 0.15, 0.575, 0.205), (0, s * 0.5, 0), (1, 0.6, 0.25))]
    q += [move(ball(0.024, mat('nose', '#e0887e', 0.5), seg=10), (0, 0.6, 0.255), (0, 0, 0), (1.3, 0.85, 0.6)), ball(0.08, f, (0, 0.17, -0.26), seg=12)]; return join(q, 'bunny')


def aboard():
    """人字牌：宽 1.56，高 2.25，前后两片。前面的牌面在 z≈0，绕底边后仰 0.17"""
    q = []; w = wood(); pn = mat('panel', '#7a2a22', 0.75)
    def leaf(front):
        p = [grain(box(0.11, 2.28, 0.09, w, (s * 0.74, 1.14, 0), r=0.02)) for s in (-1, 1)] + [grain(box(1.38, h, 0.075, w, (0, y, 0), r=0.018), 1, 0) for y, h in ((2.2, 0.14), (0.34, 0.12))] + [cloth(box(1.38, 1.8, 0.035, pn, (0, 1.26, -0.005), r=0, cuts=5), '#ffffff', 0.1, 3)]
        if front: p += [box(1.3, 0.02, 0.012, gild(), (0, 1.79, 0.02), r=0), box(1.3, 0.02, 0.012, gild(), (0, 0.46, 0.02), r=0)]
        return p
    q += [move(o, (0, 0, 0.36), (-0.17, 0, 0)) for o in leaf(True)] + [move(o, (0, 0, -0.42), (0.17, 0, 0)) for o in leaf(False)]
    q += [grain(box(1.66, 0.07, 0.24, w, (0, 2.3, -0.03), r=0.02), 1, 0)] + [box(0.16, 0.03, 0.27, gild(), (s * 0.52, 2.315, -0.03), r=0.01) for s in (-1, 1)] + [tube([(s * 0.7, 0.85, 0.22), (s * 0.7, 0.72, -0.04), (s * 0.7, 0.85, -0.28)], 0.014, gild(), 6, 10) for s in (-1, 1)]; return join(q, 'aboard')
def tripodcam():
    """老式座机：木三脚架，酒红皮腔，黄铜镜头。镜头高 2.05，朝 +z"""
    q = []; w, br, iv = wood(), mat('brass', '#c89a3c', 0.3, 0.75), mat('bellows', '#6a1f22', 0.75)
    for k in range(3):
        a = k * TAU / 3 + PI / 3; f = V((sin(a) * 0.68, 0.03, cos(a) * 0.68)); t = V((sin(a) * 0.1, 1.58, cos(a) * 0.1)); m_ = f.lerp(t, 0.45); q += [grain(tube([tuple(m_), tuple(t)], 0.045, w, 7, 4, flat=0.7)), grain(tube([tuple(f), tuple(m_ + (t - f) * 0.08)], 0.032, w, 7, 4)), ball(0.035, br, tuple(f), (1, 1.4, 1), 8)]; o = lathe([(0.05, -0.04), (0.062, -0.03), (0.062, 0.03), (0.05, 0.04)], br, 14); o.data.transform(Matrix.Translation(m_) @ V((0, 1, 0)).rotation_difference((t - f).normalized()).to_matrix().to_4x4()); q.append(o)
    q += [cyl(0.2, 0.17, 0.08, w, 24, (0, 1.6, 0), bev=0.02), cyl(0.06, 0.06, 0.07, br, 14, (0, 1.67, 0))]; B = 1.72
    q += [grain(box(0.5, 0.05, 1.0, w, (0, B, 0.02), r=0.012), 1, 2)] + [box(0.025, 0.02, 0.98, br, (s * 0.2, B + 0.032, 0.02), r=0) for s in (-1, 1)]
    q += [grain(box(0.72, 0.72, 0.14, w, (0, B + 0.38, -0.4), r=0.02)), box(0.6, 0.6, 0.03, mat('black', '#16161a', 0.35), (0, B + 0.38, -0.48), r=0.01), grain(box(0.54, 0.56, 0.07, w, (0, B + 0.34, 0.36), r=0.015))]
    prof = []; n = 10
    bm = bmesh.new(); rows = []
    for i in range(n * 2 + 1):
        t = i / (n * 2); s = (0.31 - 0.09 * t) - (0.0 if i % 2 == 0 else 0.045); z = -0.33 + 0.67 * t; y = B + 0.38 - 0.04 * t; c = s * 0.18; rows.append([bm.verts.new((x, y + yy, z)) for x, yy in ((-s + c, -s), (s - c, -s), (s, -s + c), (s, s - c), (s - c, s), (-s + c, s), (-s, s - c), (-s, -s + c))])
    for A_, B_ in zip(rows, rows[1:]):
        for k in range(8): bm.faces.new((A_[k], A_[(k + 1) % 8], B_[(k + 1) % 8], B_[k]))
    bel = _obj(bm, iv, smooth=False); q.append(bel)
    Z = lambda pr, m, z, sg=30: lathe(pr, m, sg, (0, B + 0.36, z), (PI / 2, 0, 0), cap=False); q += [Z([(0.2, 0), (0.2, 0.03), (0.15, 0.05), (0.15, 0.2), (0.17, 0.21), (0.17, 0.27), (0.15, 0.28), (0.13, 0.28), (0.12, 0.2)], br, 0.39), tint(ball(0.13, mat('lens', '#ffffff', 0.05, 0.1), (0, B + 0.36, 0.585), (1, 1, 0.45), 20), lambda c: mixl(lin('#0c1430'), lin('#3a62a8'), math.hypot(c.x - 0.02, c.y - B - 0.32) * 7)), move(dye(ball(0.024, card(), seg=8), '#ffffff'), (-0.045, B + 0.405, 0.638), (0, 0, 0.6), (1.4, 0.8, 0.3))]
    q += [cyl(0.05, 0.05, 0.05, br, 14, (0.3, B + 0.0, 0.2), (0, 0, PI / 2), 0.01), tube([(0.14, B + 0.3, 0.6), (0.3, B + 0.1, 0.62), (0.36, B - 0.3, 0.5), (0.3, B - 0.55, 0.42)], 0.013, mat('black', '#16161a', 0.35), 6, 16), ball(0.06, mat('bulbred', '#a83028', 0.5), (0.3, B - 0.62, 0.42), (1, 1.35, 1), 12), tube([(-0.16, B + 0.74, -0.4), (-0.1, B + 0.84, -0.4), (0.1, B + 0.84, -0.4), (0.16, B + 0.74, -0.4)], 0.022, mat('skin', '#8a4a30', 0.72), 7, 12)]
    return join(q, 'tripodcam')


def puff(w, h, d, m, pos=(0, 0, 0), rot=(0, 0, 0), k=4.5, n=8):
    """鼓鼓的软方块：背包、坐垫、叠好的毛衣"""
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=2); bmesh.ops.subdivide_edges(bm, edges=bm.edges, cuts=n, use_grid_fill=True)
    for v in bm.verts: c = v.co; s = (abs(c.x) ** k + abs(c.y) ** k + abs(c.z) ** k) ** (-1 / k); v.co = V((c.x * s * w / 2, c.y * s * h / 2, c.z * s * d / 2))
    return move(_obj(bm, m), pos, rot)
def backpack():
    """登山包：高约 1.75（带防潮垫），靠着放，正面朝 +z；旁边一根登山杖"""
    c, c2, l, g = mat('canvas', '#2f7a78', 0.85), mat('canvas2', '#e0953c', 0.85), mat('skin', '#8a4a30', 0.72), gild(); q = []
    q += [cloth(puff(1.0, 1.2, 0.6, c, (0, 0.62, 0)), '#ffffff', 0.08), cloth(puff(1.06, 0.36, 0.72, c, (0, 1.14, 0.02), (0.06, 0, 0)), '#ffffff', 0.08), cloth(puff(0.72, 0.5, 0.3, c2, (0, 0.44, 0.3)), '#ffffff', 0.08), cloth(puff(0.76, 0.18, 0.34, c2, (0, 0.66, 0.31), (0.1, 0, 0)), '#ffffff', 0.08)] + [cloth(puff(0.24, 0.48, 0.42, c2, (s * 0.53, 0.36, 0.02)), '#ffffff', 0.08) for s in (-1, 1)]
    for x in (-0.27, 0.27): q += [ribbon([(x, 1.32, 0.2), (x, 1.22, 0.38), (x, 1.05, 0.405), (x, 0.9, 0.345)], 0.075, l, 16, 0.018, side=(1, 0, 0)), box(0.11, 0.1, 0.03, g, (x, 0.97, 0.4), r=0.012), box(0.06, 0.05, 0.034, l, (x, 0.97, 0.402), r=0.005)]
    q += [ball(0.028, g, (0, 0.61, 0.482), (1, 1, 0.6), 10), tube([(-0.12, 1.3, -0.16), (-0.08, 1.42, -0.2), (0.08, 1.42, -0.2), (0.12, 1.3, -0.16)], 0.026, l, 7, 12)] + [tube([(s * 0.26, 1.2, -0.28), (s * 0.34, 0.9, -0.46), (s * 0.34, 0.5, -0.44), (s * 0.4, 0.16, -0.28)], 0.045, c2, 7, 14, flat=0.5) for s in (-1, 1)]
    mt = mat('mattress', '#c8483c', 0.9); q.append(move(cyl(0.18, 0.18, 1.1, mt, 26, bev=0.02), (0, 1.5, -0.02), (0, 0, PI / 2)))
    for s in (-1, 1):
        q += [tube([(s * 0.556, 1.5 + sin(t * 3) * (0.15 - 0.022 * t), -0.02 + cos(t * 3) * (0.15 - 0.022 * t)) for t in [i / 40 * 6 for i in range(41)]], 0.011, mat('mattress2', '#f0c8a0', 0.9), 5, 60), tube([(s * 0.3, 1.5 + cos(a) * 0.187, -0.02 + sin(a) * 0.187) for a in [i / 20 * TAU for i in range(20)]], 0.022, l, 6, closed=True), box(0.07, 0.07, 0.03, g, (s * 0.3, 1.5, 0.17), r=0.01)]
    st = mat('steel', '#cfd6da', 0.25, 0.8); q += [cyl(0.095, 0.095, 0.56, mat('enamel', '#f4efe4', 0.35), 20, (0.62, 0.68, 0.05), bev=0.03), cyl(0.06, 0.075, 0.1, st, 16, (0.62, 1.0, 0.05), bev=0.02)]
    q += [move(o, (-0.6, 0.72, 0.3), (0, 0, 0.25)) for o in (lathe([(0, -0.12), (0.1, -0.12), (0.115, -0.1), (0.115, 0.11), (0.1, 0.115), (0.1, -0.08), (0, -0.08)], mat('enamel', '#f4efe4', 0.35), 22), tube([(cos(a) * 0.117, 0.112, sin(a) * 0.117) for a in [i / 22 * TAU for i in range(22)]], 0.012, mat('rimblue', '#2f5a96', 0.4), 6, closed=True), tube([(0.1, 0.06, 0), (0.19, 0.05, 0), (0.19, -0.06, 0), (0.1, -0.06, 0)], 0.016, mat('rimblue', '#2f5a96', 0.4), 6, 12))]
    for x, y, r_, h, r in ((-0.05, 1.18, 0.075, '#d8483c', 0), (0.12, 1.12, 0.06, '#f0c04c', 0)): q += [move(dye(cyl(r_, r_, 0.02, card(), 20), h), (x, y, 0.385), (PI / 2 - 0.12, 0, 0)), move(dye(cyl(r_ * 0.6, r_ * 0.6, 0.026, card(), 5), '#fff6e4'), (x, y, 0.386), (PI / 2 - 0.12, 0, 0))]
    pl = mat('pole', '#e8b83c', 0.4); A, B_ = V((-0.82, 0.02, 0.34)), V((-0.6, 2.0, -0.1)); d = (B_ - A); q += [tube([tuple(A), tuple(A + d * 0.5), tuple(A + d * 0.86)], 0.021, pl, 8, 4), tube([tuple(A + d * 0.84), tuple(A + d * 0.92), tuple(B_)], lambda t: 0.034 + 0.008 * sin(t * PI), mat('black', '#16161a', 0.35), 9, 8), tube([tuple(B_), tuple(B_ + V((-0.12, -0.12, 0.05))), tuple(B_ + V((-0.06, -0.32, 0.06))), tuple(A + d * 0.93)], 0.012, l, 5, 12)]; o = lathe([(0, 0), (0.07, 0.0), (0.075, 0.012), (0, 0.02)], mat('black', '#16161a', 0.35), 16); o.data.transform(Matrix.Translation(A + d * 0.05) @ V((0, 1, 0)).rotation_difference(d.normalized()).to_matrix().to_4x4()); q.append(o)
    return join(q, 'backpack')


FOLD = 0.2      # 摊开的相册，两边各往前折一点
def album():
    """摊开的手工相册：牛皮纸内页，铜环装订。中心在原点，朝 +z；每页 0.98×1.16，页面在折过的平面 z=0.034 上"""
    cv, pg, ed = mat('cover', '#a8463a', 0.7), mat('page', '#b98e5e', 0.92), mat('pageedge', '#e6d2ac', 0.9); q = []
    for s in (-1, 1):
        P = [cloth(box(1.06, 1.28, 0.045, cv, (s * 0.55, 0, -0.075), r=0.018), '#ffffff', 0.12, 14)] + [box(0.985 - i * 0.004, 1.165 - i * 0.006, 0.014, ed, (s * (0.505 + i * 0.003), 0.002 * i, -0.044 + i * 0.017), r=0) for i in range(3)] + [cloth(box(0.98, 1.16, 0.018, pg, (s * 0.505, 0, 0.018), r=0.004, cuts=3), '#ffffff', 0.12, 20)]
        for t in (-1, 1): P.append(plate([(0, 0), (0.17, 0), (0, 0.17)] if s * t > 0 else [(0, 0), (0, 0.17), (0.17, 0)], 0.062, gild(), r=0.006, pos=(s * 1.085, t * 0.645, -0.075), rot=(0, 0, {(1, 1): PI, (1, -1): PI / 2, (-1, 1): -PI / 2, (-1, -1): 0}[(s, t)])))
        q += [move(o, (0, 0, 0), (0, -s * FOLD, 0)) for o in P]
    q.append(cloth(box(0.12, 1.28, 0.05, cv, (0, 0, -0.085), r=0.02), '#ffffff', 0.12, 14))
    q += [move(tube([(cos(a) * 0.075, 0, sin(a) * 0.06) for a in [i / 16 * TAU for i in range(16)]], 0.013, gild(), 6, closed=True), (0, y, 0.025)) for y in (-0.42, -0.14, 0.14, 0.42)]
    q.append(ribbon([(0.03, 0.5, 0.03), (0.05, 0.0, 0.05), (0.08, -0.55, 0.05), (0.1, -0.74, 0.1), (0.14, -0.9, 0.1)], 0.06, mat('ribbonred', '#c8242a', 0.4), 24, 0.008, side=(1, 0, 0))); return join(q, 'album')
def parkbench():
    """公园长椅：长 2.6，座高 0.62，铸铁的腿。靠背后仰 0.24"""
    q = []; w, ir = wood(), mat('iron', '#2f3338', 0.45, 0.4)
    for i, z in enumerate((-0.24, -0.12, 0.0, 0.12, 0.24)): q.append(grain(box(2.6, 0.05, 0.1, w, (0, 0.62 - 0.012 * abs(i - 2), z), r=0.014), 1, 0))
    for i in range(4): y = 0.2 + i * 0.165; q.append(move(grain(box(2.6, 0.115, 0.045, w, (0, y, 0), r=0.014), 1, 0), (0, 0.62, -0.31), (-0.24, 0, 0)))
    for s in (-1, 1):
        x = s * 1.12; q += [tube([(x, 0.0, 0.34), (x, 0.12, 0.26), (x, 0.34, 0.31), (x, 0.58, 0.27), (x, 0.59, 0.0), (x, 0.58, -0.29), (x, 0.95, -0.4), (x, 1.42, -0.52)], 0.034, ir, 8, 40), tube([(x, 0.58, -0.27), (x, 0.3, -0.33), (x, 0.12, -0.3), (x, 0.0, -0.42)], 0.034, ir, 8, 18), tube([(x, 1.02, -0.43), (x, 1.04, -0.1), (x, 1.0, 0.24), (x, 0.9, 0.32), (x, 0.84, 0.25), (x, 0.88, 0.19), (x, 0.92, 0.23)], 0.03, ir, 8, 34), tube([(x, 0.98, 0.2), (x, 0.8, 0.12), (x, 0.6, 0.2)], 0.022, ir, 7, 10), tube([(x, 0.24, 0.29), (x, 0.3, 0.0), (x, 0.24, -0.32)], 0.022, ir, 7, 14)]
        q += [ball(0.05, ir, (x, 0.02, 0.34), (1, 0.6, 1.2), 10), ball(0.05, ir, (x, 0.02, -0.42), (1, 0.6, 1.2), 10)]
    return join(q, 'parkbench')


LID = 0.3       # 皮箱盖子打开后往后仰的角度
def suitcase():
    """打开的旧皮箱：宽 1.8，箱身高 0.46。盖子绕 (y=0.46, z=-0.58) 往后仰；里衬在盖子平面 z=-0.13 上，照片别在那里"""
    le, dk, ln, g = mat('skin', '#8a4a30', 0.72), mat('skindark', '#5a2c1c', 0.6), mat('lining', '#ead9bb', 0.92), gild(); q = []; W, D, H, t = 1.8, 1.16, 0.46, 0.05; lt = lambda o: cloth(o, '#ffffff', 0.14, 7)
    q += [lt(box(W, t, D, le, (0, t / 2, 0), r=0.02))] + [lt(box(W, H, t, le, (0, H / 2, s * (D / 2 - t / 2)), r=0.02, cuts=2)) for s in (-1, 1)] + [lt(box(t, H, D, le, (s * (W / 2 - t / 2), H / 2, 0), r=0.02)) for s in (-1, 1)] + [box(W - 0.1, 0.02, D - 0.1, ln, (0, 0.12, 0), r=0)]
    q += [box(0.075, H + 0.012, 0.02, dk, (x, H / 2, D / 2 + 0.004), r=0.006) for x in (-0.52, 0.52)] + [box(W + 0.012, 0.035, 0.02, dk, (0, y, D / 2 + 0.002), r=0.006) for y in (0.04, H - 0.03)]
    for x in (-0.52, 0.52): q += [box(0.13, 0.12, 0.035, g, (x, H - 0.07, D / 2 + 0.022), r=0.012), ball(0.022, dk, (x, H - 0.07, D / 2 + 0.045), seg=8)]
    q += [tube([(-0.17, 0.27, D / 2 + 0.01), (-0.16, 0.22, D / 2 + 0.1), (0, 0.2, D / 2 + 0.13), (0.16, 0.22, D / 2 + 0.1), (0.17, 0.27, D / 2 + 0.01)], 0.03, dk, 8, 20)] + [box(0.07, 0.07, 0.03, g, (s * 0.18, 0.28, D / 2 + 0.01), r=0.01) for s in (-1, 1)]
    for sx in (-1, 1): q += [box(0.12, 0.12, 0.14, g, (sx * (W / 2 - 0.045), y, D / 2 - 0.055), r=0.03, seg=3) for y in (0.05,)]
    for x, y, a, h, h2, k in ((-0.24, 0.12, 0.15, '#3f8a9a', '#f6ead0', 0), (0.3, 0.16, -0.2, '#d8903c', '#fff2d8', 1), (0.74, 0.24, 0.3, '#c8483c', '#f8e8c8', 0)):      # 旅行贴纸
        P = [dye(cyl(0.1, 0.1, 0.008, card(), 24, (0, 0, 0), (PI / 2, 0, 0)), h), dye(cyl(0.072, 0.072, 0.012, card(), 24, (0, 0, 0), (PI / 2, 0, 0)), h2), dye(plate([(-0.045, -0.03), (0.045, -0.03), (0.0, 0.045)], 0.016, card(), r=0), h)] if k == 0 else [dye(box(0.24, 0.15, 0.008, card(), r=0), h), dye(box(0.2, 0.11, 0.012, card(), r=0), h2), dye(ball(0.032, card(), seg=10), h)]
        q += [move(o, (x, y, D / 2 + 0.006), (0, 0, a)) for o in P]
    L = [lt(box(W, 1.16, t, le, (0, 0.58, -0.2), r=0.02))] + [lt(box(W, t, 0.2, le, (0, y, -0.1), r=0.015)) for y in (t / 2, 1.16 - t / 2)] + [lt(box(t, 1.16, 0.2, le, (s * (W / 2 - t / 2), 0.58, -0.1), r=0.015)) for s in (-1, 1)] + [tint(box(W - 0.1, 1.06, 0.03, ln, (0, 0.58, -0.155), r=0, cuts=7), lambda c: mixl((1, 1, 1), lin('#c8564a'), 0.0))]
    L += [box(0.045, 1.0, 0.006, mat('stripe', '#c8786a', 0.92), (x, 0.58, -0.138), r=0) for x in (-0.66, -0.4, -0.13, 0.13, 0.4, 0.66)] + [box(W - 0.12, 0.05, 0.012, dk, (0, 0.2, -0.12), r=0.004)] + [box(0.12, 0.12, 0.12, g, (sx * (W / 2 - 0.045), 1.115, -0.17), r=0.03, seg=3) for sx in (-1, 1)]
    q += [move(o, (0, H, -D / 2 + 0.01), (-LID, 0, 0)) for o in L] + [tube([(s * 0.8, 0.44, 0.02), (s * 0.81, 0.62, -0.3), (s * 0.81, 0.98, -0.72)], 0.014, dk, 6, 8) for s in (-1, 1)]
    q += [cloth(puff(0.74, 0.24, 0.7, mat('yarn', '#d8a03c', 0.95), (-0.42, 0.36, 0.02), (0, 0.06, 0)), '#ffffff', 0.18, 16), cloth(puff(0.66, 0.16, 0.6, mat('cloth', '#3f6a8a', 0.95), (-0.4, 0.54, 0.0), (0, -0.05, 0)), '#ffffff', 0.18, 16)]
    q += [move(o, (0.42, 0.4, 0.2), (0, -0.22, 0)) for o in (box(0.6, 0.11, 0.44, mat('booka', '#7a2c34', 0.7), r=0.02), box(0.57, 0.085, 0.425, mat('pageedge', '#e6d2ac', 0.9), (0.02, 0, 0.012), r=0), box(0.52, 0.09, 0.4, mat('bookb', '#4f7a5a', 0.7), (0.02, 0.1, -0.01), (0, 0.16, 0), r=0.02))]
    q += [move(cyl(0.055, 0.055, 0.8, mat('maproll', '#f2e4c4', 0.9), 16), (0.4, 0.5, -0.24), (0, 0.12, PI / 2)), move(tube([(cos(a) * 0.062, 0, sin(a) * 0.062) for a in [i / 14 * TAU for i in range(14)]], 0.014, mat('ribbonred', '#c8242a', 0.4), 6, closed=True), (0.4, 0.5, -0.24), (0, 0.12, PI / 2))]
    return join(q, 'suitcase')


def mailbox():
    """塞满照片的红信箱：木柱上一只拱顶信箱，顶上积雪，柱子扎着松枝和蝴蝶结。箱口中心 (0, 1.72, 0.55)"""
    rd, sn, w = mat('mailred', '#c22e2a', 0.35), mat('snow', '#f4f8ff', 0.9), wood(); q = []; r, B = 0.36, 1.36
    arch = lambda k=1.0, n=18: [(-r * k, 0), (r * k, 0)] + [(cos(a) * r * k, 0.3 + sin(a) * r * k) for a in [i / n * PI for i in range(n + 1)]]
    q += [grain(box(0.19, 1.42, 0.19, w, (0, 0.71, 0), r=0.025)), grain(box(0.16, 0.12, 1.0, w, (0, B - 0.05, 0.02), r=0.02), 1, 2), grain(tube([(0, 0.92, 0.08), (0, B - 0.08, 0.42)], 0.05, w, 7, 3))]
    q += [plate(arch(), 1.12, rd, r=0.03, seg=3, pos=(0, B + 0.02, 0)), plate(arch(0.88), 0.03, mat('slotdark', '#050506', 0.9), r=0, pos=(0, B + 0.05, 0.56)), tube([(x, y + B + 0.02, 0.56) for x, y in arch(0.97)], 0.032, rd, 7, closed=True)]
    q += [move(plate(arch(0.96), 0.035, rd, r=0.012), (0, B + 0.03, 0.58), (1.72, 0, 0)), box(0.12, 0.05, 0.05, gild(), (0, B - 0.08, 1.2), r=0.015)]
    q += [cyl(0.05, 0.05, 0.05, gild(), 14, (r + 0.03, B + 0.3, -0.1), (0, 0, PI / 2)), box(0.03, 0.44, 0.06, gild(), (r + 0.05, B + 0.5, -0.1), r=0.01), box(0.03, 0.17, 0.26, gild(), (r + 0.05, B + 0.64, 0.02), r=0.01)]
    s_ = [(cos(a) * (r + 0.012), 0.3 + sin(a) * (r + 0.012)) for a in [0.42 + i / 14 * (PI - 0.84) for i in range(15)]]; q.append(rough(plate(s_ + [(x * 1.03, y + 0.11 * (1 - (x / 0.36) ** 2) + 0.03) for x, y in s_[::-1]], 1.1, sn, r=0.03, seg=3, pos=(0, B + 0.02, -0.01)), 0.02, 4))
    q += [rough(ball(0.5, sn, (0, 0.0, 0), (1.15, 0.26, 1.0), 26), 0.05, 3), move(ball(0.08, sn, seg=12), (0.02, B + 0.02, -0.48), (0, 0, 0), (1.2, 0.5, 1))]
    for x, y, z, a, h in ((-0.12, B + 0.2, 0.62, 0.25, '#f6ecd6'), (0.16, B + 0.17, 0.6, -0.3, '#dfe8f2')): q += [move(o, (x, y, z), (-0.25, 0.1, a)) for o in (dye(box(0.36, 0.26, 0.012, card(), r=0), h), dye(box(0.05, 0.06, 0.016, card(), (0.13, 0.08, 0), r=0), '#c8483c'))]
    R = random.Random(6); lf = mat('shrubgrass', '#ffffff', 0.7); P = []
    for i in range(170): a = R.random() * TAU; y = 1.0 + R.gauss(0, 0.075); P.append((V((sin(a) * 0.13, y, cos(a) * 0.13)), V((sin(a), R.uniform(-0.7, 0.3), cos(a)))))
    q.append(leaves(P, lf, 0.26, lin('#1f4a2c'), lin('#4f8048'), R)); q += [tint(ball(0.035, mat('berry', '#c8242a', 0.35), (sin(a) * 0.22, 0.99 + 0.05 * sin(a * 3), cos(a) * 0.22), seg=9), lambda c: (1, 1, 1)) for a in (0.7, -0.6, 1.5, -1.6, 2.6)] + [move(o, (0, 0.99, 0.24)) for o in bow(mat('ribbonred', '#c8242a', 0.4), 0.8, 0.42)]
    return join(q, 'mailbox')


def swing():
    """秋千架：两个人字架一根横梁，爬着藤和小花。宽 2.9，梁高 3.1"""
    q = []; w = wood(); R = random.Random(9); lf = mat('shrubgrass', '#ffffff', 0.7); P = []; F = []
    for s in (-1, 1):
        for z in (-1, 1): q.append(grain(tube([(s * 1.36, 0.0, z * 0.72), (s * 1.18, 3.14, z * 0.03)], 0.06, w, 9, 4)))
        q.append(grain(tube([(s * 1.31, 0.8, 0.53), (s * 1.31, 0.8, -0.53)], 0.038, w, 7, 3), 1, 2))
    q.append(grain(tube([(-1.46, 3.1, 0), (1.46, 3.1, 0)], 0.068, w, 10, 3), 1, 0))
    for i in range(330):
        t = R.random(); k = R.random()
        if k < 0.62: x = -1.4 + 2.8 * t; c = V((x, 3.1, 0)); n = V((0, R.gauss(0, 1), R.gauss(0.3, 1))); dens = noise.noise(V((x * 2, 0, 0)))
        else: s = -1 if k < 0.84 else 1; h = 3.05 - (t ** 1.4) * 2.0; c = V((s * (1.18 + (3.14 - h) * 0.057), h, 0.03 + (3.14 - h) * 0.22)); n = V((R.gauss(0, 1), 0, R.gauss(0.4, 1))); dens = noise.noise(V((h * 2, s, 0))) + 0.1 - t * 0.35
        if dens < -0.18: continue
        n.normalize(); P.append((c + n * 0.085, n)); F.append((c + n * 0.13, n)) if R.random() < 0.2 else None
    q.append(leaves(P, lf, 0.21, lin('#3a6a30'), lin('#86ae54'), R)); fl = mat('flowerpetal', '#ffffff', 0.7)
    for p, n in F:
        h = R.choice(('#ffffff', '#ffe4ea', '#ffd0dc')); a0 = R.random() * TAU; s_ = n.orthogonal().normalized(); t_ = n.cross(s_); bm = bmesh.new(); c = bm.verts.new(p)
        for i in range(5): a = a0 + i * TAU / 5; d = s_ * cos(a) + t_ * sin(a); e = s_ * -sin(a) + t_ * cos(a); bm.faces.new((c, bm.verts.new(p + d * 0.05 + e * 0.034 + n * 0.012), bm.verts.new(p + d * 0.085 + n * 0.02), bm.verts.new(p + d * 0.05 - e * 0.034 + n * 0.012)))
        q += [dye(_obj(bm, fl), h), dye(ball(0.017, fl, p + n * 0.012, seg=6), '#f0c040')]
    return join(q, 'swing')
def swingseat():
    """秋千的座板和绳：转轴在原点（挂在梁下），座板在 y=-2.36"""
    rp = mat('rope', '#c8a868', 0.95); q = [grain(box(1.12, 0.07, 0.4, wood(), (0, -2.36, 0), r=0.02), 1, 0)]
    for s in (-1, 1): q += [tint(tube([(s * 0.46, 0, 0), (s * 0.46, -1.2, 0), (s * 0.46, -2.33, 0)], 0.026, rp, 7, 40), lambda c: (lambda k: (k, k, k))(0.82 + 0.2 * sin(c.y * 60 + math.atan2(c.z, c.x))))] + [ball(0.05, rp, (s * 0.46, -2.43, 0), (1, 0.8, 1), 10), tube([(s * 0.46 + cos(a) * 0.012, 0.03 + cos(a) * 0.09, sin(a) * 0.09) for a in [i / 14 * TAU for i in range(14)]], 0.022, rp, 6, closed=True)]
    return join(q, 'swingseat')


def village():
    """壁炉架上的圣诞小村：三座带雪的小瓷房子，窗里亮着灯，几棵瓶刷树。宽约 2.3"""
    q = []; sn, gl = mat('snow', '#f4f8ff', 0.9), mat('glow', '#fff0c8', 0.4, 0, '#ffd890', 1.0); q.append(rough(ball(1.0, sn, (0, 0.0, 0), (1.16, 0.075, 0.27), 36), 0.02, 4))
    def house(x, z, w, h, d, col, rf, ry, ch):
        m = paint(); P = [dye(plate([(-w / 2, 0), (w / 2, 0), (w / 2, h), (0, h + w * 0.52), (-w / 2, h)], d, m, r=0.008), col)]; L = math.hypot(w / 2 + 0.05, (w / 2 + 0.05) * 1.04); a = math.atan2(1.04, 1)
        for s in (-1, 1): P += [move(dye(box(L, 0.03, d + 0.09, m, (0, 0, 0), r=0.006), rf), (s * (w / 4 + 0.02), h + w * 0.26 + 0.005, 0), (0, 0, -s * a)), move(rough(box(L * 0.96, 0.05, d + 0.07, sn, (0, 0.034, 0), r=0.02, seg=3, cuts=2), 0.008, 9), (s * (w / 4 + 0.02), h + w * 0.26 + 0.012, 0), (0, 0, -s * a))]
        f = d / 2; P += [dye(box(w * 0.24, h * 0.62, 0.02, m, (0, h * 0.31 + 0.02, f + 0.004), r=0.004), '#8a2f24'), box(w * 0.2, w * 0.2, 0.016, gl, (0, h + w * 0.14, f + 0.004), r=0)] + [box(w * 0.19, h * 0.34, 0.016, gl, (s * w * 0.31, h * 0.55, f + 0.004), r=0) for s in (-1, 1)]
        P += [dye(box(0.012, h * 0.34, 0.024, m, (s * w * 0.31, h * 0.55, f + 0.006), r=0), '#fdf6e6') for s in (-1, 1)] + [dye(box(w * 0.23, 0.02, 0.035, m, (s * w * 0.31, h * 0.36, f + 0.01), r=0), '#fdf6e6') for s in (-1, 1)]
        if ch: P += [dye(box(0.07, 0.2, 0.07, m, (w * 0.24, h + w * 0.42, -d * 0.12), r=0.006), '#a8553a'), box(0.09, 0.03, 0.09, sn, (w * 0.24, h + w * 0.42 + 0.11, -d * 0.12), r=0.012)]
        return [move(o, (x, 0.03, z), (0, ry, 0)) for o in P]
    q += house(-0.66, 0.0, 0.4, 0.34, 0.32, '#e8c9a0', '#a83c30', 0.15, True) + house(0.02, -0.02, 0.48, 0.46, 0.34, '#d8e2dc', '#3f6a5a', 0.0, True) + house(0.7, 0.0, 0.38, 0.3, 0.3, '#f0b8a0', '#6a3a4a', -0.18, False)
    gr = mat('bottlebrush', '#ffffff', 0.9)
    for x, z, h in ((-0.33, 0.1, 0.42), (0.37, 0.1, 0.36), (-1.0, 0.03, 0.34), (1.02, 0.04, 0.44)):
        n = 7
        for i in range(n): t = i / n; r = 0.115 * (1 - t) + 0.012; q.append(tint(lathe([(0, 0), (r, -0.012), (r * 0.62, 0.05), (0, 0.075)], gr, 14, (x, 0.06 + t * h, z), wob=lambda a, y: 1 + 0.1 * cos(a * 7 + x * 9)), lambda c, r=r, x=x, z=z: mixl(lin('#2f5f40'), lin('#e8f2ee'), (math.hypot(c.x - x, c.z - z) / r - 0.55) * 1.3)))
        q.append(ball(0.024, gild(), (x, 0.1 + h, z), seg=8))
    return join(q, 'village')

def brushtrees():
    """壁炉架两头的瓶刷树：一高两矮，墨绿、奶白、豆沙红，枝尖沾着雪，插在小木桩上。最高 0.8"""
    q = []; gr, wd = mat('bottlebrush', '#ffffff', 0.9), mat('wood', '#8a5a34', 0.6)
    for x, z, h, R, c0, c1 in ((0, -0.04, 0.66, 0.19, '#1f4a38', '#dfeae2'), (-0.26, 0.05, 0.44, 0.15, '#d8ccb4', '#ffffff'), (0.25, 0.07, 0.34, 0.13, '#a02a32', '#f4dcd8')):
        q += [cyl(R * 0.36, R * 0.42, 0.07, wd, 18, (x, 0.035, z), bev=0.008), cyl(0.012, 0.012, 0.1, wd, 8, (x, 0.1, z), bev=0)]; n = 9; a0, a1 = lin(c0), lin(c1)
        for i in range(n):
            t = i / n; r = R * (1 - t) + 0.016; st = h / n
            q.append(tint(lathe([(0, 0), (r * 0.5, -0.01), (r, -0.02), (r * 0.98, 0.0), (r * 0.6, st * 0.75), (0, st * 1.5)], gr, 30, (x, 0.13 + t * h, z), wob=lambda a, y, i=i: 1 + 0.09 * cos(a * 11 + i * 1.7) + 0.05 * cos(a * 5 - i)), lambda c, r=r, x=x, z=z, a0=a0, a1=a1: mixl(a0, a1, max(0, min(1, (math.hypot(c.x - x, c.z - z) / r - 0.72) * 1.35)))))
        q.append(ball(0.026, gild(), (x, 0.15 + h + 0.02, z), seg=10))
    return join(q, 'brushtrees')

def snowglobe():
    """水晶球：胡桃木底座，玻璃里一棵小松树和一座亮灯的小屋。高约 0.86"""
    wd, gd, sn = mat('wood', '#6a3a22', 0.4), gild(), mat('snow', '#f4f8ff', 0.9); m = paint(); gr = mat('bottlebrush', '#ffffff', 0.9)
    q = [lathe([(0, 0), (0.34, 0), (0.36, 0.03), (0.34, 0.06), (0.29, 0.09), (0.27, 0.15), (0.3, 0.2), (0.3, 0.23), (0, 0.23)], wd, 40), lathe([(0.285, 0.105), (0.3, 0.12), (0.285, 0.135)], gd, 40, cap=False), lathe([(0.27, 0.225), (0.31, 0.235), (0.3, 0.262), (0.262, 0.27)], gd, 40, cap=False)]
    q.append(rough(ball(0.27, sn, (0, 0.3, 0), (1, 0.32, 1), 28), 0.012, 6)); a0, a1 = lin('#23543c'), lin('#eef4f0')
    for i in range(6):
        t = i / 6; r = 0.12 * (1 - t) + 0.012; q.append(tint(lathe([(0, 0), (r, -0.014), (r * 0.6, 0.045), (0, 0.075)], gr, 18, (0.07, 0.4 + t * 0.27, -0.03), wob=lambda a, y, i=i: 1 + 0.1 * cos(a * 7 + i)), lambda c, r=r: mixl(a0, a1, max(0, min(1, (math.hypot(c.x - 0.07, c.z + 0.03) / r - 0.7) * 1.3)))))
    q.append(ball(0.02, gd, (0.07, 0.72, -0.03), seg=8)); w, h, d = 0.17, 0.12, 0.13; L = 0.135
    H = [dye(plate([(-w / 2, 0), (w / 2, 0), (w / 2, h), (0, h + 0.085), (-w / 2, h)], d, m, r=0.004), '#b0563a'), box(0.045, 0.05, 0.01, mat('glow', '#fff0c8', 0.4, 0, '#ffd890', 1.0), (0.04, 0.07, d / 2 + 0.002), r=0), dye(box(0.045, 0.08, 0.01, m, (-0.035, 0.045, d / 2 + 0.002), r=0), '#5a2a20')] + [move(box(L, 0.024, d + 0.05, sn, r=0.01, seg=3), (sg * (w / 4 + 0.008), h + 0.05, 0), (0, 0, -sg * math.atan2(0.085, w / 2))) for sg in (-1, 1)]
    q += [move(o, (-0.1, 0.375, 0.07), (0, 0.35, 0)) for o in H]
    q.append(ball(0.31, mat('glassy', '#eaf4ff', 0.05), (0, 0.52, 0), seg=36)); return join(q, 'snowglobe')

def bicycle():
    """春天的单车：奶油色轮胎、弯梁、藤编车筐里插满花。长约 2.6，前轮朝 +x；照片插在花后面，中心约 (0.86, 1.72)"""
    q = []; pt, ch, ty, cr, le, bk = mat('bikepaint', '#8cc8b4', 0.35, 0.05), mat('silver', '#c8ccd2', 0.28, 0.85), mat('tyre', '#e6dcc4', 0.8), mat('cream', '#f3ead6', 0.42), mat('skin', '#8a4a30', 0.72), mat('wicker', '#d0a060', 0.8); R = 0.5
    arc = lambda x, r, a0, a1, n: [(x + cos(a0 + (a1 - a0) * i / n) * r, R + sin(a0 + (a1 - a0) * i / n) * r, 0) for i in range(n + 1)]
    for x in (-0.8, 0.8):
        q += [tube(arc(x, R - 0.03, 0, TAU, 52)[:-1], 0.036, ty, 9, closed=True), tube(arc(x, R - 0.076, 0, TAU, 52)[:-1], 0.017, ch, 6, closed=True), cyl(0.034, 0.034, 0.13, ch, 14, (x, R, 0), (PI / 2, 0, 0), 0.008)] + [cyl(0.05, 0.05, 0.012, ch, 16, (x, R, z), (PI / 2, 0, 0)) for z in (-0.045, 0.045)]
        for i in range(16): a = i / 16 * TAU; b = a + (0.5 if i % 2 else -0.5); q.append(tube([(x + cos(b) * 0.045, R + sin(b) * 0.045, 0.045 * (1 if i % 4 < 2 else -1)), (x + cos(a) * 0.42, R + sin(a) * 0.42, 0)], 0.0075, ch, 5, 2))
    q += [ribbon(arc(0.8, 0.565, 0.35, 3.55, 26), 0.1, pt, 30, 0.012, (0, 0, 1)), ribbon(arc(-0.8, 0.565, -0.35, 2.95, 26), 0.1, pt, 30, 0.012, (0, 0, 1))]
    q += [tube([(0.5, 1.24, 0), (0.565, 0.98, 0)], 0.044, pt, 12, 3), tube([(0.55, 1.03, 0), (0.4, 0.74, 0), (0.16, 0.5, 0), (-0.08, 0.44, 0)], 0.036, pt, 12, 22), tube([(0.52, 1.15, 0), (0.34, 0.86, 0), (0.08, 0.68, 0), (-0.2, 0.76, 0)], 0.028, pt, 12, 22), tube([(-0.08, 0.44, 0), (-0.32, 1.14, 0)], 0.036, pt, 12, 3), tube([(-0.31, 1.1, 0), (-0.37, 1.28, 0)], 0.022, ch, 10, 3), cyl(0.05, 0.05, 0.13, pt, 16, (-0.08, 0.44, 0), (PI / 2, 0, 0), 0.01)]
    for s in (-1, 1): q += [tube([(-0.1, 0.44, s * 0.05), (-0.8, R, s * 0.075)], 0.018, pt, 8, 3), tube([(-0.29, 1.04, s * 0.04), (-0.8, R, s * 0.075)], 0.016, pt, 8, 3), tube([(0.56, 1.0, s * 0.045), (0.62, 0.8, s * 0.07), (0.7, 0.62, s * 0.07), (0.8, R, s * 0.07)], 0.022, pt, 9, 14), tube([(0.8, R, s * 0.08), (1.18, 0.88, s * 0.09)], 0.008, ch, 5, 2)]
    # 车把、铃、车灯
    q += [tube([(0.5, 1.2, 0), (0.46, 1.44, 0)], 0.026, ch, 10, 3), ball(0.036, ch, (0.46, 1.44, 0), seg=12)]
    for s in (-1, 1): q += [tube([(0.46, 1.44, 0), (0.5, 1.47, s * 0.12), (0.46, 1.5, s * 0.27), (0.32, 1.47, s * 0.32), (0.1, 1.42, s * 0.31)], 0.019, ch, 9, 24), tube([(0.24, 1.452, s * 0.32), (0.08, 1.415, s * 0.31)], lambda t: 0.033 + 0.004 * sin(t * PI), le, 12, 6), ball(0.034, le, (0.075, 1.414, s * 0.31), (0.5, 1, 1), 10), tube([(0.44, 1.46, s * 0.27), (0.3, 1.4, s * 0.32), (0.16, 1.37, s * 0.31)], 0.009, ch, 6, 10)]
    q += [lathe([(0, 0.055), (0.035, 0.045), (0.05, 0.015), (0.05, 0), (0, 0)], gild(), 18, (0.44, 1.5, 0.19)), move(lathe([(0.03, -0.09), (0.07, -0.04), (0.085, 0.03), (0.09, 0.04)], ch, 22, cap=False), (0.68, 1.04, 0), (0, 0, -PI / 2 + 0.1)), move(ball(0.08, mat('glow', '#fff0c8', 0.4, 0, '#ffd890', 1.0), seg=16), (0.715, 1.035, 0), (0, 0, 0), (0.35, 1, 1)), tube([(0.55, 1.06, 0), (0.64, 1.04, 0)], 0.016, ch, 7, 3)]
    # 皮坐垫、后架上卷好的野餐毯
    q += [move(ball(0.17, le, seg=22), (-0.42, 1.34, 0), (0, 0, 0.06), (1.12, 0.36, 0.98)), move(ball(0.1, le, seg=16), (-0.23, 1.345, 0), (0, 0, 0), (1.35, 0.42, 0.62))] + [tube([(-0.5 + cos(a) * 0.034, 1.2 + a / TAU * 0.028, s * 0.09 + sin(a) * 0.034) for a in [i / 8 * TAU for i in range(29)]], 0.008, ch, 5, 28) for s in (-1, 1)]
    q += [tube([(-0.36, 1.02, s * 0.1), (-1.22, 1.02, s * 0.1)], 0.013, ch, 7, 3) for s in (-1, 1)] + [tube([(x, 1.02, -0.1), (x, 1.02, 0.1)], 0.011, ch, 6, 2) for x in (-0.52, -0.74, -0.96, -1.2)] + [tube([(-1.12, 1.02, s * 0.1), (-0.8, R, s * 0.09)], 0.011, ch, 6, 2) for s in (-1, 1)]
    A, B, C_ = lin('#e8788a'), lin('#f8eee0'), lin('#c8506a'); ro = move(cyl(0.155, 0.155, 0.62, mat('plaid', '#ffffff', 0.95), 26, bev=0.03), (-0.84, 1.19, 0), (PI / 2, 0, 0)); mod(ro, 'SUBSURF', levels=1, subdivision_type='SIMPLE'); tint(ro, lambda c: (lambda u, v: C_ if u and v else A if u or v else B)(int((c.z + 1) * 9) % 2 == 0, int((math.atan2(c.y - 1.19, c.x + 0.84) + PI) * 1.6) % 2 == 0)); q.append(ro)
    for z in (-0.17, 0.17): q += [tube([(-0.84 + cos(a) * 0.166, 1.19 + sin(a) * 0.166, z) for a in [i / 26 * TAU for i in range(26)]], 0.016, le, 6, closed=True), box(0.04, 0.05, 0.05, gild(), (-0.74, 1.325, z), r=0.008)]
    # 链条罩、脚踏、脚撑
    q += [plate([(-0.08 + cos(a) * 0.15, 0.44 + sin(a) * 0.15) for a in [-PI / 2 + i / 14 * PI for i in range(15)]] + [(-0.8 + cos(a) * 0.075, R + sin(a) * 0.075) for a in [PI / 2 + i / 10 * PI for i in range(11)]], 0.022, cr, r=0.008, pos=(0, 0, 0.085))]
    for s, a in ((1, -0.7), (-1, PI - 0.7)): ex, ey = -0.08 + cos(a) * 0.2, 0.44 + sin(a) * 0.2; q += [tube([(-0.08, 0.44, s * 0.11), (ex, ey, s * 0.125)], 0.017, ch, 7, 2), box(0.17, 0.035, 0.1, mat('black', '#16161a', 0.35), (ex, ey, s * 0.19), r=0.01)]
    q.append(tube([(-0.42, 0.44, -0.08), (-0.36, 0.02, -0.3)], 0.016, ch, 7, 2))
    # 藤筐：四角圆圆的
    sq = lambda a: (abs(cos(a)) ** 4 + abs(sin(a)) ** 4) ** -0.25; bx, by = 0.93, 1.13
    q.append(move(lathe([(0, 0), (0.17, 0), (0.185, 0.03), (0.2, 0.1), (0.215, 0.18), (0.23, 0.26), (0.24, 0.35), (0.215, 0.35), (0.2, 0.22), (0, 0.2)], bk, 96, wob=lambda a, y: sq(a) * (1 + 0.026 * sin(a * 24) * (1 if int(y * 30) % 2 else -1))), (bx, by, 0), (0, 0, 0), (0.92, 1, 1.12)))
    for y, r in ((0.0, 0.185), (0.18, 0.221), (0.355, 0.238)): q.append(move(tube([(cos(a) * r * sq(a), y, sin(a) * r * sq(a)) for a in [i / 56 * TAU for i in range(56)]], 0.022, bk, 7, closed=True), (bx, by, 0), (0, 0, 0), (0.92, 1, 1.12)))
    q += [tube([(0.7, by + 0.3, s * 0.1), (0.6, by + 0.34, s * 0.1), (0.52, 1.46, s * 0.1)], 0.014, le, 6, 8) for s in (-1, 1)]
    # 花：郁金香色的圆花球、小雏菊、叶子
    R_ = random.Random(8); gl = mat('leafg', '#4f8a44', 0.7); beds = {}; cols = ['#f27a9a', '#ffd0dc', '#ffc84a', '#fff4e4', '#e8506a', '#c89ae0']
    for i in range(34):
        e = math.sqrt((i + 0.5) / 34); a = i * 2.39996; x, z = cos(a) * e * 0.25, sin(a) * e * 0.3
        if x < -0.13: continue      # 靠车把这一侧留给照片
        p = V((bx + x, by + 0.36 + math.sqrt(max(0, 1 - e * e * 0.9)) * 0.17 + R_.uniform(-0.03, 0.05), z)); n = V((x * 2.2, 0.5, z * 1.9)).normalized(); c = cols[i % 6]; r = R_.uniform(0.075, 0.115); beds.setdefault(c, []).append((p, n, r, ((7, 1.0, 0.0, 0.3), (6, 0.72, 0.12, 0.65), (4, 0.42, 0.24, 0.95)))); q.append(ico(r * 0.9, gl, p - n * 0.07, 1, (1.2, 0.6, 1.2)))
    for c, l in beds.items(): q.append(bloomy(mat('petal' + c[1:], c, 0.65), l))
    q.append(leaves([(V((bx + cos(a) * 0.24, by + 0.36 + R_.uniform(-0.03, 0.06), sin(a) * 0.29)), V((cos(a), R_.uniform(-0.1, 0.5), sin(a)))) for a in [i / 44 * TAU for i in range(44)] if cos(a) > -0.6], mat('shrubgrass', '#ffffff', 0.7), 0.2, lin('#4a7a3c'), lin('#94bc62'), R_))
    return join(q, 'bicycle')


def oilframe():
    """油画的雕花金框：内口 1.94×1.24，外沿 2.4×1.7，画贴在 z=0.05；顶上一盏黄铜画灯"""
    g, br = mat('gilt', '#c8963c', 0.4, 0.55), mat('brass', '#c89a3c', 0.3, 0.75); W, H = 1.94, 1.24
    q = [moulding(W, H, [(-0.03, 0.0), (-0.03, 0.058), (0.0, 0.08), (0.022, 0.062), (0.05, 0.07), (0.09, 0.125), (0.13, 0.145), (0.165, 0.13), (0.18, 0.096), (0.2, 0.104), (0.226, 0.086), (0.23, 0.0)], g, 24)]
    for s in (-1, 1): q += [ball(0.0165, g, (-W / 2 - 0.036 + (W + 0.072) * i / 40, s * (H / 2 + 0.036), 0.07), seg=6) for i in range(41)] + [ball(0.0165, g, (s * (W / 2 + 0.036), -H / 2 - 0.036 + (H + 0.072) * i / 26, 0.07), seg=6) for i in range(1, 26)]
    for sx in (-1, 1):
        for sy in (-1, 1):
            cx, cy = sx * (W / 2 + 0.13), sy * (H / 2 + 0.13); q += [move(ball(0.075, g, seg=14), (cx, cy, 0.13), (0, 0, 0), (1, 1, 0.5))] + [move(ball(0.05, g, seg=10), (cx + cos(a) * 0.085, cy + sin(a) * 0.085, 0.12), (0, 0, a), (1.1, 0.62, 0.5)) for a in [i / 8 * TAU for i in range(8)]]
            for d in (0, 1):      # 沿着两条边卷出去的叶子
                P = [(0.1, 0.0), (0.2, 0.045), (0.32, 0.03), (0.4, -0.02), (0.37, -0.05), (0.33, -0.03)]; q.append(tube([(cx - sx * a, cy - sy * b * 0.9, 0.142) if d == 0 else (cx - sx * b * 0.9, cy - sy * a, 0.142) for a, b in P], lambda t: 0.026 - 0.014 * t, g, 7, 22)); q += [move(ball(0.04, g, seg=9), (cx - sx * a, cy - sy * b, 0.14) if d == 0 else (cx - sx * b, cy - sy * a, 0.14), (0, 0, r if d == 0 else r + PI / 2), (1.5, 0.55, 0.45)) for a, b, r in ((0.2, 0.06, sx * sy * -0.5), (0.3, 0.05, sx * sy * -0.2))]
    for s in (-1, 1): q += [move(ball(0.055, g, seg=12), (0, s * (H / 2 + 0.14), 0.14), (0, 0, 0), (1.5, 0.9, 0.5))] + [move(ball(0.04, g, seg=9), (d * 0.1, s * (H / 2 + 0.145), 0.135), (0, 0, d * s * 0.4), (1.5, 0.55, 0.45)) for d in (-1, 1)]
    y = H / 2 + 0.3; q += [tube([(s * 0.22, H / 2 + 0.16, 0.06), (s * 0.22, y - 0.02, 0.1), (s * 0.22, y + 0.05, 0.24), (s * 0.22, y, 0.36)], 0.012, br, 7, 16) for s in (-1, 1)] + [cyl(0.055, 0.055, 0.78, br, 18, (0, y - 0.01, 0.37), (0, 0, PI / 2), 0.02), move(cyl(0.036, 0.036, 0.7, mat('glow', '#fff0c8', 0.4, 0, '#ffd890', 1.0), 12), (0, y - 0.036, 0.36), (0, 0, PI / 2))]
    return join(q, 'oilframe')


if __name__ == '__main__':
    reset(); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/snap.glb'; only = [a for a in sys.argv[2:] if not a.startswith('--')]
    tapes = {'snap0': None, 'snap1': ('#f2c94c', '#fae39a', 0.09, -0.02), 'snap2': ('#ef8f86', '#fbc8bf', -0.12, 0.03), 'snap3': ('#7fc3ae', '#c4e6da', 0.05, 0.0), 'snap4': 'pin', 'snap5': 'cord'}
    objs = [snap(k, v) for k, v in tapes.items() if not only or k in only]
    big = [f() for f in (bigcam, kumquat, spinfoot, spinrack, sachetrack, heartsign, moonseat, bunny, aboard, tripodcam, backpack, album, parkbench, suitcase, mailbox, swing, swingseat, village, brushtrees, snowglobe, bicycle, oilframe) if not only or f.__name__ in only]
    if big: bake_ao(big, 0.35, 24, ground=False, k=0.7)
    export(out, objs + big)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath=out.replace('.glb', '.blend'))
