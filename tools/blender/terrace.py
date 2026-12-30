"""屋顶花园：石栏杆、八角地砖、玻璃花房、楼梯间、藤编沙发、小圆桌（香槟和蛋糕）、留声机、望远镜、旧皮箱、石花盆、三头灯、小汽车、我们脚下这栋楼的外墙。
用法：python3 tools/blender/terrace.py /tmp/t.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arch import *
from kit import _obj
from bund import F, CREAM, WHITE
st = lambda: mat('masonry', '#ffffff', .92); wd = lambda: mat('timber', '#ffffff', .8); br = lambda: mat('brass', '#f0b848', .25); ir = lambda: mat('whiteiron', '#ffffff', .5); cl_ = lambda: mat('linen', '#ffffff', .95); gl = lambda: mat('glassy', '#ffffff', .05); pn = lambda: mat('paper', '#ffffff', .5, 0, '#ffffff', 1); lamp_ = lambda: mat('lampglass', '#ffe0a0', .4, 0, '#ffc060', 1.2)
STN = lambda k=1, s=0: (lambda c: mix(dim('#d8bca8', k), dim('#fff0e0', k), .55 + .5 * noise.noise(V((c.x * 2.1 + s, c.y * 2.1, c.z * 2.1)))))
col = lambda o, c: tint(o, lambda _: L(c))
sm = lambda pr, n: [(max(0, p.x), p.y) for p in spline([(r, y, 0) for r, y in pr], n)]      # 把几个点连成圆滑的轮廓


def balus():
    """两米一段的石栏杆，沿 x 放，中心在原点"""
    q = [tint(box(2.0, .16, .34, st(), (0, .08, 0), r=.03), STN(.92)), tint(box(2.0, .10, .30, st(), (0, .95, 0), r=.03), STN(1.0)), tint(box(2.0, .07, .40, st(), (0, 1.03, 0), r=.03), STN(1.05))]
    pr = [(.095, 0), (.095, .05), (.055, .08), (.05, .13), (.085, .24), (.09, .32), (.05, .48), (.042, .56), (.06, .60), (.09, .66), (.09, .74)]
    pr = pr[:2] + sm(pr[2:-2], 13) + pr[-2:]
    for i in range(6): q.append(tint(lathe(pr, st(), 11, (-1 + (i + .5) / 3, .16, 0), smooth_angle=.8, cap=False), lambda c: mix(L('#c8a898'), L('#fff2e4'), (c.y - .1) / .8)))
    return join(q, 'balus')


def pier():
    """栏杆的石墩，顶上一只圆球"""
    q = [tint(box(.52, .20, .52, st(), (0, .10, 0), r=.03), STN(.9)), tint(box(.42, .80, .42, st(), (0, .58, 0), r=.02), STN(1)), tint(box(.56, .09, .56, st(), (0, 1.02, 0), r=.03), STN(1.05)), tint(box(.46, .06, .46, st(), (0, 1.09, 0), r=.02), STN(1.0))]
    q += [tint(plate([(-.12, -.26), (.12, -.26), (.12, .26), (-.12, .26)], .03, st(), .01, 1, (0, .58, .21)), STN(.86)), tint(lathe([(.11, 0), (.13, .025), (.075, .05), (.07, .08)] + [(.21 * math.sin(a), .28 - .21 * math.cos(a)) for a in [.38 + i / 10 * (math.pi - .38) for i in range(11)]], st(), 22, (0, 1.11, 0), smooth_angle=1.2), STN(1.04))]; return join(q, 'pier')


def tiles():
    """三米见方的一块八角地砖，边上的缝是真的"""
    A = Arch(4); R = A.R
    for i in range(3):
        for j in range(3):
            x, z = i - 1, j - 1; k = .185; e = .492; c = mix(L('#f0d8c4'), L('#fff0e0'), R.random()); P = [(-e, -e + k), (-e + k, -e), (e - k, -e), (e, -e + k), (e, e - k), (e - k, e), (-e + k, e), (-e, e - k)]; T = [(px * .955, pz * .955) for px, pz in P]
            A.poly([(x + a, .034, z + b) for a, b in reversed(T)], c)
            for a in range(8): b = (a + 1) % 8; A.q((x + P[b][0], 0, z + P[b][1]), (x + P[a][0], 0, z + P[a][1]), (x + T[a][0], .034, z + T[a][1]), (x + T[b][0], .034, z + T[b][1]), dim(c, .62), dim(c, .94))
            x, z = x + .5, z + .5; d = .178; c = mix(L('#b0705c'), L('#cc8c74'), R.random()); P = [(0, -d), (d, 0), (0, d), (-d, 0)]; T = [(a * .9, b * .9) for a, b in P]; A.poly([(x + a, .036, z + b) for a, b in reversed(T)], c)
            for a in range(4): b = (a + 1) % 4; A.q((x + P[b][0], 0, z + P[b][1]), (x + P[a][0], 0, z + P[a][1]), (x + T[a][0], .036, z + T[a][1]), (x + T[b][0], .036, z + T[b][1]), dim(c, .6), dim(c, .94))
    return A.done('tiles')


def sunroom():
    """玻璃花房：石头矮墙、白铁骨架、桶形的玻璃顶，门朝 +z。宽 6.4、深 4.2、高 4.7。里面有盆栽柠檬树、长椅和吊灯"""
    W, D, B, H = 6.4, 4.2, .62, 2.75; q = []; wh = lambda o: paint(o, '#d8ccd4', '#fffaf2', 1, 0, 4.6); bar = lambda a, b, r=.032: wh(tube([a, b], r, ir(), 5, 2)); R0 = D / 2
    A = Arch(2)
    for w, d, x, z in ((W, .22, 0, -D / 2), (.22, D, -W / 2, 0), (.22, D, W / 2, 0), (W / 2 - .75, .22, -W / 4 - .375, D / 2), (W / 2 - .75, .22, W / 4 + .375, D / 2)): q.append(tint(box(w, B, d, st(), (x, B / 2, z), r=.03), STN(.94))); q.append(tint(box(w + .1, .08, d + .12, st(), (x, B + .03, z), r=.02), STN(1.06)))
    ang = [i / 10 * math.pi for i in range(11)]; arc = lambda x, a: V((x, H + math.sin(a) * 1.55, math.cos(a) * R0)); nx = 8; X = [-W / 2 + W * i / nx for i in range(nx + 1)]
    for x in X:      # 立柱和拱
        big = x in (X[0], X[-1]) or abs(abs(x) - W * .125) < .01
        for z in (-R0, R0):
            if z > 0 and abs(x) < .1: q.append(bar((x, 2.35, z), (x, H, z))); continue
            q.append(bar((x, B, z), (x, H, z), .045 if big else .03))
        q.append(wh(tube([arc(x, a) for a in ang], .05 if x in (X[0], X[-1]) else .032, ir(), 5, 24)))
    for a in ang[1:-1]: q.append(bar(arc(X[0], a), arc(X[-1], a), .05 if abs(a - math.pi / 2) < .01 else .022))
    for z in (-R0, R0):
        for y, r in ((H, .07), (2.32, .035), (1.5, .022)):
            for x0, x1 in (((X[0], X[-1]),) if z < 0 or y > 2 else ((X[0], -.8), (.8, X[-1]))): q.append(bar((x0, y, z), (x1, y, z), r))
    for s in (-1, 1):      # 两头的扇面
        x = s * W / 2
        for z in (-1.05, 0, 1.05): q.append(bar((x, B, z), (x, H + 1.55 * math.sqrt(max(0, 1 - (z / R0) ** 2)), z)))
        for y in (H, 1.7): q.append(bar((x, y, -R0), (x, y, R0), .05 if y == H else .025))
        q.append(wh(tube([(x, H + math.sin(a) * .7, math.cos(a) * .95) for a in ang], .025, ir(), 5, 16)))
    for i in range(17): x = -W / 2 + W * i / 16; q.append(wh(lathe([(.05, 0), (.03, .08), (.06, .14), (.02, .22), (0, .30)], ir(), 6, (x, H + 1.58, 0)))) if i % 2 == 0 else q.append(wh(tube([(x - .2, H + 1.62, 0), (x, H + 1.74, 0), (x + .2, H + 1.62, 0)], .014, ir(), 4, 8)))
    g = []      # 玻璃
    A2 = Arch(3)
    for i in range(nx):
        for a0, a1 in zip(ang, ang[1:]): p = [arc(X[i], a0), arc(X[i + 1], a0), arc(X[i + 1], a1), arc(X[i], a1)]; A2.q(*p, '#e8f4fa', None, 'glassy')
        for z in (-R0, R0): (z > 0 and i in (3, 4)) or A2.q((X[i], B, z), (X[i + 1], B, z), (X[i + 1], H, z), (X[i], H, z), '#e8f4fa', None, 'glassy')
    for s in (-1, 1): A2.poly([(s * W / 2, B, R0 * s), (s * W / 2, B, -R0 * s)] + [(s * W / 2, H + math.sin(a) * 1.55, -math.cos(a) * R0 * s) for a in ang], '#e8f4fa', 'glassy')
    A2.poly([(X[3], 2.35, R0), (X[5], 2.35, R0), (X[5], H, R0), (X[3], H, R0)], '#e8f4fa', 'glassy')
    for s in (-1, 1):      # 两扇敞开的门
        A2.at(s * .80, 0, R0, -s * 1.9 if s > 0 else 1.9); M = A2.M
        for a, b in (((0, .05, 0), (0, 2.3, 0)), ((-s * .78, .05, 0), (-s * .78, 2.3, 0)), ((0, .08, 0), (-s * .78, .08, 0)), ((0, 2.28, 0), (-s * .78, 2.28, 0)), ((0, .8, 0), (-s * .78, .8, 0)), ((-s * .39, .8, 0), (-s * .39, 2.28, 0))): q.append(bar(M @ V(a), M @ V(b), .03))
        A2.poly([(0, .8, 0), (-s * .78, .8, 0), (-s * .78, 2.28, 0), (0, 2.28, 0)], '#e8f4fa', 'glassy')
    q.append(tint(box(1.7, .10, .5, st(), (0, .05, R0 + .25), r=.02), STN(1))); q.append(tint(box(W - .2, .03, D - .2, wd(), (0, .02, 0), r=0, cuts=3), lambda c: mix(L('#c88a64'), L('#f0b888'), .5 + .5 * math.sin(c.x * 14))))
    # 里面：四盆小树、长椅、吊灯、花架
    R = random.Random(5)
    for x, z, h, c0, c1, fr in ((-2.4, -1.2, 1.5, '#2f7a58', '#8cc878', '#f8b840'), (2.35, -1.15, 1.7, '#2c7060', '#7cc090', '#f07a4a'), (-2.5, .95, 1.1, '#3a8468', '#a0d088', '#f8a0b8'), (2.45, .9, 1.2, '#2f7a58', '#8cc878', '#f8d060')):
        q.append(tint(lathe([(.20, 0), (.26, .04), (.33, .42), (.36, .44), (.36, .52), (.29, .52), (.28, .46), (0, .46)], st(), 18, (x, .03, z)), lambda c: mix(L('#a85c48'), L('#e0967c'), (c.y) / .5))); q.append(tint(tube([(x, .4, z), (x + .03, h * .5 + .2, z), (x, h, z + .02)], .035, wd(), 6, 6), lambda c: L('#8a5a4a')))
        q += leaves_ball((x, h + .15, z), .46, 210, c0, c1, R.randrange(99)); q += [col(ball(.055, mat('fruit', '#ffffff', .4), (x + math.cos(i * 2.4) * .42 * math.cos(i * .7), h + .15 + .40 * math.sin(i * .7), z + math.sin(i * 2.4) * .42 * math.cos(i * .7)), seg=8), fr) for i in range(7)]
    q += [paint(box(1.9, .07, .16, wd(), (0, .48, -1.45 + .18 * i), r=.02), '#d89a70', '#f0c098') for i in range(3)] + [paint(box(1.9, .15, .05, wd(), (0, .72 + .2 * i, -1.60 - .03 * i), r=.02), '#d89a70', '#f0c098') for i in range(2)] + [wh(tube([(x, 0, -1.05), (x, .46, -1.1), (x, .46, -1.5), (x, 1.02, -1.64)], .028, ir(), 6, 14)) for x in (-.8, .8)] + [wh(tube([(x, 0, -1.55), (x, .46, -1.5)], .028, ir(), 6, 3)) for x in (-.8, .8)]
    for x, c in ((-.55, '#f08c7c'), (.5, '#f8e0c0')): q.append(cushion((x, .70, -1.42), .44, .40, .16, c, (-.25, 0, 0)))
    for x in (-1.6, 0, 1.6): q += [wh(tube([(x, H + 1.5, 0), (x, H + .35, 0)], .012, ir(), 4, 2)), wh(lathe([(.03, .16), (.10, .10), (.20, 0)], ir(), 14, (x, H + .2, 0), cap=False)), col(ball(.12, lamp_(), (x, H + .16, 0), seg=12), '#ffffff')]
    q.append(A2.done('g')); return join(q, 'sunroom')


def leaves_ball(c, r, n, c0, c1, seed, sq=.92, L_=.17):
    """一团立着的叶子：每片都是对折的菱形，朝外长"""
    R = random.Random(seed); bm = bmesh.new(); K = {}; C = V(c); A_, B_ = lin(c0), lin(c1)
    for i in range(n):
        y = 1 - 2 * (i + .5) / n; a = i * 2.39996; e = math.sqrt(1 - y * y); d = V((math.cos(a) * e, y, math.sin(a) * e)); rr = r * R.uniform(.62, 1.02); p = C + V((d.x * rr, d.y * rr * sq, d.z * rr)); f = (d + V((R.uniform(-.7, .7), R.uniform(-.2, .8), R.uniform(-.7, .7)))).normalized(); s = f.cross(V((0, 1, 0)) if abs(f.y) < .9 else V((1, 0, 0))).normalized(); u = s.cross(f); l = L_ * R.uniform(.8, 1.3); w = l * .30; k = .25 + .45 * (rr / r) + .32 * d.y + R.uniform(-.1, .1)
        v = [bm.verts.new(x) for x in (p, p + f * l * .5 + s * w + u * w * .4, p + f * l - u * l * .12, p + f * l * .5 - s * w + u * w * .4, p + f * l * .5)]
        for x, z in zip(v, (k * .7, k, k + .15, k, k * .8)): K[x] = z
        for t in ((v[0], v[1], v[4]), (v[1], v[2], v[4]), (v[2], v[3], v[4]), (v[3], v[0], v[4])): bm.faces.new(t)
    bm.verts.index_update(); cs = [K[x] for x in bm.verts]; o = _obj(bm, mat('petalleaf', '#ffffff', .9)); a = o.data.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for i, k in enumerate(cs): a.data[i].color = (*mix(A_, B_, k), 1)
    return [o, tint(ball(r * .66, mat('masonry'), c, (1, sq, 1), 10), lambda p: dim(A_, .55))]


def cushion(p, w, h, t, c, rot=(0, 0, 0), piping='#ffffff'):
    o = box(w, h, t, cl_(), r=min(w, h, t) * .44, seg=4, cuts=3)
    for v in o.data.vertices: k = max(abs(v.co.x) / (w / 2), abs(v.co.y) / (h / 2)); v.co.z *= 1.32 - .95 * min(1, k) ** 3; e = 1 + .05 * (abs(v.co.x) / (w / 2) * abs(v.co.y) / (h / 2)); v.co.x *= e; v.co.y *= e
    tint(o, lambda q: mix(dim(c, .74), dim(c, 1.06), .55 + q.y / h * .7 + .15 * noise.noise(q * 6))); return move(o, p, rot)


def rattan(o, a='#a8704c', b='#e8b888'): return tint(o, lambda c: mix(L(a), L(b), .5 + .5 * math.sin(c.x * 60 + c.z * 60) * math.sin(c.y * 70)))


def seat(name, W):
    """藤编沙发：弧形的靠背一直绕到扶手，厚坐垫，靠枕；长的那张搭着一条毯子。面朝 +z"""
    q = []; D = .92; n = 26; P = []
    for i in range(n + 1): t = i / n * 2 - 1; a = t * math.pi / 2; x = math.copysign(abs(math.sin(a)) ** .55, a) * W / 2; z = -math.copysign(abs(math.cos(a)) ** .75, 1) * D * .52 + .10 + (.32 * max(0, abs(t) - .8) / .2); P.append((x, z, .60 + .26 * max(0, 1 - (abs(t) * 1.25) ** 4)))
    bm = bmesh.new(); rows = []
    for x, z, h in P: k = 1.0; rows.append([bm.verts.new((x * (.94 + .06 * u) , .12 + (h - .12) * u, z * (1 + .10 * u) - .03 * u)) for u in (0, .2, .4, .6, .8, 1)])
    for A, B in zip(rows, rows[1:]):
        for j in range(5): bm.faces.new((A[j], B[j], B[j + 1], A[j + 1]))
    s = _obj(bm, wd()); mod(s, 'SUBSURF', levels=1, subdivision_type='SIMPLE'); mod(s, 'SOLIDIFY', thickness=.06, offset=0); q.append(rattan(s)); q.append(rattan(tube([(x * 1.0, h + .01, z * 1.10 - .03) for x, z, h in P], .045, wd(), 8, 60), '#8a5a3c', '#d8a070'))
    q.append(rattan(box(W * .92, .26, D * .86, wd(), (0, .23, .06), r=.05))); q += [paint(cyl(.04, .03, .14, wd(), 8, (sx * W * .40, .06, sz)), '#6a4030', '#9a6444') for sx in (-1, 1) for sz in (-.24, .38)]
    m = max(1, round(W / 1.0)); w = W * .88 / m
    for i in range(m): x = (i - (m - 1) / 2) * w; c = cushion((x, .45, .09), w - .02, D * .84, .20, '#fff0e0', (math.pi / 2, 0, 0)); q.append(c); q.append(cushion((x, .70, -.25), w - .10, .44, .18, '#fff0e0', (-.22, 0, 0)))
    if W > 1.5:
        q += [cushion((-W * .30, .70, -.06), .42, .40, .16, '#e8606c', (-.35, .3, .12)), cushion((W * .31, .69, -.08), .40, .38, .15, '#4a78b8', (-.35, -.3, -.1)), cushion((W * .13, .67, -.04), .34, .32, .14, '#f4c46c', (-.4, -.1, .1))]
        bm = bmesh.new(); G = []      # 搭在扶手和坐垫上的格子毯
        for i in range(15):
            r = []
            for j in range(9): u, v_ = i / 14, j / 8; yy = .565 + .025 * math.sin(v_ * 9) * math.cos(u * 4); z = -.20 + u * .98; x = W * .06 + v_ * .52 + .04 * math.sin(u * 5); y = yy if z < .48 else yy - (z - .48) * .1 - max(0, z - .52) * 1.5; z = min(z, .56 + .02 * math.sin(v_ * 14)); r.append(bm.verts.new((x, y, z)))
            G.append(r)
        for a, b in zip(G, G[1:]):
            for j in range(8): bm.faces.new((a[j], a[j + 1], b[j + 1], b[j]))
        o = _obj(bm, cl_()); mod(o, 'SUBSURF', levels=1); mod(o, 'SOLIDIFY', thickness=.022, offset=1); q.append(tint(o, lambda c: mix(L('#c84450'), L('#fff0dc'), max(sst(.35, .6, math.sin(c.x * 48)), sst(.35, .6, math.sin((c.z - c.y) * 42))) * .75)))
    return join(q, name)


def tableset():
    """小圆桌：大理石桌面、铁艺脚；冰桶里的香槟、两只杯子、一只蛋糕、一盘草莓"""
    q = [tint(lathe([(0, .70), (.56, .70), (.60, .72), (.60, .75), (.57, .77), (0, .77)], st(), 40), lambda c: mix(L('#d8c0c8'), L('#fffaf4'), .75 + .6 * noise.noise(c * 5))), paint(cyl(.035, .05, .66, ir(), 10, (0, .37, 0)), '#b88a5c', '#f0c888')]
    for i in range(3): a = i / 3 * TAU + .4; q.append(paint(tube([(0, .24, 0), (math.sin(a) * .18, .20, math.cos(a) * .18), (math.sin(a) * .34, .05, math.cos(a) * .34), (math.sin(a) * .42, .03, math.cos(a) * .42)], .026, ir(), 6, 12), '#a87c50', '#f0c888')); q.append(paint(tube([(0, .52, 0), (math.sin(a) * .2, .6, math.cos(a) * .2), (math.sin(a) * .42, .70, math.cos(a) * .42)], .016, ir(), 5, 10), '#a87c50', '#f0c888'))
    T = .77; bx, bz = -.24, -.14
    q += [tint(lathe([(.085, 0), (.09, .01), (.105, .17), (.115, .19), (.105, .20), (.095, .18), (.08, .03), (0, .03)], mat('silver', '#e8ecf4', .18), 24, (bx, T, bz)), lambda c: L('#f4f4fa')), tint(lathe([(.034, 0), (.036, .15), (.030, .19), (.014, .24), (.013, .31), (.017, .312), (.017, .34), (0, .342)], mat('bottle', '#ffffff', .15), 16, (bx + .02, T + .05, bz), (.12, 0, -.24)), lambda c: L('#f0c050') if c.y > T + .27 else L('#1f5a44'))]
    q += [col(box(.035, .035, .035, mat('icecube', '#e8f4ff', .1), (bx + math.cos(i) * .055, T + .185, bz + math.sin(i * 1.3) * .055), (i, i, 0), r=.006), '#eaf6ff') for i in range(6)]
    for x, z in ((.02, .30), (.20, .36)): q += [tint(lathe([(.034, 0), (.034, .004), (.005, .010), (.005, .085), (.018, .11), (.024, .16), (.023, .215)], gl(), 16, (x, T, z), cap=False), lambda c: L('#fff8ec')), tint(lathe([(.004, .088), (.016, .112), (.021, .16), (0, .162)], mat('wine', '#ffffff', .2), 12, (x, T, z)), lambda c: L('#ffd87c'))]
    cx, cz = .24, -.05; q.append(tint(lathe([(0, .0), (.10, .0), (.03, .02), (.03, .07), (.19, .085), (.20, .095), (0, .095)], st(), 28, (cx, T, cz)), lambda c: L('#fff8f0'))); y = T + .095
    for r, h, c0 in ((.155, .085, '#ffe8e4'), (.105, .075, '#fff4ec')):
        q.append(tint(lathe([(0, 0), (r, 0), (r, h - .012), (r - .012, h), (0, h)], cl_(), 32, (cx, y, cz)), lambda c, y=y, h=h, c0=c0: mix(L('#f4b8b0'), L(c0), (c.y - y) / h * 2)))
        n = round(r * 75); q += [col(ball(.0135, cl_(), (cx + math.cos(i / n * TAU) * (r - .008), y + h + .004, cz + math.sin(i / n * TAU) * (r - .008)), seg=7), '#ffffff') for i in range(n)]; y += h
    q += [tint(lathe([(0, 0), (.020, .004), (.026, .018), (.016, .036), (0, .044)], mat('fruit', '#ffffff', .4), 10, (cx + math.cos(a) * r, y, cz + math.sin(a) * r), (math.pi, a, 0) if 0 else (0, a, 0)), lambda c: L('#e83c44')) for a, r in [(i / 5 * TAU, .05) for i in range(5)] + [(0, 0)]]
    px, pz = -.12, -.40 + .02; q.append(tint(lathe([(0, .008), (.07, .006), (.115, .018), (.12, .022), (.10, .012), (0, .0)], st(), 24, (px + .10, T, pz)), lambda c: L('#d8e4f4'))); return join(q, 'tableset')


def gramo():
    """留声机：小木柜、转盘和唱片、一朵大铜喇叭；柜子里插着唱片"""
    q = []; W = .72; A = '#8a4c34'; B = '#d08858'; g = lambda o, ax=1, s=0: grain(o, A, B, ax, 1, s)
    q += [g(box(W, .05, .56, wd(), (0, .66, 0), r=.012), 0), g(box(W, .05, .56, wd(), (0, .12, 0), r=.012), 0), g(box(.05, .54, .54, wd(), (-W / 2 + .03, .39, 0), r=.01)), g(box(.05, .54, .54, wd(), (W / 2 - .03, .39, 0), r=.01)), g(box(W - .08, .52, .03, wd(), (0, .39, -.25), r=0)), g(box(.03, .5, .5, wd(), (.02, .39, 0), r=0))] + [paint(cyl(.022, .016, .12, wd(), 8, (sx * .30, .06, sz * .22)), '#5a3424', '#8a5438') for sx in (-1, 1) for sz in (-1, 1)]
    cs = ['#e8606c', '#4a78b8', '#f4c46c', '#3c9484', '#f0e4d4', '#a05c8c', '#e88c5c']; q += [col(box(.016, .36 + .03 * (i % 3), .38, cl_(), (-.29 + i * .021, .33, .02), (0, 0, -.05 if i > 9 else 0), r=0), cs[(i * 3) % 7]) for i in range(13)] + [col(box(.016, .38, .38, cl_(), (.08 + i * .022, .335, .02), (0, 0, -.12), r=0), cs[(i * 5 + 2) % 7]) for i in range(8)]
    q += [g(box(.46, .15, .42, wd(), (0, .765, .0), r=.02), 0, 3), g(box(.50, .03, .46, wd(), (0, .70, 0), r=.01), 0), col(cyl(.185, .185, .012, mat('vinyl', '#ffffff', .25), 36, (0, .855, .02)), '#2a2434'), col(cyl(.06, .06, .014, cl_(), 20, (0, .856, .02)), '#e8606c'), col(cyl(.006, .006, .04, br(), 6, (0, .87, .02)), '#f0c060')]
    q += [col(tube([(.27, .77, .10), (.33, .77, .10), (.33, .70, .10), (.36, .70, .10)], .010, br(), 6, 10), '#f0c060'), col(tube([(.0, .84, -.24), (0, 1.02, -.27), (0, 1.16, -.20), (0, 1.20, -.08)], lambda t: .026 + .012 * t, br(), 10, 16), '#f0c060'), col(tube([(0, 1.0, -.26), (.10, .98, -.12), (.10, .89, .04)], .010, br(), 6, 12), '#f0c060'), col(cyl(.028, .028, .016, br(), 14, (.10, .885, .05), (.3, 0, 0)), '#f0c060')]
    # 喇叭：八瓣，边上外翻
    bm = bmesh.new(); n = 64; m = 15; G = []
    for i in range(m):
        t = i / (m - 1); r = .038 + .36 * t ** 2.4; f = .07 * t ** 3; G.append([bm.verts.new((math.cos(a) * r * (1 + f * abs(math.cos(a * 4)) - f * .5), math.sin(a) * r * (1 + f * abs(math.cos(a * 4)) - f * .5), .62 * t - .05 * t ** 6 * 1.2)) for a in [k / n * TAU for k in range(n)]])
    for a, b in zip(G, G[1:]):
        for k in range(n): bm.faces.new((a[k], a[(k + 1) % n], b[(k + 1) % n], b[k]))
    h = _obj(bm, br()); mod(h, 'SOLIDIFY', thickness=.010, offset=0); tint(h, lambda c: mix(L('#a86838'), L('#ffd880'), .15 + 1.0 * c.z / .6)); q.append(move(h, (0, 1.20, -.09), (-.42, 0, 0))); return join(q, 'gramo')


def scope():
    """黄铜望远镜，架在三脚架上，镜头朝 -z 斜上"""
    q = []; y = 1.18; el = .30
    for a in (.5, 2.6, 4.7): q.append(grain(tube([(math.sin(a) * .05, y - .06, math.cos(a) * .05), (math.sin(a) * .46, 0, math.cos(a) * .46)], .022, wd(), 7, 3), '#7a4430', '#c08058', 1)); q.append(col(tube([(0, .55, 0), (math.sin(a) * .26, .52, math.cos(a) * .26)], .009, br(), 5, 2), '#f0c060'))
    q += [col(cyl(.05, .06, .09, br(), 14, (0, y - .04, 0)), '#f0c060'), col(ball(.05, br(), (0, y + .02, 0), seg=12), '#f0c060')]; M = Matrix.Translation((0, y + .10, 0)) @ Matrix.Rotation(el, 4, 'X') @ Matrix.Rotation(-math.pi / 2, 4, 'X')
    t = lathe([(.030, -.42), (.034, -.42), (.034, -.30), (.040, -.30), (.040, -.10), (.046, -.10), (.046, .30), (.060, .36), (.062, .52), (.056, .53), (.052, .46), (0, .46)], br(), 20); t.data.transform(M); q.append(tint(t, lambda c: mix(L('#b87838'), L('#ffe098'), .5 + .5 * math.sin(c.z * 9)))); w = lathe([(.0475, .0), (.0475, .24)], wd(), 20, cap=False); w.data.transform(M); q.append(col(w, '#8a4838')); return join(q, 'scope')


def trunk():
    """旧皮箱：厚牛皮、木条、铜角、两条皮带。宽 1.7、高 .92、深 .95，相机放在上面"""
    q = []; W, H, D = 1.7, .92, .95; lea = lambda c: mix(L('#a85c40'), L('#e09a70'), .45 + .55 * noise.noise(c * 3.1)); q += [tint(box(W, H * .66, D, st(), (0, H * .33, 0), r=.05, seg=3), lea), tint(box(W + .02, H * .33, D + .02, st(), (0, H * .83, 0), r=.05, seg=3), lea)]
    for x in (-.52, 0, .52): q.append(grain(box(.09, H + .05, D + .05, wd(), (x, H / 2, 0), r=.015), '#e0a878', '#f8d8a8', 1))
    q.append(grain(box(W + .05, .05, D + .05, wd(), (0, H * .665, 0), r=.012), '#7a4030', '#a8604a', 0))
    for sx in (-1, 1):
        for sy in (0, 1):
            for sz in (-1, 1): q.append(col(ball(.085, br(), (sx * (W / 2 - .035), .04 + sy * (H - .08), sz * (D / 2 - .035)), seg=10), '#f0c060'))
        q.append(tint(tube([(sx * (W / 2 + .01), H * .62, -.14), (sx * (W / 2 + .07), H * .52, -.08), (sx * (W / 2 + .07), H * .52, .08), (sx * (W / 2 + .01), H * .62, .14)], .024, st(), 7, 14), lambda c: L('#7a4030')))
        q += [col(box(.10, .13, .03, br(), (sx * .27, H * .66, D / 2 + .03), r=.01), '#f0c060')]
    for i, (x, y, w, h, c, r) in enumerate(((-.62, .30, .26, .18, '#f8ecd8', .1), (.30, .34, .22, .22, '#7cb4d8', -.15), (.66, .22, .24, .16, '#f4c46c', .2), (-.24, .22, .20, .20, '#e8606c', -.08))): q.append(col(box(w, h, .008, cl_(), (x if abs(x) > .1 else x, y, D / 2 + .012), (0, 0, r), r=.003), c)); q.append(col(box(w * .7, h * .16, .010, cl_(), (x, y, D / 2 + .013), (0, 0, r), r=.002), '#5a4a68'))
    return join(q, 'trunk')


def urn():
    """石座上的大花盆，种的东西在网页里长"""
    q = [tint(box(.66, .14, .66, st(), (0, .07, 0), r=.02), STN(.9)), tint(box(.52, .42, .52, st(), (0, .35, 0), r=.015), STN(.98)), tint(box(.62, .07, .62, st(), (0, .59, 0), r=.02), STN(1.05))]
    q.append(tint(lathe([(.20, 0), (.20, .03)] + sm([(.17, .05), (.10, .08), (.095, .12), (.20, .20), (.33, .32), (.40, .46), (.415, .57)], 13) + [(.47, .60), (.48, .64), (.46, .67), (.40, .67), (.38, .60), (0, .60)], st(), 34, (0, .625, 0), smooth_angle=.8, wob=lambda a, y: 1 + (.035 * abs(math.cos(a * 9)) if .2 < y < .5 else 0)), STN(1.03))); return join(q, 'urn')


def trough():
    """长条石花槽，1.9 长"""
    q = [tint(box(1.9, .50, .56, st(), (0, .31, 0), r=.03), STN(.98)), tint(box(2.0, .08, .66, st(), (0, .57, 0), r=.02), STN(1.06)), tint(box(1.76, .04, .44, st(), (0, .60, 0), r=0), lambda c: L('#7a5248'))] + [tint(box(.18, .08, .5, st(), (x, .04, 0), r=.01), STN(.85)) for x in (-.7, .7)]
    q += [tint(plate([(.17 * math.cos(a), .13 * math.sin(a)) for a in [i / 14 * TAU for i in range(14)]], .02, st(), .006, 1, (x, .32, .285)), STN(.9)) for x in (-.6, 0, .6)]; return join(q, 'trough')


def lamp3():
    """外滩那种三头灯，高 3.3"""
    q = []; c = lambda o: paint(o, '#2f4a50', '#6a9088', 1, 0, 3); q += [c(lathe([(.22, 0), (.24, .06), (.18, .12), (.16, .42), (.10, .50), (.06, .62), (.05, 1.5), (.07, 1.54), (.05, 1.58), (.04, 2.5), (.07, 2.56), (.04, 2.62), (.03, 2.86)], ir(), 14))]; q += [c(tube([(0, 2.45, 0), (s * .22, 2.36, 0), (s * .40, 2.44, 0), (s * .44, 2.58, 0)], .022, ir(), 6, 14)) for s in (-1, 1)] + [c(tube([(0, 2.2, 0), (s * .14, 2.22, 0), (s * .18, 2.34, 0), (s * .10, 2.38, 0)], .012, ir(), 5, 12)) for s in (-1, 1)]
    for x, y, r in ((0, 2.98, .15), (-.44, 2.70, .13), (.44, 2.70, .13)): q += [c(lathe([(.05, 0), (.08, .04), (.06, .07)], ir(), 10, (x, y - r - .06, 0))), col(ball(r, lamp_(), (x, y, 0), seg=16), '#ffffff'), c(lathe([(.045, 0), (.03, .05), (0, .10)], ir(), 8, (x, y + r - .01, 0)))]
    return join(q, 'lamp3')


def car():
    """小汽车，长 2.3，朝 +x；颜色在网页里换（材质 carpaint）"""
    q = []; bm = bmesh.new(); n = 9; body = [(-1.15, .28), (-1.16, .52), (-1.05, .66), (-.35, .70), (.45, .68), (1.02, .60), (1.15, .46), (1.13, .26)]; cab = [(-.86, .66), (-.62, .98), (-.30, 1.04), (.18, 1.02), (.52, .70)]; pt = mat('carpaint', '#ffffff', .2)
    o = plate(body, .92, pt, .07, 3); q.append(tint(o, lambda c: mix((.75, .75, .8), (1, 1, 1), (c.y - .25) / .4))); o = plate(cab, .80, pt, .06, 2)
    for v in o.data.vertices: v.co.z *= 1 - .16 * sst(.7, 1.05, v.co.y)
    q.append(o); g = mat('glaze', '#ffffff', .1); A = Arch(1)
    for s in (-1, 1): z = s * .39; f = lambda pts: [(x, y, s * (.405 - .055 * sst(.7, 1.0, y))) for x, y in (pts if s > 0 else pts[::-1])]; A.poly(f([(-.72, .72), (-.18, .72), (-.18, .96), (-.55, .94)]), '#6a7aa8', 'glaze'); A.poly(f([(-.12, .72), (.40, .72), (.12, .96), (-.12, .96)]), '#6a7aa8', 'glaze')
    A.q((.515, .735, .33), (.515, .735, -.33), (.215, 1.005, -.28), (.215, 1.005, .28), '#5a6a9c', '#a8b8dc', 'glaze'); A.q((-.90, .69, -.33), (-.90, .69, .33), (-.66, .97, .28), (-.66, .97, -.28), '#5a6a9c', '#a8b8dc', 'glaze')
    for z in (-.32, .32): A.q((1.165, .42, z + .09), (1.165, .42, z - .09), (1.15, .54, z - .09), (1.15, .54, z + .09), '#fff4d0', '#ffffff', 'paper'); A.q((-1.175, .46, z - .09), (-1.175, .46, z + .09), (-1.165, .58, z + .09), (-1.165, .58, z - .09), '#ff5040', '#ff7050', 'paper')
    q.append(A.done('w')); q += [col(cyl(.20, .20, .16, mat('tyre', '#ffffff', .9), 14, (x, .20, z), (math.pi / 2, 0, 0)), '#3a3444') for x in (-.70, .72) for z in (-.40, .40)] + [col(cyl(.11, .11, .165, mat('silver', '#e8ecf4', .18), 10, (x, .20, z), (math.pi / 2, 0, 0)), '#e8e8f0') for x in (-.70, .72) for z in (-.41, .41)]; return join(q, 'car')


def ours():
    """我们脚下的这栋小楼：27×21，屋顶（原点）往下 4.8 是一圈拱廊"""
    A = Arch(31); S = CREAM; W, D, H = 27, 21, 4.8; y = A.round4(W, D, [F(3.9, .50, .0, 2.5, arch=1, rust=7, trim=.16, sill=False, bars=(2, 4))], 9, S, -H, nd=7, lit=.75); A.ring(W, D, [(0, -.90), (.06, -.90), (.06, -.62), (.28, -.50), (.28, -.42), (.56, -.24), (.56, -.10), (.66, -.06), (.66, .0), (-.6, .02)], S, y=0, close=False); M0 = A.M
    for w, d, ry in ((W, D, 0), (D, W, math.pi / 2), (W, D, math.pi), (D, W, -math.pi / 2)): A.M = Matrix.Rotation(ry, 4, 'Y'); n = int(w / .42); [A.box(-w / 2 + (i + .5) * w / n - .11, -w / 2 + (i + .5) * w / n + .11, -.42, -.26, d / 2, d / 2 + .26, S, skip='bt') for i in range(n)]
    A.M = M0; return A.done('ours')


def hut():
    """楼梯间：石头小亭子，拱门开在 +z，绿铜皮四坡顶，门边一盏壁灯，墙上爬着藤"""
    A = Arch(8); S = CREAM; W, D, H = 3.6, 3.2, 3.0; A.round4(W, D, [F(H, 0, 0, 0)], 1, S, back=True); A.sh['masonry'].f = A.sh['masonry'].f[1:]; A.sh['masonry'].v = A.sh['masonry'].v[4:]; A.sh['masonry'].c = A.sh['masonry'].c[4:]; A.sh['masonry'].f = [tuple(i - 4 for i in f) for f in A.sh['masonry'].f]
    A.at(0, 0, D / 2); A.wall(W, [F(H, .40, 0, 1.55, arch=1, trim=.16, sill=False, bars=(2, 3), deep=.26)], 1, S, lit=1.0); A.rect(-.72, .72, 0, .75, -.24, '#3f7a78', '#5a9c94', 'masonry'); [A.box(s * .36 - .27, s * .36 + .27, .12, .64, -.24, -.20, '#4a8a86', '#6cb0a6') for s in (-1, 1)]; A.box(-1.1, 1.1, 0, .12, 0, .5, dim(S, .9), S); A.at(); A.quoins(W, D, .05, H - .3, dim(S, 1.03), h=.33, k=.04); A.cornice(W, D, H, S, .7, dent=.28)
    for i in range(4):      # 四坡铜顶
        A.at(0, 0, 0, i * math.pi / 2); w, d = (W, D) if i % 2 == 0 else (D, W); a, b, h = w / 2 + .25, d / 2 + .25, 1.35; m = 7
        for j in range(m): u0, u1 = -1 + 2 * j / m, -1 + 2 * (j + 1) / m; r = .12; A.q((u0 * a, H + .1, b), (u1 * a, H + .1, b), (u1 * r, H + h, r), (u0 * r, H + h, r), dim('#3f8f80', .94 + .12 * (j % 2)), dim('#8ad0b8', .94 + .12 * (j % 2)))
    A.at(); A.put(tint(lathe([(.16, 0), (.20, .08), (.08, .16), (.12, .28), (0, .46)], MATS_['masonry'](), 12, (0, H + 1.33, 0)), lambda c: L('#8ad0b8')))
    q = [A.done('a')]; q += [paint(tube([(1.15, 2.1, D / 2), (1.15, 2.3, D / 2 + .16), (1.15, 2.22, D / 2 + .28)], .02, ir(), 6, 10), '#3a5a60', '#5a8480'), col(ball(.13, lamp_(), (1.15, 2.02, D / 2 + .28), seg=14), '#ffffff'), paint(lathe([(.02, .2), (.10, .12), (.17, .0)], ir(), 12, (1.15, 2.10, D / 2 + .28), cap=False), '#3a5a60', '#5a8480')]
    R = random.Random(3)      # 爬藤
    for i in range(26): t = i / 25; x = -W / 2 - .02 + .3 * math.sin(i * 1.7) * (i % 3 == 0); q += leaves_ball((-W / 2 + .10 + .32 * R.random() + .9 * max(0, t - .7), .25 + 2.75 * t, D / 2 + .04 + .06 * R.random()), .20 + .08 * R.random(), 26, '#2f7058', '#8cc478', i, L_=.15)[:1]
    return join(q, 'hut')


def bed():
    """圆形石花坛，直径 4.4，边上一圈能坐的石凳"""
    q = [tint(lathe([(2.02, 0), (2.02, .34), (2.2, .38), (2.2, .50), (2.16, .53), (1.62, .53), (1.58, .50), (1.58, .30), (0, .34)], st(), 48, smooth_angle=.5), lambda c: L('#6a4a44') if math.hypot(c.x, c.z) < 1.56 else STN(1)(c))]
    for i in range(16): a = i / 16 * TAU; q.append(tint(box(.62, .05, .05, st(), (math.sin(a) * 2.03, .19, math.cos(a) * 2.03), (0, a, 0), r=.01), STN(.84)))
    return join(q, 'bed')


def bistro():
    """铁艺小圆桌和两把椅子，桌上两杯热可可、一碟可颂"""
    q = []; ic = lambda o: paint(o, '#2f6a64', '#78bcae', 1, 0, 1.0)
    q += [tint(lathe([(0, .72), (.40, .72), (.42, .735), (.40, .75), (0, .75)], st(), 32), STN(1.05)), ic(cyl(.025, .03, .70, ir(), 8, (0, .36, 0)))] + [ic(tube([(0, .22, 0), (math.sin(a) * .16, .16, math.cos(a) * .16), (math.sin(a) * .30, .02, math.cos(a) * .30)], .018, ir(), 6, 10)) for a in (0, TAU / 3, TAU * 2 / 3)]
    for s, ry in ((-1, math.pi / 2 - .2), (1, -math.pi / 2 - .3)):
        M = Matrix.Translation((s * .82, 0, .10 * s)) @ Matrix.Rotation(ry, 4, 'Y'); W = lambda *p: tuple(M @ V(p)); ch = [lathe([(0, .44), (.21, .44), (.225, .455), (.21, .47), (0, .47)], ir(), 24)]
        ch += [tube([(math.sin(a) * .18, .44, math.cos(a) * .18), (math.sin(a) * .20, .2, math.cos(a) * .20), (math.sin(a) * .23, 0, math.cos(a) * .23)], .013, ir(), 6, 6) for a in (.8, 2.34, 3.94, 5.48)] + [tube([(-.19, .45, -.10), (-.21, .72, -.20), (-.12, .92, -.25), (0, .96, -.26), (.12, .92, -.25), (.21, .72, -.20), (.19, .45, -.10)], .014, ir(), 6, 22), tube([(-.09, .46, -.18), (-.10, .70, -.22), (0, .84, -.25), (.10, .70, -.22), (.09, .46, -.18)], .009, ir(), 5, 16)]
        for o in ch: o.data.transform(o.matrix_world); o.matrix_world = Matrix.Identity(4); o.data.transform(M); q.append(ic(o))
        c = lathe([(0, 0), (.18, 0), (.20, .025), (.18, .05), (0, .055)], cl_(), 24); c.data.transform(M @ Matrix.Translation((0, .47, 0))); q.append(col(c, '#f08c7c' if s < 0 else '#f8d8a0'))
    for x, z, c in ((-.16, .08, '#e8606c'), (.17, -.06, '#fff4e4')): q += [col(lathe([(.035, 0), (.045, .01), (.050, .085), (.044, .085), (.040, .02), (0, .02)], st(), 18, (x, .75, z)), c), col(cyl(.042, .042, .004, st(), 16, (x, .822, z)), '#6a3a28'), col(tube([(x + .045, .815, z), (x + .078, .80, z), (x + .075, .77, z), (x + .046, .768, z)], .007, st(), 5, 8), c)]
    q.append(tint(lathe([(0, .004), (.06, .004), (.095, .015), (.10, .018), (.08, .010), (0, 0)], st(), 24, (.02, .75, .22)), lambda c: L('#dce8f4')))
    for a in (.3, 2.2): q.append(tint(tube([(.02 + math.cos(a) * .055, .772, .22 + math.sin(a) * .055), (.02 + math.cos(a + 1) * .035, .785, .22 + math.sin(a + 1) * .035), (.02 + math.cos(a + 2) * .055, .772, .22 + math.sin(a + 2) * .055)], lambda t: .008 + .022 * math.sin(t * math.pi) * (1 + .25 * math.sin(t * 40)), wd(), 8, 18), lambda c: mix(L('#b86a30'), L('#f4c070'), (c.y - .76) / .045)))
    return join(q, 'bistro')


ALL = dict(balus=balus, pier=pier, tiles=tiles, sunroom=sunroom, sofa=lambda: seat('sofa', 2.5), armchair=lambda: seat('armchair', 1.15), tableset=tableset, gramo=gramo, scope=scope, trunk=trunk, urn=urn, trough=trough, lamp3=lamp3, car=car, ours=ours, hut=hut, bed=bed, bistro=bistro)
if __name__ == '__main__':
    reset(); out, only = sys.argv[1], sys.argv[2:]; export(out, [f() for n, f in ALL.items() if not only or n in only])
