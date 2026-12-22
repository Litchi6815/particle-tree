"""元旦：江边的高楼（八种）、电视塔、摩天轮、斜拉桥塔、香槟和蛋糕。
facade 材质的窗户灯光由网页贴上去。用法：python3 tools/blender/city.py /tmp/city.glb [--save]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj
TAU = math.tau; V = Vector


def F(): return mat('facade', '#5a6684', 0.35, 0.2)
def M(): return mat('metal', '#8f9cba', 0.35, 0.6)
def D(): return mat('roof', '#2c3448', 0.8)
def G(): return mat('trimglow', '#ffdf9e', 0.4, 0, '#ffc870', 1.0)


def loft(fn, ys, seg, m, cap=True):
    """fn(y, k 0~1) -> (x, z)，一层层截面连起来"""
    bm = bmesh.new(); R = [[bm.verts.new((*(lambda p: (p[0], y, p[1]))(fn(y, k / seg)),)) for k in range(seg)] for y in ys]
    for A, B in zip(R, R[1:]):
        for k in range(seg): bm.faces.new((A[k], A[(k + 1) % seg], B[(k + 1) % seg], B[k]))
    if cap: bm.faces.new(R[0]); bm.faces.new(R[-1])
    o = _obj(bm, m); return mod(o, 'EDGE_SPLIT', split_angle=0.6, use_edge_sharp=False)


def sq(w, d, c=0.0):
    """带切角的方形截面"""
    P = [(w - c, d), (-w + c, d), (-w, d - c), (-w, -d + c), (-w + c, -d), (w - c, -d), (w, -d + c), (w, d - c)] if c else [(w, d), (-w, d), (-w, -d), (w, -d)]
    return lambda y, k: P[int(k * len(P) + 0.01) % len(P)]


def block(w, h, d, y, c=0.0, m=None): return loft(sq(w / 2, d / 2, c), [y, y + h], 8 if c else 4, m or F())
def band(w, d, y, h=0.12, c=0.0, m=None, out=0.1): return loft(sq(w / 2 + out, d / 2 + out, c), [y, y + h], 8 if c else 4, m or M())
def fins(w, d, y0, y1, n, m, t=0.09, out=0.12):
    q = []
    for i in range(n):
        x = (i / (n - 1) - 0.5) * w
        for s in (-1, 1): q += [box(t, y1 - y0, out * 2, m, (x, (y0 + y1) / 2, s * d / 2), r=0), box(out * 2, y1 - y0, t, m, (s * w / 2, (y0 + y1) / 2, x * d / w), r=0)]
    return q


def deco():
    q = []; y = 0
    for w, h in ((6.4, 5), (5.4, 7), (4.4, 6), (3.4, 2.6), (2.4, 1.6)): q += [block(w, h, w * 0.9, y, 0.35), band(w, w * 0.9, y + h, 0.16, 0.35)] + fins(w - 0.9, w * 0.9 + 0.05, y, y + h, 5, M()); y += h
    q += [lathe([(0.95, y), (0.85, y + 0.9), (0.5, y + 1.7), (0.22, y + 2.2), (0.1, y + 3.4), (0.04, y + 6)], M(), 12), lathe([(1.0, y + 0.1), (1.02, y + 0.25), (1.0, y + 0.4)], G(), 16)]; return join(q, 'towerA')
def twist():
    def f(y, k): t = y / 27; a = k * TAU; r = (2.9 - 1.35 * t) * (1 + 0.14 * math.cos(3 * a)); n = 0.3 if abs(((k * 36) % 36) - 18) < 1.2 else 0; b = a + t * 2.0; return (math.cos(b) * (r - n), math.sin(b) * (r - n))
    ys = [i * 0.75 for i in range(37)]; q = [loft(f, ys, 36, F())]
    for y in ys[4::4]: q.append(loft(lambda yy, k, y=y: tuple(1.02 * c for c in f(y, k)), [y, y + 0.07], 36, M()))
    q.append(tube([V((f(y, 0.5)[0] * 1.05, y, f(y, 0.5)[1] * 1.05)) for y in ys[::2]], 0.07, G(), 5, 30)); q.append(loft(lambda y, k: tuple(1.0 * c for c in f(27, k)), [27, 28.2], 36, M(), False)); return join(q, 'towerB')
def opener():
    def side(s): return loft(lambda y, k: ((1, 1, -1, -1)[int(k * 4 + .01) % 4] * (2.9 - 0.02 * y), (1, -1, -1, 1)[int(k * 4 + .01) % 4] * (2.5 - 2.0 * (y / 27) ** 1.3)), [i * 1.0 for i in range(23)], 4, F())
    q = [side(0)]; t = lambda y: 2.5 - 2.0 * (y / 27) ** 1.3
    for s in (-1, 1): q.append(box(0.75, 5, 1.5, F(), (s * 2.05, 24.4, 0), r=0)); q.append(box(0.06, 5, 0.06, G(), (s * 1.65, 24.4, 0.76), r=0))
    q += [box(4.85, 0.9, 1.35, M(), (0, 27.2, 0), r=0.05), box(3.3, 0.08, 0.06, G(), (0, 26.72, 0.68), r=0), box(4.9, 0.2, 1.7, M(), (0, 22, 0), r=0)]; return join(q, 'towerC')
def tiers():
    q = []; y = 0; w = 5.6
    for i in range(11): h = 3.2 * 0.84 ** i + 0.5; q += [block(w, h, w, y, w * 0.16), loft(lambda yy, k, y=y, h=h, w=w: tuple((1 + 0.09 * (yy - y - h) / 0.3) * c for c in sq(w / 2, w / 2, w * 0.16)(yy, k)), [y + h, y + h + 0.3], 8, M()), band(w, w, y + h + 0.3, 0.05, w * 0.16, G(), w * 0.04)]; y += h + 0.32; w *= 0.93
    q += fins(3.2, 5.7, 0, 8, 4, M()); q.append(lathe([(0.9, y), (0.3, y + 1.6), (0.1, y + 2.4), (0.03, y + 5)], M(), 8)); return join(q, 'towerD')
def drumt():
    q = [lathe([(2.7, 0), (2.7, 17), (2.55, 17.4)], F(), 32), lathe([(1.9, 17.4), (1.9, 19.6)], F(), 28), lathe([(2.0, 19.6), (2.05, 19.8), (0, 20.0)], D(), 28)]
    for i in range(12): q.append(lathe([(2.72, 1.2 + i * 1.4), (2.84, 1.26 + i * 1.4), (2.84, 1.36 + i * 1.4), (2.72, 1.42 + i * 1.4)], M(), 32))
    q.append(lathe([(2.0, 18.4), (2.02, 18.5), (2.0, 18.6)], G(), 28)); q.append(cyl(0.03, 0.08, 3.5, M(), 6, (0.6, 21.5, 0))); return join(q, 'towerE')
def slab():
    q = [block(6.6, 16, 2.8, 0), block(2.0, 18.5, 3.4, 0), band(6.6, 2.8, 16, 0.5, 0, D(), 0.0)] + [box(0.1, 16.8, 0.24, M(), (-3.2 + i * 0.8, 8.4, s * 1.45), r=0) for i in range(9) for s in (-1, 1)]; q += [box(2.2, 0.14, 0.06, G(), (0, 18.2, 1.74), r=0), box(0.9, 0.8, 0.9, D(), (2, 16.9, 0), r=0), box(0.6, 0.5, 1.2, D(), (-2.1, 16.7, 0), r=0)]; return join(q, 'towerF')
def twin():
    q = []
    for s in (-1, 1):
        y = 0
        for w, h in ((2.9, 13), (2.3, 4), (1.6, 2.4)): q += [move(loft(lambda yy, k, w=w: (math.cos(k * TAU) * w / 2 * (1 + 0.12 * math.cos(8 * k * TAU)), math.sin(k * TAU) * w / 2 * (1 + 0.12 * math.cos(8 * k * TAU))), [y, y + h], 32, F()), (s * 2.2, 0, 0)), move(lathe([(w / 2 * 1.13, y + h), (w / 2 * 1.16, y + h + 0.12), (0, y + h + 0.16)], M(), 24), (s * 2.2, 0, 0))]; y += h
        q.append(lathe([(0.55, y), (0.2, y + 1.6), (0.03, y + 4.2)], M(), 10, (s * 2.2, 0, 0)))
    q += [box(2.6, 0.7, 0.9, F(), (0, 9, 0), r=0), box(2.6, 0.08, 1.0, G(), (0, 9.4, 0), r=0)] + [tube([(0, 8.7, 0), (s * 1.2, 6.4, 0)], 0.07, M(), 6, 3) for s in (-1, 1)]; return join(q, 'towerG')
def flats():
    q = [block(5.2, 9.5, 3.2, 0), block(1.5, 10.6, 3.6, 0), band(5.2, 3.2, 9.5, 0.3, 0, D(), 0.05)]
    for i in range(11):
        for x in (-1.75, 1.75): q.append(box(1.35, 0.1, 0.4, M(), (x, 0.8 + i * 0.82, 1.72), r=0)); q.append(box(1.35, 0.22, 0.03, M(), (x, 0.95 + i * 0.82, 1.9), r=0))
    q += [cyl(0.42, 0.42, 0.8, D(), 12, (1.6, 10.2, 0)), box(1.0, 0.7, 1.0, D(), (-1.6, 10.1, 0.2), r=0)]; return join(q, 'towerH')


def pearl():
    """电视塔：三根斜撑、三根立柱、两颗大球和一串小球、天线"""
    P, S, g = mat('pearl', '#c0508a', 0.3, 0.2), mat('shaft', '#a8b4d8', 0.35, 0.4), G(); q = []
    for i in range(3):
        a = i * TAU / 3 + 0.5; c, s = math.cos(a), math.sin(a); q += [cyl(0.42, 0.42, 27, S, 14, (c * 0.95, 14, s * 0.95)), tube([(c * 5.4, 0, s * 5.4), (c * 3.2, 4.8, s * 3.2), (c * 1.6, 8.6, s * 1.6)], 0.36, S, 10, 8), ball(0.62, P, (c * 5.4, 0.5, s * 5.4), seg=16)]
        for k in range(5): q.append(ball(0.6, P, (c * 0.0, 15.2 + k * 1.75, 0), seg=16)) if i == 0 else None
    for y, r in ((9.6, 3.1), (25.6, 2.3), (31.6, 0.9)):
        q.append(ball(r, P, (0, y, 0), seg=40))
        for k in (-0.24, 0, 0.24): rr = math.sqrt(1 - k * k) * r; q.append(lathe([(rr * 1.0, y + k * r - 0.09), (rr * 1.05, y + k * r), (rr * 1.0, y + k * r + 0.09)], g if k == 0 else S, 40))
        for j in range(16):
            a = j / 16 * TAU; q.append(tube([(math.cos(a) * math.cos(b) * r * 1.006, y + math.sin(b) * r * 1.006, math.sin(a) * math.cos(b) * r * 1.006) for b in [-1.4 + i * 0.28 for i in range(11)]], 0.02 * r ** 0.5, S, 4, 12))
    q += [lathe([(0.6, 27.6), (0.55, 31), (0.34, 32), (0.3, 35), (0.42, 35.2), (0.2, 35.4), (0.16, 39), (0.05, 40), (0.03, 46)], S, 12), lathe([(3.4, 2.2), (3.6, 2.4), (3.6, 2.9), (3.3, 3.1)], S, 36)]; return join(q, 'pearl')


def wheel():
    S, g = mat('shaft'), mat('rimglow', '#cfe4ff', 0.4, 0, '#86b8ff', 1.0); q = []; R = 10
    ring = lambda r, z, t, m, n=72: tube([(math.cos(i / n * TAU) * r, math.sin(i / n * TAU) * r, z) for i in range(n)], t, m, 6, closed=True)
    for z in (-0.65, 0.65): q += [ring(R, z, 0.13, g), ring(R - 0.75, z, 0.07, S)]; q.append(ring(1.1, z, 0.12, S, 28))
    for i in range(36):
        a, b = i / 36 * TAU, (i + 0.5) / 36 * TAU; z = 0.65 if i % 2 else -0.65; q.append(tube([(math.cos(a) * 1.1, math.sin(a) * 1.1, z * 0.6), (math.cos(a) * R, math.sin(a) * R, z)], 0.025, S, 4, 3)); q += [tube([(math.cos(a) * R, math.sin(a) * R, z2), (math.cos(b) * (R - 0.75), math.sin(b) * (R - 0.75), z2), (math.cos(2 * b - a) * R, math.sin(2 * b - a) * R, z2)], 0.03, S, 4, 5) for z2 in (-0.65, 0.65)]
        q.append(tube([(math.cos(a) * R, math.sin(a) * R, -0.65), (math.cos(a) * R, math.sin(a) * R, 0.65)], 0.05, S, 5, 3))
    q.append(cyl(0.5, 0.5, 2.0, S, 20, rot=(math.pi / 2, 0, 0))); out = [join(q, 'wheel')]
    cb, gl = mat('cabin', '#ffffff', 0.35), mat('cabglow', '#fff0cc', 0.4, 0, '#ffd890', 0.9); out.append(join([lathe([(0, -1.15), (0.3, -1.12), (0.5, -0.95), (0.54, -0.72)], cb, 18), lathe([(0.52, -0.72), (0.55, -0.45), (0.5, -0.2)], gl, 18), lathe([(0.54, -0.2), (0.4, -0.02), (0.12, 0.08), (0, 0.1)], cb, 18), tube([(0, 0.08, 0), (0, 0.3, 0)], 0.04, S, 5, 3)] + [tube([(math.cos(a) * 0.545, -0.72, math.sin(a) * 0.545), (math.cos(a) * 0.57, -0.45, math.sin(a) * 0.57), (math.cos(a) * 0.52, -0.19, math.sin(a) * 0.52)], 0.022, cb, 4, 6) for a in [i / 8 * TAU for i in range(8)]], 'cabin'))
    legs = [tube([(s * 4.6, 0, z * 2.2), (s * 2.2, 7, z * 1.4), (0, 13.6, z * 0.95)], lambda t: 0.36 - 0.12 * t, S, 10, 10) for s in (-1, 1) for z in (-1, 1)] + [box(11, 0.7, 5.6, D(), (0, 0.1, 0), r=0.1), box(3, 1.6, 2.4, mat('cabin'), (0, 1.1, 2.0), r=0.12)] + [tube([(-3.0, 4.6, z * 1.7), (3.0, 4.6, z * 1.7)], 0.13, S, 6, 3) for z in (-1, 1)]; out.append(join(legs, 'wheellegs')); return out


def pylon():
    S, g = mat('shaft'), G(); q = []
    for s in (-1, 1): q.append(tube([(0, 0, s * 1.5), (0, 5, s * 2.0), (0, 14, s * 0.5), (0, 21, s * 0.22)], lambda t: 0.62 - 0.25 * t, S, 10, 24))
    q += [box(1.0, 0.7, 3.6, S, (0, 4.4, 0), r=0.1), lathe([(0.55, 20.8), (0.4, 21.6), (0.05, 23)], S, 10), cyl(0.14, 0.14, 0.3, g, 8, (0, 23, 0))]; return join(q, 'pylon')


def party():
    """天台上的香槟桶、酒杯、蛋糕"""
    si, bt, foil, lab, ice, gl, wn = mat('silver', '#d4d9e2', 0.22, 0.9), mat('bottle', '#1c3a26', 0.12), mat('foil', '#e0b45a', 0.3, 0.7), mat('label', '#f4ead2', 0.7), mat('ice', '#e4f2ff', 0.1), mat('glassy', '#ffffff', 0.05), mat('wine', '#f2cc6a', 0.15, 0, '#b87a20', 0.35); out = []; R = random.Random(3)
    q = [lathe([(0.0, 0), (0.24, 0), (0.25, 0.02), (0.3, 0.42), (0.32, 0.46), (0.34, 0.47), (0.33, 0.49), (0.3, 0.47), (0.285, 0.42), (0.25, 0.1), (0, 0.08)], si, 40)] + [tube([(s * 0.3, 0.38, -0.06), (s * 0.38, 0.4, 0), (s * 0.3, 0.38, 0.06)], 0.016, si, 8, 12) for s in (-1, 1)] + [box(0.1, 0.1, 0.1, ice, (R.gauss(0, 0.13), 0.43 + R.random() * 0.05, R.gauss(0, 0.13)), (R.random() * 3, R.random() * 3, 0), 0.02) for _ in range(14)]
    b = [lathe([(0, 0), (0.1, 0), (0.115, 0.02), (0.115, 0.34), (0.1, 0.44), (0.05, 0.56), (0.042, 0.6)], bt, 26), lathe([(0.044, 0.58), (0.045, 0.72), (0.05, 0.74), (0.05, 0.79), (0.03, 0.83), (0, 0.84)], foil, 22), lathe([(0.117, 0.12), (0.118, 0.13), (0.118, 0.28), (0.117, 0.29)], lab, 26)]
    for o in b: move(o, (0.05, 0.12, 0), (0.1, 0, -0.32))
    out.append(join(q + b, 'champagne')); out.append(join([lathe([(0, 0), (0.12, 0.0), (0.125, 0.008), (0.03, 0.025), (0.013, 0.05), (0.012, 0.3), (0.03, 0.34), (0.062, 0.42), (0.072, 0.56), (0.064, 0.74), (0.061, 0.74), (0.068, 0.56), (0.058, 0.43), (0.02, 0.36)], gl, 24), lathe([(0.0, 0.365), (0.03, 0.375), (0.056, 0.43), (0.066, 0.56), (0.065, 0.62), (0, 0.62)], wn, 20)], 'flute'))
    cr, ck, be, gp = mat('cream', '#fff6ea', 0.55), mat('sponge', '#f3d2c6', 0.6), mat('berry', '#c4202c', 0.25), mat('leafg', '#4f8a3c', 0.5); q = [lathe([(0, 0), (0.56, 0), (0.6, 0.02), (0.6, 0.04), (0, 0.05)], si, 48)]; y = 0.05
    for r, h, n in ((0.46, 0.26, 22), (0.32, 0.22, 16), (0.19, 0.18, 10)):
        q += [lathe([(0, y), (r, y), (r, y + h - 0.03), (r - 0.03, y + h), (0, y + h)], cr if n != 16 else ck, 48)]
        for i in range(n): a = i / n * TAU; q.append(lathe([(0.034, 0), (0.038, 0.012), (0.026, 0.03), (0.02, 0.036), (0, 0.06)], cr, 10, (math.cos(a) * (r - 0.035), y + h, math.sin(a) * (r - 0.035)), wob=lambda a2, yy: 1 + 0.18 * math.cos(5 * a2))); q.append(ball(0.026, cr, (math.cos(a) * r, y + 0.012, math.sin(a) * r), seg=8))
        for i in range(n // 2): a = (i + 0.25) / (n // 2) * TAU; a2 = (i + 1.25) / (n // 2) * TAU; q.append(tube([(math.cos(a + (a2 - a) * t) * (r + 0.008), y + h * 0.8 - 0.06 * math.sin(math.pi * t), math.sin(a + (a2 - a) * t) * (r + 0.008)) for t in (0, 0.25, 0.5, 0.75, 1)], 0.011, foil if n != 16 else cr, 5, 8))
        y += h
    for i in range(9): a = i * 2.4; rr = 0.0 if i == 0 else 0.1; q += [ball(0.045, be, (math.cos(a) * rr, y + 0.03 + (0.04 if i == 0 else 0), math.sin(a) * rr), (1, 1.15, 1), 12)]
    for i in range(7): a = i * 0.9; q.append(ball(0.04, be, (math.cos(a) * 0.39, 0.335, math.sin(a) * 0.39), (1, 1.1, 1), 10))
    out.append(join(q, 'cake')); return out


if __name__ == '__main__':
    reset(); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/city.glb'; objs = [deco(), twist(), opener(), tiers(), drumt(), slab(), twin(), flats(), pearl(), *wheel(), pylon()]
    p = party(); [bake_ao([o], 0.15, 32, k=0.7) for o in p]; objs += p; export(out, objs)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath='/tmp/city.blend')
