"""元宵的灯和物件：鲤鱼灯、兔子灯、荷花灯、天灯、宫灯、灯谜架、街灯、乌篷船、画舫、汤圆摊、小方桌、明信片架、邮筒、古井、太湖石。
用法：python3 tools/blender/deng.py /tmp/deng.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cn import *
from kit import _obj
from su import J, hs, foot_, courses, eyebrow, spots
m_ = lambda: mat('masonry', '#ffffff', .92); wd = lambda: mat('timber', '#ffffff', .8); pp = lambda: MATS_['paper'](); br = lambda: mat('brass', '#f0b848', .25)
flat = lambda o, c: tint(o, lambda _: L(c)); up = lambda a, b, y0, y1: (lambda c: mix(L(a), L(b), min(1, max(0, (c.y - y0) / (y1 - y0)))))
def two(s, pts, cols, m='paper', e=.004):
    """薄薄一片，两面都看得见"""
    n = (V(pts[1]) - V(pts[0])).cross(V(pts[-1]) - V(pts[0])); n = n.normalized() * e if n.length > 1e-9 else V((0, 0, e)); s.shell(m).add([s.M @ (V(p) + n) for p in pts], cols); s.shell(m).add([s.M @ (V(p) - n) for p in pts][::-1], cols[::-1])


def fish(name, pal, tail=1.0, seed=1):
    """鲤鱼灯：竹骨糊纸，一片片鳞；头朝 +z，长 2.1（不算尾巴）"""
    s = Arch(seed); red, org, cream, gold, tip = [L(c) for c in pal]; R = spline([(0, .10, 0), (.06, .27, 0), (.17, .44, 0), (.33, .54, 0), (.50, .53, 0), (.68, .42, 0), (.84, .27, 0), (1, .16, 0)], 60)
    def rad(t):
        for a, b in zip(R, R[1:]):
            if a.x <= t <= b.x + 1e-9: return a.y + (b.y - a.y) * (t - a.x) / max(1e-9, b.x - a.x)
        return R[-1].y
    Z = lambda t: 1.15 - 2.1 * t; mid = lambda t: .05 * math.sin(t * math.pi)
    P = lambda t, a, k=0: V((math.sin(a) * (rad(t) * .76 + k), mid(t) + math.cos(a) * (rad(t) * 1.06 + k), Z(t))); skin_ = lambda a: (lambda c: mix(red, org, min(1, max(0, (.75 - c) / .9))) if c > -.15 else mix(org, cream, min(1, (-.15 - c) / .45)))(math.cos(a))
    N, M_ = 24, 22; sh = s.shell('paper')
    for i in range(N):
        for j in range(M_):
            t0, t1, a0, a1 = i / N, (i + 1) / N, j / M_ * TAU, (j + 1) / M_ * TAU; hd = lambda t: .92 if t < .27 else .62; pts = [P(t0, a0), P(t1, a0), P(t1, a1), P(t0, a1)]; sh.add(pts, [dim(skin_(a), hd(t) * (1.0 + .0 * t)) for t, a in ((t0, a0), (t1, a0), (t1, a1), (t0, a1))])
    for a in range(0, M_): p = P(0, a / M_ * TAU); q = P(0, (a + 1) / M_ * TAU); s.shell('paper').add([p, q, V((0, mid(0), Z(0) - .10))], [dim(red, .5)] * 3)
    rows = 14; n = 18
    for r in range(rows):      # 鳞片：根上深，边上一圈金
        t0 = .275 + (.965 - .275) * r / rows; dt = .084
        for j in range(n):
            a = (j + (.5 if r % 2 else 0)) / n * TAU; w = TAU / n * .60; k = skin_(a); pts = [P(t0, a - w * .8, .006), P(t0, a + w * .8, .006)] + [P(min(1, t0 + dt * (.45 + .55 * math.sin(f) ** .8)), a + w * math.cos(f), .014 + .022 * math.sin(f)) for f in [math.pi * e / 6 for e in range(7)]]; c = [dim(k, .74), dim(k, .74)] + [mix(k, gold, .55 + .45 * math.sin(math.pi * e / 6)) for e in range(7)]; ct = P(t0 + dt * .40, a, .022)
            for e in range(1, len(pts)): x, y = pts[e], pts[(e + 1) % len(pts)]; sh.add([ct, y, x], [k, c[(e + 1) % len(pts)], c[e]])
            sh.add([ct, pts[1], pts[0]], [k, c[1], c[0]])
    # 鳃盖：一道金边
    G = [P(.275 + .030 * math.cos(a * 2), a, .020) for a in [i / 40 * TAU for i in range(40)]]; s.put(flat(tube([tuple(p) for p in G], .020, pp(), 6, 60, True), pal[3]))
    def fan(root, tips, ribs=1, wav=.03, c0=red, c1=tip, thick=.012):
        """一把扇子似的鳍：root 到 tips 之间糊纸，每根骨一条亮线，边上起伏"""
        m = 4; n = len(root); g = []
        for i in range(n):
            a, b = V(root[i]), V(tips[i]); d = b - a; g.append([a + d * (j / m) + V((wav * math.sin(j / m * 3.0 + i * 1.1) * (j / m), 0, 0)) for j in range(m + 1)])
        for i in range(n - 1):
            for j in range(m):
                q = [g[i][j], g[i][j + 1], g[i + 1][j + 1], g[i + 1][j]]
                if j == m - 1: mm = (q[1] + q[2]) / 2; mm = mm + (mm - (q[0] + q[3]) / 2) * .30; two(s, [q[0], q[1], mm, q[2], q[3]], [mix(c0, c1, j / m), c1, gold, c1, mix(c0, c1, j / m)])
                else: two(s, q, [mix(c0, c1, v / m) for v in (j, j + 1, j + 1, j)])
        for i in range(0, n, ribs): s.put(tint(tube([tuple(p) for p in g[i]], thick, pp(), 4, 7), lambda c: gold))
    T = [.30 + .44 * i / 10 for i in range(11)]; fan([tuple(P(t, 0, -.01)) for t in T], [(0, P(t, 0).y + .56 * math.sin(math.pi * min(1, .22 + i / 10 * .86)) ** .7 + .04, Z(t) - .16 - .32 * i / 10) for i, t in enumerate(T)])
    b = V((0, mid(1), Z(1) + .03)); K = 9
    for sg in (1, -1): fan([tuple(b + V((0, sg * (.02 + .13 * i / (K - 1)), .06 - .02 * i))) for i in range(K)], [tuple(b + V((.10 * math.sin(i), sg * (math.sin(f) * l), -math.cos(f) * l)) * tail) for i, f, l in [(i, .06 + 1.12 * i / (K - 1), 1.42 - .34 * abs(i / (K - 1) - .72) * 1.5 - (.42 if i == 0 else .16 if i == 1 else 0)) for i in range(K)]], wav=.09)
    for e in (-1, 1):
        a0 = e * 2.02; o = P(.33, a0, -.01); fan([tuple(o + V((0, .05 - .025 * i, .06 - .035 * i))) for i in range(6)], [tuple(o + V((e * .52 * math.cos(f), -.30 - .26 * math.sin(f), .16 - .62 * i / 5))) for i, f in [(i, i / 5 * 1.2) for i in range(6)]], wav=.02)
        o = P(.60, e * 2.62, -.01); fan([tuple(o + V((0, 0, .06 - .03 * i))) for i in range(5)], [tuple(o + V((e * .16, -.34 + .03 * i, -.02 - .10 * i))) for i in range(5)], wav=.02)
        c = P(.125, e * .98, -.015); d = (c - V((0, mid(.125), Z(.125)))).normalized(); s.put(flat(ball(.125, pp(), tuple(c), seg=16), '#fff6dc')); s.put(flat(ball(.086, pp(), tuple(c + d * .056 + V((0, 0, .022))), seg=14), pal[3])); s.put(flat(ball(.064, mat('ink', '#ffffff', .2), tuple(c + d * .086 + V((0, -.006, .036))), seg=12), '#1a1420')); s.put(flat(ball(.020, pp(), tuple(c + d * .134 + V((0, .024, .060))), seg=8), '#ffffff')); q = [V((math.cos(f), math.sin(f), 0)) for f in [i / 16 * TAU for i in range(16)]]; rt = V((0, 0, 1)).rotation_difference(d); s.put(flat(tube([tuple(c + d * .045 + rt @ (v * .128)) for v in q], .016, pp(), 5, 24, True), pal[3]))
        w = P(.035, e * 1.9, .0); s.put(tint(tube([tuple(w), tuple(w + V((e * .10, -.06, .16))), tuple(w + V((e * .24, -.10, .16))), tuple(w + V((e * .34, -.02, .02)))], .017, pp(), 5, 14), lambda c: gold))
    o = P(.74, math.pi, -.01); fan([tuple(o + V((0, 0, .08 - .035 * i))) for i in range(5)], [tuple(o + V((0, -.30 + .02 * i, -.04 - .11 * i))) for i in range(5)], wav=.02); s.put(flat(tube([(math.cos(f) * .085, mid(0) + math.sin(f) * .115, Z(0) + .005) for f in [i / 14 * TAU for i in range(14)]], .030, pp(), 6, 24, True), pal[1])); return s.done(name)


def tu():
    """兔子灯：一圈圈纸须，红眼睛，底下四个木轮，前面一根牵绳"""
    s = Arch(3); W0, W1 = L('#ecd6bc'), L('#e09a5c')
    def furry(c, rx, ry, rz, rows, n, l):
        s.put(tint(ball(1, pp(), c, (rx, ry, rz), 18), lambda p: mix(W1, W0, .5 + (p.y - c[1]) / ry * .5)))
        for r in range(rows):
            f = .30 + (math.pi * .82 - .30) * r / (rows - 1); y0 = math.cos(f); rr = math.sin(f)
            for j in range(n):
                a = (j + r % 2 * .5) / n * TAU; w = TAU / n * .44; p = lambda ang, k, dy: V((c[0] + math.sin(ang) * rr * rx * k, c[1] + y0 * ry * (1.02) + dy, c[2] + math.cos(ang) * rr * rz * k)); q = [p(a - w, 1.02, 0), p(a + w, 1.02, 0), p(a, 1.16, -l)]; s.shell('paper').add(q[::-1] if 0 else q, [W0, W0, mix(W0, L('#ffb8a0'), .7)]); s.shell('paper').add(q[::-1], [W0, W0, W1])
    furry((0, .56, -.10), .30, .30, .44, 7, 22, .11); furry((0, .80, .40), .22, .22, .24, 5, 16, .07)
    for e in (-1, 1):
        ear = plate([(math.sin(f) * .075, .20 + math.cos(f) * .22) for f in [i / 14 * TAU for i in range(14)]], .035, pp(), r=.012, seg=1, pos=(e * .10, .96, .34), rot=(-.30, 0, -e * .20)); s.put(flat(ear, '#ecd6bc')); ear = plate([(math.sin(f) * .042, .20 + math.cos(f) * .16) for f in [i / 12 * TAU for i in range(12)]], .02, pp(), r=0, pos=(e * .102, .962, .366), rot=(-.30, 0, -e * .20)); s.put(flat(ear, '#ff9a90')); s.put(flat(ball(.040, pp(), (e * .125, .86, .595), seg=10), '#f03028')); s.put(flat(ball(.055, pp(), (e * .13, .755, .575), (1, .7, .5), 8), '#ffb0a0'))
        for z in (.26, -.42): o = lathe([(0, -.03), (.115, -.03), (.125, 0), (.115, .03), (0, .03)], wd(), 14, rot=(0, 0, math.pi / 2)); o.data.transform(Matrix.Translation((e * .27, .125, z))); s.put(tint(o, lambda c: mix(L('#a83a30'), L('#f0b060'), 1 if math.hypot(c.y - .125, c.z - (.26 if c.z > 0 else -.42)) < .06 else 0)))
    s.put(flat(ball(.030, pp(), (0, .80, .645), seg=8), '#e84a40')); [s.put(flat(tube([(-.28, .125, z), (.28, .125, z)], .018, wd(), 5, 2), '#8c5a40')) for z in (.26, -.42)]; s.put(flat(box(.10, .05, .84, wd(), (0, .19, -.08), r=.01), '#a0694c')); s.put(flat(box(.10, .05, .84, wd(), (0, .19, -.08), r=.01), '#a0694c')); furry((0, .62, -.56), .10, .10, .10, 3, 10, .04)
    s.put(flat(tube([(0, .24, .34), (0, .16, .70), (.10, .10, 1.05), (.24, .16, 1.30), (.34, .55, 1.42)], .011, wd(), 4, 22), '#d8402c')); s.put(flat(tube([(.34, .55, 1.42), (.44, 1.0, 1.10)], .020, wd(), 6, 2), '#c89058')); o = s.done('tu'); return o


def he():
    """荷花灯：荷叶托着两层花瓣，中间一点烛光"""
    s = Arch(4); s.put(tint(lathe([(0, .02), (.30, .02), (.40, .05), (.38, .06), (.28, .045), (0, .045)], m_(), 14), lambda c: mix(L('#3f8a78'), L('#8cc8a0'), math.hypot(c.x, c.z) / .4))); a0, a1 = L('#ff6a8c'), L('#ffd0c8')
    for n, r0, r1, h, w, o in ((8, .10, .33, .20, .125, 0), (8, .08, .22, .27, .105, .39)):
        for i in range(n):
            a = i / n * TAU + o; d = V((math.sin(a), 0, math.cos(a))); t = V((d.z, 0, -d.x)); p = [d * r0 + V((0, .05, 0)), d * (r0 + r1) * .56 + V((0, .05 + h * .34, 0)), d * r1 + V((0, .05 + h * .80, 0)), d * (r1 + .02) + V((0, .05 + h, 0))]; wd_ = [w * .45, w, w * .72, 0]; c = [mix(a0, a1, k) for k in (.95, .6, .22, 0)]
            for k in range(3): q = [p[k] - t * wd_[k], p[k] + t * wd_[k], p[k + 1] + t * wd_[k + 1], p[k + 1] - t * wd_[k + 1]]; cs = [c[k], c[k], c[k + 1], c[k + 1]]; q, cs = (q, cs) if k < 2 else (q[:3], cs[:3]); two(s, q, cs, e=.003)
    s.put(tint(lathe([(.045, .05), (.050, .16), (.02, .20), (.03, .22), (.0, .31)], pp(), 8), lambda c: L('#fff2c0') if c.y > .19 else L('#ffc070'))); return s.done('he')


def tian():
    """天灯"""
    s = Arch(5); s.put(tint(lathe([(.30, 0), (.38, .22), (.44, .56), (.42, .80), (.28, .96), (0, 1.0)], pp(), 10, cap=False), lambda c: mix(L('#fff0a8'), L('#ff6a2c'), min(1, max(0, c.y / .85))))); s.put(tint(lathe([(.0, .90), (.26, .88), (.36, .60), (.29, .01)], pp(), 10, cap=False), lambda c: L('#ffe8a0'))); s.put(flat(tube([(math.cos(f) * .30, 0, math.sin(f) * .30) for f in [i / 10 * TAU for i in range(10)]], .016, wd(), 4, 20, True), '#c08a50')); return s.done('tian')


def gong_(s, x, y, z, k=1.0, pat=0):
    """六角宫灯，y 是挂钩的高度"""
    M0 = s.M; s.M = M0 @ Matrix.Translation((x, y - 1.02 * k, z)) @ Matrix.Scale(k, 4); C, C2, G = '#b03a30', '#e0604c', '#ffe08c'; hexa = lambda r, i: (math.sin(i / 6 * TAU) * r, math.cos(i / 6 * TAU) * r)
    for i in range(6):
        for r0, r1, y0, y1, m, a, b in ((.235, .275, .20, .62, 'paper', '#ffcf80', '#fff0c4'), (.15, .19, .70, .80, 'paper', '#ffb060', '#ffe0a0')): p, q, u, v = hexa(r0, i), hexa(r0, i + 1), hexa(r1, i + 1), hexa(r1, i); s.q((p[0], y0, p[1]), (q[0], y0, q[1]), (u[0], y1, u[1]), (v[0], y1, v[1]), a, b, m)
        for r0, r1, y0, y1, a in ((.25, .25, .15, .20, C2), (.30, .33, .62, .70, C2), (.20, .22, .80, .85, C)): p, q, u, v = hexa(r0, i), hexa(r0, i + 1), hexa(r1, i + 1), hexa(r1, i); s.q((p[0], y0, p[1]), (q[0], y0, q[1]), (u[0], y1, u[1]), (v[0], y1, v[1]), a, dim(a, 1.3)); s.q((v[0], y1, v[1]), (u[0], y1, u[1]), (0, y1, 0), (0, y1, 0), dim(a, 1.2)) if 0 else s.poly([(v[0], y1, v[1]), (u[0], y1, u[1]), (0, y1, 0)], dim(a, 1.2)); s.poly([(q[0], y0, q[1]), (p[0], y0, p[1]), (0, y0, 0)], dim(a, .7))
        a = hexa(.255, i); b = hexa(.295, i); s.put(flat(tube([(a[0], .18, a[1]), (b[0], .64, b[1])], .016, wd(), 4, 2), C2)) ; e = hexa(.34, i); s.put(flat(tube([(b[0], .69, b[1]), (e[0] * 1.10, .72, e[1] * 1.10), (e[0] * 1.24, .82, e[1] * 1.24)], .015, wd(), 4, 6), G)); f = (e[0] * 1.24, .80, e[1] * 1.24); s.box(f[0] - .014, f[0] + .014, .46, .80, f[2] - .014, f[2] + .014, '#c8281e', '#ff7a4a', skip='t')
        m = hexa(.262, i + .5); d = V((math.sin((i + .5) / 6 * TAU), 0, math.cos((i + .5) / 6 * TAU))); t = V((d.z, 0, -d.x)); o = V((m[0] * .905, .38, m[1] * .905)); [s.poly([tuple(o + d * .006 + t * (u + math.cos(g) * w) + V((0, v + math.sin(g) * w, 0))) for g in [h / 6 * TAU for h in range(6)]], c, 'paper') for u, v, w, c in ((-.03, .05, .030, '#f0503c'), (.05, -.02, .026, '#f0503c'), (-.055, -.07, .022, '#ff8a6a'), (.02, .13, .020, '#ff8a6a'))]
    s.box(-.012, .012, .85, 1.02, -.012, .012, '#5a3030', skip='tb'); s.box(-.05, .05, .02, .15, -.05, .05, '#c8281e', '#ff7a4a'); s.box(-.03, .03, -.22, .02, -.03, .03, '#c8281e', '#ff6a3a', skip='t'); s.M = M0


def gong(): s = Arch(6); gong_(s, 0, 0, 0); return s.done('gong')


def pole():
    """街灯：石座木杆，弯头上挂一盏宫灯"""
    s = Arch(7); C, C2 = J['wood'], J['wood2']; s.box(-.22, .22, 0, .30, -.22, .22, J['stone'], J['stone2'], skip='d'); s.box(-.075, .075, .30, 3.25, -.075, .075, C, C2, skip='d'); s.box(-.11, .11, .30, .42, -.11, .11, C2, dim(C2, 1.3)); s.box(-.10, .10, 3.25, 3.36, -.10, .10, C2, dim(C2, 1.3)); s.put(flat(tube([(0, 2.55, 0), (.30, 2.72, 0), (.44, 3.0, 0), (.72, 3.06, 0), (.92, 2.96, 0)], .036, wd(), 6, 20), C2)); s.put(flat(tube([(0, 3.05, 0), (.44, 3.02, 0)], .028, wd(), 6, 2), C2)); s.put(flat(tube([(.92, 2.96, 0), (1.0, 3.02, 0), (.95, 3.10, 0), (.88, 3.05, 0)], .022, wd(), 5, 10), C2)); gong_(s, .84, 3.02, 0, .92); return s.done('pole')


def deng():
    """灯谜架：石座木柱，顶上一道小瓦檐，花格梁下挂四盏宫灯，灯下垂着谜条（字在网页里写）"""
    s = Cn(8, J, 0); C, C2 = J['wood'], J['wood2']; W = 4.4; M0 = s.M
    for x in (-W / 2, W / 2): s.box(x - .24, x + .24, 0, .42, -.34, .34, J['stone'], J['stone2'], skip='d'); s.box(x - .09, x + .09, .42, 3.0, -.09, .09, C, C2, skip='d'); [s.put(flat(tube([(x, 1.05, 0), (x, .62, e * .34)], .035, wd(), 5, 2), C2)) for e in (-1, 1)]
    for y0, y1 in ((2.34, 2.46), (2.86, 3.0)): s.box(-W / 2 - .3, W / 2 + .3, y0, y1, -.07, .07, C, C2)
    n = 14
    for i in range(n): x = -W / 2 + .1 + (W - .2) * (i + .5) / n; s.box(x - .015, x + .015, 2.46, 2.86, -.02, .02, C2, dim(C2, 1.2), skip='tb'); i % 2 and s.box(x - .15, x + .15, 2.62, 2.69, -.03, .03, '#b8443a', '#ff8a6a')
    for e in (0, math.pi): s.M = M0 @ Matrix.Rotation(e, 4, 'Y'); s.slope(lambda v: W / 2 + .55, lambda v: .62 * (1 - v), 3.02, .46, .10, .24)
    s.M = M0; s.spine([(-W / 2 - .58, 3.68, 0), (-W / 4, 3.46, 0), (0, 3.44, 0), (W / 4, 3.46, 0), (W / 2 + .58, 3.68, 0)], .12, .15)
    for i in range(4): gong_(s, -1.62 + i * 1.08, 2.36, 0, .74, i)
    s.box(-.62, .62, 3.03, 3.44, .52, .56, '#7c2c28', '#a83a30'); s.box(-.67, .67, 2.99, 3.48, .50, .535, '#d89a3c', '#ffe08c', skip='b'); return s.done('deng')


def hull(s, LEN, B, H, sheer, a='#7a5044', b='#c08468', ia='#946650', ib='#dcae88', n=18, trim='#c89068', deck=.18, blunt=.20):
    """木船壳，沿 x，船头朝 +x；底在 y=0"""
    X = lambda t: LEN * (t - .5); e = lambda t: abs(2 * t - 1); w = lambda t: max(blunt * B * .5, B / 2 * (1 - e(t) ** 3.0) ** .62); yt = lambda t: H + sheer * e(t) ** 2.4; yb = lambda t: sheer * .72 * e(t) ** 2.2
    for i in range(n):
        t0, t1 = i / n, (i + 1) / n
        for sz in (1, -1):
            prof_ = lambda t, k: (X(t), yb(t) + (yt(t) - yb(t)) * k, sz * w(t) * (.60 + .40 * k ** .6)); K = (0, .3, .62, 1)
            for k0, k1 in zip(K, K[1:]): q = [prof_(t0, k0), prof_(t1, k0), prof_(t1, k1), prof_(t0, k1)]; c0, c1 = mix(L(a), L(b), k0), mix(L(a), L(b), k1); g = 1.0 - .10 * (round(k0 * 10) % 2); s.q(*(q if sz > 0 else [q[1], q[0], q[3], q[2]]), dim(c0, g), dim(c1, g))
            inn = lambda t, k: (X(t), yb(t) + deck + (yt(t) - yb(t) - deck) * k, sz * (w(t) * (.66 + .34 * k ** .6) - .06)); q = [inn(t1, 0), inn(t0, 0), inn(t0, 1), inn(t1, 1)]; s.q(*(q if sz > 0 else [q[1], q[0], q[3], q[2]]), ia, ib)
            for lo, hi, ow in ((-.05, .05, .05),): A, B_ = [(X(t), yt(t), w(t)) for t in (t0, t1)]; O = lambda p, d, y: (p[0], p[1] + y, sz * (p[2] + d)); q = [O(A, ow, lo), O(B_, ow, lo), O(B_, ow, hi), O(A, ow, hi)]; s.q(*(q if sz > 0 else [q[1], q[0], q[3], q[2]]), dim(trim, .8), trim); q = [O(A, ow, hi), O(B_, ow, hi), O(B_, -.09, hi), O(A, -.09, hi)]; s.q(*(q if sz > 0 else [q[1], q[0], q[3], q[2]]), trim, dim(trim, 1.15)); q = [O(B_, -.09, lo), O(A, -.09, lo), O(A, -.09, hi), O(B_, -.09, hi)]; s.q(*(q if sz > 0 else [q[1], q[0], q[3], q[2]]), dim(trim, .7), trim)
        q = lambda t, k, y: (X(t), y, k * w(t) * .72); y0, y1 = yb(t0) + deck, yb(t1) + deck; s.q((X(t0), y0, w(t0) * .70), (X(t1), y1, w(t1) * .70), (X(t1), y1, -w(t1) * .70), (X(t0), y0, -w(t0) * .70), dim(ib, .72 + .16 * (i % 2)), dim(ib, .72 + .16 * (i % 2)))
    for t, sx in ((0, -1), (1, 1)): x = X(t); W_ = w(t); q = [(x, yb(t), W_ * .6 * sx), (x, yb(t), -W_ * .6 * sx), (x, yt(t) + .05, -W_ * sx), (x, yt(t) + .05, W_ * sx)]; s.poly(q, dim(b, .9)); s.poly(q[::-1], dim(ib, .8))
    return X, w, yt, yb


def wupeng():
    """乌篷船：三截黑篷，船头一盏灯，船尾一支橹；舱里小桌茶壶"""
    s = Cn(9, J, 0); X, w, yt, yb = hull(s, 6.0, 1.46, .52, .40)
    def awn(x0, x1, r, h, y, off):
        n = 12; m = max(2, round((x1 - x0) / .17)); P = lambda f, k: (math.cos(f) * (r + k), y + math.sin(f) ** .86 * (h + k))
        for i in range(n):
            f0, f1 = math.pi * i / n, math.pi * (i + 1) / n
            for j in range(m):
                a, b = x0 + (x1 - x0) * j / m, x0 + (x1 - x0) * (j + 1) / m; (z0, y0), (z1, y1) = P(f0, 0), P(f1, 0); k = .86 + .28 * ((i + j) % 2); c = dim(mix(L('#565272'), L('#a49cc4'), math.sin((f0 + f1) / 2) ** 2), k); s.poly([(a, y0, z0), (b, y0, z0), (b, y1, z1), (a, y1, z1)][::-1], c); (z0, y0), (z1, y1) = P(f0, -.035), P(f1, -.035); s.poly([(a, y0, z0), (b, y0, z0), (b, y1, z1), (a, y1, z1)], '#8c6848')
        for x in (x0, x1, (x0 + x1) / 2): s.put(flat(tube([(x, P(f, .012)[1], P(f, .012)[0]) for f in [math.pi * i / 16 for i in range(17)]], .026, wd(), 5, 20), '#c89a62'))
    awn(-.75, 1.05, .70, .86, .60, 0); awn(-1.75, -.62, .64, .74, .60, 1); awn(.92, 1.85, .64, .72, .60, 1)
    for x in (-2.25, 2.15): s.box(x - .16, x + .16, .52, .59, -w(.5 + x / 6) + .05, w(.5 + x / 6) - .05, '#a87458', '#e0ac88')
    s.box(-.42, .42, .46, .52, -.26, .26, '#a06a50', '#d89a78'); [s.box(a * .36 - .03, a * .36 + .03, .2, .46, b * .2 - .03, b * .2 + .03, J['wood'], J['wood2'], skip='td') for a in (-1, 1) for b in (-1, 1)]; s.put(tint(lathe([(.02, 0), (.10, .01), (.13, .08), (.10, .15), (.04, .17), (.02, .21)], m_(), 10, (.08, .52, 0)), up('#8c5a4a', '#d8926c', .5, .7))); [s.put(flat(lathe([(.02, 0), (.045, .05), (.04, .05), (.015, .015)], m_(), 8, (x, .52, z)), '#e8f0ec')) for x, z in ((-.2, .12), (-.24, -.1))]; s.lamp(0, 1.40, 0, .13, False)
    s.put(flat(tube([(2.62, .70, 0), (2.70, 1.35, 0), (2.92, 1.72, 0), (3.12, 1.70, 0)], .022, wd(), 5, 14), '#b88a58')); s.lamp(3.08, 1.70, 0, .17); s.put(flat(tube([(-2.35, .95, .18), (-3.55, .55, .55), (-4.3, .02, .78)], .032, wd(), 6, 10), '#a07850')); o = plate([(-.09, -.5), (.09, -.5), (.075, .45), (-.075, .45)], .025, wd(), r=.006, seg=1); o.data.transform(Matrix.Translation((-4.5, -.14, .85)) @ Matrix.Rotation(-1.15, 4, 'Z') @ Matrix.Rotation(1.2, 4, 'Y')); s.put(flat(o, '#b88a62')); s.box(-2.42, -2.28, .62, .98, .14, .22, J['wood'], J['wood2']); return s.done('wupeng')


def huafang():
    """画舫：朱漆船身，船头歇山小亭，中间一排花格窗的长舱，船尾小楼；檐下两串灯"""
    s = Cn(10, dict(J, wood='#b03c30', wood2='#ec6c50', door='#c8503c', wall='#fff0d8'), 0); LEN = 12.4; X, w, yt, yb = hull(s, LEN, 3.1, .92, .62, '#8c3430', '#e05a48', '#9a6450', '#dca880', 24, '#ffd070', .62, .34); y = .92; M0 = s.M; C = s.st['wood']
    s.box(-4.9, 4.9, y - .10, y, -1.32, 1.32, '#8c5a48', '#c89070')
    W, D = 5.0, 2.05; s.body(W, D, y, y + 2.0, .10); s.posts(W, D, y, y + 2.0, 4, 1, .07)
    for e in (0, math.pi): s.M = M0 @ Matrix.Rotation(e, 4, 'Y'); [s.door(-W / 2 + W * i / 4 + .08, -W / 2 + W * (i + 1) / 4 - .08, y + .02, y + 1.80, D / 2 - .02, 3, 1) for i in range(4)]
    s.M = M0; s.gable(W, D, y + 2.0, .78, (.30, .42), .16)
    for cx, k, hh in ((3.95, 1.86, 2.10), (-3.85, 1.95, 2.15)):
        s.M = M0 @ Matrix.Translation((cx, 0, 0)); [s.box(a * k / 2 - .07, a * k / 2 + .07, y, y + hh, b * k / 2 - .07, b * k / 2 + .07, '#a83228', '#d8503c', skip='td') for a in (-1, 1) for b in (-1, 1)]
        for ry in range(4): s.M = M0 @ Matrix.Translation((cx, 0, 0)) @ Matrix.Rotation(ry * math.pi / 2, 4, 'Y'); s.box(-k / 2, k / 2, y + hh - .34, y + hh, k / 2 - .06, k / 2 + .06, C, s.st['wood2']); [s.box(x - .05, x + .05, y + hh - .28, y + hh - .08, k / 2 + .06, k / 2 + .08, '#ffc860', '#ffe8a0') for x in (-.6, -.3, 0, .3, .6)]; (ry % 2 == 0 or cx < 0 and ry == 3) and s.rail(-k / 2, k / 2, y, k / 2, .50, '#c8584a'); cx < 0 and ry % 2 == 0 and s.lattice(-k / 2 + .12, k / 2 - .12, y + .62, y + hh - .40, k / 2 - .02, 1, 0)
        s.M = M0 @ Matrix.Translation((cx, 0, 0)); s.hip(k, k, y + hh, 1.25, .62, .62, gab=.42 if cx > 0 else 0); [s.lamp(a * (k / 2 + .40), y + hh + .10, b * (k / 2 + .40), .17) for a in (-1, 1) for b in (-1, 1)]; s.lamp(0, y + hh - .08, 0, .22)
    s.M = M0
    for i in range(5):
        for e in (-1, 1): s.lamp(-2.0 + i, y + 1.98, e * (D / 2 + .32), .16)
    for sz in (0, math.pi):      # 船帮上一圈描金花板
        s.M = M0 @ Matrix.Rotation(sz, 4, 'Y')
        for i in range(12): x = -4.4 + i * .8; t = .5 + x / LEN * (1 if sz == 0 else 1); z = w(t) + .01; s.poly([(x + math.cos(f) * .16, .66 + math.sin(f) * .11, z * .985 + .02) for f in [g / 8 * TAU for g in range(8)]], '#ffcf70')
    s.M = M0; return s.done('huafang')


def tang():
    """汤圆摊：木推车，大锅冒着热气，一屉屉糯米圆子，青花碗一摞，靛蓝布棚"""
    s = Cn(11, J, 0); C, C2 = J['wood'], J['wood2']; W, D = 2.5, 1.15
    s.box(-W / 2, W / 2, .32, .92, -D / 2, D / 2, C, C2); s.box(-W / 2 - .08, W / 2 + .08, .92, 1.0, -D / 2 - .06, D / 2 + .12, '#b07a5c', '#e8b490'); [s.box(-W / 2 + .1 + i * .575, -W / 2 + .1 + i * .575 + .50, .40, .84, D / 2, D / 2 + .025, C2, dim(C2, 1.3), skip='b') for i in range(4)]
    for x in (-W / 2 + .35, W / 2 - .35):
        for e in (-1, 1):
            o = lathe([(.30, -.035), (.36, -.035), (.36, .035), (.30, .035), (.30, -.035)], wd(), 22, cap=False); o.data.transform(Matrix.Translation((x, .36, e * (D / 2 + .08))) @ Matrix.Rotation(math.pi / 2, 4, 'X')); s.put(flat(o, '#8c5a44')); [s.box(x + math.cos(f) * .17 - .17 * abs(math.cos(f)) - .02, x + math.cos(f) * .17 + .17 * abs(math.cos(f)) + .02, .36 + math.sin(f) * .17 - .17 * abs(math.sin(f)) - .02, .36 + math.sin(f) * .17 + .17 * abs(math.sin(f)) + .02, e * (D / 2 + .08) - .02, e * (D / 2 + .08) + .02, '#8c5a44') for f in (0, math.pi / 2)]
    for x in (-W / 2 + .06, W / 2 - .06): [s.box(x - .045, x + .045, 1.0, 2.62 if z > 0 else 2.90, z - .045, z + .045, C, C2, skip='d') for z in (-D / 2 + .06, D / 2 - .02)]
    n = 10
    for i in range(n):      # 布棚一道靛蓝一道白，前沿剪成波浪
        x0, x1 = -W / 2 - .25 + (W + .5) * i / n, -W / 2 - .25 + (W + .5) * (i + 1) / n; k = L('#35588c') if i % 2 == 0 else L('#f4ece0'); two(s, [(x0, 2.52, D / 2 + .55), (x1, 2.52, D / 2 + .55), (x1, 3.0, -D / 2 - .15), (x0, 3.0, -D / 2 - .15)], [k] * 4, 'masonry', .012); two(s, [(x0, 2.52, D / 2 + .555), (x0, 2.36, D / 2 + .57), ((x0 + x1) / 2, 2.28, D / 2 + .575), (x1, 2.36, D / 2 + .57), (x1, 2.52, D / 2 + .555)], [k, dim(k, .9), dim(k, .85), dim(k, .9), k], 'masonry', .008)
    s.put(tint(lathe([(.30, 0), (.36, .04), (.37, .22), (.40, .25), (.40, .28), (.33, .28), (.32, .20), (0, .20)], m_(), 24, (.62, 1.0, 0)), lambda c: mix(L('#3a3640'), L('#8c8894'), (c.y - 1) / .28) if math.hypot(c.x - .62, c.z) > .32 or c.y < 1.15 else L('#fff4e0')))
    R = random.Random(3); [s.put(flat(ball(.052, m_(), (.62 + math.cos(f) * r, 1.22, math.sin(f) * r), (1, .8, 1), 8), '#fffaf0')) for f, r in [(R.random() * TAU, .06 + .20 * R.random() ** .6) for _ in range(13)]]
    for k in range(2):      # 竹匾，码着一排排圆子
        cx, cz = -.80, -.20 + k * .0; y = 1.0 + k * .17; s.put(tint(lathe([(0, .02), (.30, .02), (.34, .10), (.31, .10), (.28, .045), (0, .045)], wd(), 22, (cx, y, cz)), lambda c: L('#d8a868')));
    [s.put(flat(ball(.046, m_(), (-.80 + math.cos(f) * r, 1.255, -.20 + math.sin(f) * r), seg=8), '#fffaf0')) for r, m in ((0, 1), (.10, 6), (.20, 11)) for f in [i / m * TAU for i in range(m)]]
    bowl = lambda x, y, z: s.put(tint(lathe([(.05, 0), (.06, .015), (.105, .075), (.12, .10), (.108, .10), (.05, .03), (0, .025)], m_(), 14, (x, y, z)), lambda c: L('#f8f6f0') if abs(c.y - y - .06) > .018 or math.hypot(c.x - x, c.z - z) < .07 else L('#4a78b8')))
    for i in range(5): bowl(.02, 1.0 + i * .035, -.25)
    for i in range(4): bowl(-.24, 1.0 + i * .035, -.30)
    bowl(.08, 1.0, .32); bowl(-.24, 1.0, .34); [s.put(flat(ball(.038, m_(), (x + a, 1.085, z + b), seg=8), '#fffaf0')) for x, z in ((.08, .32), (-.24, .34)) for a, b in ((0, .035), (.035, -.02), (-.035, -.02))]
    s.box(-.98, -.60, 1.0, 1.22, .18, .42, '#c86a4a', '#f09a6a'); s.lamp(-W / 2 - .12, 2.46, D / 2 + .42, .20); s.lamp(W / 2 + .12, 2.46, D / 2 + .42, .20); s.box(-.68, .68, .38, .86, D / 2 + .01, D / 2 + .032, '#d89a3c', '#ffe08c'); return s.done('tang')


def zhuo():
    """小方桌、两条长凳，桌上两碗汤圆"""
    s = Arch(12); C, C2 = J['wood'], J['wood2']; T, T2 = '#a06a50', '#dca080'; s.box(-.55, .55, .70, .78, -.55, .55, T, T2); s.box(-.48, .48, .60, .70, -.48, .48, C, C2, skip='t'); [s.box(a * .46 - .045, a * .46 + .045, 0, .62, b * .46 - .045, b * .46 + .045, C, C2, skip='td') for a in (-1, 1) for b in (-1, 1)]
    for e in (-1, 1): s.box(-.56, .56, .40, .46, e * .98 - .14, e * .98 + .14, T, T2); [s.put(flat(tube([(a * .42, .40, e * .98 + b * .07), (a * .48, 0, e * .98 + b * .13)], .034, wd(), 5, 2), C2)) for a in (-1, 1) for b in (-1, 1)]
    for x, z in ((-.12, .26), (.14, -.24)):
        s.put(tint(lathe([(.05, 0), (.06, .015), (.115, .08), (.13, .11), (.118, .11), (.09, .08), (0, .08)], m_(), 16, (x, .78, z)), lambda c, x=x, z=z: L('#fff0d8') if math.hypot(c.x - x, c.z - z) < .095 and c.y > .84 else (L('#4a78b8') if abs(c.y - .845) < .018 else L('#f8f6f0')))); [s.put(flat(ball(.040, m_(), (x + a, .872, z + b), (1, .8, 1), 8), '#fffaf0')) for a, b in ((0, .045), (.045, -.02), (-.045, -.02), (.0, -.05))]; s.put(flat(tube([(x + .06, .87, z), (x + .20, .93, z + .03)], .012, m_(), 5, 3), '#e8ecf0'))
    s.lampy = None; return s.done('zhuo')


def rack():
    """明信片架：斜着的木架，三层小搁板，顶上一块小匾"""
    s = Arch(13); C, C2 = J['wood2'], '#c89070'; W = 1.7; M0 = s.M; s.M = M0 @ Matrix.Rotation(-.20, 4, 'X')
    for x in (-W / 2, W / 2): s.box(x - .045, x + .045, 0, 1.86, -.04, .04, C, C2)
    s.box(-W / 2, W / 2, .28, 1.80, -.045, -.015, '#e8d0b0', '#fff0d8'); [s.box(-W / 2 - .02, W / 2 + .02, y, y + .05, -.04, .15, C, C2) for y in (.30, .82, 1.34)]; [s.box(-W / 2 - .02, W / 2 + .02, y + .05, y + .09, .12, .15, C, C2) for y in (.30, .82, 1.34)]; s.box(-W / 2 - .08, W / 2 + .08, 1.84, 1.94, -.07, .09, C, C2); s.box(-.52, .52, 1.94, 2.22, -.03, .03, '#3a5a54', '#5a8078'); s.box(-.56, .56, 1.91, 2.25, -.05, .0, C, C2); s.M = M0
    for x in (-W / 2, W / 2): s.put(flat(tube([(x, 1.62, -.36), (x, 0, -.86)], .040, wd(), 5, 2), C)); s.put(flat(tube([(x, .55, -.10), (x, .55, -.66)], .025, wd(), 5, 2), C))
    return s.done('rack')


def tong():
    """老邮筒：墨绿圆身，黄铜色一道箍，圆顶"""
    s = Arch(14); G0, G1 = '#1f5c4c', '#3c9478'; s.put(tint(lathe([(.36, 0), (.36, .10), (.31, .14), (.31, 1.12), (.37, 1.16), (.37, 1.24), (.33, 1.28), (.25, 1.42), (.10, 1.50), (.05, 1.56), (0, 1.57)], mat('lacquer', '#ffffff', .32), 26), up(G0, G1, -.2, 1.5))); s.put(flat(lathe([(.314, .86), (.322, .87), (.322, .93), (.314, .94)], br(), 26, cap=False), '#ffd880')); s.box(-.15, .15, 1.0, 1.06, .28, .335, '#0c241e', '#0c241e'); s.box(-.18, .18, 1.06, 1.09, .28, .37, G0, G1); s.box(-.13, .13, .40, .76, .285, .325, dim(G1, 1.1), dim(G1, 1.3)); s.box(-.10, .10, .58, .72, .325, .332, '#f8f0d8', '#fffaf0'); s.box(.06, .09, .46, .52, .325, .345, '#ffd880'); return s.done('tong')


def jing():
    """古井：八角石井圈，井口绳磨出的沟，旁边一只木桶"""
    s = Arch(15); s.put(tint(lathe([(.98, 0), (.98, .10), (.62, .12), (.58, .20), (.64, .62), (.60, .70), (.42, .70), (.40, .60), (.40, .05), (0, .02)], m_(), 8, smooth_angle=.3), lambda c: L('#202a38') if math.hypot(c.x, c.z) < .41 else mix(L('#7f8a98'), L('#d8dedc'), .3 + .6 * NS(c.x * 3, c.y * 3, c.z * 3) + c.y * .5)))
    x, z = .95, .55; s.put(tint(lathe([(.17, 0), (.21, .30), (.19, .30), (.16, .03), (0, .03)], wd(), 14, (x, .10, z)), up('#7c5240', '#c08a68', .1, .4))); [s.put(flat(lathe([(r, y), (r + .012, y), (r + .014, y + .03), (r + .002, y + .03)], br(), 14, (x, .10, z), cap=False), '#c89a58')) for r, y in ((.178, .05), (.198, .20))]; s.put(flat(tube([(x - .20, .40, z), (x - .10, .56, z), (x + .10, .56, z), (x + .20, .40, z)], .014, wd(), 5, 12), '#d8b888')); s.put(flat(tube([(x, .55, z), (.70, .30, .62), (.50, .12, .75), (.25, .11, .85), (.42, .11, 1.0), (.62, .11, .92)], .016, wd(), 5, 30), '#d8c090')); return s.done('jing')


def hu(name='hu', seed=1):
    """太湖石：瘦、皱、漏、透"""
    R = random.Random(seed); B = []; P = {}
    pts = [(0, -.1, 0, .46), (-.24, .42, .05, .30), (.30, .40, -.04, .26), (-.36, .92, -.02, .22), (.06, .86, .10, .20), (.44, .98, .0, .22), (-.18, 1.36, .06, .24), (.30, 1.46, -.05, .22), (.04, 1.86, .0, .26), (-.30, 1.86, .02, .15), (.40, 2.02, .04, .18), (.14, 2.34, .0, .20), (.0, 2.66, .02, .10)]
    if seed == 2: pts = [(x * 1.35 + .10 * y, y * .66, z * 1.4, r * .95) for x, y, z, r in pts]
    E = [(0, 1), (0, 2), (1, 3), (1, 4), (2, 4), (2, 5), (3, 6), (4, 6), (4, 7), (5, 7), (6, 8), (7, 8), (6, 9), (7, 10), (8, 11), (10, 11), (11, 12)]
    for a, b in E: p, q = pts[a], pts[b]; B.append((p[:3], p[3], q[:3], q[3]))
    o = skin(B, m_(), 2); rough(o, .085, 2.6, seed); rough(o, .035, 7.0, seed + 3); o.data.shade_flat() if 0 else None; slim(o, .55); return join([tint(o, lambda c: mix(L('#66748a'), L('#eef0ec'), .30 + .75 * NS(c.x * 2.4, c.y * 1.4, c.z * 2.4 + seed) + .16 * c.y))], name)


ALL = dict(yu=lambda: fish('yu', ('#c8140e', '#ee3c14', '#ffc070', '#ffd05a', '#ff9a50')), yujin=lambda: fish('yujin', ('#d86a08', '#f4981c', '#ffe09a', '#ffe880', '#ffcf78'), .9, 2), yulan=lambda: fish('yulan', ('#0a3f8c', '#1a86b8', '#a8e8d8', '#ffd878', '#58c8d4'), 1.1, 3), tu=tu, he=he, tian=tian, gong=gong, pole=pole, deng=deng, wupeng=wupeng, huafang=huafang, tang=tang, zhuo=zhuo, rack=rack, tong=tong, jing=jing, hu=hu, hu2=lambda: hu('hu2', 2))
SOFT = ('tang', 'zhuo', 'rack', 'tong', 'jing', 'hu', 'hu2', 'wupeng', 'pole')
if __name__ == '__main__':
    reset(); out, only = sys.argv[1], sys.argv[2:]; O = [f() for n, f in ALL.items() if not only or n in only]
    for o in O:
        if o.name in SOFT: bake_ao([o], .5, 20)
    export(out, O); spots()
