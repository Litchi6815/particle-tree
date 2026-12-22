"""中式建筑：厅堂（三间、五间）、亭子、宝塔、徽派民居、石拱桥、灯笼。
瓦垄、滴水、斗拱、花格窗都是真的形体；窗纸（paper）、灯笼纱（silk）由网页打光。
用法：python3 tools/blender/cn.py /tmp/cn.glb [--save]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj
TAU = math.tau; V = Vector
mixl = lambda a, b, k: tuple(a[i] + (b[i] - a[i]) * max(0, min(1, k)) for i in range(3))
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(max(0, min(1, (x - a) / (b - a))))
tile = lambda: mat('tile', '#3a4248', 0.7)
ridge = lambda: mat('ridge', '#2b3238', 0.65)
red = lambda: mat('lacquer', '#96281e', 0.42)
stone = lambda: mat('stone', '#a29c94', 0.95)
gold = lambda: mat('gild', '#d9a946', 0.35, 0.6)
paper = lambda: mat('paper', '#ffd69a', 0.8, 0, '#ffb060', 0.8)
dark = lambda: mat('dark', '#4a1c15', 0.7)
snowm = lambda: mat('snow', '#eef4fb', 0.95)


class Strips:
    """把很多小面攒成一个网格"""
    def __init__(self, m): self.bm = bmesh.new(); self.m = m
    def face(self, *p): self.bm.faces.new([self.bm.verts.new(q) for q in p])
    def tube(self, P, r, up=V((0, 1, 0)), side=None, seg=4, a0=-0.12, a1=1.12, cap=True):
        """筒瓦：沿 P 的半圆管"""
        rows = []
        for i, p in enumerate(P):
            d = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); s = side or d.cross(up).normalized(); n = s.cross(d).normalized(); n = n if n.y > 0 else -n
            rows.append([self.bm.verts.new(p + s * math.cos(math.pi * (a0 + (a1 - a0) * k / seg)) * r + n * math.sin(math.pi * (a0 + (a1 - a0) * k / seg)) * r) for k in range(seg + 1)])
        for A, B in zip(rows, rows[1:]):
            for k in range(seg): self.bm.faces.new((A[k], A[k + 1], B[k + 1], B[k]))
        if cap: self.bm.faces.new(rows[-1])
    def sheet(self, G):
        g = [[self.bm.verts.new(p) for p in r] for r in G]
        for A, B in zip(g, g[1:]):
            for k in range(len(A) - 1):
                if (A[k].co - B[k + 1].co).length > 1e-4: self.bm.faces.new((A[k], A[k + 1], B[k + 1], B[k]))
    def obj(self): bmesh.ops.remove_doubles(self.bm, verts=self.bm.verts, dist=1e-4); self.bm.faces.ensure_lookup_table(); return _obj(self.bm, self.m)


def tint_tiles(o, a='#d2d8dc', b='#ffffff'):
    A, B = lin(a), lin(b); return tint(o, lambda c: mixl(A, B, 0.5 + 0.8 * noise.noise(c * 1.7)))


def chiwen(p, s, m, k=1.0):
    """正脊两头的吻兽"""
    o = plate([(-0.3, 0), (0.22, 0), (0.3, 0.3), (0.2, 0.52), (0.34, 0.78), (0.1, 1.0), (-0.12, 0.92), (0.02, 0.72), (-0.1, 0.6), (-0.3, 0.5), (-0.22, 0.32), (-0.38, 0.18)], 0.2, m, 0.04, 2); return move(o, p, (0, 0 if s > 0 else math.pi, 0), k)


def hall_roof(w, d, h, lift=0.75, rib=0.34, snow=0.0, skirt=0.44):
    """歇山顶：前后两坡，两头带一圈披檐，四角起翘"""
    a, b = w / 2, d / 2; g = a - skirt * b; prof = lambda t: h * max(0, t) ** 1.32
    def Y(x, z):
        tz, tx = 1 - abs(z) / b, (a - abs(x)) / b; y = min(prof(tz), prof(tx)) if abs(x) > g + 1e-3 else prof(tz); e = max(abs(z) / b, 0); f = max(0, 1 - (a - abs(x)) / (b * 1.5)); return y + lift * (f ** 3) * max(0, 1 - tz * 1.6) ** 2 + lift * max(0, 1 - tx * 1.6) ** 2 * max(0, 1 - tz * 0.8) ** 3 * 0.0
    q = []; T = Strips(tile()); S = Strips(tile()); nz = 9
    for sg in (1, -1):
        n = round(w / rib)
        for i in range(n + 1):
            x = -a + i * w / n; t1 = (a - abs(x)) / b if abs(x) > g else 1; P = [V((x, Y(x, sg * b * (1 - t1 * (1 - k / nz))) + 0.03, sg * b * (1 - t1 * (1 - k / nz)) * (1 + 0.0))) for k in range(nz + 1)]
            if t1 > 0.03: T.tube(P, 0.075, side=V((1, 0, 0)))
            if t1 > 0.03 and i < n: xm = x + w / n / 2; e = V((xm, Y(xm, sg * b), sg * b)); S.face(e + V((-0.12, 0.02, 0.015 * sg)), e + V((0.12, 0.02, 0.015 * sg)), e + V((0.07, -0.13, 0.03 * sg)), e + V((0, -0.17, 0.035 * sg)), e + V((-0.07, -0.13, 0.03 * sg)))
        xs = [-a + k * w / 48 for k in range(49)]; S.sheet([[V((x, Y(x, sg * b * (1 - (min(1, (a - abs(x)) / b) if abs(x) > g else 1) * (1 - k / nz))), sg * b * (1 - (min(1, (a - abs(x)) / b) if abs(x) > g else 1) * (1 - k / nz)))) for x in xs] for k in range(nz + 1)])
        m = round(d / rib)
        for i in range(m + 1):
            z = -b + i * d / m; t0 = min(skirt, 1 - abs(z) / b); P = [V((sg * (a - b * t0 * (1 - k / 5)), min(prof(t0 * (1 - k / 5)), prof(1 - abs(z) / b)) + 0.03 + lift * (abs(z) / b) ** 6 * (k / 5) ** 2 * 1.0 * (1 if abs(z) < b else 1), z)) for k in range(6)]
            if t0 > 0.03: T.tube(P, 0.075, side=V((0, 0, 1)))
        zs = [-b + k * d / 24 for k in range(25)]; S.sheet([[V((sg * (a - b * min(skirt, 1 - abs(z) / b) * (1 - k / 5)), prof(min(skirt, 1 - abs(z) / b) * (1 - k / 5)) + lift * (abs(z) / b) ** 6 * (k / 5) ** 2, z)) for z in zs] for k in range(6)])
        # 山花：两头的三角墙，博风板
        tz = [1 - k / 10 * (1 - skirt) for k in range(11)]; pts = [(b * (1 - t), prof(t)) for t in tz]; poly = [(-z, y) for z, y in pts[::-1]] + [(z, y) for z, y in pts[1:]]; o = plate(poly, 0.08, dark(), 0); o.data.transform(Matrix.Translation((sg * (g - 0.25), 0, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'Y')); q.append(o)
        for s2 in (-1, 1): q.append(tube([V((sg * (g - 0.02), y + 0.04, s2 * z)) for z, y in pts], 0.09, ridge(), 6, 14)); q.append(tube([V((sg * (g - 0.18), y - 0.16, s2 * z)) for z, y in pts], 0.07, red(), 4, 12, flat=0.5))
        q.append(ball(0.16, gold(), (sg * (g - 0.16), h - 0.55, 0), (0.4, 1.3, 1), 10))
        for s2 in (-1, 1):      # 戗脊，端头坐小兽
            P = [V((sg * (a - b * skirt * (1 - k / 7)), prof(skirt * (1 - k / 7)) + 0.1 + lift * (max(0, k / 7)) ** 3 * 1.05, s2 * b * (1 - skirt * (1 - k / 7)))) for k in range(8)]; P.append(P[-1] + (P[-1] - P[-2]) * 0.35 + V((0, 0.12, 0))); q.append(tube(P, lambda t: 0.1 - 0.03 * t, ridge(), 7, 16))
            for k in (4.2, 5.2, 6.2): i = int(k); p = P[i].lerp(P[i + 1], k - i); q += [ball(0.085, ridge(), p + V((0, 0.17, 0)), (1, 1.2, 1), 8), ball(0.06, ridge(), p + V((sg * 0.05, 0.3, s2 * 0.05)), seg=7)]
    st = tint_tiles(S.obj(), '#8d959a', '#c4cacd'); q += [tint_tiles(T.obj()), st]
    q += [box(g * 2, 0.34, 0.2, ridge(), (0, h + 0.16, 0), r=0.04), tube([(-g, h + 0.36, 0), (0, h + 0.36, 0), (g, h + 0.36, 0)], 0.1, ridge(), 8, 6), chiwen((g, h + 0.05, 0), 1, ridge()), chiwen((-g, h + 0.05, 0), -1, ridge()), lathe([(0.0, 0), (0.17, 0.02), (0.1, 0.14), (0.2, 0.3), (0.08, 0.46), (0, 0.62)], gold(), 14, (0, h + 0.4, 0))]
    if snow:
        sn = Strips(snowm()); R = 5.1
        for sg in (1, -1):
            nx, nk = round(w / 0.15), 34; G = [[V((-a * 0.985 + i / nx * w * 0.985, 0, sg * b * (0.02 + 0.96 * k / nk))) for i in range(nx + 1)] for k in range(nk + 1)]
            th = lambda p: noise.noise(V((p.x * 0.55 + R, p.z * 0.8, sg * 3))) + 0.35 * noise.noise(V((p.x * 1.9, p.z * 2.2, 7))) + 1.35 - 0.12 * abs(p.z) / b
            for r_ in G:
                for p in r_: e = th(p); p.y = Y(p.x, p.z) + 0.03 + 0.2 * min(1, max(0, e - 0.35) * 1.3) ** 0.6
            g2 = [[sn.bm.verts.new(p) for p in r_] for r_ in G]
            for A, B in zip(g2, g2[1:]):
                for i in range(nx):
                    c = (A[i].co + B[i + 1].co) / 2
                    if th(c) > -0.02 and 1 - abs(c.z) / b < (a - abs(c.x)) / b + 0.02 or (abs(c.x) < g and th(c) > -0.02): sn.bm.faces.new((A[i], A[i + 1], B[i + 1], B[i]))
        bmesh.ops.delete(sn.bm, geom=[v for v in sn.bm.verts if not v.link_faces], context='VERTS'); q += [slim(sn.obj(), 0.3), tube([(-g + 0.2, h + 0.44, 0), (0, h + 0.45, 0), (g - 0.2, h + 0.44, 0)], lambda t: 0.1 + 0.02 * math.sin(t * 40), snowm(), 7, 30, flat=1.3)]
    return q, Y


def dougong(p, k=1.0, ry=0.0):
    a, b, g_ = mat('greenp', '#2f7468', 0.6), mat('bluep', '#2d5686', 0.6), gold(); q = [box(0.2, 0.12, 0.2, a, (0, 0.06, 0), r=0.015), box(0.5, 0.1, 0.1, b, (0, 0.17, 0), r=0.015), box(0.1, 0.1, 0.5, b, (0, 0.17, 0.05), r=0.015), box(0.78, 0.1, 0.1, a, (0, 0.33, 0.02), r=0.015), box(0.1, 0.1, 0.8, a, (0, 0.33, 0.1), r=0.015), box(0.12, 0.05, 0.05, g_, (0, 0.33, 0.51), r=0)] + [box(0.13, 0.08, 0.13, b if i % 2 else a, (x, y, z), r=0) for i, (x, y, z) in enumerate([(-0.2, 0.25, 0), (0.2, 0.25, 0), (0, 0.25, 0.25), (-0.33, 0.42, 0.02), (0.33, 0.42, 0.02), (0, 0.42, 0.42)])]
    return [move(o, p, (0, ry, 0), k) for o in q]


def lattice(w, h, kind=0, t=0.032):
    """一扇槅扇：上面花格透光，下面是雕花裙板。原点在左下角"""
    q = []; hs = h * 0.36; m = red(); q += [box(0.07, h, 0.08, m, (x, h / 2, 0), r=0.01, seg=1) for x in (0.035, w - 0.035)] + [box(w, 0.08, 0.08, m, (w / 2, y, 0), r=0.01, seg=1) for y in (0.04, hs, h - 0.04)]
    q += [box(w - 0.1, hs - 0.06, 0.03, m, (w / 2, hs / 2, -0.02), r=0), box(w - 0.26, hs - 0.3, 0.03, mat('lacq2', '#7a1f17', 0.5), (w / 2, hs / 2, 0.005), r=0.012, seg=1), lathe([(0.0, 0.0), (0.05, 0.004), (0.085, 0.02), (0.1, 0.0)], gold(), 14, (w / 2, hs / 2, 0.022), (math.pi / 2, 0, 0)), box(w - 0.1, h - hs - 0.1, 0.012, paper(), (w / 2, (h + hs) / 2, -0.03), r=0)]
    W, H = w - 0.14, h - hs - 0.12; x0, y0 = 0.07, hs + 0.04; B = lambda x1, y1, x2, y2: q.append(box(math.hypot(x2 - x1, y2 - y1), t, t, m, ((x1 + x2) / 2, (y1 + y2) / 2, 0), (0, 0, math.atan2(y2 - y1, x2 - x1)), r=0))
    if kind == 0:      # 斜方格
        n = 4; s = W / n
        for i in range(-int(H / s) - 1, n + 1):
            for sg in (1, -1):
                xa, ya, xb, yb = i * s, 0.0, i * s + H, H
                if xa < 0: ya -= xa; xa = 0
                if xb > W: yb -= xb - W; xb = W
                if yb - ya > 0.03: B(x0 + (xa if sg > 0 else W - xa), y0 + ya, x0 + (xb if sg > 0 else W - xb), y0 + yb)
    else:              # 步步锦
        for i in range(1, 4): B(x0 + W * i / 4, y0, x0 + W * i / 4, y0 + H)
        for i in range(1, 7): B(x0 + (W / 4 if i % 2 else 0), y0 + H * i / 7, x0 + (W * 3 / 4 if i % 2 else W), y0 + H * i / 7)
    return q


def painted(L, h, d, m, pos, ry=0):
    """彩画额枋：青绿底，金线框"""
    a, b, g_ = mat('greenp', '#2f7468', 0.6), mat('bluep', '#2d5686', 0.6), gold(); n = max(1, round(L / 1.5)); q = [box(L, h, d, a, r=0)]
    for i in range(n):
        x = (i + 0.5) / n * L - L / 2; w = L / n; c, e = w * 0.36, h * 0.34; q.append(plate([(x - c, 0), (x - c + e, -e), (x + c - e, -e), (x + c, 0), (x + c - e, e), (x - c + e, e)], d + 0.02, b, 0)); q.append(tube([(x + math.cos(k / 6 * TAU) * (c if k % 3 == 0 else c - e), [0, e, e, 0, -e, -e][k], d / 2 + 0.012) for k in range(6)], 0.012, g_, 4, closed=True)); q.append(ball(h * 0.16, g_, (x, 0, d / 2 + 0.005), (1, 1, 0.3), 10))
    return [move(o, pos, (0, ry, 0)) for o in q]


def hall(name, w, d, wh, rh, bays, base=0.6, snow=1.0, coarse=False):
    """coarse：每间都用大格子的步步锦。放在远处的殿用这个，细斜格在远处会闪"""
    q = []; P = 1.3; bw = w / bays; R = random.Random(2)
    q += [box(w + 1.4, base - 0.05, d + 1.6, stone(), (0, (base - 0.05) / 2, -d / 2), r=0.03), box(w + 1.55, 0.1, d + 1.75, stone(), (0, base - 0.05, -d / 2), r=0.03)] + [box(3.4, base / 3, 0.4 * (3 - i), stone(), (0, base * (i + 0.5) / 3 - 0.02, 0.8 + 0.2 * (3 - i)), r=0.02) for i in range(3)] + [box(0.3, 0.16, 1.5, stone(), (s * 1.85, base * 0.55, 1.35), (0.42, 0, 0), r=0.02) for s in (-1, 1)]
    for i in range(bays + 1): x = -w / 2 + i * bw; q += [cyl(0.2, 0.225, wh - 0.1, red(), 20, (x, base + wh / 2 + 0.05, 0)), lathe([(0, 0), (0.36, 0), (0.38, 0.05), (0.3, 0.12), (0.34, 0.17), (0.25, 0.22), (0, 0.22)], stone(), 20, (x, base, 0)), cyl(0.19, 0.2, wh, red(), 12, (x, base + wh / 2, -P))]
    fh = wh - 0.95
    for i in range(bays):
        for j in range(4): q += [move(o, (-w / 2 + (i + j / 4) * bw + (0.18 if j == 0 else 0.06 * (1.5 - j)), base + 0.12, -P)) for o in lattice(bw / 4 - 0.06, fh, 1 if coarse or bays // 2 == i else 0)]
        x = -w / 2 + (i + 0.5) * bw; q += [box(bw, 0.12, 0.2, red(), (x, base + 0.06, -P), r=0.01), box(bw, wh - fh - 0.12, 0.1, red(), (x, base + (wh + fh + 0.12) / 2, -P), r=0)]; q += [box(0.05, wh - fh - 0.3, 0.13, gold(), (x + (k - 1) * bw * 0.32, base + (wh + fh + 0.1) / 2, -P), r=0) for k in range(3)]
        # 雀替、挂落
        for s in (-1, 1): o = plate([(0, 0), (0.62, 0), (0.5, -0.1), (0.34, -0.12), (0.22, -0.26), (0.08, -0.3), (0.04, -0.46), (0, -0.48)], 0.08, mat('greenp', '#2f7468', 0.6), 0.012, 1); q.append(move(o, (x - s * (bw / 2 - 0.19), base + wh - 0.5, 0), (0, 0 if s > 0 else math.pi, 0)))
    q += painted(w + 0.3, 0.46, 0.24, None, (0, base + wh - 0.27, 0)); q += [box(w + 0.5, 0.1, 0.46, red(), (0, base + wh + 0.02, 0), r=0.01), box(w + 1.2, 0.12, 0.16, red(), (0, base + wh + 0.56, 0.3), r=0.01)]
    for i in range(bays * 3 + 1): q += dougong((-w / 2 + i * bw / 3, base + wh + 0.07, 0), 0.92 if i % 3 == 0 else 0.78)
    q += [box(w, wh, 0.1, dark(), (0, base + wh / 2, -d + 0.1), r=0)] + [box(0.3, wh, d - P, stone(), (s * w / 2, base + wh / 2, -P - (d - P) / 2), r=0.02) for s in (-1, 1)]
    ey = base + wh + 0.42; W, D_ = w + 2.6, d + 2.6; rf, Y = hall_roof(W, D_, rh, snow=snow); q += [move(o, (0, ey, -d / 2)) for o in rf]
    for i in range(round(W / 0.3)): x = -W / 2 + 0.15 + i * 0.3; y = Y(x, D_ / 2); q += [box(0.09, 0.09, 1.3, red(), (x, ey + y + 0.08, 0.72), (0.24, 0, 0), r=0), box(0.085, 0.085, 0.02, gold(), (x, ey + y - 0.08, 1.36), (0.24, 0, 0), r=0)]
    if snow:
        for s in (-1, 1): o = ball(1, snowm(), (s * (w / 2 + 0.2), base + 0.02, 0.5), (0.7, 0.14, 0.4), 14); q.append(o)
    sn = [o for o in q if o.data.materials[0].name == 'snow']; return [join([o for o in q if o not in sn], name)] + ([join(sn, name + '_snow')] if sn else [])


def spire(n, R, h, lift, rib, ribs=True, tip=True, k0=1.45, big=1.0):
    """攒尖顶：n 个坡，坡面凹曲，翼角高高翘起"""
    ap = R * math.cos(math.pi / n); tn = math.tan(math.pi / n); Y = lambda t, c: h * (1 - t) ** k0 + lift * c ** 5 * t * t; T, S = Strips(tile()), Strips(tile()); q = []
    for f in range(n):
        a = (f + 0.5) * TAU / n; o, s = V((math.cos(a), 0, math.sin(a))), V((-math.sin(a), 0, math.cos(a))); pt = lambda t, u: o * ap * t * (1 + 0.05 * abs(u) ** 4 * t) + s * ap * t * tn * u * (1 + 0.05 * abs(u) ** 4 * t) + V((0, Y(t, abs(u)), 0)); N = 10
        S.sheet([[pt(k / N, u / 6) for u in range(-6, 7)] for k in range(N + 1)]); W = ap * tn
        if ribs:
            m = max(2, round(W / rib))
            for i in range(-m, m + 1):
                x = i / m * W * 0.985; t0 = abs(x) / W; P = []
                for k in range(8): t = max(0.03, t0) + (1 - max(0.03, t0)) * k / 7; P.append(pt(t, max(-1, min(1, x / (W * t)))) + V((0, 0.025 * big, 0)))
                if t0 < 0.96: T.tube(P, 0.07 * big, side=s, seg=3 if big < 1 else 4)
                if i < m: u = (i + 0.5) / m; e = pt(1, u); S.face(e - s * 0.11 * big + V((0, 0.02, 0)), e + s * 0.11 * big + V((0, 0.02, 0)), e + s * 0.06 * big - V((0, 0.12 * big, 0)), e - V((0, 0.16 * big, 0)), e - s * 0.06 * big - V((0, 0.12 * big, 0)))
        P = [pt(0.05 + 0.95 * k / 8, 1) + V((0, 0.08 * big, 0)) for k in range(9)]; d = (P[-1] - P[-2]).normalized(); P += [P[-1] + d * 0.18 * big * R / 3 + V((0, 0.12 * R / 3, 0)), P[-1] + d * 0.3 * big * R / 3 + V((0, 0.34 * R / 3, 0))]; q.append(tube(P, lambda t: (0.1 - 0.05 * t) * big, ridge(), 6, 18))
    if ribs: q.append(tint_tiles(T.obj()))
    q.append(tint_tiles(S.obj(), '#8d959a' if ribs else '#c4cacd', '#c4cacd' if ribs else '#ffffff'))
    if tip: k = R / 3.4; q.append(lathe([(0.26 * k, -0.08), (0.3 * k, 0.06), (0.16 * k, 0.16), (0.22 * k, 0.3), (0.3 * k, 0.5), (0.2 * k, 0.72), (0.09 * k, 0.86), (0.1 * k, 0.94), (0.05 * k, 1.05), (0, 1.35)], gold(), 18, (0, h, 0)))
    return q, Y


def pavilion():
    """六角亭：R=2.5、柱高 3.3、台基 0.5"""
    n, R, H, B = 6, 2.5, 3.3, 0.5; q = []; ang = lambda i: i * TAU / n
    for r1, r2, y0, y1 in ((R * 1.3, R * 1.27, 0, B * 0.8), (R * 1.33, R * 1.33, B * 0.8, B)): o = lathe([(0, y0), (r1, y0), (r2, y1), (0, y1)], stone(), n); q.append(o)
    q += [box(1.7, B * 0.33, 0.34 * (3 - k), stone(), (0, B * (k + 0.5) / 3 - 0.015, R * 1.13 + 0.17 * (3 - k)), r=0.02) for k in range(3)]
    for i in range(n):
        p, p2 = V((math.cos(ang(i)), 0, math.sin(ang(i)))) * R, V((math.cos(ang(i + 1)), 0, math.sin(ang(i + 1)))) * R; m = (p + p2) / 2; L = (p2 - p).length; ry = -math.atan2(p2.z - p.z, p2.x - p.x); up = lambda y: m + V((0, B + y, 0))
        q += [cyl(0.125, 0.14, H, red(), 18, p + V((0, B + H / 2, 0))), lathe([(0, 0), (0.24, 0), (0.25, 0.04), (0.19, 0.1), (0.22, 0.14), (0.16, 0.18), (0, 0.18)], stone(), 18, p + V((0, B, 0)))]
        q += painted(L, 0.26, 0.13, None, up(H - 0.2), ry); q += [box(L - 0.2, 0.05, 0.05, red(), up(H - 0.42), (0, ry, 0), r=0), box(L - 0.2, 0.05, 0.05, red(), up(H - 0.72), (0, ry, 0), r=0)]
        for k in range(9): u = (k - 4) / 9 * L; dv = (p2 - p).normalized(); q.append(box(0.035, 0.28, 0.035, red(), up(H - 0.57) + dv * u, (0, ry, 0), r=0)); (k % 2 == 0 and k < 8) and q.append(box(L / 9, 0.03, 0.03, red(), up(H - 0.57) + dv * (u + L / 18), (0, ry, 0), r=0))
        if i != 1:      # 坐凳、美人靠
            out = m.normalized(); q.append(box(L - 0.2, 0.08, 0.42, red(), up(0.56), (0, ry, 0), r=0.02)); q.append(tube([p.lerp(p2, t) + out * 0.42 + V((0, B + 1.08, 0)) for t in (0.04, 0.5, 0.96)], 0.04, red(), 8, 8))
            for k in range(11): u = (k - 5) / 11.5 * L; dv = (p2 - p).normalized(); c = m + dv * u; q += [tube([c + out * 0.18 + V((0, B + 0.58, 0)), c + out * 0.36 + V((0, B + 0.8, 0)), c + out * 0.42 + V((0, B + 1.08, 0))], 0.018, red(), 5, 6), box(0.05, 0.5, 0.05, red(), c + V((0, B + 0.27, 0)), (0, ry, 0), r=0)]
        q += dougong(p + V((0, B + H, 0)), 0.55, -ang(i) + math.pi / 2)
        for k in (0.33, 0.67): q += dougong(p.lerp(p2, k) + V((0, B + H, 0)), 0.45, -math.atan2(m.z, m.x) + math.pi / 2)
    r, _ = spire(n, R * 1.5, 1.95, 0.62, 0.23); q += [move(o, (0, B + H + 0.2, 0)) for o in r]; q.append(lathe([(0, 0), (R * 1.2, 0), (R * 0.7, 0.5), (0.1, 1.2)], dark(), n, (0, B + H + 0.12, 0)))
    a = join(q, 'pavilion'); top, _ = spire(n, R * 1.02, 1.7, 0.5, 0.2); t = [lathe([(R * 0.62, 0), (R * 0.62, 0.55)], red(), n)] + [move(o, (0, 0.55, 0)) for o in top]; return [a, join(t, 'pavtop')]


def pagoda():
    """八角七层塔，R=2.6，每层 2.5"""
    n, R, fh = 8, 2.6, 2.5; q = [lathe([(0, 0), (R * 1.35, 0), (R * 1.3, 0.5), (0, 0.5)], stone(), n)]; y = 0.5
    for i in range(7):
        r = R * (1 - i * 0.085); q.append(lathe([(r, y), (r, y + fh)], red(), n))
        for k in range(n):
            a = (k + 0.5) * TAU / n; o = V((math.cos(a), 0, math.sin(a))); ap = r * math.cos(math.pi / n); L = 2 * r * math.sin(math.pi / n); ry = math.pi / 2 - a; q += [box(L * 0.5, fh * 0.52, 0.05, paper(), o * (ap + 0.02) + V((0, y + fh * 0.36, 0)), (0, ry, 0), r=0)] + [box(0.09, fh * 0.52, 0.06, red(), o * (ap + 0.035) + V((-math.sin(a), 0, math.cos(a))) * L * e + V((0, y + fh * 0.36, 0)), (0, ry, 0), r=0) for e in (-0.25, 0, 0.25)]
            c = V((math.cos(k * TAU / n), 0, math.sin(k * TAU / n))); q.append(cyl(0.1, 0.1, fh, red(), 7, c * r + V((0, y + fh / 2, 0)))); q.append(box(L * 1.28, 0.07, 0.07, red(), o * ap * 1.28 + V((0, y + 0.5, 0)), (0, ry, 0), r=0)); q += [box(0.05, 0.5, 0.05, red(), o * ap * 1.28 + V((-math.sin(a), 0, math.cos(a))) * L * e * 1.28 + V((0, y + 0.27, 0)), (0, ry, 0), r=0) for e in (-0.5, -0.17, 0.17)]
        q.append(lathe([(r, y - 0.04), (r * 1.33, y - 0.02), (r * 1.33, y + 0.04), (r, y + 0.04)], stone(), n)); top = i == 6; rf, _ = spire(n, r * 1.62, fh * (1.15 if top else 0.42), 0.4, 0.42, True, False, 1.4, 0.95); q += [move(o, (0, y + fh - 0.05, 0)) for o in rf]
        for k in range(n): c = V((math.cos(k * TAU / n), 0, math.sin(k * TAU / n))); q.append(lathe([(0.03, 0.12), (0.06, 0.08), (0.09, -0.04), (0, -0.04)], gold(), 7, c * r * 1.7 + V((0, y + fh + 0.32, 0))))
        y += fh * 1.12
    yt = y - fh * 1.12 + fh * 2.1; q.append(lathe([(0.34, -0.2), (0.3, 0.1), (0.12, 0.3), (0.34, 0.5), (0.12, 0.7), (0.3, 0.9), (0.1, 1.1), (0.26, 1.28), (0.09, 1.46), (0.2, 1.62), (0.07, 1.8), (0.14, 2.0), (0.03, 2.3), (0, 3.0)], gold(), 14, (0, yt, 0))); return join(q, 'pagoda')


def hui(name, two, snow):
    """徽派民居 5.5×4.4，檐高 4.5：粉墙、黛瓦、跌落的马头墙。正面三开间的窗洞，灯由网页点"""
    w, d, h = 5.5, 4.4, 4.5; W = mat('plaster', '#ffffff', 0.95); wd = mat('frame', '#4a3226', 0.8); q = []; b = box(w, h + 1.6, d, W, (0, h / 2 - 0.8, 0), r=0, cuts=7); dirt = lin('#9a9b93'); one = lin('#ffffff')
    tint(b, lambda c: mixl(one, dirt, sst(1.3, -0.3, c.y) * 0.7 + max(0, noise.noise(V((c.x * 1.1, c.y * 0.6, c.z * 1.1)))) * 0.55)); q.append(b); T, S = Strips(tile()), Strips(snowm() if snow else tile()); b_ = d / 2 + 0.6; rh = d * 0.38; Y = lambda t: h + rh * (1 - t) ** 1.15 - 0.05
    for sg in (1, -1):
        for i in range(16): x = -w / 2 + (i + 0.5) / 16 * w; snow or T.tube([V((x, Y(k / 4) + 0.03, sg * b_ * k / 4)) for k in range(5)], 0.075, side=V((1, 0, 0)), seg=3)
        S.sheet([[V((-w / 2 + i / 8 * w, Y(k / 4) + (0.1 + 0.05 * noise.noise(V((i, k, sg))) if snow else 0), sg * b_ * k / 4)) for i in range(9)] for k in range(5)]); q.append(box(w, 0.1, 0.12, tile(), (0, Y(1), sg * b_), r=0)); q.append(box(w, 0.08, 0.5, wd, (0, Y(1) - 0.1, sg * (b_ - 0.3)), r=0))
    if not snow: q.append(tint_tiles(T.obj()))
    q.append(S.obj()); q.append(box(w, 0.24, 0.22, snowm() if snow else ridge(), (0, h + rh + 0.05, 0), r=0.04))
    for s in (-1, 1):
        for tk, dd, yy in ((0.27, 1.14, 0.15), (0.24, 0.78, 0.95), (0.21, 0.42, 1.75)):      # 马头墙三跌：一层比一层薄一点，不叠在同一个面上
            o = box(tk, yy + 0.9, d * dd, W, (s * (w / 2 + 0.05), h + (yy + 0.9) / 2 - 0.5, 0), r=0); q.append(o); q.append(box(0.5, 0.1, d * dd + 0.26, snowm() if snow else tile(), (s * (w / 2 + 0.05), h + yy + 0.44, 0), r=0.02)); q.append(box(0.2, 0.12, d * dd + 0.3, ridge(), (s * (w / 2 + 0.05), h + yy + 0.54, 0), r=0.02))
            for e in (-1, 1): q.append(tube([(s * (w / 2 + 0.05), h + yy + 0.52, e * (d * dd / 2)), (s * (w / 2 + 0.05), h + yy + 0.58, e * (d * dd / 2 + 0.14)), (s * (w / 2 + 0.05), h + yy + 0.78, e * (d * dd / 2 + 0.26))], lambda t: 0.09 - 0.05 * t, ridge(), 5, 6))
        q += [box(0.08, 1.1, 0.92, wd, (s * (w / 2 + 0.18), h * 0.52, 0), r=0), box(0.4, 0.08, 1.3, tile(), (s * (w / 2 + 0.34), h * 0.52 + 0.76, 0), (0, 0, -s * 0.35), r=0)]
    for f in ((0.3, 0.74) if two else (0.5,)):
        for i in range(3):
            x = (i - 1) * w / 3; y = h * f; door = i == 1 and f < 0.6; q.append(box(1.02, 1.22 if not door else 1.5, 0.09, wd, (x, y - (0.14 if door else 0), d / 2 + 0.01), r=0.01)); q += [box(0.04, 1.1, 0.06, wd, (x + e, y, d / 2 + 0.09), r=0) for e in (-0.18, 0.18)] + [box(0.9, 0.04, 0.06, wd, (x, y + e, d / 2 + 0.09), r=0) for e in (-0.22, 0.2)]
            if f < 0.6 or not two: q.append(box(1.4, 0.07, 0.42, tile(), (x, y + 0.8, d / 2 + 0.2), (0.35, 0, 0), r=0))
    return join(q, name)


def bridge():
    """石拱桥：L=16，拱半径 3.4，宽 3"""
    L, r, w, top = 16, 3.4, 3, 1.3; Y = lambda x: (r + top) * math.cos(min(1, abs(x) / (L / 2)) * math.pi / 2) ** 0.85; st = mat('stone', '#a29c94', 0.95); q = []; bm = bmesh.new(); R = random.Random(3)
    # 一块块条石：拱券和两侧墙面
    parts = []
    for s in (-1, 1):
        for i in range(17): a0, a1 = i / 17 * math.pi, (i + 1) / 17 * math.pi - 0.012; parts.append(plate([(math.cos(a0) * r, math.sin(a0) * r), (math.cos(a0) * (r + 0.5), math.sin(a0) * (r + 0.5)), (math.cos(a1) * (r + 0.5), math.sin(a1) * (r + 0.5)), (math.cos(a1) * r, math.sin(a1) * r)], 0.16, st, 0.02, 1, (0, 0, s * (w / 2 + 0.04))))
    row = 0; y = -1.5
    while y < r + top:
        x = -L / 2 - (row % 2) * 0.35
        while x < L / 2:
            ww = R.uniform(0.75, 1.15); a, b = max(-L / 2, x + 0.015), min(L / 2, x + ww - 0.015); x += ww; m = (a + b) / 2; tp = min(Y(a), Y(b)) - 0.12; y1 = min(y + 0.42, tp)
            if b - a < 0.15 or y1 - y < 0.08: continue
            if min(math.hypot(a, max(0, y)), math.hypot(b, max(0, y)), math.hypot(m, max(0, y))) < r + 0.42 and y < r + 0.4: continue
            for s in (-1, 1): k = R.uniform(0.78, 1.05); o = box(b - a, y1 - y, 0.1, st, (m, (y + y1) / 2, s * w / 2), r=0.015, seg=1); tint(o, lambda c, k=k: (k, k, k * 0.98)); parts.append(o)
        y += 0.45; row += 1
    N = 40; g = [[V(((i / N - 0.5) * L, Y((i / N - 0.5) * L), z)) for z in (-w / 2 - 0.1, w / 2 + 0.1)] for i in range(N + 1)]; S = Strips(st); S.sheet(g); S.sheet([[V((math.cos(a) * r, math.sin(a) * r, z)) for z in (-w / 2, w / 2)] for a in [i / 24 * math.pi for i in range(25)]])
    for s in (-1, 1): S.sheet([[V((x, max(-1.5, math.sqrt(max(0, r * r - x * x)) if abs(x) < r else -1.5), s * (w / 2 - 0.05))), V((x, Y(x) - 0.02, s * (w / 2 - 0.05)))] for x in [(i / 80 - 0.5) * L for i in range(81)]])
    q = parts + [S.obj()]
    for i in range(27): x = (i / 26 - 0.5) * L * 0.96; q.append(box(0.36, 0.16, w + 0.1, st, (x, Y(x) + 0.02, 0), r=0.02, seg=1))
    for s in (-1, 1):
        q.append(tube([((i / 40 - 0.5) * L, Y((i / 40 - 0.5) * L) - 0.06, s * (w / 2 + 0.05)) for i in range(41)], 0.11, st, 4, 50))
        for i in range(15):
            x = (i / 14 - 0.5) * L * 0.97; q += [box(0.24, 1.1, 0.24, st, (x, Y(x) + 0.5, s * w / 2), r=0.025, seg=1), lathe([(0.09, 0), (0.14, 0.05), (0.09, 0.1), (0.15, 0.2), (0.1, 0.32), (0, 0.36)], st, 9, (x, Y(x) + 1.04, s * w / 2))]
            if i < 14: x2 = ((i + 1) / 14 - 0.5) * L * 0.97; a = math.atan2(Y(x2) - Y(x), x2 - x); m = (x + x2) / 2; l = math.hypot(x2 - x, Y(x2) - Y(x)) - 0.2; my = (Y(x) + Y(x2)) / 2; q += [box(l, 0.14, 0.17, st, (m, my + 0.82, s * w / 2), (0, 0, a), r=0.02, seg=1), box(l, 0.44, 0.08, st, (m, my + 0.36, s * w / 2), (0, 0, a), r=0.02, seg=1)]
    return join(q, 'bridge')


def lantern():
    """红灯笼，半径 1：十二道竹骨把纱绷出一瓣瓣弧面，上下金盖，长流苏"""
    silk, g_, dk, tas = mat('silk', '#ffffff', 0.6), gold(), mat('cord', '#3a2620', 0.8), mat('tassel', '#e8b03c', 0.7); prof = [(math.cos(a), math.sin(a) * 0.82) for a in [(-0.42 + 0.84 * i / 12) * math.pi for i in range(13)]]
    q = [lathe(prof, silk, 48, wob=lambda a, y: 1 - 0.06 * abs(math.cos(a * 6)) ** 2.5, smooth_angle=3)]
    for i in range(12): a = (i + 0.0) * TAU / 12; q.append(tube([(math.cos(a) * r * 0.955, y, math.sin(a) * r * 0.955) for r, y in prof], 0.014, g_, 4, 14))
    for s in (-1, 1): q += [lathe([(0.0, 0.78 * s), (0.4, 0.78 * s), (0.43, 0.8 * s), (0.4, 0.88 * s), (0.36, 0.9 * s), (0.34, 0.95 * s), (0.0, 0.96 * s)], g_, 22)]
    q += [ball(0.1, g_, (0, -1.02, 0), seg=10), lathe([(0.0, -1.08), (0.1, -1.1), (0.12, -1.18), (0.09, -1.22)], g_, 12), lathe([(0.09, -1.2), (0.13, -1.3), (0.16, -2.0), (0.17, -2.1), (0, -2.08)], tas, 20, wob=lambda a, y: 1 + 0.12 * math.cos(a * 10)), tube([(0, 0.95, 0), (0, 1.5, 0), (0, 2.1, 0)], 0.02, dk, 4, 3)]
    return join(q, 'lantern')


if __name__ == '__main__':
    reset(); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/cn.glb'; objs = []
    for f, ds, k in ((lambda: hall('hall3', 9.4, 6, 4.9, 3.6, 3), 0.8, 0.7), (lambda: hall('hall5', 14, 6, 4.9, 3.4, 5), 0.8, 0.7), (lambda: hall('palace', 14, 6, 4.9, 3.4, 5, coarse=True), 0.8, 0.7), (pavilion, 0.8, 0.7), (pagoda, 0.8, 0.6), (lambda: hui('huiA', 0, 0), 0.8, 0.6), (lambda: hui('huiB', 1, 0), 0.8, 0.6), (lambda: hui('huisnowA', 0, 1), 0.8, 0.6), (lambda: hui('huisnowB', 1, 1), 0.8, 0.6), (bridge, 0.6, 0.6), (lantern, 0.3, 0.5)):
        l = f(); l = l if isinstance(l, list) else [l]
        for o in l:
            if not o.name.endswith('_snow'): bake_ao([o], ds, 20, ground=False, k=k)
        if l[-1].name.endswith('_snow'): l = [join(l, l[0].name)]
        objs += [slim(o, 0.4) if o.name == 'pagoda' else o for o in l]
    N = {o.name: o for o in objs}; objs += [low(N['lantern'], 'lanternlow', 0.16)] + [low(N[k], k + 'low', 0.4) for k in ('huiA', 'huiB', 'huisnowA', 'huisnowB')]
    export(out, objs)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath='/tmp/cn.blend')
