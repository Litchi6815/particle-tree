"""端午的青江：石峰、吊脚楼、风雨桥、龙舟、水龙的头和爪、竹匾、粽子桌、大鼓、竹筏鸬鹚、码头、艾草。
用法：python3 tools/blender/jiang.py /tmp/jiang.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cn import *
from kit import _obj, mod
import bmesh, shan, duanwu
from feng import tubes, posy, hs, flat, shingles, T, RX, RY, RZ, MT, WD
from plants import Grow, FIVE, sst
from arch import L, dim
from mathutils import noise, Vector
V = Vector; UP_ = V((0, 1, 0))
QING = dict(SHAN, wall='#f4e2c4', wood='#7c4c38', wood2='#b07c54', tile='#46585c', tile2='#7c9496', rim='#a8bcb8', stone='#98a49c', stone2='#ccd6cc', door='#8c5a40', snow=0); shan.SHAN = QING
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a))))


GREEN = dict(rock=('#d6d0c0', '#8e98a0'), base=('#2c7450', '#58a05a'), leaf=(('#1a5c4c', '#6cb45c'), ('#1f664e', '#86c462'), ('#1c6256', '#60ac68'), ('#28704e', '#9cd068')), top='#b4dc78', tip=('#1f664e', '#8cc864'))
AUTUMN = dict(rock=('#ead6bc', '#a48c94'), base=('#8c4c30', '#b8803c'), leaf=(('#94301f', '#f07838'), ('#a43c24', '#f49848'), ('#b87024', '#ffcc5c'), ('#566c38', '#b4b858'), ('#a83828', '#f88c50'), ('#38604c', '#84a45c')), top='#ffd488', tip=('#a43c24', '#f8a850'))


def feng(name, seed, lumps, step=1.55, n=60, m=36, cards=6, pal=GREEN):
    """石峰：几座圆顶的峰挤在一起，像桂林的山。陡处露出一道道竖着的灰白石壁，别的地方长满树，树是一簇簇叶子。
    lumps = [(x, z, 半径, 高)…]"""
    s = Grow(seed); R_ = s.R; N = noise.noise; off = V((seed * 3.7, seed * 1.9, seed * 5.3))
    def surf(k, a, t):
        x0, z0, R, H = lumps[k]; d = V((math.cos(a), 0, math.sin(a))); o = off + V((k * 7.1, 0, k * 3.3)); q = N(V((d.x * 1.35, t * 1.0, d.z * 1.35)) + o * 1.7); cl = sst(-.02, .12, q) * sst(.08, .20, t) * sst(.90, .74, t)
        cap = 1 if t < .50 else math.sqrt(max(0, 1 - ((t - .50) / .50) ** 2.3)); r = R * (.80 + .55 * (1 - t) ** 3.2) * cap * (1 + .20 * N(d * 1.2 + o + V((0, t * .7, 0))) + .08 * N(d * 3.0 + o + V((0, t * 2.4, 0)))) * (1 - .075 * cl) + .22 * cl * N(V((d.x * 8, t * 1.6, d.z * 8)) + o); return V((x0 + d.x * r, H * t - 1.0, z0 + d.z * r)), cl
    def inside(p, k):
        for j in range(len(lumps)):
            if j == k: continue
            x0, z0, R, H = lumps[j]; t = (p.y + 1.0) / H
            if not 0 <= t < .98: continue
            a = math.atan2(p.z - z0, p.x - x0); q, _ = surf(j, a, t)
            if math.hypot(p.x - x0, p.z - z0) < math.hypot(q.x - x0, q.z - z0) - .5: return True
        return False
    for k in range(len(lumps)):
        P, C, F, NN = [], [], [], []
        for i in range(m + 1):
            t = min(.999, i / m)
            for e in range(n):
                a = e / n * math.tau; p, cl = surf(k, a, t); pa, _ = surf(k, a + .04, t); pt, _ = surf(k, a, min(.9995, t + .012)); nn = (pt - p).cross(pa - p); nn = nn.normalized() if nn.length > 1e-6 else UP_; P.append(p); NN.append(nn if nn.dot(p - V((lumps[k][0], p.y - 3, lumps[k][1]))) > 0 else -nn)
                st = N(V((math.cos(a) * 5, t * .9, math.sin(a) * 5)) + off); rk = mix(L(pal['rock'][0]), L(pal['rock'][1]), sst(-.25, .45, st)); C.append(mix(mix(L(pal['base'][0]), L(pal['base'][1]), sst(-.2, .6, nn.y) * .7 + .3 * t), rk, sst(.22, .5, cl)))
        for i in range(m):
            for e in range(n): b = (e + 1) % n; F += [(i * n + e, (i + 1) * n + e, (i + 1) * n + b), (i * n + e, (i + 1) * n + b, i * n + b)]
        s.put(P, F, C, NN, 'crag')
        x0, z0, R, H = lumps[k]; y = -.6
        while y < H - 1.0:
            t = (y + 1.0) / H; q, _ = surf(k, 0, t); rr = max(.4, math.hypot(q.x - x0, q.z - z0)); cnt = max(1, int(math.tau * rr / step))
            for e in range(cnt):
                a = (e + R_.uniform(-.32, .32)) / cnt * math.tau + y; tt = min(.985, max(.0, t + R_.uniform(-.3, .3) * step / H)); p, cl = surf(k, a, tt)
                if cl > .42 or inside(p, k): continue
                r = step * R_.uniform(.62, 1.02) * (1.10 if tt > .82 else 1); g = R_.random(); lo, hi = pal['leaf'][int(g * (len(pal['leaf']) - .01))]; s.puff(p + V((math.cos(a), .5, math.sin(a))) * r * .10, r, cards, r * 1.70, 15, lo, hi, V((x0, p.y - H * .16 - 2.0, z0)), .84, .10, False, .75, pal['top'], .3)
            y += step * .80
        for e in range(int(5 + R * .5)):       # 山尖和崖边探出去的几棵
            a = R_.random() * math.tau; p, cl = surf(k, a, R_.uniform(.70, .95))
            if inside(p, k): continue
            h_ = R_.uniform(1.2, 2.2); s.limb([p, p + V((math.cos(a) * .5, h_, math.sin(a) * .5))], .12, .07, seg=3, n=2)
            for w in range(3): s.puff(p + V((math.cos(a) * .5 + R_.uniform(-.6, .6), h_ + w * .34, math.sin(a) * .5 + R_.uniform(-.6, .6))), R_.uniform(.7, 1.0), cards - 1, 1.7, 15, pal['tip'][0], pal['tip'][1], V((p.x, p.y, p.z)), .7, .08, True, .55, pal['top'], .3)
    return s.done(name)


def lou(name, seed, lod=0, far=0): o = shan.stilt(1 if far else 0, seed); o.name = name; return o


def fyq(lod=0):
    """风雨桥：石墩、木廊、三座重檐的桥亭"""
    s = Cn(21, QING, lod); W, D = 32.0, 3.6; C, C2 = QING['wood'], QING['wood2']; s.box(-W / 2 - 1, W / 2 + 1, -.34, 0, -D / 2 - .3, D / 2 + .3, dim(C, .9), C2); [s.box(-W / 2, W / 2, -.95, -.34, z - .22, z + .22, dim(C, .7), C) for z in (-1.2, 1.2)]; [s.box(-W / 2, W / 2, y, y + .05, e * (D / 2 + .30) - .03, e * (D / 2 + .30) + .03, C2, '#e0b888') for y in (-.32, -.18) for e in (-1, 1)]
    for x in (-10.6, 0, 10.6): s.shell('masonry'); M0 = s.M; s.M = T(x, 0, 0); pts = [(-1.25, -2.1), (0, -3.3), (1.25, -2.1), (1.25, 2.1), (0, 3.3), (-1.25, 2.1)][::-1]; [s.q((a[0] * 1.12, -9, a[1] * 1.12), (b[0] * 1.12, -9, b[1] * 1.12), (b[0], -.95, b[1]), (a[0], -.95, a[1]), '#7c8c84', '#d0dacc') for a, b in zip(pts, pts[1:] + pts[:1])]; s.poly([(a, -.95, b) for a, b in pts], '#d8e0d4'); [s.box(-2.6 + i * .3, 2.6 - i * .3, -.95 + i * .2 - .01, -.75 + i * .2, z - .14, z + .14, dim(C, .8), C) for i in range(3) for z in (-1.2, 1.2)]; s.M = M0
    s.posts(W, D, 0, 2.7, 16, 1, .09); n = 16
    for e in (0, math.pi): s.M = RY(e); [s.rail(-W / 2 + W * i / n, -W / 2 + W * (i + 1) / n, 0, D / 2, .78) for i in range(n)]
    s.M = Matrix(); s.gable(W, D, 2.7, 1.35, (.55, .85), .18)
    for x, k in ((-10.6, .92), (0, 1.28), (10.6, .92)):
        s.M = T(x, 0, 0); s.eave(3.4 * k, 3.7 * k, 3.35, .75 * k, .95, .5); s.body(3.0 * k, 3.2 * k, 3.6, 4.7 * k + .2, .02, QING['wall']); [s.box(a - .07, a + .07, 3.8, 4.7 * k + .2, e * 1.6 * k - .06, e * 1.6 * k + .06, C, C2) for a in (-1.4 * k, -.5 * k, .5 * k, 1.4 * k) for e in (-1, 1)]
        if k > 1: s.eave(2.9 * k, 3.1 * k, 4.75 * k, .7 * k, .85, .5); s.body(2.3 * k, 2.5 * k, 5.0 * k, 5.95 * k, .02, QING['wall']); [s.box(a - .06, a + .06, 5.2 * k, 5.95 * k, e * 1.25 * k - .05, e * 1.25 * k + .05, C, C2) for a in (-1.1 * k, 0, 1.1 * k) for e in (-1, 1)]; s.hip(2.3 * k, 2.5 * k, 5.95 * k, 1.35 * k, .85, .55)
        else: s.hip(3.0 * k, 3.2 * k, 4.7 * k + .2, 1.5 * k, .85, .55)
    s.M = Matrix(); return s.done('fyq')


PAL = dict(hull='#e8402c', trim='#f8c040', plank='#c08c5c', scale='#ff8a4c', ivory='#fff6e2', ink='#1c1420', tongue='#d8404a', mane='#34b48c', pearl='#ffe9a8', drumred='#d8382a', gold='#f0b840', hide='#fff0d0', zleaf='#ffffff', rice='#fff8e8', jujube='#a8341c')
def repaint(o, pal, ratio=None):
    """旧模型的几种材质，换成一份颜色写在顶点上的；太密就减一减"""
    if ratio and ratio < 1: mod(o, 'DECIMATE', ratio=ratio)
    me = o.data; ca = me.color_attributes.get('Col') or me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); cols = [tuple(c.color[:3]) for c in ca.data]; pt = ca.domain == 'POINT'; new = {}
    for p in me.polygons:
        nm = me.materials[p.material_index].name.split('.')[0]; b = L(pal.get(nm) or ('#' + nm[4:] if nm.startswith('silk') else '#ffffff'))
        for li, vi in zip(p.loop_indices, p.vertices): c = cols[vi if pt else li]; c = (1, 1, 1) if sum(c) < .02 else c; new[vi] = tuple(x * y for x, y in zip(b, c))
        p.material_index = 0
    me.color_attributes.remove(ca); ca = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for i in range(len(me.vertices)): ca.data[i].color = (*new.get(i, (1, 1, 1)), 1)
    me.materials.clear(); me.materials.append(MT()); return o
def zhou(name, hull, mane, trim='#f8c040', scale=None):
    """龙舟：鳞片船身、昂起的龙头、卷起的龙尾，舱里一面红鼓，桨整齐地搁着"""
    pal = dict(PAL, hull=hull, mane=mane, trim=trim, scale=scale or dim(hull, 1.35)); s = Arch(31); h = repaint(duanwu.hull(), pal, .62); d = repaint(duanwu.dragon(), pal, .30); g = repaint(duanwu.drum('dr', .34, .44, 20), pal, .7); g.data.transform(T(2.55, .30, 0))
    for i in range(6): x = -1.9 + i * .62; e = 1 if i % 2 else -1; tubes(s, [(x, .36, -e * .30), (x + .10, .40, e * .92)], .020, '#e0b070', n=5); s.box(x + .02, x + .20, .385, .41, e * .92 - .10 if e > 0 else -1.32, e * .92 + .40 if e > 0 else -.82, trim, '#fff0b8')
    tubes(s, [(-3.1, .2, 0), (-3.15, 2.5, 0)], .028, '#d8b070', n=6); q = [(-3.15, 2.45), (-3.15, 1.55), (-4.2, 1.85), (-4.3, 2.15)]; [s.poly([(x, y, e * .008) for x, y in q][::e], hull) for e in (1, -1)]; [s.poly([(x, y, e * .012) for x, y in [(-3.3, 2.28), (-3.3, 1.76), (-3.8, 1.95), (-3.85, 2.1)]][::e], trim) for e in (1, -1)]; return join([h, d, g, s.done('x')], name)
def long():
    """水龙的头：朝 +x，脖子接在原点"""
    o = repaint(duanwu.dragon(), dict(PAL, hull='#8cdcf0', trim='#e8ffff', mane='#ffffff', scale='#c8f4ff', ivory='#ffffff', tongue='#5cc8e8', ink='#0c4c7c'), .42); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.x < 4.62 or v.co.y < 2.05 or (v.co.x < 5.0 and v.co.y < 2.9 and abs(v.co.z) < .40)], context='VERTS'); bm.to_mesh(o.data); bm.free(); o.data.transform(T(-5.15, -2.78, 0)); o.name = 'long'; return o
def zhua():
    """龙爪"""
    s = Arch(33); o = skin([((0, 0, 0), .20, (-.42, -.38, .26), .15), ((-.42, -.38, .26), .15, (.02, -.86, .34), .10), ((.02, -.86, .34), .10, (.20, -.94, .34), .13)], MT(), 2); s.put(flat(o, '#8cdcf0')); [s.put(flat(tube([(.22, -.94, .34), (.40 + .04 * math.cos(a), -.90 + .05 * math.sin(a * 2), .34 + e * .16), (.54, -1.04, .34 + e * .24)], .038, MT(), 6, 8), '#e8ffff')) for e, a in ((-1, 0), (-.2, 1), (.6, 2), (1.3, 3))]; s.put(flat(tube([(.12, -.94, .34), (-.02, -.90, .34), (-.12, -1.02, .34)], .034, MT(), 6, 6), '#e8ffff')); return s.done('zhua')


def bian():
    """竹匾：编得细细的圆竹匾，斜靠在竹架上，挂着两只香囊、一束艾草（照片在网页里放）；匾面朝 +z"""
    s = Arch(34); M = T(0, .86, 0) @ RX(-.42); R_ = .88; s.M = M; n_, w_ = 17, R_ * 2 / 17
    for f in (0, 1):          # 正面、背面各编一层
        s.M = M if not f else M @ T(0, 0, -.022) @ RY(math.pi); s.poly([(math.cos(i / 40 * TAU) * R_, math.sin(i / 40 * TAU) * R_, -.006) for i in range(40)], '#a87c38')
        for i in range(n_):
            for j in range(n_):
                x, y = -R_ + (i + .5) * w_, -R_ + (j + .5) * w_
                if math.hypot(x, y) > R_ - .01: continue
                up = (i + j) % 4 < 2; g = .455 * w_; e = .5 * w_; k = hs(i, j) * .16; c1, c2 = mix(L('#f2d894'), L('#fbeab8'), k * 4), mix(L('#d2a656'), L('#e0ba6c'), k * 4)
                if up: s.q((x - e, y - g, 0), (x + e, y - g, 0), (x + e, y + g, .006), (x - e, y + g, .006), mix(c1, c2, .35), c1)
                else: s.q((x - g, y - e, .003), (x + g, y - e, .003), (x + g, y + e, .003), (x - g, y + e, .003), mix(c1, c2, .75), c2)
    s.M = M
    for r, z, w, k in ((R_, .05, .045, '#c89848'), (R_ * 1.01, .01, .030, '#a87838'), (R_ * .99, .10, .026, '#e0bc70')): o = tube([(math.cos(a) * r, math.sin(a) * r, z) for a in [i / 40 * TAU for i in range(40)]], w, WD(), 6, 48, True); s.put(flat(o, k))
    s.M = Matrix(); [tubes(s, [(e * .64, 0, .12), (e * .14, 1.66, -.62)], .034, '#a8b058') for e in (-1, 1)]; tubes(s, [(0, 0, -1.02), (0, 1.62, -.60)], .034, '#a8b058'); tubes(s, [(-.66, .045, .46), (.66, .045, .46)], .034, '#c0c468'); [tubes(s, [(e * .56, .045, .50), (e * .62, .06, .06)], .028, '#a8b058') for e in (-1, 1)]; tubes(s, [(-.40, .92, -.29), (.40, .92, -.29)], .026, '#c0c468')
    for x, y, k, k2 in ((-.74, 1.02, '#f0506c', '#ffe08c'), (.80, .98, '#4c9ce0', '#fff4c8')):
        tubes(s, [(x, y + .26, .16), (x, y, .20)], .010, '#e84838', n=4); s.put(tint(skin([((x - .06, y - .06, .20), .065, (x + .06, y - .06, .20), .065), ((x, y - .12, .20), .06, (x, y - .02, .20), .05)], MT(), 2), lambda c, k=k, k2=k2, y=y: L(k2) if abs(c.y - y + .07) < .018 else L(k))); [tubes(s, [(x + d, y - .17, .20), (x + d * 1.5, y - .36, .21)], .008, k2, n=3) for d in (-.03, -.01, .01, .03)]
    g = Grow(4)
    for i in range(12): a = -.9 + i * .16; p = V((-.10, .22, .36)); d = V((math.sin(a) * .8, math.cos(a), .15)).normalized(); l = .46 + .16 * hs(i, 3); g.limb([p, p + d * l * .5, p + d * l + V((0, 0, .05))], .016, .004, '#3f8a5c', '#a8dca0', seg=3, n=4, m='leafy', knob=0); [g.limb([p + d * l * t, p + d * l * t + V((e * .09, .06, .03))], .012, .003, '#4c9468', '#a8dca0', seg=2, n=3, m='leafy', knob=0) for t in (.4, .6, .8) for e in (-1, 1)]
    s.put(flat(ball(.075, MT(), (-.10, .28, .40), (1.3, .7, .8), 10), '#f05048')); return join([s.done('s'), g.done('f')], 'bian')


def zong():
    """小方桌：一屉粽子、一碟咸蛋、一壶茶，两只小凳"""
    s = Arch(35); C, C2 = '#a86c44', '#e0aa74'; s.box(-.72, .72, .60, .67, -.55, .55, C, C2); [s.box(x - .045, x + .045, 0, .60, z - .045, z + .045, dim(C, .9), C2) for x in (-.62, .62) for z in (-.45, .45)]; [s.box(-.62, .62, .48, .56, z - .03, z + .03, C, C2) for z in (-.45, .45)]; [(s.box(x - .22, x + .22, .34, .40, z - .18, z + .18, C, C2), [s.box(x + a * .17 - .03, x + a * .17 + .03, 0, .34, z + b * .13 - .03, z + b * .13 + .03, dim(C, .9), C2) for a in (-1, 1) for b in (-1, 1)]) for x, z in ((-1.08, .1), (1.10, .15))]
    s.put(tint(lathe([(0, .02), (.34, .02), (.35, .15), (.32, .15), (.31, .05), (0, .05)], WD(), 28, (-.18, .67, .0)), lambda c: dim('#e4c078', .88 + .18 * (round(math.atan2(c.z, c.x + .18) * 14) % 2)))); z0 = duanwu.zongzi(); zz = repaint(z0[0], PAL, .10); [bpy.data.objects.remove(o) for o in z0[1:]]; P = [(-.32, .72, .08, .3), (-.06, .72, .12, 1.6), (-.30, .72, -.16, 2.6), (-.04, .72, -.12, 4.0), (-.18, .86, .0, .9)]; out = []
    for i, (x, y, z, a) in enumerate(P): o = zz if i == len(P) - 1 else zz.copy(); o.data = o.data if i == len(P) - 1 else zz.data.copy(); i < len(P) - 1 and bpy.context.collection.objects.link(o); o.data.transform(T(x, y, z) @ RY(a) @ Matrix.Scale(.34, 4)); out.append(o)
    s.put(flat(lathe([(0, .0), (.17, .0), (.21, .04), (0, .02)], MT(), 18, (.38, .67, .22)), '#dcecf4')); [s.put(flat(ball(.052, MT(), (.38 + dx, .735, .22 + dz), (1, 1.2, 1), 10), k)) for dx, dz, k in ((-.07, 0, '#d8ecec'), (.06, .04, '#e8f4f0'), (.01, -.07, '#cfe4e8'))]; s.put(flat(lathe([(.03, 0), (.10, .01), (.13, .08), (.09, .15), (.04, .17), (.02, .21), (0, .21)], MT(), 16, (.40, .67, -.24)), '#7c4c3c')); s.put(flat(tube([(.51, .74, -.24), (.58, .78, -.24), (.61, .85, -.24)], .018, MT(), 6, 8), '#7c4c3c')); return join([s.done('t')] + out, 'zong')


def gu():
    """大鼓：红鼓身、金钉、云纹鼓架，鼓面朝 +z"""
    s = Arch(36); o = repaint(duanwu.drum('d', .62, .86, 34), dict(PAL, hide='#fff4dc'), .8); o.data.transform(T(0, 1.22, -.43) @ RX(math.pi / 2)); C, C2 = '#b83428', '#f07050'; [s.box(e * .74 - .06, e * .74 + .06, 0, 1.5, -.42, .42, C, C2) for e in ()]
    for e in (-1, 1): [s.box(e * .72 - .055, e * .72 + .055, 0, 1.92, z - .055, z + .055, C, C2) for z in (-.32, .32)]; s.box(e * .72 - .05, e * .72 + .05, .30, .40, -.32, .32, C, C2); s.box(e * .72 - .05, e * .72 + .05, 1.18, 1.28, -.32, .32, C, C2); [s.put(flat(ball(.085, MT(), (e * .72, 1.97, z), seg=12), '#f8c850')) for z in (-.32, .32)]; s.box(e * .72 - .09, e * .72 + .09, 0, .08, -.55, .55, dim(C, .8), C)
    [s.box(-.72, .72, y, y + .10, z - .045, z + .045, C, C2) for y, z in ((.30, -.32), (.42, .32), (1.78, -.32))]
    for a in [i / 8 * TAU for i in range(8)]: s.put(flat(ball(.055, MT(), (math.cos(a) * .24, 1.22 + math.sin(a) * .24, .452), (1, 1, .16), 8), '#f0604c'))
    s.put(flat(ball(.12, MT(), (0, 1.22, .452), (1, 1, .10), 16), '#f0604c')); [(tubes(s, [(e * .10, .46, .36), (e * .46, .56, .42)], .020, '#e0b070'), s.put(flat(ball(.055, MT(), (e * .48, .565, .425), seg=9), '#f0604c'))) for e in (-1, 1)]; return join([o, s.done('s')], 'gu')


def niao(x, y, z, ry, s, op=0):
    """鸬鹚：黑蓝的羽毛、黄嘴"""
    M0 = s.M; s.M = M0 @ T(x, y, z) @ RY(ry); o = skin([((-.20, .20, 0), .05, (-.04, .26, 0), .125), ((-.04, .26, 0), .125, (.10, .42, 0), .085), ((.10, .42, 0), .085, (.10, .60, 0), .045), ((.10, .60, 0), .045, (.13, .72, 0), .055)], MT(), 2); s.put(tint(o, lambda c: mix(L('#1f3448'), L('#5a88a0'), .5 + .5 * math.sin(c.x * 22 + c.y * 9)) if c.y < .56 else L('#24384c'))); o = lathe([(.026, 0), (.016, .10), (0, .14)], MT(), 7); o.data.transform(T(.17, .715, 0) @ RZ(-math.pi / 2 - .1)); s.put(flat(o, '#ffc048')); [s.put(flat(ball(.012, MT(), (.155, .735, e * .045), seg=6), '#ffffff')) for e in (-1, 1)]; [tubes(s, [(-.01, .16, e * .05), (.0, .0, e * .06)], .014, '#e8a040', n=5) for e in (-1, 1)]; [s.poly([(-.16, .20, e * .02), (-.40, .06, e * .06), (-.36, .02, e * .02), (-.12, .14, e * .01)][::d], '#1f3448') for e in (-1, 1) for d in (-1, 1)]
    if op: [s.poly([(.04, .40, e * .08), (-.06, .56, e * .46), (-.18, .40, e * .62), (-.20, .24, e * .40), (-.14, .22, e * .10)][::d], '#2c4c60') for e in (-1, 1) for d in (-1, 1)]
    s.M = M0
def fa():
    """竹筏：翘起的筏头、鱼篓、马灯、两只鸬鹚"""
    s = Arch(37)
    for i in range(8): z = -.66 + i * .19; tubes(s, [(-2.6, .02, z), (-1, 0, z), (1.2, .0, z), (2.2, .14, z * .94), (2.85, .52, z * .86)], .092, ('#a8b860', '#c0c870', '#98a854')[i % 3], n=8, k=16)
    [tubes(s, [(x, .10 + d, -.78), (x, .10 + d, .78)], .035, '#8a7c48', n=6) for x, d in ((-2.2, 0), (-.8, 0), (.8, 0), (2.1, .13))]; s.put(tint(lathe([(.17, 0), (.26, .10), (.25, .26), (.15, .38), (.18, .44), (.15, .44)], WD(), 20, (-1.4, .09, .22)), lambda c: dim('#c8985c', .8 + .3 * ((round(math.atan2(c.z - .22, c.x + 1.4) * 5) + round(c.y * 22)) % 2)))); tubes(s, [(1.55, .05, -.42), (1.62, 1.5, -.42), (1.95, 1.66, -.42)], .024, '#8a7c48', n=6, k=10); s.put(flat(lathe([(.07, 0), (.11, .04), (.12, .18), (.07, .24), (.02, .27), (0, .27)], mat('glow', '#fff0c0', .4, 0, '#ffd890', 1.6), 12, (1.95, 1.30, -.42)), '#ffe8b0')); tubes(s, [(-2.4, .14, -.4), (2.3, .34, -.5)], .024, '#c0c870', n=6); niao(.55, .09, .15, .5, s); niao(-.25, .09, -.25, 2.2, s, 1); s.box(-2.0, -1.55, .10, .30, -.55, -.15, '#a87c50', '#d8b080'); return s.done('fa')
def luci():
    s = Arch(38); niao(0, 0, 0, 0, s); return s.done('luci')
def matou():
    """木码头：伸进江里的宽木板台，粗木桩，缆绳；台面在 y=0，沿 x 长 11，前后 4.4"""
    s = Arch(39); W, D = 11.0, 4.4; n = 26; [s.box(-W / 2 + W * i / n + .012, -W / 2 + W * (i + 1) / n - .012, -.12, 0, -D / 2 + .06 * (hs(i) - .5), D / 2 + .06 * (hs(i, 2) - .5), dim('#9c7450', .92 + .16 * hs(i, 3)), dim('#dcb488', .90 + .16 * hs(i, 4))) for i in range(n)]; [s.box(-W / 2, W / 2, -.34, -.12, z - .10, z + .10, '#6c4c38', '#8c6448') for z in (-1.8, 0, 1.8)]
    for x in (-5.3, -2.7, 0, 2.7, 5.3):
        for z in (-2.12, 2.12): h = .95 if z < 0 else -.1; s.put(tint(lathe([(.15, -4.2), (.145, h), (.10, h + .05), (0, h + .05)], MT(), 10, (x, 0, z)), lambda c: mix(L('#5c4434'), L('#b88c64'), min(1, max(0, (c.y + 2) / 2.6))))); z < 0 and s.put(flat(tube([(x + math.cos(a) * .16, .62 + (i % 24) * .003, z + math.sin(a) * .16) for i, a in enumerate([k / 12 * TAU for k in range(25)])], .022, MT(), 5, 40), '#e8d8b0'))
    for a, b in ((-5.3, -2.7), (-2.7, 0), (0, 2.7), (2.7, 5.3)): tubes(s, [(a + .1, .66, -2.12), (a + .8, .46, -2.12), ((a + b) / 2, .38, -2.12), (b - .8, .46, -2.12), (b - .1, .66, -2.12)], .026, '#e8d8b0', n=5, k=14)
    [s.box(-1.4, 1.4, -.12 - (i + 1) * .22, .0 - (i + 1) * .22, 2.2 + i * .34, 2.56 + i * .34, '#9c7450', '#d8b084') for i in range(2)]; return s.done('matou')
def ai():
    """艾草和菖蒲扎成一把，系红绳，倒挂着"""
    g = Grow(6)
    for i in range(16): a = i * 2.4; d = V((math.cos(a) * .26, -1, math.sin(a) * .26)).normalized(); l = .62 + .20 * hs(i, 5); g.limb([(0, 0, 0), d * l * .5, d * l + V((0, .05, 0))], .017, .003, '#4c9468', '#a8dca0', seg=3, n=4, m='leafy', knob=0)
    s = Arch(40); s.put(flat(ball(.07, MT(), (0, -.10, 0), (1.1, .7, 1.1), 10), '#f05048')); [tubes(s, [(0, -.12, .05), (e * .06, -.30, .10), (e * .05, -.44, .10)], .014, '#f05048', n=4, k=6) for e in (-1, 1)]; tubes(s, [(0, 0, 0), (0, .16, 0)], .010, '#f05048', n=4); return join([g.done('g'), s.done('s')], 'ai')


F1 = [(0, 0, 7.4, 24), (6.2, 1.6, 5.4, 15.5), (-5.4, -1.2, 4.8, 12)]; F2 = [(0, 0, 7.0, 17), (7.6, .8, 5.6, 12), (-7.0, 1.4, 5.4, 13), (2, 5.8, 4.4, 8)]; F3 = [(0, 0, 5.8, 30), (4.2, 2.2, 4.8, 19), (-4.6, .8, 4.0, 13)]
H1 = [(0, 0, 8.6, 34), (9.5, 3.4, 6.6, 24), (-8.8, 2.6, 6.4, 20), (3.4, 9.0, 5.8, 14.5), (-4.4, -7.6, 6.2, 22), (15.5, -2.0, 5.0, 13)]
H2 = [(0, 0, 11.5, 21), (13, 2.4, 9.0, 16.5), (-12.6, -2.2, 9.0, 18.5), (23.5, 5.0, 7.0, 11), (-22.5, 3.2, 6.8, 11.5), (4.5, 9.5, 7.4, 11)]
ALL = dict(hong1=lambda: feng('hong1', 11, H1, 2.25, 40, 28, 6, AUTUMN), hong1f=lambda: feng('hong1f', 11, H1, 3.0, 28, 18, 5, AUTUMN), hong2f=lambda: feng('hong2f', 12, H2, 3.2, 28, 14, 5, AUTUMN), feng1=lambda: feng('feng1', 1, F1), feng2=lambda: feng('feng2', 2, F2), feng3=lambda: feng('feng3', 3, F3), feng1f=lambda: feng('feng1f', 1, F1, 2.7, 30, 18, 5), feng2f=lambda: feng('feng2f', 2, F2, 2.7, 30, 16, 5), feng3f=lambda: feng('feng3f', 3, F3, 2.6, 28, 20, 5), lou1=lambda: lou('lou1', 4), lou2=lambda: lou('lou2', 9), lou1f=lambda: lou('lou1f', 4, 0, 1), fyq=lambda: fyq(1), zhou1=lambda: zhou('zhou1', '#e8402c', '#34b48c'), zhou2=lambda: zhou('zhou2', '#2c8cc8', '#f08c3c', '#ffd868'), long=long, zhua=zhua, bian=bian, zong=zong, gu=gu, fa=fa, luci=luci, matou=matou, ai=ai)
if __name__ == '__main__':
    reset(); out, only = sys.argv[1], sys.argv[2:]; O = [f() for n, f in ALL.items() if not only or n in only]
    for o in O:
        if o.name in ('bian', 'zong', 'gu'): bake_ao([o], .4, 18)
    export(out, O)
