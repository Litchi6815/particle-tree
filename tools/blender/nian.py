"""春节的物件：石阶、石栏杆、挡土墙、灯杆、灯笼、金橘树、大鼓、鞭炮、糖葫芦、戴虎头帽的雪人、年货桌、抱鼓石、雪堆。
用法：python3 tools/blender/nian.py /tmp/n.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cn import *
from kit import _obj
from plants import Grow, GA
import terrace as T_
sm = T_.sm; col = T_.col; UPV = V((0, 1, 0))
SNOW = lambda: MATS_['snow'](); WH = lambda c: L('#ffffff')
st = lambda: mat('masonry', '#ffffff', .92); wd = lambda: mat('timber', '#ffffff', .8); lac = lambda: mat('lacquer', '#ffffff', .32); br = lambda: mat('brass', '#f0b848', .25); pp = lambda: mat('paper', '#ffffff', .5, 0, '#ffffff', 1)
STONE = lambda k=1, s=0: (lambda c: mix(dim('#8f86a4', k), dim('#cfc8da', k), .50 + .5 * noise.noise(V((c.x * 1.9 + s, c.y * 2.3, c.z * 1.9)))))
grad = lambda a, b, y0, y1: (lambda c: mix(L(a), L(b), min(1, max(0, (c.y - y0) / (y1 - y0)))))


def pillow(x0, x1, z0, z1, h, y=0, nx=8, nz=4, seed=0, edge=.35, wob=.35, slope=0.0):
    """一片鼓起来的雪：边上贴着地，中间高，轮廓不齐"""
    bm = bmesh.new(); G = []
    for j in range(nz + 1):
        r = []
        for i in range(nx + 1):
            u, v = i / nx, j / nz; x = x0 + (x1 - x0) * u; z = z0 + (z1 - z0) * v; n = NS(x * .9 + seed, z * .9, seed * 3.1); e = min(1, min(u, 1 - u) / edge * (nx / 8) ** 0 ) if edge else 1; f = min(1, min(v, 1 - v) / edge) if edge else 1; k = (1 - (1 - e) ** 2) * (1 - (1 - f) ** 2); r.append(bm.verts.new((x + (x1 - x0) * .02 * n, y + h * k * (1 + wob * n) + slope * (z - z0) - .01, z + (z1 - z0) * .08 * n)))
        G.append(r)
    for a, b in zip(G, G[1:]):
        for i in range(nx): bm.faces.new((a[i], b[i], b[i + 1], a[i + 1]) if (x1 > x0) == (z1 > z0) else (a[i], a[i + 1], b[i + 1], b[i]))
    o = _obj(bm, SNOW()); return tint(o, WH)


def mound(rx, rz, h, y=0, seed=0, n=22, m=5):
    """圆圆的一摊雪，边缘贴进地里"""
    bm = bmesh.new(); G = [[bm.verts.new((0, y + h, 0))]]
    for j in range(1, m + 1):
        t = j / m; r = []
        for i in range(n): a = i / n * TAU; k = t * (1 + .16 * NS(math.cos(a) * 1.3 + seed, math.sin(a) * 1.3, seed * 1.7) * t); r.append(bm.verts.new((math.sin(a) * rx * k, y + h * (1 - t * t) * (1 + .3 * NS(math.sin(a) * k * 2 + seed, math.cos(a) * k * 2)) - .05 * (j == m), math.cos(a) * rz * k)))
        G.append(r)
    for i in range(n): bm.faces.new((G[0][0], G[1][i], G[1][(i + 1) % n]))
    for a, b in zip(G[1:], G[2:]):
        for i in range(n): bm.faces.new((a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]))
    return tint(_obj(bm, SNOW()), WH)


def flight():
    """一段石阶：宽 4.4，十二级，往 -z 上去，共升 2.04、走 4.08。中间踩得干净，两边堆着雪"""
    A = Arch(3); R = A.R; W, N, h, d = 2.2, 12, .17, .34; q = []
    for i in range(N):
        y, z = i * h, -i * d; k = R.uniform(.92, 1.08); xs = [-W]; 
        while xs[-1] < W - .5: xs.append(min(W, xs[-1] + R.uniform(.8, 1.5)))
        xs[-1] = W
        for a, b in zip(xs, xs[1:]): c = mix(L('#8d84a2'), L('#b9b0c6'), R.random()); A.box(a + .008, b - .008, y - .30, y + h, z - d - .06, z, dim(c, .72), dim(c, 1.08), skip='db'); A.box(a + .008, b - .008, y + h - .035, y + h + .004, z - .05, z + .025, dim(c, 1.18), dim(c, 1.30), skip='db')
        for e in (-1, 1):
            w = R.uniform(.55, 1.05); q.append(pillow(*sorted((e * W, e * (W - w))), z - d + .01, z + .01, R.uniform(.07, .12), y + h, 6, 3, i * 2.3 + e))
    for e in (-1, 1):      # 两边的石头护墙
        x0, x1 = sorted((e * 2.2, e * 2.66)); n = 5
        for j in range(n):
            z0, z1 = -j * N * d / n, -(j + 1) * N * d / n; y0, y1 = -z0 * h / d, -z1 * h / d
            for k in range(2): c = mix(L('#7d7494'), L('#a39ab4'), R.random()); a, b = (-.6 if k == 0 else .20), (.20 if k == 0 else .56); xf = e * (2.2 if 1 else 0); A.poly([(xf - e * .0, y0 + a, z0 - .01), (xf, y0 + b - .02, z0 - .01), (xf, y1 + b - .02, z1 + .01), (xf, y1 + a, z1 + .01)][::e], c); X = e * 2.66; A.poly([(X, y0 + a - 1.2 * (k == 0), z0 - .01), (X, y0 + b - .02, z0 - .01), (X, y1 + b - .02, z1 + .01), (X, y1 + a - 1.2 * (k == 0), z1 + .01)][::-e], dim(c, .9))
        S0, S1 = 0, -N * d; Y1 = N * h; A.poly([(x0 - .05, .62, S0), (x1 + .05, .62, S0), (x1 + .05, Y1 + .62, S1), (x0 - .05, Y1 + .62, S1)], '#c4bcd0'); 
        for X, s_ in ((x0 - .05, 1), (x1 + .05, -1)): A.poly([(X, .50, S0), (X, .62, S0), (X, Y1 + .62, S1), (X, Y1 + .50, S1)][::s_], '#a89eb8')
        A.poly([(x0 - .05, -.6, S0), (x1 + .05, -.6, S0), (x1 + .05, .62, S0), (x0 - .05, .62, S0)], '#9a90ae')
        o = tube([((x0 + x1) / 2, .66 + t * Y1, t * S1) for t in (0, .25, .5, .75, 1)], .27, SNOW(), 9, 12, flat=.55); q.append(tint(o, WH))
    A.put(join(q, 's')); return A.done('flight')


def landing():
    """石阶中间的平台：宽 4.4，长 2.4"""
    A = Arch(5); R = A.R; q = []
    for i in range(4):
        for j in range(3): c = mix(L('#8d84a2'), L('#b9b0c6'), R.random()); A.box(-2.2 + i * 1.1 + .01, -1.1 + i * 1.1 - .01, -.5, 0, -.8 - j * .8 + .01, -j * .8 - .01, dim(c, .72), dim(c, 1.08), skip='db')
    for e in (-1, 1):
        x0, x1 = sorted((e * 2.2, e * 2.66)); A.box(x0, x1, -1.6, .50, -2.4, 0, '#7d7494', '#a39ab4', skip='d'); A.box(x0 - .05, x1 + .05, .50, .62, -2.4, 0, '#a89eb8', '#c4bcd0'); q.append(tint(tube([((x0 + x1) / 2, .66, .02), ((x0 + x1) / 2, .67, -1.2), ((x0 + x1) / 2, .66, -2.42)], .27, SNOW(), 9, 6, flat=.55), WH)); q.append(pillow(*sorted((e * 2.2, e * 1.2)), -2.4, 0, .13, 0, 6, 6, e * 4))
    A.put(join(q, 's')); return A.done('landing')


def plinth():
    """房子底下的石砌挡土墙：9.2 × 7.6，往下 5，顶在 y=0；前沿堆着雪"""
    A = Arch(8); R = A.R; W, D, H = 4.6, 3.8, 5.0; A.box(-W + .04, W - .04, -H, -.02, -D + .04, D - .04, '#5c5478', '#7c7494', skip='d'); M0 = A.M
    for ry, w, d in ((0, W, D), (math.pi / 2, D, W), (-math.pi / 2, D, W)):
        A.M = M0 @ Matrix.Rotation(ry, 4, 'Y'); y = -.02
        while y > -H:
            h = R.uniform(.34, .52); x = -w
            while x < w - .05:
                b = min(w, x + R.uniform(.5, 1.3)); b = w if w - b < .35 else b; c = mix(L('#7d7494'), L('#b4aac4'), R.random() * .8 + .2 * (1 + y / H)); A.q((x + .015, y - h + .015, d), (b - .015, y - h + .015, d), (b - .04, y - .02, d + .05), (x + .04, y - .02, d + .05), dim(c, .80), dim(c, 1.05)); A.q((x + .04, y - .02, d + .05), (b - .04, y - .02, d + .05), (b - .015, y, d), (x + .015, y, d), dim(c, 1.2)); x = b
            y -= h
    A.M = M0; q = [pillow(-W - .10, W + .10, D - .75, D + .14, .22, 0, 14, 4, 3, .2)] + [pillow(*sorted((e * (W + .14), e * (W - .6))), -D, D, .20, 0, 4, 12, e * 5, .2) for e in (-1, 1)]; A.put(join(q, 's')); return A.done('plinth')


def plinth2():
    """远处房子用的挡土墙，只有几层大石头"""
    A = Arch(9); R = A.R; W, D, H = 4.6, 3.8, 5.0; M0 = A.M
    for ry, w, d in ((0, W, D), (math.pi / 2, D, W), (-math.pi / 2, D, W)):
        A.M = M0 @ Matrix.Rotation(ry, 4, 'Y'); y = -.02
        while y > -H:
            h = R.uniform(.7, 1.0); x = -w
            while x < w - .05: b = min(w, x + R.uniform(1.1, 2.4)); b = w if w - b < .7 else b; c = mix(L('#7d7494'), L('#b4aac4'), R.random()); A.q((x, y - h, d), (b, y - h, d), (b, y, d), (x, y, d), dim(c, .84), dim(c, 1.02)); x = b
            y -= h
    A.M = M0; e = .16
    for a, b, c, d in ((-W - e, W + e, D - .5, D + e), (-W - e, -W + .5, -D, D - .5), (W - .5, W + e, -D, D - .5)): A.box(a, b, -.10, .13, c, d, '#e4e6fa', '#ffffff', skip='d')
    return A.done('plinth2')


def rail():
    """两米二一段的石栏杆：望柱在左端，寻杖、净瓶、栏板；都压着雪"""
    A = Arch(6); q = []; a, b = '#8f86a4', '#d8d0e0'; X = -1.1; A.box(X - .13, X + .13, 0, 1.06, -.13, .13, a, b, skip='d'); q.append(tint(lathe(sm([(.13, 0), (.10, .03), (.09, .07), (.14, .13), (.15, .22), (.10, .30), (.03, .36), (0, .37)], 14), st(), 14, (X, 1.06, 0)), STONE(1.1))); A.box(X + .13, 1.0 - .03, 0, .10, -.10, .10, a, b, skip='d'); A.box(X + .13, .97, .10, .52, -.055, .055, a, '#c0b8cc', skip='d')
    for i in range(2): x0 = X + .22 + i * .92; [A.box(x0 + e, x0 + .80 - e, .15 + e * .5, .47 - e * .5, .055 if s > 0 else -.065 - 0, .065 if s > 0 else -.055, '#a89eb8', '#cfc6d8') for e in (0,) for s in (-1, 1)]
    A.box(X + .13, .97, .80, .92, -.075, .075, '#b4aac0', '#e0d8e6')
    for i in range(3): q.append(tint(lathe([(.05, 0), (.08, .05), (.045, .13), (.06, .19), (.095, .26), (.05, .28)], st(), 9, (X + .46 + i * .60, .52, 0)), STONE(1.1)))
    q.append(tint(tube([(X + .14, .95, 0), (-.1, .965, .01), (.97, .95, 0)], .105, SNOW(), 8, 9, flat=.6), WH)); q.append(tint(ball(.15, SNOW(), (X, 1.42, 0), (1, .55, 1), 12), WH)); q.append(pillow(X - .02, 1.12, .08, .46, .17, -.035, 10, 3, 2, .45)); q.append(pillow(X - .02, 1.12, -.46, -.08, .17, -.035, 10, 3, 7, .45)); A.put(join(q, 'q')); return A.done('rail')


def lan_(r=.34, seg=24, m=11, y=0, x=0, z=0, tassel=True, hang=.30):
    """一盏红灯笼，挂钩在 (x, y, z)"""
    c0 = y - hang - r * .94; q = []; pr = [(r * (.36 + .66 * max(0, math.sin(math.pi * (.09 + .82 * i / (m - 1)))) ** .8), c0 - r * .84 + r * 1.68 * i / (m - 1)) for i in range(m)]; B = bmesh.new(); C = []
    G = [[B.verts.new((x + math.sin(j / seg * TAU) * a * (1 + .036 * math.cos(j * math.pi)), b, z + math.cos(j / seg * TAU) * a * (1 + .036 * math.cos(j * math.pi)))) for j in range(seg)] for a, b in pr]
    for a, b in zip(G, G[1:]): [B.faces.new((a[j], a[(j + 1) % seg], b[(j + 1) % seg], b[j])) for j in range(seg)]
    o = _obj(B, pp()); q.append(tint(o, lambda c: dim(mix(L('#c8141a'), L('#ff4a2c'), max(0, 1 - ((c.y - c0 + r * .15) / (r * .95)) ** 2) * .9 + .1), .80 + .20 * math.cos(math.atan2(c.x - x, c.z - z) * seg / 2))))
    for e, w in ((.86, .40), (-.86, .40)): q.append(tint(cyl(r * w, r * w * 1.06, r * .13, lac(), 16 if seg > 12 else 8, (x, c0 + r * e, z)), lambda c: mix(L('#c88828'), L('#ffe08c'), .5 + 2 * (c.y - c0 - r * e) / r)))
    q.append(tint(cyl(.012, .012, hang + r * .05, wd(), 5, (x, y - hang / 2, z)), lambda c: L('#6a3030')))
    if tassel: q.append(tint(lathe([(0, r * .52), (.035, r * .5), (.045, r * .38), (.03, r * .34), (.055, r * .28), (.075, -r * .55), (0, -r * .5)], lac(), 10, (x, c0 - r * 1.42, z), wob=None), lambda c: mix(L('#a81018'), L('#ff5a3c'), .5 + .5 * math.sin(math.atan2(c.x - x, c.z - z) * 5))))
    return q
lan = lambda: join(lan_(), 'lan')
lan2 = lambda: join(lan_(.34, 10, 6, tassel=False), 'lan2')


def lpost():
    """木灯杆：石座、方柱、一头卷起来的挑臂、小瓦顶；挑臂伸向 +x，挂一盏大灯笼"""
    A = Arch(7); q = [tint(box(.62, .30, .62, st(), (0, .13, 0), r=.05), STONE(1)), tint(box(.46, .18, .46, st(), (0, .36, 0), r=.04), STONE(1.15))]; W0, W1 = '#5c2c34', '#a85444'; q.append(tint(box(.20, 3.1, .20, wd(), (0, 1.95, 0), r=.03), grad(W0, W1, 0, 3.4))); q.append(tint(tube([(0, 3.05, 0), (.35, 3.10, 0), (.72, 3.16, 0), (.98, 3.32, 0), (.92, 3.46, 0), (.82, 3.38, 0)], .052, wd(), 8, 20), lambda c: mix(L(W0), L(W1), .7))); q.append(tint(tube([(.06, 2.45, 0), (.30, 2.62, 0), (.42, 2.92, 0), (.62, 3.10, 0)], .042, wd(), 8, 12), lambda c: mix(L(W0), L(W1), .5))); q += lan_(.36, 24, 11, 3.12, .74, 0)
    q.append(tint(box(.34, .06, .34, wd(), (0, 3.52, 0), r=.015), grad(W0, W1, 3.4, 3.56))); q.append(tint(lathe([(.40, 3.55), (.42, 3.60), (.20, 3.72), (.05, 3.84), (0, 3.85)], wd(), 4, rot=(0, math.pi / 4, 0), smooth_angle=.3), grad('#3c4470', '#7a86b4', 3.5, 3.9))); c = mound(.40, .40, .20, 3.66, 2, 16, 4); q.append(c); q.append(mound(.55, .55, .18, 0, 4)); return join(q, 'lpost')


def kumquat():
    """一盆金橘：红釉描金的大盆，满树小金橘，挂着红包和红绳结"""
    g = Grow(21); R = g.R; Y = .66; C = V((0, Y + .92, 0)); E = lambda d: V((d.x * .60, d.y * .78, d.z * .60))
    for i in range(5): a = i * GA; g.limb([(math.cos(a) * .05, Y - .10, math.sin(a) * .05), (math.cos(a) * .10, Y + .30, math.sin(a) * .10), (math.cos(a) * .30, Y + .85, math.sin(a) * .30)], .030, .012, '#5c4034', '#a07858', 6, 5)
    g.blob(C, .50, L('#1f6a44'), 2, 1.28)
    for i in range(1150):
        y = 1 - 2 * (i + .5) / 1150; a = i * GA; e = math.sqrt(max(0, 1 - y * y)); d = V((math.cos(a) * e, y, math.sin(a) * e)); k = R.uniform(.74, 1.10) + .10 * noise.noise(d * 3); p = C + E(d) * k; n = (d + UPV * .25).normalized(); t = V((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-1, 1))); t = (t - d * t.dot(d)).normalized(); f = .42 + .5 * d.y + R.uniform(-.2, .2); g.leaf('oval', p, t * .8 + d * .5 - UPV * .15, (d + t * .2).normalized(), R.uniform(.10, .15), mix(L('#1d6a44'), L('#5cb84c'), max(0, min(1, f))), '#a8e060', n)
    for i in range(92):
        y = .94 - 1.80 * (i + .5) / 92; a = i * GA * 1.7 + 1; e = math.sqrt(max(0, 1 - y * y)); d = V((math.cos(a) * e, y, math.sin(a) * e)); p = C + E(d) * R.uniform(1.0, 1.12); r = R.uniform(.046, .062); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1); bm.verts.ensure_lookup_table(); c0 = mix(L('#ff8a14'), L('#ffa61e'), R.random()); N = [(v.co + d * .5 + UPV * .15).normalized() for v in bm.verts]; g.put([V((v.co.x * r, v.co.y * r * 1.16, v.co.z * r)) + p for v in bm.verts], [tuple(v.index for v in f.verts) for f in bm.faces], [mix(dim(c0, .86), L('#ffe07a'), max(0, min(1, n.y * .7 + .1))) for n in N], N); bm.free()
    q = [g.done('leaf')]
    for i in range(11):      # 红包
        a = i / 11 * TAU + .3; y = [.35, -.10, -.45][i % 3]; e = math.sqrt(1 - y * y); d = V((math.cos(a) * e, y, math.sin(a) * e)); p = C + E(d) * 1.14; M = Matrix.Translation(p) @ Matrix.Rotation(math.atan2(d.x, d.z) + R.uniform(-.35, .35), 4, 'Y') @ Matrix.Rotation(R.uniform(-.16, .16), 4, 'Z'); b = [col(box(.115, .165, .010, lac(), (0, -.13, 0), r=.004, seg=1), '#d8202a'), col(box(.116, .045, .014, lac(), (0, -.075, .001), r=.004, seg=1), '#b01620'), col(cyl(.020, .020, .005, lac(), 12, (0, -.092, .009), (math.pi / 2, 0, 0)), '#ffd060'), col(box(.050, .006, .003, lac(), (0, -.150, .006), r=.001, seg=1), '#ffc850'), col(box(.050, .006, .003, lac(), (0, -.170, .006), r=.001, seg=1), '#ffc850'), col(cyl(.004, .004, .06, lac(), 4, (0, -.02, 0)), '#ff4a3a')]; o = join(b, 'b'); o.data.transform(M); q.append(o)
    pot = lathe(sm([(.24, 0), (.27, .03), (.36, .22), (.41, .42), (.39, .56)], 14) + [(.44, .58), (.45, .64), (.40, .655), (.37, .63), (.36, .58), (0, .57)], lac(), 36, (0, 0, 0)); q.append(tint(pot, lambda c: L('#5a3a30') if c.y < .60 and math.hypot(c.x, c.z) < .365 and c.y > .55 else L('#e8b04c') if c.y > .575 or c.y < .035 else mix(L('#9c1420'), L('#e8382c'), c.y / .55)))
    for i in range(4): a = i / 4 * TAU; r = .395; M = Matrix.Rotation(a, 4, 'Y') @ Matrix.Translation((0, .33, r - .012)) @ Matrix.Rotation(-.20, 4, 'X'); o = col(join([cyl(.115, .115, .014, lac(), 28, (0, 0, 0), (math.pi / 2, 0, 0)), box(.11, .012, .02, lac(), (0, .045, .004), r=.003, seg=1), box(.012, .13, .02, lac(), (0, 0, .004), r=.003, seg=1), box(.11, .012, .02, lac(), (0, -.045, .004), r=.003, seg=1)], 'm'), '#ffcf64'); o.data.transform(M); q.append(o)
    return join(q, 'kumquat')


def drum():
    """架在红木架上的大鼓，两根鼓槌系着红绸"""
    q = []; Y = .72; R0 = .70; H = .92; body = lathe(sm([(R0 * .90, 0), (R0 * 1.03, H * .25), (R0 * 1.07, H * .5), (R0 * 1.03, H * .75), (R0 * .90, H)], 17), lac(), 44, (0, Y, 0), cap=False); q.append(tint(body, lambda c: mix(L('#8c1018'), L('#e8342a'), .45 + .5 * math.cos((c.y - Y - H * .56) / H * math.pi))))
    for y in (0, H): q.append(tint(cyl(R0 * .905, R0 * .905, .05, mat('linen', '#ffffff', .8), 44, (0, Y + y, 0), bev=.015), lambda c: mix(L('#e8c890'), L('#fff4dc'), 1 - (math.hypot(c.x, c.z) / R0) ** 2 * .8))); q.append(tint(lathe([(R0 * .40, 0), (R0 * .40, .004), (R0 * .30, .004), (R0 * .30, 0)], lac(), 40, (0, Y + y + (.0265 if y else -.031), 0), cap=False), lambda c: L('#c82a28')))
    for y in (.085, H - .085): q.append(col(lathe([(R0 * .97, -.03), (R0 * 1.0, 0), (R0 * .97, .03)], br(), 44, (0, Y + y, 0), cap=False), '#e8a83c')); q += [col(ball(.026, br(), (math.sin(a) * R0 * .985, Y + y + .055 * (1 if y < .5 else -1), math.cos(a) * R0 * .985), seg=8), '#ffd878') for a in [i / 30 * TAU for i in range(30)]]
    for i in range(4):      # 兽面铜环
        a = (i + .5) / 4 * TAU; M = Matrix.Rotation(a, 4, 'Y') @ Matrix.Translation((0, Y + H * .52, R0 * 1.07)); o = join([col(ball(.075, br(), (0, 0, 0), (1, 1, .5), 14), '#e8a83c'), col(tube([(math.sin(t) * .085, -.10 + math.cos(t) * .085, .035) for t in [e / 14 * TAU for e in range(15)]], .013, br(), 7, 15), '#ffd878')], 'r'); o.data.transform(M); q.append(o)
    W0, W1 = '#6a1c20', '#c03a30'; g = grad(W0, W1, 0, .8)
    for i in range(4): a = i / 4 * TAU; f = lambda r, y: (math.sin(a) * r, y, math.cos(a) * r); q.append(tint(tube([f(.62, .03), f(.72, .10), f(.66, .30), f(.56, .52), f(.66, .74), f(.80, .90), f(.78, .98), f(.72, .94)], .058, lac(), 9, 26), g))
    for k in (0, 1): a = k * math.pi / 2; d = V((math.sin(a), 0, math.cos(a))); q.append(tint(tube([tuple(d * -.62 + UPV * .32), (0, .32 + k * .06, 0), tuple(d * .62 + UPV * .32)], .045, lac(), 8, 6), g))
    q.append(tint(lathe([(.68, .60), (.74, .62), (.74, .70), (.66, .71)], lac(), 40, cap=False), g))
    for e in (-1, 1):
        p0, p1 = V((e * .10 - .05, Y + H + .07, .36 * e)), V((e * .30 + .16, Y + H + .07, -.36 * e)); q.append(tint(tube([tuple(p0), tuple(p1)], .021, wd(), 8, 3), lambda c: L('#d8a064'))); q.append(col(ball(.048, wd(), tuple(p1), seg=12), '#f0c890')); d = (p0 - p1).normalized(); s = V((d.z, 0, -d.x)); q.append(tint(ribbon([tuple(p0), tuple(p0 + d * .18 + s * .05 + UPV * .03), tuple(p0 + d * .36 - s * .05 - UPV * .02), tuple(p0 + d * .52 + s * .04 - UPV * .22), tuple(p0 + d * .55 - UPV * .50)], .085, lac(), 22, .008), lambda c: mix(L('#c8141c'), L('#ff5a3c'), .5 + .5 * math.sin(c.y * 22 + c.x * 9))))
    return join(q, 'drum')


def crackers():
    """一挂鞭炮：挂钩在原点，往下 2 米"""
    R = random.Random(4); q = []; n = 24; q.append(col(cyl(.012, .012, 2.0, lac(), 5, (0, -1.05, 0)), '#ffb050'))
    for i in range(n):
        y = -.34 - i * .068
        for j in range(4): a = j / 4 * TAU + i * .8; d = V((math.cos(a), 0, math.sin(a))); p = V((0, y, 0)) + d * .055; o = lathe([(0, -.0625), (.022, -.0625), (.022, -.050), (.0225, -.049), (.0225, .049), (.022, .050), (.022, .0625), (0, .0625)], lac(), 7); M = Matrix.Translation(p + d * .035 - UPV * .02) @ d.cross(UPV).normalized().to_track_quat('X', 'Y').to_matrix().to_4x4() @ Matrix.Rotation(.0, 4, 'Y'); ax = UPV.cross(d).normalized(); M = Matrix.Translation(p + d * .035 - UPV * .02) @ Matrix.Rotation(-.55 + R.uniform(-.12, .12), 4, ax) ; k = R.random(); q.append(tint(o, lambda c, k=k: L('#ffcf60') if abs(c.y) > .0495 else mix(L('#c8141c'), L('#ff4a38'), k))); o.data.transform(M)
    q.append(tint(lathe(sm([(0, -.02), (.05, -.03), (.13, -.10), (.13, -.18), (.05, -.26), (0, -.27)], 12), lac(), 16), grad('#c8141c', '#ff5a3c', -.27, 0))); q.append(col(lathe([(.134, -.155), (.142, -.14), (.134, -.125)], br(), 18, cap=False), '#ffd060')); q.append(col(tube([(math.sin(t) * .05, .03 + math.cos(t) * .05, 0) for t in [e / 12 * TAU for e in range(13)]], .010, br(), 6, 13), '#ffd060')); q.append(tint(lathe([(.03, 0), (.055, -.05), (.07, -.26), (0, -.25)], lac(), 10, (0, -2.02, 0)), grad('#a81018', '#ffb040', -2.28, -2.0))); return join(q, 'crackers')


def haws():
    """插满糖葫芦的草靶子"""
    R = random.Random(6); q = [tint(lathe([(.30, 0), (.32, .05), (.10, .10), (.05, .14), (.034, .20), (.030, 1.42)], wd(), 12, cap=False), grad('#5c3a34', '#b07850', 0, 1.4))]; g = lambda c: mix(L('#b87830'), L('#f8d880'), .5 + .5 * noise.noise(V((math.atan2(c.x, c.z) * 9, c.y * 1.6, 0)))); q.append(tint(lathe(sm([(.06, 1.22), (.15, 1.26), (.185, 1.40), (.185, 1.90), (.15, 2.04), (.03, 2.10), (0, 2.10)], 18), mat('straw', '#ffffff', .95), 22), g))
    for y in (1.40, 1.64, 1.88): q.append(tint(lathe([(.185, -.02), (.205, 0), (.185, .02)], mat('straw', '#ffffff', .95), 20, (0, y, 0), cap=False), lambda c: L('#9a5a28')))
    n = 0
    for k, (y, m) in enumerate(((1.46, 9), (1.66, 9), (1.86, 8), (2.02, 5))):
        for j in range(m):
            a = (j + .5 * (k % 2)) / m * TAU + R.uniform(-.1, .1); up = [.55, .62, .80, 1.35][k] + R.uniform(-.08, .08); d = V((math.cos(a), 0, math.sin(a))); t = (d * math.cos(up) + UPV * math.sin(up)).normalized(); p = d * (.17 if k < 3 else .08) + UPV * y; q.append(col(tube([tuple(p), tuple(p + t * .60)], .0065, wd(), 4, 2), '#f0d090'))
            for i in range(6):
                r = .047 - .003 * i; c0 = p + t * (.17 + i * .080); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2 if k > 0 else 2, radius=1); [setattr(v, 'co', v.co * r + c0) for v in bm.verts]; o = _obj(bm, mat('candy', '#ffffff', .35)); q.append(tint(o, lambda c, c0=c0, r=r: mix(mix(L('#d0101c'), L('#ff3a30'), max(0, min(1, .5 + .5 * (c.y - c0.y) / r))), L('#ffe4c8'), max(0, (c.y - c0.y) / r - .72) * 2.4)))
    return join(q, 'haws')


def snowman():
    """戴虎头帽、围红围巾的雪人，手里挑着一盏小灯笼"""
    q = []; w = lambda c: mix(L('#cfd4f0'), L('#ffffff'), min(1, max(0, c.y / 1.3 + .35))); B1 = lathe(sm([(0, 0), (.42, .02), (.60, .20), (.64, .42), (.54, .70), (.34, .88), (0, .92)], 22), SNOW(), 30); q.append(tint(B1, WH)); hd = ball(.42, SNOW(), (0, 1.18, 0), (1.04, .94, 1), 30); q.append(tint(hd, WH))
    k0 = len(q)
    O0, O1 = '#e86a18', '#ffae38'; cap = lathe(sm([(.455, 1.22), (.47, 1.32), (.44, 1.50), (.32, 1.64), (.12, 1.71), (0, 1.72)], 18), mat('linen', '#ffffff', .9), 34, cap=False); q.append(tint(cap, grad(O0, O1, 1.2, 1.7))); q.append(tint(lathe([(.44, 1.20), (.49, 1.21), (.50, 1.26), (.475, 1.30)], mat('linen', '#ffffff', .95), 34, cap=False), lambda c: L('#fff4e4')))
    for e in (-1, 1):      # 耳朵、眼睛、腮红、护耳
        ear = lathe(sm([(0, .10), (.10, .09), (.13, .0), (.10, -.09), (0, -.10)], 10), mat('linen', '#ffffff', .9), 14, (0, 0, 0)); ear.data.transform(Matrix.Translation((e * .30, 1.66, 0)) @ Matrix.Rotation(-e * .5, 4, 'Z') @ Matrix.Scale(.42, 4, (0, 0, 1))); q.append(tint(ear, lambda c: L('#ff9428'))); i2 = ball(.062, mat('linen', '#ffffff', .9), (e * .305, 1.665, .040), (1, 1.05, .5), 12); q.append(col(i2, '#ffe8d8'))
        q.append(col(ball(.066, mat('linen', '#ffffff', .9), (e * .15, 1.46, .405), (1, 1.1, .45), 14), '#ffffff')); q.append(col(ball(.034, lac(), (e * .145, 1.455, .432), (1, 1.15, .5), 12), '#2a2030')); q.append(col(ball(.034, mat('coal', '#ffffff', .4), (e * .145, 1.20, .402), (1, 1.15, .6), 12), '#2a2438')); q.append(tint(ball(.062, SNOW(), (e * .235, 1.085, .345), (1, .62, .32), 12), lambda c: L('#ffb0b4')))
        q.append(tint(tube([(e * .43, 1.27, .03), (e * .455, 1.10, .04), (e * .42, .97, .05)], .055, mat('linen', '#ffffff', .9), 8, 8, flat=.6), lambda c: L('#ff9428'))); q.append(col(ball(.050, mat('linen', '#ffffff', .9), (e * .415, .93, .055), seg=12), '#fff4e4'))
    hat = [o for i, o in enumerate(q[k0:]) if not (i >= 2 and (i - 2) % 9 in (4, 5))]; [o.data.transform(Matrix.Translation((0, .10, 0))) for o in hat]
    nose = lathe([(.036, 0), (.030, .06), (.014, .17), (0, .20)], mat('fruit', '#ffffff', .5), 10); nose.data.transform(Matrix.Translation((0, 1.135, .40)) @ Matrix.Rotation(math.pi / 2 + .08, 4, 'X')); q.append(tint(nose, lambda c: L('#ff8428'))); q.append(col(tube([(-.10, 1.035, .385), (-.05, 1.005, .405), (0, .996, .410), (.05, 1.005, .405), (.10, 1.035, .385)], .011, mat('coal', '#ffffff', .4), 6, 10), '#3a2a3c'))
    k = lambda a, b, y: box(a, b, .016, mat('linen', '#ffffff', .9), (0, y, 0), r=.006, seg=1)      # 帽上的“王”字和虎鼻
    for (w_, h_, x, y) in ((.15, .024, 0, 1.625), (.12, .024, 0, 1.575), (.15, .024, 0, 1.525), (.024, .12, 0, 1.575)): z = {1.625: .345, 1.575: .395, 1.525: .425}[y]; o = box(w_, h_, .05, mat('linen', '#ffffff', .9), (0, 0, 0), r=.006, seg=1); o.data.transform(Matrix.Translation((x, y + .10, z)) @ Matrix.Rotation(-.72, 4, 'X')); q.append(col(o, '#3a2438'))
    q.append(col(ball(.036, lac(), (0, 1.475, .475), (1.25, .8, .7), 10), '#d8302c'))
    q.append(tint(tube([(math.sin(t) * .36, .86 + .02 * math.sin(t * 2), math.cos(t) * .36) for t in [e / 20 * TAU for e in range(21)]], .085, mat('linen', '#ffffff', .95), 9, 40, flat=.8), lambda c: mix(L('#b01420'), L('#ff4638'), .5 + .5 * math.sin(math.atan2(c.x, c.z) * 26)))); q.append(tint(ribbon([(.13, .84, .40), (.17, .70, .50), (.18, .54, .585), (.20, .38, .625)], .15, mat('linen', '#ffffff', .95), 16, .03), lambda c: L('#ffd060') if c.y < .43 else mix(L('#b01420'), L('#ff4638'), .5 + .5 * math.sin(c.y * 60)))); q.append(tint(ribbon([(.06, .84, .42), (.04, .72, .52), (.03, .60, .585)], .14, mat('linen', '#ffffff', .95), 12, .03), lambda c: mix(L('#a01018'), L('#f03a30'), .5 + .5 * math.sin(c.y * 60))))
    for y in (.52, .30): q.append(col(ball(.040, lac(), (0, y, math.sqrt(.64 ** 2 - (y - .40) ** 2 * 1.1) - .004), (1, 1, .6), 12), '#e8b04c'))
    bk = lambda c: mix(L('#5a3a3c'), L('#a07060'), .5 + .5 * noise.noise(c * 9)); q.append(tint(tube([(.48, .62, .10), (.72, .74, .22), (.92, .90, .32)], .024, wd(), 7, 8), bk)); q.append(tint(tube([(.80, .80, .26), (.88, .74, .34)], .014, wd(), 6, 4), bk)); q.append(tint(tube([(-.50, .60, .06), (-.74, .60, .16), (-.92, .70, .20)], .024, wd(), 7, 8), bk)); q.append(tint(tube([(-.82, .64, .18), (-.94, .58, .26)], .014, wd(), 6, 4), bk)); q.append(tint(tube([(.80, .70, .20), (.95, 1.0, .40), (1.10, 1.26, .58)], .013, wd(), 6, 6), lambda c: L('#c89058'))); q += lan_(.15, 16, 8, 1.26, 1.10, .58, True, .12)
    q.append(mound(1.05, 1.0, .15, 0, 3)); return join(q, 'snowman')


def newtable():
    """方桌四条凳：攒盒、茶壶茶杯、一盘橘子、红包、瓜子"""
    q = []; W0, W1 = '#4a2028', '#a04a38'; Y = .80; g = grad(W0, W1, 0, .85); q.append(tint(box(1.30, .055, 1.30, wd(), (0, Y, 0), r=.015), lambda c: mix(L('#8a3a30'), L('#c86a4c'), .5 + .5 * noise.noise(V((c.x * 1.2, 0, c.z * 9)))))); q += [tint(box(.075, Y, .075, wd(), (a * .56, Y / 2, b * .56), r=.012), g) for a in (-1, 1) for b in (-1, 1)]
    for a in range(4): M = Matrix.Rotation(a * math.pi / 2, 4, 'Y'); o = join([tint(box(1.04, .11, .03, wd(), (0, Y - .085, .55), r=.008), g), tint(tube([(-.5, Y - .16, .555), (-.36, Y - .24, .555), (-.2, Y - .17, .555), (0, Y - .22, .555), (.2, Y - .17, .555), (.36, Y - .24, .555), (.5, Y - .16, .555)], .016, wd(), 6, 30), g)], 'a'); o.data.transform(M); q.append(o)
    q.append(tint(ribbon([(0, Y - .24, .665), (0, Y + .01, .663), (0, Y + .034, .64), (0, Y + .034, 0), (0, Y + .034, -.64), (0, Y + .01, -.663), (0, Y - .24, -.665)], .42, mat('linen', '#ffffff', .95), 40, .008, side=(1, 0, 0)), lambda c: L('#ffc850') if abs(abs(c.x) - .185) < .016 or c.y < Y - .20 else L('#d82430')))
    T = Y + .034; bx, bz = -.02, .02; q.append(tint(lathe([(.23, 0), (.25, .01), (.25, .08), (.235, .085), (.235, .045), (0, .045)], lac(), 32, (bx, T, bz)), lambda c: L('#e8b04c') if c.y > T + .075 else mix(L('#8c1018'), L('#d8302a'), .6))); R = random.Random(3); pal = ['#ffd060', '#ff7a9a', '#8ad8b0', '#fff0d0', '#e8542c', '#c08850', '#b8a0e8', '#f8e878']
    for i in range(8):
        a = i / 8 * TAU; q.append(col(box(.004, .04, .21, lac(), (bx + math.sin(a) * .13, T + .062, bz + math.cos(a) * .13), (0, a, 0), r=.001, seg=1), '#e8b04c'))
        for k in range(9): t, r = a + TAU / 16 + R.uniform(-.27, .27), R.uniform(.09, .205); q.append(tint(ball(R.uniform(.020, .027), lac(), (bx + math.sin(t) * r, T + .062 + R.random() * .018, bz + math.cos(t) * r), seg=8), lambda c, i=i: L(pal[i])))
    px, pz = .38, -.36; q.append(col(lathe([(.10, 0), (.17, .03), (.18, .035), (.10, .015), (0, .015)], lac(), 26, (px, T, pz)), '#f4f0ff'))      # 橘子
    for (x, y, z) in [(math.cos(i / 5 * TAU) * .085, .065, math.sin(i / 5 * TAU) * .085) for i in range(5)] + [(.03, .145, .02), (-.05, .14, -.02)]: q.append(tint(ball(.058, mat('fruit', '#ffffff', .4), (px + x, T + y, pz + z), (1, .88, 1), 14), lambda c, y=y: mix(L('#f07010'), L('#ffb038'), (c.y - T - y) / .06 * .5 + .5)))
    g2 = Grow(2); [g2.leaf('oval', V((px + .03, T + .19, pz + .02)), V((math.cos(a), .6, math.sin(a))), UPV, .075, '#2f8a4c', '#8ad860') for a in (0, 2.1, 4.2)]; q.append(g2.done('lf'))
    tx, tz = -.40, -.34; TP = lambda c: mix(L('#c8d8f8'), L('#ffffff'), .5 + .5 * noise.noise(c * 14)) if noise.noise(c * 20 + V((3, 1, 0))) < .28 else L('#4a78d0'); q.append(tint(lathe(sm([(.06, 0), (.11, .03), (.125, .09), (.09, .15), (.05, .165)], 12) + [(.058, .17), (.05, .185), (.018, .20), (.022, .22), (0, .235)], lac(), 24, (tx, T, tz)), TP)); q.append(tint(tube([(tx + .11, T + .07, tz), (tx + .17, T + .10, tz), (tx + .20, T + .16, tz)], .016, lac(), 8, 8), TP)); q.append(tint(tube([(tx - .11, T + .13, tz), (tx - .18, T + .13, tz), (tx - .19, T + .06, tz), (tx - .12, T + .04, tz)], .011, lac(), 7, 14), TP))
    for x, z in ((-.12, -.44), (-.46, .02), (.42, .30)): q.append(tint(lathe([(.022, 0), (.045, .02), (.052, .055), (.047, .055), (.040, .042), (0, .042)], lac(), 18, (x, T, z)), lambda c, z=z, x=x: L('#b86a28') if math.hypot(c.x - x, c.z - z) < .041 and c.y > T + .03 else TP(c)))
    for i, (x, z, r) in enumerate(((.10, .42, .3), (.16, .44, -.2), (-.30, .40, .6))): q.append(col(box(.13, .008, .19, lac(), (x, T + .005 + i % 2 * .008, z), (0, r, 0), r=.003, seg=1), '#d8202a')); q.append(col(cyl(.024, .024, .004, lac(), 12, (x, T + .011 + i % 2 * .008, z), (0, r, 0)), '#ffd060'))
    for i in range(4):      # 四条凳
        a = i * math.pi / 2 + .12 * (i % 2); d = 1.06; M = Matrix.Rotation(a, 4, 'Y') @ Matrix.Translation((0, 0, d)); b = [tint(box(.86, .05, .30, wd(), (0, .47, 0), r=.014), lambda c: mix(L('#7a3430'), L('#b85c44'), .5 + .5 * noise.noise(V((c.x * 1.4, 0, c.z * 12))))), tint(box(.62, .05, .026, wd(), (0, .32, 0), r=.006), g)] + [tint(tube([(sx * .32, .45, sz * .08), (sx * .37, .0, sz * .14)], .026, wd(), 7, 2), g) for sx in (-1, 1) for sz in (-1, 1)]; o = join(b, 'c'); o.data.transform(M); q.append(o)
    return join(q, 'newtable')


def drumstone():
    """门前的抱鼓石，顶上落着雪"""
    q = [tint(box(.50, .34, 1.05, st(), (0, .17, 0), r=.03), STONE(.9)), tint(box(.42, .10, .92, st(), (0, .39, 0), r=.03), STONE(1.1))]; d = lathe([(0, -.17), (.40, -.17), (.44, -.12), (.46, 0), (.44, .12), (.40, .17), (0, .17)], st(), 34); d.data.transform(Matrix.Translation((0, .90, .06)) @ Matrix.Rotation(math.pi / 2, 4, 'Z')); q.append(tint(d, STONE(1.05)))
    for e in (-1, 1):
        for r in (.33, .20): o = lathe([(r - .02, 0), (r, .022), (r + .02, 0)], st(), 30, cap=False); o.data.transform(Matrix.Translation((e * .17, .90, .06)) @ Matrix.Rotation(-e * math.pi / 2, 4, 'Z')); q.append(tint(o, STONE(1.3)))
        for i in range(8): a = i / 8 * TAU; q.append(tint(ball(.035, st(), (e * .175, .90 + math.sin(a) * .265, .06 + math.cos(a) * .265), (.6, 1, 1), 8), STONE(1.3)))
    q.append(tint(tube([(0, .52, .50), (0, .60, .44), (0, .72, .47)], .10, st(), 8, 6), STONE(1.0))); q.append(tint(tube([(0, .60 + .77 * math.cos(t) * .6 + .30, .06 + math.sin(t) * .46) for t in (-.8, -.4, 0, .4, .8)], .15, SNOW(), 9, 12, flat=.7), WH)); q.append(mound(.62, .92, .16, 0, 5)); return join(q, 'drumstone')


def drift1():
    """墙角的雪堆"""
    return join([pillow(-1.6, 1.6, -.8, .8, .62, -.04, 16, 12, 2, .5, .5), pillow(-.5, 1.3, -.7, .5, .55, .12, 12, 10, 6, .5, .5)], 'drift')


ALL = dict(flight=flight, landing=landing, plinth=plinth, plinth2=plinth2, rail=rail, lan=lan, lan2=lan2, lpost=lpost, kumquat=kumquat, drum=drum, crackers=crackers, haws=haws, snowman=snowman, newtable=newtable, drumstone=drumstone, drift=drift1)
if __name__ == '__main__': reset(); out, only = sys.argv[1], sys.argv[2:]; export(out, [f() for n, f in ALL.items() if not only or n in only])
