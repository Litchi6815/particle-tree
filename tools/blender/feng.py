"""春天的风车花坡：大风车和风车叶、红顶小屋、花推车、野餐布、自行车、小羊、信箱、木桥。
用法：python3 tools/blender/feng.py /tmp/feng.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arch import *
from kit import _obj
from plants import Grow, FIVE, SIX, DAISY
MT = lambda: mat('masonry', '#ffffff', .92); WD = lambda: mat('timber', '#ffffff', .8); flat = lambda o, c: tint(o, lambda _: L(c)); T = lambda *a: Matrix.Translation(a); RX = lambda a: Matrix.Rotation(a, 4, 'X'); RY = lambda a: Matrix.Rotation(a, 4, 'Y'); RZ = lambda a: Matrix.Rotation(a, 4, 'Z')
hs = lambda *a: (math.sin(sum(v * k for v, k in zip(a, (12.9898, 78.233, 37.719)))) * 43758.5453) % 1
W0, W1, TB, TB2, ST0, ST1 = '#e8dcd4', '#fffaf2', '#8a5a44', '#c08a66', '#9a94a0', '#d8d4d4'
def tubes(s, pts, r, c, m=None, n=6, k=None, closed=False): s.put(flat(tube([tuple(p) for p in pts], r, m or WD(), n, k or max(2, len(pts) * 3), closed), c))
def shingles(s, a, b, c, d, rows, cols, cs, seed=1, lift=.03):
    """a b 是檐口两角，c d 是屋脊两角（a 对 d、b 对 c）；一行行瓦错开压着"""
    a, b, c, d = map(V, (a, b, c, d)); nn = (b - a).cross(d - a).normalized()
    for r in range(rows):
        t0, t1 = r / rows, min(1, (r + 1.12) / rows); L0, R0, L1, R1 = a.lerp(d, t0), b.lerp(c, t0), a.lerp(d, t1), b.lerp(c, t1); off = .5 * (r % 2)
        for i in range(cols + (r % 2)):
            u0, u1 = max(0, (i - off) / cols), min(1, (i + 1 - off) / cols)
            if u1 - u0 < .01: continue
            g = .82 + .30 * hs(r, i, seed); k = mix(L(cs[0]), L(cs[1]), .25 + .6 * hs(i, r, seed + 3)); p = [L0.lerp(R0, u0) + nn * lift, L0.lerp(R0, u1) + nn * lift, L1.lerp(R1, u1) + nn * .004, L1.lerp(R1, u0) + nn * .004]; s.poly(p, dim(k, g)); s.poly([L0.lerp(R0, u0) - nn * .01, L0.lerp(R0, u1) - nn * .01, p[1], p[0]], dim(k, g * .62))
def window(s, w, h, shut='#5c94c8', box_=1, arch=0, lod=0):
    """窗：在 s.M 的正面（z=0）；白框、十字棂、两扇蓝百叶、窗下一排花"""
    s.rect(-w / 2, w / 2, -h / 2, h / 2, .015, '#8cc4e4', '#d8f0fc', 'glassy' if lod == 0 else 'masonry')
    for x0, x1, y0, y1 in ((-w / 2 - .06, -w / 2, -h / 2 - .06, h / 2 + .06), (w / 2, w / 2 + .06, -h / 2 - .06, h / 2 + .06), (-w / 2, w / 2, h / 2, h / 2 + .07), (-w / 2, w / 2, -h / 2 - .06, -h / 2)) + (() if lod else ((-.018, .018, -h / 2, h / 2), (-w / 2, w / 2, -.02, .02))): s.box(x0, x1, y0, y1, 0, .06, '#f4ece4', '#ffffff')
    for e in (-1, 1): s.box(e * (w / 2 + .06 + w * .27) - w * .25, e * (w / 2 + .06 + w * .27) + w * .25, -h / 2 - .02, h / 2 + .02, .0, .045, dim(shut, .8), shut); lod == 0 and [s.box(e * (w / 2 + .06 + w * .27) - w * .19, e * (w / 2 + .06 + w * .27) + w * .19, y, y + .035, .045, .06, dim(shut, 1.05), dim(shut, 1.2)) for y in [-h / 2 + .06 + i * h / 6.4 for i in range(6)]]
    if box_:
        s.box(-w / 2 - .10, w / 2 + .10, -h / 2 - .24, -h / 2 - .08, .04, .22, TB, TB2)
        for i in range(9 if lod == 0 else 4): x = -w / 2 + (i + .5) * w / (9 if lod == 0 else 4); k = ('#ff5a6c', '#ffb0c0', '#ffe070')[i % 3]; s.put(flat(ball(.055 if lod == 0 else .08, MT(), (x, -h / 2 - .02 + .03 * hs(i, w), .14), (1, .8, 1), 6 if lod == 0 else 5), k)); s.put(flat(ball(.07, MT(), (x + .03, -h / 2 - .09, .15), (1.1, .6, 1), 5), '#4a9a5c'))


def mill(lod=0):
    s = Arch(1); n = 8; P = lambda r, i, y: (math.sin((i - .5) / n * TAU) * r, y, math.cos((i - .5) / n * TAU) * r); R = lambda y: 2.62 - (y - 1.3) * .155 if y > 1.3 else 2.92 - y * .10; ys = [1.3, 2.5, 3.9, 5.3, 6.7, 7.7]
    for r in range(4):      # 石头底座
        y0, y1 = -.7 + r * .5, -.2 + r * .5
        for i in range(n):
            m = 3 if lod == 0 else 1
            for j in range(m): a, b, c, d = [V(P(R(y), i + q, y)) for q, y in ((0, y0), (1, y0), (1, y1), (0, y1))]; u0, u1 = j / m, (j + 1) / m; k = mix(L(ST0), L(ST1), .2 + .8 * hs(i, j, r)); s.poly([a.lerp(b, u0), a.lerp(b, u1), d.lerp(c, u1), d.lerp(c, u0)], k)
    s.put(tint(lathe([(R(1.3) + .02, 1.28), (R(1.3) + .13, 1.30), (R(1.3) + .13, 1.42), (R(1.3), 1.46)], MT(), 8, (0, 0, 0), (0, TAU / 16, 0), smooth_angle=.2, cap=False), lambda c: L(ST1)))
    for i in range(n):
        for y0, y1 in zip(ys, ys[1:]): s.poly([P(R(y0), i, y0), P(R(y0), i + 1, y0), P(R(y1), i + 1, y1), P(R(y1), i, y1)], mix(L(W0), L(W1), .3 + .7 * (y0 - 1.3) / 6))
        s.put(flat(tube([P(R(1.3) + .02, i, 1.3), P(R(7.7) + .02, i, 7.7)], .085, WD(), 5 if lod == 0 else 4, 2), TB))
        a = i / n * TAU
        for y in (3.9, 5.3, 7.6): q = [V(P(R(y) + .05, i, y)), V(P(R(y) + .05, i + 1, y))]; s.put(flat(tube([tuple(v) for v in q], .06, WD(), 4, 2), TB))
        if lod == 0 and i % 2: q = [V(P(R(5.3) + .03, i, 5.3)), V(P(R(7.6) + .03, i + 1, 7.6)), V(P(R(5.3) + .03, i + 1, 5.3)), V(P(R(7.6) + .03, i, 7.6))]; [s.put(flat(tube([tuple(q[e]), tuple(q[e + 1])], .045, WD(), 4, 2), TB)) for e in (0, 2)]
        tl = math.atan(.155); ap = lambda y: R(y) * math.cos(TAU / 16)
        if i % 2 == 0: s.M = RY(a) @ T(0, 6.45, ap(6.45)) @ RX(-tl); window(s, .46, .72, box_=lod == 0, lod=lod)
        if i in (2, 6): s.M = RY(a) @ T(0, 2.45, ap(2.45)) @ RX(-tl); window(s, .56, .80, box_=lod == 0, lod=lod)
        s.M = Matrix()
    # 平台和栏杆
    G, Y = 3.45, 3.72
    for i in range(n):
        a, b, c, d = V(P(R(Y), i, Y)), V(P(R(Y), i + 1, Y)), V(P(G, i + 1, Y)), V(P(G, i, Y)); m = 5 if lod == 0 else 1
        for j in range(m): u0, u1 = j / m, (j + 1) / m; s.poly([d.lerp(c, u0), d.lerp(c, u1), a.lerp(b, u1), a.lerp(b, u0)], dim(TB2, .9 + .25 * hs(i, j))); s.poly([a.lerp(b, u0), a.lerp(b, u1), d.lerp(c, u1), d.lerp(c, u0)], dim(TB, .7))
        e = [V(P(G, i + q, Y - .10)) for q in (0, 1)]; s.poly([e[0], e[1], c + V((0, .03, 0)), d + V((0, .03, 0))], TB2); tubes(s, [V(P(R(2.6) + .02, i, 2.6)), V(P(G - .12, i, Y - .06))], .065, TB)
        for q in (0, .33, .67): p = V(P(G - .06, i, Y)).lerp(V(P(G - .06, i + 1, Y)), q); (lod == 0 or q == 0) and tubes(s, [p, p + V((0, .74, 0))], .035 if q else .05, '#fffaf4', n=5)
        for h in ((.42, .74) if lod == 0 else (.74,)): tubes(s, [V(P(G - .06, i, Y + h)), V(P(G - .06, i + 1, Y + h))], .032, '#fffaf4', n=5)
    # 门、台阶
    s.M = T(0, 0, R(.9) * math.cos(TAU / 16)); s.box(-.62, .62, -.1, 1.0, -.4, .16, ST0, ST1); s.box(-.52, .52, 0, 2.05, .0, .20, TB, TB2); s.box(-.43, .43, .02, 1.94, .20, .23, '#3f7ab4', '#6aa8dc'); lod == 0 and [s.box(x - .008, x + .008, .06, 1.9, .23, .236, '#2f5f94') for x in (-.21, 0, .21)]; s.put(flat(ball(.045, mat('brass', '#f0b848', .25), (.31, 1.0, .25), seg=8), '#ffd880')); shingles(s, (-.85, 2.10, .78), (.85, 2.10, .78), (.78, 2.62, .02), (-.78, 2.62, .02), 3, 6 if lod == 0 else 2, ('#b8483c', '#f08a64')); [s.box(-.8 + i * .0, .8, -.7 + .22 * (2 - i), -.48 + .22 * (2 - i), .16 + i * .30, .46 + i * .30, ST0, ST1) for i in range(3)]; s.M = Matrix()
    # 帽子：一圈圈木瓦
    pr = [(1.92, 7.62), (2.02, 7.86), (1.96, 8.30), (1.72, 8.84), (1.30, 9.34), (.72, 9.72), (.18, 9.90)]; N = 22 if lod == 0 else 10; s.put(flat(lathe([(1.5, 7.62), (1.98, 7.60), (2.0, 7.70)], WD(), N, cap=False), TB))
    for r, ((r0, y0), (r1, y1)) in enumerate(zip(pr, pr[1:])):
        for i in range(N):
            a0, a1 = (i + .5 * (r % 2)) / N * TAU, (i + 1 + .5 * (r % 2)) / N * TAU; q = lambda r_, a, y: (math.sin(a) * r_, y, math.cos(a) * r_ * 1.16); k = mix(L('#b04438'), L('#f08c66'), .2 + .7 * hs(i, r)); s.poly([q(r0 + .05, a0, y0 - .04), q(r0 + .05, a1, y0 - .04), q(r1, a1, y1), q(r1, a0, y1)], k); s.poly([q(r0 - .02, a0, y0 - .05), q(r0 - .02, a1, y0 - .05), q(r0 + .05, a1, y0 - .04), q(r0 + .05, a0, y0 - .04)], dim(k, .6))
    s.put(tint(lathe([(.22, 9.86), (.12, 9.98), (.05, 10.05), (.05, 10.5), (.13, 10.6), (0, 10.74)], mat('brass', '#f0b848', .25), 10), lambda c: L('#ffd880'))); s.put(flat(tube([(0, 8.55, 1.0), (0, 8.62, 2.78)], .20, WD(), 10, 2), TB)); s.box(-.55, .55, 8.05, 9.05, 1.6, 2.16, W0, W1); s.M = T(0, 9.05, 0); shingles(s, (-.75, 0, 2.3), (0, .42, 2.3), (0, .42, 1.2), (-.75, 0, 1.2), 1, 4, ('#b8483c', '#f08a64')); shingles(s, (0, .42, 2.3), (.75, 0, 2.3), (.75, 0, 1.2), (0, .42, 1.2), 1, 4, ('#b8483c', '#f08a64')); s.poly([(-.55, 0, 2.16), (.55, 0, 2.16), (0, .34, 2.16)], W1); s.M = Matrix(); return s.done('mill' + ('2' if lod else ''))


def sail(lod=0):
    """四片风车叶，绕 z 轴转；中心在原点"""
    s = Arch(2); Rr = 6.1
    for b in range(4):
        s.M = RZ(b * math.pi / 2); w = lambda r: .20 - .13 * r / Rr; s.poly([(-w(0), 0, .06), (w(0), 0, .06), (w(Rr), Rr, .06), (-w(Rr), Rr, .06)], '#fff6ea'); s.poly([(w(0), 0, -.08), (-w(0), 0, -.08), (-w(Rr), Rr, -.08), (w(Rr), Rr, -.08)], TB2); s.poly([(w(0), 0, .06), (w(0), 0, -.08), (w(Rr), Rr, -.08), (w(Rr), Rr, .06)], '#e0c8b0'); s.poly([(-w(0), 0, -.08), (-w(0), 0, .06), (-w(Rr), Rr, .06), (-w(Rr), Rr, -.08)], '#e0c8b0')
        tw = lambda r: .34 - .30 * r / Rr; at = lambda x, r, z=0: (x * math.cos(tw(r)), r, -x * math.sin(tw(r)) + z); r0, r1, wd = 1.15, 5.95, 1.12; m = 12 if lod == 0 else 5
        for i in range(m + 1): r = r0 + (r1 - r0) * i / m; tubes(s, [at(-.30, r), at(wd, r)], .024 if lod == 0 else .04, TB2, n=4, k=2)
        for x in ((-.30, .42, wd) if lod == 0 else (wd,)): tubes(s, [at(x, r0 + (r1 - r0) * t / 6) for t in range(7)], .026 if lod == 0 else .045, TB2, n=4, k=6)
        c = 6 if lod == 0 else 3; k = 10 if lod == 0 else 4      # 帆布，风里微微鼓着
        g = lambda i, j: at(.06 + (wd - .08) * i / c, r0 + .06 + (r1 - r0 - .12) * j / k, .05 + .15 * math.sin(math.pi * i / c) * (.4 + .6 * math.sin(math.pi * j / k)))
        for i in range(c):
            for j in range(k): kc = mix(L('#ffffff'), L('#f0e4dc'), .5 * i / c); kc = L('#ff7a68') if j == k - 2 or j == 1 else kc; q = [g(i, j), g(i + 1, j), g(i + 1, j + 1), g(i, j + 1)]; s.poly(q, kc); s.poly([(x, y, z - .012) for x, y, z in q][::-1], dim(kc, .92))
    s.M = Matrix(); o = lathe([(0, .52), (.12, .50), (.30, .36), (.40, .16), (.40, -.14), (.26, -.20), (0, -.20)], WD(), 16); o.data.transform(RX(math.pi / 2)); s.put(tint(o, lambda c: L('#ffd070') if c.z > .34 else L('#d8503c'))); return s.done('sail' + ('2' if lod else ''))


def hut(lod=0):
    """红顶小屋：石脚、白墙、木筋、老虎窗、烟囱、窗台花"""
    s = Arch(3); W, D, H = 5.2, 4.0, 2.5; rh = 2.5; z = D / 2; cs = ('#b8483c', '#f4906a')
    for i in range(14 if lod == 0 else 4): x0 = -W / 2 - .06 + (W + .12) * i / (14 if lod == 0 else 4); x1 = -W / 2 - .06 + (W + .12) * (i + 1) / (14 if lod == 0 else 4); [s.box(x0, x1, -.6, .34, e * (z - .1) - .16, e * (z - .1) + .16, dim(ST0, .9 + .3 * hs(i, e)), dim(ST1, .9 + .2 * hs(i, e))) for e in (-1, 1)]
    [s.box(e * W / 2 - .12, e * W / 2 + .06 * e + .06, -.6, .34, -z, z, ST0, ST1) for e in (-1, 1)]; s.box(-W / 2, W / 2, .3, H, -z, z, W0, W1, skip='td')
    for e in (-1, 1): q = [(e * W / 2, H, z * e), (e * W / 2, H, -z * e), (e * W / 2, H + rh, 0)]; s.poly(q, W1)
    for x in (-W / 2, -.95, .95, W / 2): [s.box(x - .07, x + .07, .3, H, e * z - .04, e * z + .05 * e + .02, TB, TB2) for e in (-1, 1)]
    for y in (.34, H - .12): [s.box(-W / 2, W / 2, y, y + .13, e * z - .03, e * z + .045 * e + .02, TB, TB2) for e in (-1, 1)]; [s.box(e * W / 2 - .03, e * W / 2 + .045 * e + .02, y, y + .13, -z, z, TB, TB2) for e in (-1, 1)]
    if lod == 0:
        for e in (-1, 1):
            for a, b in (((-W / 2, .45), (-W / 2 + .62, H - .1)), ((W / 2, .45), (W / 2 - .62, H - .1))): tubes(s, [(a[0], a[1], e * (z + .03)), (b[0], b[1], e * (z + .03))], .055, TB, n=4)
            for a, b in (((-z, .45), (-.95, H - .1)), ((z, .45), (.95, H - .1)), ((0, H), (0, H + rh)), ((-1.0, H), (-1.0, H + rh * .5)), ((1.0, H), (1.0, H + rh * .5))): tubes(s, [(e * (W / 2 + .03), a[1], a[0]), (e * (W / 2 + .03), b[1], b[0])], .055, TB, n=4)
    ov, ey = .42, H - .34; [shingles(s, *(((-W / 2 - ov, ey, e * (z + .42)), (W / 2 + ov, ey, e * (z + .42)), (W / 2 + ov, H + rh + .1, 0), (-W / 2 - ov, H + rh + .1, 0)) if e > 0 else ((W / 2 + ov, ey, e * (z + .42)), (-W / 2 - ov, ey, e * (z + .42)), (-W / 2 - ov, H + rh + .1, 0), (W / 2 + ov, H + rh + .1, 0))), 11 if lod == 0 else 4, 17 if lod == 0 else 4, cs, e + 2, .05) for e in (-1, 1)]
    for e in (-1, 1): [s.poly([(W / 2 + ov - .02, ey - .02, e * (z + .42)), (-W / 2 - ov + .02, ey - .02, e * (z + .42)), (-W / 2 - ov + .02, H + rh + .06, 0), (W / 2 + ov - .02, H + rh + .06, 0)][::e], TB)]; [tubes(s, [(x * (W / 2 + ov), ey - .02, e * (z + .42)), (x * (W / 2 + ov), H + rh + .08, 0)], .07, '#fff6ea', n=4) for x in (-1, 1)]
    tubes(s, [(-W / 2 - ov, H + rh + .10, 0), (W / 2 + ov, H + rh + .10, 0)], .10, '#c85a48', n=6); s.box(1.25, 1.85, H + .9, H + rh + .85, -1.0, -.4, ST0, ST1); s.box(1.18, 1.92, H + rh + .80, H + rh + .92, -1.07, -.33, '#c85a48', '#f09070')
    s.M = T(0, 0, z); s.box(-.60, .60, -.35, .32, 0, .62, ST0, ST1); s.box(-.80, .80, -.6, .08, .1, .95, ST0, ST1); s.box(-.52, .52, .32, 2.12, 0, .09, TB, TB2); s.box(-.43, .43, .34, 2.03, .09, .12, '#3f8a7c', '#70c0a8'); lod == 0 and [s.box(x - .008, x + .008, .4, 1.98, .12, .126, '#2f6a60') for x in (-.21, 0, .21)]; s.put(flat(ball(.04, mat('brass', '#f0b848', .25), (.31, 1.2, .15), seg=8), '#ffd880'))
    for x in (-1.78, 1.78): s.M = T(x, 1.46, z); window(s, .72, .86, '#4fa090', 1, 0, lod)
    for e in (-1, 1): s.M = RY(e * math.pi / 2) @ T(0, 1.46, W / 2); window(s, .70, .84, '#4fa090', lod == 0, 0, lod); s.M = RY(e * math.pi / 2) @ T(0, H + .95, W / 2); window(s, .46, .56, '#4fa090', 0, 0, lod)
    s.M = RY(math.pi); s.M = s.M @ T(0, 1.46, z); window(s, .72, .86, '#4fa090', 0, 0, lod); s.M = Matrix(); y = H + .74; zz = 1.72; s.box(-.55, .55, y - .3, y + .74, zz - 1.0, zz, W0, W1); s.M = T(0, y + .28, zz); window(s, .50, .54, '#4fa090', 0, 0, lod); s.M = Matrix()
    for e in (-1, 1): p = [(e * .80, y + .56, zz + .22), (0, y + 1.16, zz + .22), (0, y + 1.16, .5), (e * .80, y + .56, .5)]; shingles(s, *(p if e < 0 else [p[1], p[0], p[3], p[2]]), 1, 5 if lod == 0 else 2, cs, 9)
    s.poly([(-.55, y + .74, zz), (.55, y + .74, zz), (0, y + 1.12, zz)], W1); return s.done('hut' + ('2' if lod else ''))


def wheel(s, c, r, axis, col=TB, spokes=10, th=.045, rim='#5a4038'):
    """轮子：axis 是轮轴方向的转角（绕 y），c 是中心"""
    M0 = s.M; s.M = M0 @ T(*c) @ RY(axis); s.put(flat(tube([(math.cos(a) * r, math.sin(a) * r, 0) for a in [i / 26 * TAU for i in range(26)]], th, WD(), 7, 40, True), rim)); [tubes(s, [(0, 0, 0), (math.cos(a) * r, math.sin(a) * r, 0)], th * .42, col, n=4) for a in [i / spokes * TAU for i in range(spokes)]]; o = lathe([(0, .08), (.05, .08), (.07, 0), (.05, -.08), (0, -.08)], WD(), 10); o.data.transform(RX(math.pi / 2)); s.put(flat(o, col)); s.M = M0
def posy(kind, c, r, n, seed, h=.42):
    """一捧花，插在桶里：返回画好的一团"""
    g = Grow(seed); R = g.R; pal = dict(tulip=('#ff5a6c', '#ffb0c4', '#fff0a8', '#ff8a5a'), daisy=('#ffffff',), nemo=('#5a94f4', '#74acff'), rose=('#ffc0d4', '#fff4f0'))[kind]
    for i in range(n):
        a = i * GA_; q = math.sqrt((i + .5) / n); d = V((math.cos(a) * q * .62, 1, math.sin(a) * q * .62)); p = V(c) + V((math.cos(a) * q * r * .55, 0, math.sin(a) * q * r * .55)); l = h * R.uniform(.78, 1.12); e = p + d * l; g.limb([p, p + d * l * .5 + V((0, .03, 0)), e], .007, .005, '#3f8a50', '#8cc860', seg=2, n=3, m='leafy', knob=0); n_ = (d + V((0, .1, .75))).normalized()
        if kind == 'tulip': [g.flower(SIX(.52, 1.25, 1.0), e - d * .01, d, .078, dim(pal[i % 4], .9), pal[i % 4], (UP_ + d) * .5, roll=k * .52) for k in (0, 1)]
        elif kind == 'daisy': g.flower(DAISY, e, n_, .085, '#fff4d8', '#ffffff', UP_, eye='#ffc030')
        else: g.flower(FIVE(.60, .26), e, n_, .075, '#ffffff', pal[i % 2], UP_, eye='#f4f8ff')
        for j in range(2): b = R.random() * TAU; g.leaf('long' if kind == 'tulip' else 'oval', p + d * l * (.25 + .3 * j), V((math.cos(b), 1.1, math.sin(b))), V((-math.cos(b), 1, -math.sin(b))), .24 if kind == 'tulip' else .12, mix(L('#3f9060'), L('#a8d870'), R.random()), None, UP_)
    return g.done('posy')
GA_ = math.pi * (3 - math.sqrt(5)); UP_ = V((0, 1, 0))


def cart():
    """花推车：木板车斗，两只大轮，三桶花"""
    s = Arch(4); W, D = 1.7, .86; y = .62
    for i in range(6): s.box(-W / 2, W / 2, y + .0, y + .05, -D / 2 + D * i / 6 + .008, -D / 2 + D * (i + 1) / 6 - .008, dim(TB2, .85 + .25 * hs(i, 4)), dim('#d8a47c', .9 + .2 * hs(i, 4)))
    for e in (-1, 1): [s.box(-W / 2, W / 2, y + .06 + k * .13, y + .17 + k * .13, e * D / 2 - .025, e * D / 2 + .025, '#5c9cc0', '#8cc8e0') for k in (0, 1)]; [s.box(x - .03, x + .03, y - .08, y + .36, e * (D / 2 + .035) - .02, e * (D / 2 + .035) + .02, TB, TB2) for x in (-W / 2 + .06, 0, W / 2 - .06)]
    for e in (-1, 1): [s.box(e * W / 2 - .025, e * W / 2 + .025, y + .06 + k * .13, y + .17 + k * .13, -D / 2, D / 2, '#5c9cc0', '#8cc8e0') for k in (0, 1)]
    for e in (-1, 1): wheel(s, (-.18, .46, e * (D / 2 + .13)), .46, 0, '#fff4e8', 12, .04, '#c88a5c'); tubes(s, [(.2, y - .03, e * .30), (W / 2 + .1, y - .02, e * .32), (W / 2 + .75, y + .22, e * .32), (W / 2 + .95, y + .26, e * .32)], .035, TB2, k=12); s.box(W / 2 - .12, W / 2 - .04, 0, y, e * .32 - .035, e * .32 + .035, TB, TB2)
    tubes(s, [(-.18, .46, -D / 2 - .13), (-.18, .46, D / 2 + .13)], .035, TB)
    for x, z, r, k in ((-.52, .04, .22, '#dfe8ec'), (.06, -.06, .24, '#f0d8c0'), (.58, .06, .21, '#dfe8ec')): s.put(tint(lathe([(r * .72, 0), (r * .98, .34), (r, .36), (r * .94, .35), (r * .7, .03), (0, .03)], MT(), 18, (x, y + .05, z)), lambda c, k=k: mix(L(dim(k, .7)), L(k), (c.y - y) / .4)))
    q = [posy('tulip', (-.52, y + .22, .04), .34, 15, 5, .44), posy('daisy', (.06, y + .22, -.06), .36, 17, 6, .52), posy('nemo', (.58, y + .20, .06), .34, 20, 7, .36)]; return join([s.done('c')] + q, 'cart')


def picnic():
    """野餐：格子布、藤篮、面包、果汁、草帽、摊开的书"""
    s = Arch(5); n, m = 14, 11; W, D = 2.5, 1.9; h = lambda x, z: .025 + .035 * abs(math.sin(x * 3.1 + z * 1.7) * math.sin(z * 2.9 - x)) - (.02 if abs(x) > W / 2 - .05 or abs(z) > D / 2 - .05 else 0)
    for i in range(n):
        for j in range(m): x0, x1, z0, z1 = [-W / 2 + W * (i + q) / n for q in (0, 1)] + [-D / 2 + D * (j + q) / m for q in (0, 1)]; k = L('#fff8f0') if (i % 2 == 0 and j % 2 == 0) else L('#ff8a8a') if (i % 2 and j % 2) else L('#ffc8c4'); s.poly([(x0, h(x0, z1), z1), (x1, h(x1, z1), z1), (x1, h(x1, z0), z0), (x0, h(x0, z0), z0)], k)
    # 藤篮
    cx, cz = -.62, -.42; s.put(tint(lathe([(.30, .03), (.38, .06), (.42, .34), (.44, .36), (.42, .38), (.38, .36), (.34, .10), (0, .09)], WD(), 24, (cx, 0, cz)), lambda c: dim('#c8905c', .8 + .35 * hs(round(math.atan2(c.z - cz, c.x - cx) * 7), round(c.y * 18))))); tubes(s, [(cx - .41, .34, cz), (cx - .34, .66, cz), (cx, .82, cz), (cx + .34, .66, cz), (cx + .41, .34, cz)], .028, '#a8704c', k=22); tubes(s, [(cx + math.cos(a) * .435, .365, cz + math.sin(a) * .435) for a in [i / 20 * TAU for i in range(20)]], .03, '#a8704c', n=6, k=30, closed=True)
    for a, l in ((.5, .62), (.75, .56)): s.put(tint(tube([(cx + .02, .26, cz + .1), (cx + .18 * math.cos(a), .26 + l * .5, cz), (cx + .34 * math.cos(a), .26 + l, cz - .06)], .062, MT(), 8, 10), lambda c: mix(L('#d88a48'), L('#f8cc88'), hs(round(c.y * 14)))))
    # 盘子、三明治、果汁、杯子、书、草帽
    s.put(flat(lathe([(0, .02), (.20, .02), (.27, .05), (.26, .06), (.19, .035), (0, .035)], MT(), 24, (.36, .03, .38)), '#ffffff')); [s.put(o) for i in range(3) for o in [flat(plate([(-.10, -.07), (.10, -.07), (0, .10)], .03, MT(), r=.006, seg=1, pos=(.36 + (i - 1) * .10, .13, .38 + i * .02), rot=(-.4, .5 + i * .9, 0)), ('#ffe8c0', '#8cd070', '#ff9a78')[i])]]
    s.put(tint(lathe([(.10, 0), (.12, .02), (.12, .26), (.06, .34), (.05, .40), (.065, .41), (.05, .43), (0, .43)], mat('glaze', '#ffffff', .2), 16, (.02, .03, -.52)), lambda c: L('#ffb040') if c.y < .30 else L('#fff8ec'))); [s.put(tint(lathe([(.05, 0), (.065, .13), (.058, .13), (.045, .02), (0, .02)], MT(), 12, (x, .03, z)), lambda c: L('#ffffff'))) for x, z in ((.30, -.50), (.44, -.36))]
    for e in (-1, 1): s.poly([(.86 + e * .0, .07, .10 + e * .0), (.86 + e * .24, .085, .10), (.86 + e * .24, .085, .46), (.86, .07, .46)][::-e], '#fffaf0')
    s.box(.60, 1.12, .035, .055, .08, .48, '#4a84c0', '#6aa4dc'); hx, hz = -.55, .50; s.put(tint(lathe([(0, .30), (.12, .29), (.17, .22), (.18, .10), (.20, .07), (.40, .05), (.42, .035), (.18, .05), (0, .05)], MT(), 26, (hx, .02, hz)), lambda c: L('#e85a5a') if .09 < c.y < .16 and math.hypot(c.x - hx, c.z - hz) < .21 else mix(L('#e0b060'), L('#fff0b8'), .4 + .6 * hs(round(math.hypot(c.x - hx, c.z - hz) * 40))))); return s.done('picnic')


def bike():
    """自行车：薄荷绿车架，藤筐里插着花；沿 x，车头朝 +x"""
    s = Arch(6); F = '#5cc0b0'; r = .40
    for x in (-.62, .62): s.M = T(x, r, 0); s.put(flat(tube([(math.cos(a) * r, math.sin(a) * r, 0) for a in [i / 28 * TAU for i in range(28)]], .024, WD(), 7, 44, True), '#3a3c48')); s.put(flat(tube([(math.cos(a) * (r - .035), math.sin(a) * (r - .035), 0) for a in [i / 28 * TAU for i in range(28)]], .010, mat('steel', '#c8ccd4', .3), 5, 44, True), '#e8ecf0')); [s.put(flat(tube([(0, 0, .02 * (-1) ** i), (math.cos(a) * (r - .04), math.sin(a) * (r - .04), 0)], .004, mat('steel', '#c8ccd4', .3), 3, 2), '#e8ecf0')) for i, a in [(i, i / 18 * TAU) for i in range(18)]]; tubes(s, [(math.cos(a) * (r + .045), math.sin(a) * (r + .045), 0) for a in [.2 + i / 12 * (math.pi * .85) for i in range(13)]], .018, F, n=5); s.M = Matrix()
    bb, seat, head, fork = (-.10, .34, 0), (-.26, .92, 0), (.42, .96, 0), (.62, r, 0); [tubes(s, [a, b], w, F, n=8) for a, b, w in ((bb, seat, .026), (bb, head, .030), ((-.22, .78, 0), (.44, .86, 0), .024), (head, (.40, 1.10, 0), .026))]; [tubes(s, [(-.62, r, e * .05), bb], .013, F) or tubes(s, [(-.62, r, e * .05), (-.23, .80, e * .02)], .012, F) or tubes(s, [(.45, .88, e * .045), (.54, .60, e * .05), (fork[0], fork[1], e * .05)], .014, F, k=8) for e in (-1, 1)]
    s.put(tint(ball(.13, MT(), (-.30, 1.0, 0), (1.25, .42, .85), 14), lambda c: L('#a8684c'))); tubes(s, [(-.26, .90, 0), (-.28, .98, 0)], .016, '#d8dce4'); tubes(s, [(.22, 1.12, .30), (.34, 1.14, .24), (.42, 1.12, .08), (.42, 1.12, -.08), (.34, 1.14, -.24), (.22, 1.12, -.30)], .014, '#e8ecf0', k=20); [tubes(s, [(.24, 1.12, e * .29), (.12, 1.11, e * .32)], .022, '#a8684c') for e in (-1, 1)]; s.put(flat(ball(.035, mat('brass', '#f0b848', .25), (.36, 1.17, .16), seg=8), '#ffd880'))
    o = lathe([(0, 0), (.055, 0), (.07, .012), (0, .012)], mat('steel', '#c8ccd4', .3), 16); o.data.transform(T(-.10, .34, .05) @ RX(math.pi / 2)); s.put(flat(o, '#e8ecf0')); [tubes(s, [(-.10, .34, e * .06), (-.10 + e * .12, .34 - e * .10, e * .09), (-.10 + e * .12, .34 - e * .10, e * .17)], .011, '#e8ecf0') for e in (-1, 1)]; tubes(s, [(-.10, .34, -.05), (-.24, .02, -.24)], .012, '#d8dce4')
    cx, cy = .68, .90; s.put(tint(lathe([(.10, 0), (.13, .01), (.18, .24), (.19, .26), (.17, .25), (.12, .03), (0, .03)], WD(), 18, (cx, cy, 0)), lambda c: dim('#c8905c', .8 + .35 * hs(round(math.atan2(c.z, c.x - cx) * 6), round(c.y * 20))))); tubes(s, [(.44, 1.02, 0), (.54, 1.02, 0)], .014, '#d8dce4'); s.box(-1.0, -.42, .80, .82, -.09, .09, '#d8dce4', '#f0f4f8'); return join([s.done('b'), posy('daisy', (cx, cy + .12, 0), .22, 12, 9, .26), posy('nemo', (cx + .02, cy + .10, .02), .24, 10, 10, .20)], 'bike')


def sheep(name='sheep', lie=0):
    """小羊：一团团卷毛，奶白身子、浅褐脸"""
    s = Arch(7 + lie); R = random.Random(3 + lie); y = .56 if not lie else .30; W = [L('#e8dcd8'), L('#fffaf2')]; f = lambda c: mix(W[0], W[1], min(1, max(0, .35 + (c.y - y) * 1.6)))
    o = ball(1, MT(), (0, y, 0), (.27, .27, .42), 26); rough(o, .035, 9.0, 4 + lie); s.put(tint(o, f))
    for i in range(46): a = math.acos(1 - 2 * (i + .5) / 46); b = i * GA_; p = V((math.sin(a) * math.cos(b) * .27, y + math.cos(a) * .26, math.sin(a) * math.sin(b) * .42)); p.y > y - .20 and s.put(tint(ball(.085 + .02 * hs(i), MT(), tuple(p), (1, .9, 1), 7), f))
    hx, hy, hz = (.0, y + .24, .50) if not lie else (.10, y + .20, .46); H = '#d8b094'; s.put(tint(ball(.135, MT(), (hx, hy, hz + .02), (.82, .95, 1.25), 14), lambda c: mix(L('#c89878'), L('#f4d8c0'), .5 + (c.y - hy) * 4))); s.put(tint(ball(.070, MT(), (hx, hy - .045, hz + .15), (1, .8, .9), 10), lambda c: L('#f8e0cc'))); [s.put(flat(ball(.022, mat('ink', '#ffffff', .2), (hx + e * .088, hy + .035, hz + .10), seg=8), '#2a2028')) for e in (-1, 1)]; [s.put(flat(ball(.0075, MT(), (hx + e * .100, hy + .045, hz + .112), seg=5), '#ffffff')) for e in (-1, 1)]; [s.put(flat(ball(.007, MT(), (hx + e * .022, hy - .035, hz + .205), seg=5), '#7a4a48')) for e in (-1, 1)]
    for e in (-1, 1): o = ball(1, MT(), (0, 0, 0), (.095, .022, .045), 9); o.data.transform(T(hx + e * .165, hy + .03, hz - .02) @ RZ(-e * .45)); s.put(flat(o, '#e8bca0'))
    for i in range(9): a = i * GA_; q = math.sqrt((i + .5) / 9) * .10; s.put(tint(ball(.058, MT(), (hx + math.cos(a) * q, hy + .125 - q * .3, hz - .02 + math.sin(a) * q), seg=7), lambda c: W[1]))
    if not lie: [tubes(s, [(a * .13, .36, b * .24), (a * .135, .16, b * .25), (a * .13, .02, b * .25)], .040, '#b88a70', MT(), n=7, k=6) or s.put(flat(ball(.045, MT(), (a * .13, .03, b * .25 + .01), (1, .7, 1.2), 8), '#6a4a44')) for a in (-1, 1) for b in (-1, 1)]
    else: [s.put(flat(ball(.055, MT(), (a * .16, .05, b), (1, .8, 1.7), 8), '#b88a70')) for a, b in ((-1, .30), (1, .34))]
    s.put(tint(ball(.07, MT(), (0, y + .04, -.44), seg=8), f)); return s.done(name)


def mail():
    """木桩信箱：小红屋的样子，侧面一面黄旗"""
    s = Arch(9); s.box(-.05, .05, 0, 1.02, -.05, .05, TB, TB2); s.put(flat(tube([(0, .72, 0), (.24, .98, 0)], .028, WD(), 5, 2), TB)); s.box(-.24, .24, 1.0, 1.30, -.17, .17, '#d8483c', '#ff8068'); [s.poly([(e * .24, 1.30, .17 * e), (e * .24, 1.30, -.17 * e), (e * .24, 1.46, 0)], '#ff8068') for e in (-1, 1)]; [shingles(s, *(((-.30, 1.26, e * .23), (.30, 1.26, e * .23), (.30, 1.50, 0), (-.30, 1.50, 0)) if e > 0 else ((.30, 1.26, e * .23), (-.30, 1.26, e * .23), (-.30, 1.50, 0), (.30, 1.50, 0))), 3, 7, ('#f4ece4', '#ffffff'), 4, .012) for e in (-1, 1)]; s.box(-.15, .15, 1.16, 1.19, .17, .176, '#5a2024'); s.box(-.09, .09, 1.05, 1.12, .17, .178, '#ffe8c0', '#fff8e8'); tubes(s, [(.26, 1.10, 0), (.26, 1.46, 0)], .012, '#ffffff'); s.box(.255, .275, 1.36, 1.46, .0, .16, '#ffc030', '#ffe080'); return s.done('mail')


def qiao3():
    """木拱桥，沿 z 走，长 5、宽 1.7"""
    s = Arch(10); n = 18; Y = lambda z: .10 + .62 * math.cos(z / 5.2 * math.pi)
    for i in range(n): z0, z1 = -2.6 + 5.2 * i / n, -2.6 + 5.2 * (i + 1) / n; k = dim(TB2, .9 + .25 * hs(i, 1)); a, b = Y(z0), Y(z1); s.poly([(-.85, a, z0), (-.85, b, z1 - .02), (.85, b, z1 - .02), (.85, a, z0)], dim(k, 1.1)); s.poly([(-.85, a - .07, z0), (.85, a - .07, z0), (.85, b - .07, z1), (-.85, b - .07, z1)], dim(k, .6)); [s.poly([(e * .85, a - .07, z0), (e * .85, b - .07, z1), (e * .85, b, z1), (e * .85, a, z0)][::-e], k) for e in (-1, 1)]
    for e in (-1, 1):
        tubes(s, [(e * .80, Y(z) - .12, z) for z in [-2.6 + 5.2 * i / 10 for i in range(11)]], .09, TB, k=14); tubes(s, [(e * .84, Y(z) + .74, z) for z in [-2.5 + 5.0 * i / 10 for i in range(11)]], .045, '#fff4e8', k=16); tubes(s, [(e * .84, Y(z) + .40, z) for z in [-2.5 + 5.0 * i / 10 for i in range(11)]], .030, '#fff4e8', k=16)
        for i in range(6): z = -2.5 + i; s.box(e * .84 - .045, e * .84 + .045, Y(z) - .1, Y(z) + .82, z - .045, z + .045, '#e8d8c8', '#fffaf2')
    return s.done('qiao3')


ALL = dict(mill=mill, mill2=lambda: mill(1), sail=sail, sail2=lambda: sail(1), hut=hut, hut2=lambda: hut(1), cart=cart, picnic=picnic, bike=bike, sheep=sheep, sheep2=lambda: sheep('sheep2', 1), mail=mail, qiao3=qiao3)
if __name__ == '__main__':
    reset(); out, only = sys.argv[1], sys.argv[2:]; O = [f() for n, f in ALL.items() if not only or n in only]
    for o in O:
        if o.name in ('cart', 'picnic', 'sheep', 'sheep2'): bake_ao([o], .5, 20)
    export(out, O)
