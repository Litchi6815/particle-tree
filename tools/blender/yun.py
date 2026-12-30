"""重阳：花岗岩石峰和崖壁、迎客松、观云亭、索桥、挂着同心锁的铁链、竹椅茶桌、登山包、导览牌、丹顶鹤、缆车、茱萸、菊花盆。
用法：python3 tools/blender/yun.py /tmp/yun.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cn import *
from kit import _obj
import bmesh
from feng import tubes, hs, flat, shingles, T, RX, RY, RZ, MT, WD
from hai import cylz, cylx, cyly
from plants import Grow, FIVE, DAISY, UP
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a)))); N0 = lambda *a: .5 + .5 * noise.noise(V(a))
CC = dict(SHAN, wall='#e8d8c0', wood='#8c2c2c', wood2='#d4584c', tile='#b0682c', tile2='#f4bc5c', rim='#ffe4a0', stone='#8c8088', stone2='#ece0d0', door='#8c2c2c', snow=0)
GA_ = math.pi * (3 - 5 ** .5)
R1, R2, M1, M2 = '#6c6474', '#ecdcca', '#6f8c44', '#c8b85c'      # 石头背光、受光；石顶的草


def shi(name, seed, cols, low, lod=0, moss=.9, step=None, top=0):
    """一座座石锋挤在一起的花岗岩：竖着的裂缝、横着的石台，台上长草。cols = [(x, z, 半径, 顶高)…]；top 时顶是平的"""
    s = Cn(seed, CC, lod); rd = random.Random(seed); st = step or (1.6, 4.2)[lod]
    def occ(p, me):
        o = 1.0
        for j, (a, b, r, h) in enumerate(cols):
            if j != me and p[1] < h:
                d = math.hypot(p[0] - a, p[2] - b) / (r * (1.25 - .7 * max(0, (p[1] - low) / (h - low))))
                if d < 1.7: o = min(o, max(0, (d - .80) / .90))
        return o
    for me, (cx, cz, r, h) in enumerate(cols):
        k = rd.choice(((10, 11, 12), (6, 7))[lod]); a0 = rd.uniform(0, TAU); A = [a0 + (i + rd.uniform(-.32, .32)) / k * TAU for i in range(k)]; rr = [r * (rd.uniform(.96, 1.20) if (i // 2) % 2 else rd.uniform(.74, .96)) for i in range(k)]; lx, lz = rd.uniform(-.05, .05), rd.uniform(-.05, .05); n = max(4, round((h - low) / st)); lv = []; sk = 1.0
        for j in range(n + 1):
            t = j / n; y = low + (h - low) * t; q = (1.12 - .22 * t) if top else (1.34 - .46 * t) * (1 - .52 * ss(.84, 1.0, t) ** 1.4); J = [rd.uniform(-.30, .30) * (0 if j in (0, n) else 1) for _ in range(k)]; K = [1 + rd.uniform(-.10, .10) for _ in range(k)]
            if top and j == n: lv.append((y - .25, q * sk, [0] * k, K)); lv.append((y, q * sk * .86, [0] * k, K)); break
            lv.append((y, q * sk, J, K))
            if 1 < j < n - 1 and rd.random() < .40: sk *= rd.uniform(.80, .90); lv.append((y + .10 * st, q * sk, J, K))
        rg = [[(cx + lx * (y - low) + math.cos(a) * R * q * K[i], y + J[i] * st, cz + lz * (y - low) + math.sin(a) * R * q * K[i]) for i, (a, R) in enumerate(zip(A, rr))] for y, q, J, K in lv]; m = len(rg)
        for j in range(m - 1):
            for i in range(k):
                b = (i + 1) % k; P = (rg[j][b], rg[j][i], rg[j + 1][i], rg[j + 1][b]); m0, m1 = [tuple((u + v) / 2 for u, v in zip(P[x], P[y])) for x, y in ((0, 1), (3, 2))]; nn = (V(P[1]) - V(P[0])).cross(V(P[3]) - V(P[0])); ny = nn.normalized().y if nn.length > 1e-6 else 0
                f = .24 + .56 * N0(m0[0] * .7 + me, m0[1] * .10, m0[2] * .7) + .34 * (hs(me * 7 + i, j) - .5) + .12 * hs(me, 3); c = mix(L(R1), L(R2), min(1, max(0, f)))
                if moss: c = mix(c, mix(L(M1), L(M2), hs(me * 3 + i, j + 5)), moss * ss(.34, .58, ny))
                s.q(*P, tuple(x * (.44 + .56 * occ(m0, me)) for x in c[:3]), tuple(x * (.50 + .50 * occ(m1, me)) for x in c[:3]))
        s.poly(rg[-1][::-1], mix(mix(L('#b8aaa8'), L(R2), hs(me, 2)), mix(L(M1), L(M2), .35 + .5 * hs(me, 9)), min(1, moss * 1.1)))
    return s.done(name)


def peak(seed, R, H, n, ex=1.0, ez=1.0, p=1.15):
    """中间一座最高，几座次高的围着，脚下一圈矮的"""
    rd = random.Random(seed); out = [(0, 0, R * .40, H)]
    for i in range(1, n):
        q = i / (n - 1); d = R * (.34 + .66 * q ** .8); a = i * GA_ + rd.uniform(-.4, .4); out.append((math.cos(a) * d * ex, math.sin(a) * d * ez, R * rd.uniform(.24, .36) * (1.15 - .35 * q), H * max(.10, .92 - .86 * q ** p) * rd.uniform(.70, 1.06)))
    return out


PK = dict(feng0=(11, 6.6, 34, 15, 1.0, 1.0, .85), feng1=(23, 8.0, 25, 18, 1.3, .8, 1.0), feng2=(37, 5.8, 26, 13, 1.0, 1.0, .75), feng3=(41, 11, 18, 21, 1.45, .85, 1.1))
def feng(name, lod=0):
    k = name[:5]; sd, R, H, n, ex, ez, p = PK[k]; c = peak(sd, R, H, n, ex, ez, p)
    if not lod: L_ = sorted(c, key=lambda q: -q[3]); print('LEDGE', k, [[round(q[0], 1), round(q[3], 1), round(q[1], 1), round(q[2], 1)] for q in L_])
    if lod: c = c[:max(6, int(n * .6))]; c = [(x, z, r * 1.14, h) for x, z, r, h in c]
    return shi(name, sd, c, -6, lod)


def ya(name, seed):
    """崖壁：排成一段的石头，顶和地面齐平，朝 +z 一层层低下去。宽约 6"""
    rd = random.Random(seed); c = [(-2.6 + i * 1.75 + rd.uniform(-.2, .2), rd.uniform(-.7, -.1), rd.uniform(1.15, 1.5), rd.uniform(-.34, .16)) for i in range(4)] + [(-2.3 + i * 2.1 + rd.uniform(-.4, .4), rd.uniform(.7, 1.3), rd.uniform(.9, 1.35), rd.uniform(-3.6, -1.0)) for i in range(3)] + [(-1.8 + i * 3.2 + rd.uniform(-.5, .5), rd.uniform(1.7, 2.3), rd.uniform(.8, 1.15), rd.uniform(-7.5, -4.0)) for i in range(2)]
    return shi(name, seed, c, -13.5, 0, .30, 1.7, 1)


def tai(name='tai'):
    """托着亭子的平顶石峰：顶面 y=0，往下 24"""
    rd = random.Random(77); c = [(0, 0, 4.7, .02)] + [(math.cos(i * TAU / 8 + .2) * 4.1, math.sin(i * TAU / 8 + .2) * 4.1, rd.uniform(1.5, 2.2), rd.uniform(-1.6, -.2)) for i in range(8)] + [(math.cos(i * TAU / 7) * 5.6, math.sin(i * TAU / 7) * 5.6, rd.uniform(1.4, 2.1), rd.uniform(-11, -3.5)) for i in range(7)]
    return shi(name, 77, c, -24, 0, .95, 2.4, 1)


def song(name='song', lod=0, N1=30, Q1=6):
    """迎客松：树干从崖边斜着长起来，两条长臂平平地伸出去，一层层松针云"""
    s = Grow(91); R = s.R; B = ('#6a3c38', '#c88462'); sg, nn = (10, 6)[lod], (22, 10)[lod]
    Q = s.limb([(0, -.6, 0), (.35, .8, .1), (.15, 2.1, .25), (-.7, 3.3, .15), (-1.5, 4.5, -.1), (-1.7, 5.8, -.3)], .44, .13, *B, seg=sg, n=nn, knob=.2); q0 = Q[int(len(Q) * .52)]; q1 = Q[int(len(Q) * .70)]
    A1 = s.limb([q0, q0 + V((-1.6, .55, .3)), V((-4.0, 3.75, .75)), V((-6.3, 3.95, .5))], .20, .06, *B, seg=sg - 2, n=nn - 4, knob=.2); A2 = s.limb([q1, q1 + V((1.3, .5, .3)), V((2.2, 4.75, .8)), V((3.9, 4.9, .6))], .17, .055, *B, seg=sg - 2, n=nn - 6, knob=.2); Z = Q + A1 + A2
    pads = [(-6.2, 4.35, .5, 1.45), (-4.6, 4.45, 1.3, 1.45), (-4.5, 4.30, -.5, 1.3), (-2.9, 4.6, .9, 1.35), (3.7, 5.35, .6, 1.4), (2.4, 5.25, 1.6, 1.25), (2.3, 5.35, -.5, 1.25), (.6, 5.4, .9, 1.2), (-1.7, 6.35, -.3, 1.6), (-.4, 6.1, -1.3, 1.2), (-3.0, 5.9, -.9, 1.25), (-2.3, 5.5, .9, 1.1), (-7.2, 4.0, -.3, 1.0)]
    for x, y, z, r in pads:
        c = V((x, y, z)); b = min(Z, key=lambda q: (q - (c - V((0, .5, 0)))).length); s.limb([b, b + (c - b) * .5 + V((0, -.10, 0)), c - V((0, .1, 0))], .075, .03, *B, seg=(5, 3)[lod], n=(5, 3)[lod], knob=.2)
        for e in range((4, 3)[lod]):
            g = c + V((math.cos(e * GA_ + x) * r * .56, R.uniform(-.08, .14), math.sin(e * GA_ + x) * r * .56)) * (e > 0); w = r * R.uniform(.54, .70); s.blob(g, w * .82, '#235c50', 1, .30); N_ = (N1, 16)[lod]
            for i in range(N_):
                u = 1 - 1.15 * (i + .5) / N_; a = i * GA_ + e; k = math.sqrt(max(0, 1 - u * u)); up = V((math.cos(a) * k, .35 + u * .8, math.sin(a) * k)).normalized(); p = g + V((math.cos(a) * k * w * .88, u * w * .34, math.sin(a) * k * w * .88)); q_ = (Q1, 5)[lod]; sz = (.31, .42)[lod]; kk = .30 + .55 * max(0, u) + R.uniform(-.15, .2); x_ = up.orthogonal().normalized()
                for j in range(q_): b_ = j / q_ * TAU + i; d = (x_ * math.cos(b_) + up.cross(x_) * math.sin(b_)) * .75 + up * .8; c_ = mix(L('#2a7058'), L('#b8dc78'), min(1, max(0, kk))); s.leaf('long', p, d, up, sz * R.uniform(.8, 1.1), dim(c_, .78), c_, (up + UP * .6).normalized(), (.62, .9)[lod])
    return s.done(name)


def ting():
    """观云亭：方形重檐，金瓦红柱，檐下挂灯笼。台面 y=0，台基到 −3"""
    s = Cn(92, CC, 0); H = 3.0; W = 4.2
    for k, (w, a, b) in enumerate(((6.4, -.42, 0), (6.9, -.84, -.42), (7.3, -1.4, -.84))): s.box(-w / 2, w / 2, a, b, -w / 2, w / 2, '#9c9098', '#ece0d0'); s.box(-w / 2 - .05, w / 2 + .05, b - .10, b, -w / 2 - .05, w / 2 + .05, '#c8b8ac', '#fff4e0')
    [s.box(-.95, .95, -.42 - k * .20, -.22 - k * .20, 3.15 + k * .30, 3.50 + k * .30, '#a89c9c', '#f0e4d4') for k in range(5)]
    s.posts(W, W, 0, H, 3, 3, .13)
    for i in range(4):
        s.M = RY(i * math.pi / 2); [s.box(-W / 2 + .1 + k * (W - .2) / 14 - .013, -W / 2 + .1 + k * (W - .2) / 14 + .013, H - .52, H - .16, W / 2 - .02, W / 2 + .02, CC['wood'], CC['wood2']) for k in range(15)]; s.box(-W / 2, W / 2, H - .56, H - .52, W / 2 - .03, W / 2 + .03, CC['wood'], CC['wood2'])
        if i: s.box(-W / 2 + .15, W / 2 - .15, .40, .47, W / 2 - .40, W / 2 + .02, CC['wood'], '#e08c74'); [s.box(x - .035, x + .035, 0, .42, W / 2 - .34, W / 2 - .27, CC['wood']) for x in (-1.4, -.5, .5, 1.4)]; [tubes(s, [(x, .46, W / 2), (x, .74, W / 2 + .14), (x, 1.0, W / 2 + .20)], .018, '#c0503c', n=4, k=5) for x in [-W / 2 + .25 + k * (W - .5) / 15 for k in range(16)]]; s.box(-W / 2 + .1, W / 2 - .1, .98, 1.04, W / 2 + .15, W / 2 + .24, CC['wood'], CC['wood2'])
        s.box(-W / 2 + .3, W / 2 - .3, H + .95, H + 1.62, W / 2 - .72, W / 2 - .66, '#c8a878', '#fff0c8', 'paper'); [s.box(-W / 2 + .3 + k * (W - .6) / 12 - .02, -W / 2 + .3 + k * (W - .6) / 12 + .02, H + .95, H + 1.62, W / 2 - .66, W / 2 - .62, CC['wood'], CC['wood2']) for k in range(13)]
    s.M = Matrix(); s.eave(W - .6, W - .6, H + .02, .95, 1.45, .55); s.ngon(4, (W - .5) * .72, H + 1.64, 2.0, 1.0, .75, 0, math.pi / 4)
    for x in (-1, 1):
        for z in (-1, 1): s.lamp(x * 2.55, H - .02, z * 2.55, .22)
    return s.done('ting')


def qiao():
    """索桥的一截：长 1.2（沿 z），三块木板，两边绳扶手"""
    s = Arch(93); [s.box(-.80, .80, -.04, .03, -.57 + k * .40, -.57 + k * .40 + .34, dim('#8c5c40', .8 + .1 * hs(k, 1)), mix(L('#c89868'), L('#e8c090'), hs(k, 4))) for k in range(3)]
    for e in (-1, 1): tubes(s, [(e * .68, -.09, -.61), (e * .68, -.09, .61)], .035, '#a88860', n=5, k=2); tubes(s, [(e * .86, 1.02, -.61), (e * .86, 1.02, .61)], .034, '#e0c890', n=6, k=2); tubes(s, [(e * .84, .55, -.61), (e * .84, .55, .61)], .020, '#d0b480', n=4, k=2); tubes(s, [(e * .70, -.10, -.3), (e * .80, .5, -.3), (e * .86, 1.04, -.3)], .020, '#d0b480', n=4, k=4); tubes(s, [(e * .70, -.10, .3), (e * .80, .5, .3), (e * .86, 1.04, .3)], .020, '#d0b480', n=4, k=4)
    return s.done('qiao')


def zhu_():
    """索桥头的木桩门：两根粗木桩、一道横木"""
    s = Arch(94)
    for e in (-1, 1): s.put(tint(lathe([(.17, -.8), (.16, 1.9), (.20, 1.92), (.20, 2.02), (0, 2.10)], MT(), 10, (e * .98, 0, 0), wob=lambda a, y: 1 + .06 * math.sin(a * 3 + y * 2)), lambda c: mix(L('#6c4434'), L('#c08c60'), min(1, max(0, .3 + c.y * .35))))); [tubes(s, [(e * .98 + math.cos(k / 8 * TAU) * .185, 1.0 + j * .06, math.sin(k / 8 * TAU) * .185) for k in range(8)], .035, '#e0c890', n=5, k=12, closed=True) for j in range(3)]
    s.put(tint(cylx_((-1.35, 1.66, 0), (1.35, 1.66, 0), .10), lambda c: mix(L('#7c5040'), L('#c89468'), .5 + c.x * .2))); return s.done('zhu')
def cylx_(a, b, r): return tube([a, b], r, WD(), 9, 2)


def lian(name, lock=0):
    """石柱和一截铁链（往 +z 2 米）；lock 时链上挂着几把同心锁和红绸"""
    s = Arch(95); g = lambda c: mix(L('#8c8088'), L('#f0e4d4'), min(1, max(0, .15 + c.y * .85)))
    s.put(tint(lathe([(.15, -.5), (.14, .72), (.17, .74), (.17, .80), (.10, .84), (.145, .92), (.12, 1.04), (0, 1.08)], MT(), 8, (0, 0, 0)), g)); n = 15; P = [V((0, .80 - .34 * 4 * t * (1 - t), 2.0 * t)) for t in [k / n for k in range(n + 1)]]
    for i in range(n):
        a, b = P[i], P[i + 1]; c = (a + b) / 2; d = (b - a).normalized(); u = V((1, 0, 0)) if i % 2 else d.cross(V((1, 0, 0))); tubes(s, [c + d * (math.cos(q) * .092) + u * (math.sin(q) * .046) for q in [k / 8 * TAU for k in range(8)]], .017, '#8c8490' if i % 2 else '#b8aeb4', n=4, k=8, closed=True)
    if lock:
        for i, (t, c, r) in enumerate(((.30, '#e8b84c', .1), (.42, '#d8504c', -.15), (.55, '#f0c860', .05), (.66, '#d89040', .2))):
            p = V((0, .80 - .34 * 4 * t * (1 - t) - .06, 2.0 * t)); s.M = T(*p) @ RX(r); tubes(s, [(.0, -.02, -.04), (.0, .045, -.036), (.0, .066, 0), (.0, .045, .036), (.0, -.02, .04)], .012, '#c8c0c0', n=5, k=9); s.box(-.028, .028, -.15, -.02, -.062, .062, dim(c, .72), c); s.box(-.034, .034, -.045, -.02, -.068, .068, '#fff0b8', '#fff0b8'); s.box(.028, .031, -.11, -.07, -.010, .010, '#5c3840')
            if i % 2 == 0: [tubes(s, [(.02, -.02, e * .05), (.06, -.16, e * .09), (.03, -.32, e * .06), (.07, -.46, e * .10)], .016, '#ff4c44', n=4, k=8) for e in (-1, 1)]
        s.M = Matrix()
    return s.done(name)


def yi():
    """竹椅：竹竿扎的架子，竹片的靠背和坐面，一只坐垫，一条毯子。坐着朝 +z"""
    s = Arch(96); B, Bl = '#b8904c', '#f0d890'; t = lambda *p, r=.024, c=Bl: tubes(s, p, r, c, n=6, k=max(2, len(p) * 4))
    for e in (-1, 1): t((e * .30, 0, .27), (e * .30, .62, .25)); t((e * .30, 0, -.27), (e * .30, .42, -.24), (e * .29, 1.02, -.42)); t((e * .30, .62, .28), (e * .31, .64, 0), (e * .30, .60, -.31), r=.028, c='#e0c078'); t((e * .30, .20, .26), (e * .30, .20, -.26), r=.018, c=B); t((e * .30, .40, .25), (e * .30, .40, -.25), r=.022)
    for y, z in ((.40, .25), (.40, -.24), (.20, .26)): t((-.31, y, z), (.31, y, z), r=.022, c=B if y < .3 else Bl)
    [t((-.31, y, z), (.31, y, z), r=.020) for y, z in ((1.00, -.415), (.60, -.30))]; [s.box(-.28, .28, .415, .430, -.22 + k * .058, -.22 + k * .058 + .046, B, mix(L('#d8b868'), L(Bl), hs(k, 2))) for k in range(8)]
    for k in range(9): x = -.25 + k * .0625; s.M = T(x, .60, -.30) @ RX(-.28); s.box(-.022, .022, 0, .41, -.006, .006, B, mix(L('#d8b868'), L(Bl), hs(k, 7)))
    s.M = Matrix(); o = ball(1, MT(), (0, .475, .01), (.27, .055, .235), seg=20); s.put(tint(o, lambda c: mix(L('#b83c3c'), L('#f07860'), .5 + .5 * math.sin(c.x * 40) * .4 + .3 * (c.y > .48))))
    for k in range(5): z = .26 - k * .13; s.q((.265, .646, z), (.265, .646, z - .13), (.345, .650, z - .13), (.345, .650, z), ('#f4d8a0', '#e88c5c')[k % 2], ('#fff0cc', '#f8a878')[k % 2]); s.q((.350, .34 + .03 * hs(k, 1), z), (.350, .34 + .03 * hs(k + 1, 1), z - .13), (.345, .650, z - .13), (.345, .650, z), ('#e0b880', '#c8683c')[k % 2], ('#fff0cc', '#f8a878')[k % 2])
    return s.done('yi')


def cha():
    """小圆桌：一壶菊花茶、两只杯子、一叠插着小旗的重阳糕、一碟柿饼。桌面 y=.52"""
    s = Arch(97); W1, W2 = '#84523c', '#d09c6c'; s.put(tint(lathe([(.50, .47), (.52, .49), (.52, .515), (.50, .52), (0, .52)], MT(), 34, (0, 0, 0)), lambda c: mix(L(W1), L(W2), .5 + .5 * math.sin(c.x * 26 + math.sin(c.z * 5)) * .4 + .3 * (c.y > .5)))); [tubes(s, [(math.cos(a) * .34, .48, math.sin(a) * .34), (math.cos(a) * .40, .24, math.sin(a) * .40), (math.cos(a) * .36, 0, math.sin(a) * .36)], .028, W1, n=6, k=6) for a in (.5, 2.07, 3.64, 5.21)]; s.put(flat(tube([(math.cos(a) * .38, .18, math.sin(a) * .38) for a in [k / 16 * TAU for k in range(16)]], .018, WD(), 5, 32, True), W1)); Y = .52
    P = (-.22, -.14); s.put(tint(lathe([(.06, 0), (.115, .03), (.135, .09), (.115, .16), (.06, .19), (.05, .195), (.055, .205), (.02, .225), (.024, .245), (0, .26)], MT(), 26, (P[0], Y, P[1])), lambda c: L('#fff8ec') if abs(c.y - Y - .10) > .035 else L('#f4b44c'))); s.put(flat(tube([(P[0] + .12, Y + .08, P[1]), (P[0] + .20, Y + .12, P[1] + .01), (P[0] + .235, Y + .19, P[1] + .015)], .018, MT(), 7, 8), '#fff4e4')); s.put(flat(tube([(P[0] - .11, Y + .15, P[1]), (P[0] - .21, Y + .13, P[1]), (P[0] - .20, Y + .06, P[1]), (P[0] - .11, Y + .045, P[1])], .013, MT(), 6, 12), '#e0a040'))
    for x, z in ((-.02, -.32), (-.36, .10)):
        s.put(tint(lathe([(.03, 0), (.045, .012), (.060, .070), (.055, .070), (.045, .045), (0, .045)], MT(), 18, (x, Y, z)), lambda c: L('#fff8ec'))); s.poly([(x + math.cos(-b) * .050, Y + .052, z + math.sin(-b) * .050) for b in [k / 16 * TAU for k in range(16)]], '#f0b83c'); [s.put(flat(ball(.011, MT(), (x + math.cos(k * 2.1) * .022, Y + .056, z + math.sin(k * 2.1) * .022), (1, .5, 1), seg=6), '#fff0a0')) for k in range(3)]
    C_ = (.20, .10); s.put(tint(lathe([(0, .010), (.20, .012), (.235, .035), (.24, .035), (.18, 0)], MT(), 30, (C_[0], Y, C_[1])), lambda c: L('#8cc4c8') if c.y > Y + .03 else L('#f8fcf4')))
    for i, (x, z, k) in enumerate(((-.07, -.06, 0), (.07, -.05, 0), (0, .08, 0), (0, -.01, 1))):
        for j, (c1, c2) in enumerate((('#f4e0b0', '#fff8e0'), ('#c45c48', '#e88468'), ('#f4e0b0', '#fffae8'))):
            y0 = Y + .014 + k * .115 + j * .036; q = .078; R_ = i * .5; pt = [(C_[0] + x + math.cos(R_ + b * math.pi / 2) * q * (1.25 if b % 2 else .85), C_[1] + z + math.sin(R_ + b * math.pi / 2) * q * (1.25 if b % 2 else .85)) for b in range(4)]
            for b in range(4): a_, b_ = pt[(b + 1) % 4], pt[b]; s.q((a_[0], y0, a_[1]), (b_[0], y0, b_[1]), (b_[0], y0 + .036, b_[1]), (a_[0], y0 + .036, a_[1]), c1, c2)
            if j == 2: s.poly([(p[0], y0 + .036, p[1]) for p in pt[::-1]], '#fffaec'); [s.put(flat(ball(.013, MT(), (C_[0] + x + math.cos(b * 2.1 + i) * .035, y0 + .040, C_[1] + z + math.sin(b * 2.1 + i) * .035), (1, .6, 1), seg=6), ('#d83c3c', '#f0b03c', '#5c9c54')[b])) for b in range(3)]
    for i, (x, z, c, y) in enumerate(((0, -.01, '#f04c40', .235), (-.07, -.06, '#f8c040', .12), (.08, .07, '#54a868', .115))): xx, zz = C_[0] + x, C_[1] + z; s.put(flat(tube([(xx, Y + y - .02, zz), (xx + .008, Y + y + .17, zz)], .0045, WD(), 4, 2), '#d8b070')); s.poly([(xx + .008, Y + y + .17, zz + .002), (xx + .008, Y + y + .085, zz + .002), (xx + .115, Y + y + .128, zz + .002)], c); s.poly([(xx + .115, Y + y + .128, zz - .002), (xx + .008, Y + y + .085, zz - .002), (xx + .008, Y + y + .17, zz - .002)], c)
    for i in range(4): x, z = -.10 + (i % 2) * .11, .24 + (i // 2) * .10; s.put(tint(lathe([(0, 0), (.045, .004), (.055, .018), (.04, .032), (0, .028)], MT(), 14, (x, Y, z)), lambda c: mix(L('#d8642c'), L('#ffb070'), (c.y - Y) / .032)))
    return s.done('cha')


def bao():
    """登山包：立着的大背包、卷起来的防潮垫、水壶、两根登山杖、一顶渔夫帽。前面的口袋插照片"""
    s = Arch(98); O1, O2 = '#c8482c', '#ff8c54'; rb = lambda p, sc, c1, c2, r=.10, m=None: (lambda o: s.put(tint(o, lambda c, a=p[1] - sc[1] / 2, h=sc[1]: mix(L(c1), L(c2), min(1, max(0, .25 + .75 * (c.y - a) / h))))))(box(*sc, m or MT(), p, r=r, seg=4))
    rb((0, .42, 0), (.56, .80, .34), O1, O2, .13); rb((0, .84, .01), (.60, .16, .38), '#a83c28', '#f07444', .07); rb((0, .30, .20), (.44, .36, .12), '#b04028', '#f47c4c', .05); [rb((e * .32, .28, .02), (.12, .34, .24), '#a83c28', '#ec7044', .05) for e in (-1, 1)]; [s.box(e * .15 - .022, e * .15 + .022, .10, .93, .175, .196, '#4c4454', '#7c7484') for e in (-1, 1)]; [s.box(e * .15 - .035, e * .15 + .035, .60, .66, .19, .215, '#f4e4c4', '#fff8e4') for e in (-1, 1)]
    s.put(tint(tube([(-.36, .99, .0), (.36, .99, .0)], .105, MT(), 18, 2), lambda c: mix(L('#3c8c8c'), L('#8cd8cc'), .5 + .5 * math.sin(math.atan2(c.y - .99, c.z) * 9 + c.x * 0)))); [cylx(s, e * .362, .99, 0, .098, .012, '#f4ecd8', 18) for e in (-1, 1)]; [tubes(s, [(e * .2, .99 + math.cos(a) * .112, math.sin(a) * .112) for a in [k / 14 * TAU for k in range(14)]], .014, '#4c4454', n=4, k=20, closed=True) for e in (-1, 1)]
    s.put(tint(lathe([(.055, 0), (.058, .02), (.058, .24), (.035, .28), (.035, .33), (0, .335)], MT(), 16, (.335, .36, .04)), lambda c: L('#f8f4ec') if c.y > .62 else mix(L('#2c6c9c'), L('#7cc4e8'), (c.y - .36) / .3)))
    for i, (x, r) in enumerate(((-.42, .16), (-.50, .22))): a, b = V((x - r * .3, 0, .10)), V((x + r * 1.0, 1.25, -.06)); d = b - a; tubes(s, [a, a + d * .45], .010, '#d8d0d0', n=5, k=2); tubes(s, [a + d * .45, a + d * .88], .015, ('#f0b840', '#3c9c9c')[i], n=6, k=2); tubes(s, [a + d * .88, b], .024, '#4c4454', n=7, k=2); cyly(s, a.x, .05, a.z, .042, .008, '#5c5464', 10)
    s.M = T(.52, 0, .22) @ RX(.08); s.put(tint(lathe([(.27, .0), (.275, .012), (.16, .055), (.145, .15), (.11, .185), (0, .19)], MT(), 28), lambda c: L('#fff4dc') if c.y > .075 or c.y < .05 else L('#d8584c'))); s.M = Matrix(); return s.done('bao')


def pai():
    """登山导览牌：原木架子、小木瓦顶，板上画着山和一条上山的虚线（照片在网页里钉上去）。板子中心 y=1.42，1.7 × 1.05"""
    s = Arch(99); W1, W2 = '#7c4c38', '#c89064'
    for e in (-1, 1): s.put(tint(lathe([(.085, -.3), (.08, 2.02), (0, 2.03)], MT(), 10, (e * .98, 0, 0), wob=lambda a, y: 1 + .05 * math.sin(a * 3 + y * 3)), lambda c: mix(L(W1), L(W2), min(1, .2 + c.y * .4))))
    s.box(-.90, .90, .86, 1.98, -.045, .0, W1, W2); s.box(-.85, .85, .90, 1.94, 0, .018, '#f4e4c0', '#fff4d8'); [s.box(a, b, c, d, 0, .035, W1, W2) for a, b, c, d in ((-.92, .92, .82, .90), (-.92, .92, 1.94, 2.02), (-.92, -.85, .82, 2.02), (.85, .92, .82, 2.02))]; z = .022
    for i, (x, w, h, c1, c2) in enumerate(((-.42, .42, .62, '#a8c4bc', '#c8dcd0'), (.36, .50, .80, '#8cb0a8', '#b4d0c0'), (.02, .36, .56, '#6c9c8c', '#a0c8a8'))): pt = [(x - w, .90), (x + w, .90), (x + w * .45, .90 + h * .55), (x + w * .22, .90 + h * .62), (x + w * .04, .90 + h), (x - w * .16, .90 + h * .72), (x - w * .5, .90 + h * .50)]; pt = [(max(-.85, min(.85, a)), b) for a, b in pt]; s.poly([(a, b, z + i * .003) for a, b in pt], c2)
    for k in range(15): t = k / 14; x, y = -.55 + .95 * t + .16 * math.sin(t * 9), .97 + .62 * t; s.poly([(x + math.cos(b) * .016, y + math.sin(b) * .016, z + .012) for b in [j / 8 * TAU for j in range(8)]], '#e0583c')
    x, y = .40, 1.63; s.poly([(x, y, z + .013), (x + .02, y, z + .013), (x + .02, y + .17, z + .013), (x, y + .17, z + .013)], '#7c4c38'); s.poly([(x + .02, y + .08, z + .013), (x + .13, y + .125, z + .013), (x + .02, y + .17, z + .013)], '#f04c40')
    for e in (-1, 1): shingles(s, *(((1.18, 2.00, .34), (-1.18, 2.00, .34), (-1.18, 2.30, 0), (1.18, 2.30, 0))[::e] if e > 0 else ((-1.18, 2.00, -.34), (1.18, 2.00, -.34), (1.18, 2.30, 0), (-1.18, 2.30, 0))), 3, 14, ('#a8683c', '#d89858'), 5)
    s.box(-1.2, 1.2, 2.285, 2.335, -.05, .05, W1, W2); return s.done('pai')


def he(name):
    """丹顶鹤，展翅飞的样子，头朝 +z。身子、左翅、右翅分开做，翅根在 (±.09, .06, 0)"""
    if name == 'he':
        s = Arch(100); Wt, Bk = '#fffaf2', '#3c3848'; s.put(tint(ball(1, MT(), (0, 0, -.05), (.125, .115, .34), seg=22), lambda c: mix(L('#cfc8d8'), L(Wt), min(1, max(0, .6 + c.y * 5))))); P = [(0, .02, .22), (0, .05, .42), (0, .09, .62), (0, .12, .80)]
        s.put(tint(tube(P, .042, MT(), 10, 16), lambda c: L(Wt) if c.z < .40 else L(Bk))); s.put(tint(ball(1, MT(), (0, .135, .85), (.042, .044, .066), seg=14), lambda c: L('#e8343c') if c.y > .152 else L(Wt) if c.z < .84 else L(Bk))); tubes(s, [(0, .130, .90), (0, .118, 1.00), (0, .112, 1.09)], .012, '#a89068', n=5, k=5)
        for e in (-1, 1): tubes(s, [(e * .035, -.06, -.28), (e * .035, -.05, -.62), (e * .030, -.04, -.98)], .012, '#5c5464', n=5, k=5); tubes(s, [(e * .030, -.04, -.96), (e * .05, -.05, -1.08)], .010, '#5c5464', n=4, k=3)
        for i in range(5): x = (i - 2) * .045; s.M = T(x, .03, -.30) @ RY(-(i - 2) * .16); s.poly([(-.030, 0, 0), (0, .004, -.30), (.030, 0, 0)], Wt); s.poly([(.030, -.002, 0), (0, .002, -.30), (-.030, -.002, 0)], '#d8d0dc')
        s.M = Matrix(); return s.done('he')
    e = 1 if name == 'her' else -1; s = Arch(101); Wt, Bk = '#fffaf2', '#443e50'
    def fe(x, z, a, l, w, c1, c2, y):      # 一片羽毛：根在 (x, y, z)，朝后（−z）偏 a
        d = V((math.sin(a), 0, -math.cos(a))); n = V((d.z, 0, -d.x)) * -1; p = V((x, y, z)); Q = [p - n * w * .7, p + d * l * .55 - n * w, p + d * l - n * w * .25, p + d * l + n * w * .25, p + d * l * .55 + n * w, p + n * w * .7]; Q = [V((q.x * e, q.y + .10 * math.sin(min(1, q.x / 1.3) * 2.4), q.z)) for q in Q]; Q2 = [tuple(q - V((0, .006, 0))) for q in Q]; Q = [tuple(q) for q in Q]; A, B = (Q[::-1], Q2) if e > 0 else (Q, Q2[::-1]); s.poly(A, c2); s.poly(B, c1)
    for i in range(9): t = i / 8; fe(.10 + t * .52, .02 + .05 * t, .02 + .10 * t, .46 - .06 * t, .052, '#38323f' if i < 6 else '#5c5464', Bk if i < 6 else '#6c6474', .0)      # 后排：黑的次级飞羽
    for i in range(9): t = i / 8; fe(.66 + t * .50, .07 - .10 * t * t, .16 + .95 * t, .50 - .04 * t, .046, '#d8d0dc', Wt, .002 + .002 * i)      # 翼尖
    for i in range(12): t = i / 11; fe(.08 + t * .96, .10 + .03 * math.sin(t * 3), .02 + .30 * t, .26 - .06 * t, .056, '#dcd4e0', Wt, .012)
    for i in range(10): t = i / 9; fe(.08 + t * .90, .15 + .03 * math.sin(t * 3), .05 + .20 * t, .15, .056, '#e4dce4', '#ffffff', .020)
    s.put(tint(tube([(e * .04, .03, .13), (e * .40, .10, .20), (e * .72, .125, .19), (e * 1.14, .10, .02)], .026, MT(), 8, 16), lambda c: L(Wt))); return s.done(name)


def che():
    """缆车：圆角的小车厢，一圈窗子，吊臂挂在索上（索在 y=0）"""
    s = Arch(102); C1, C2 = '#c83c34', '#ff7c60'; o = box(1.9, 1.05, 1.5, MT(), (0, -3.05, 0), r=.30, seg=5); s.put(tint(o, lambda c: mix(L(C1), L(C2), min(1, max(0, (c.y + 3.6) / 1.0))))); o = box(1.86, .92, 1.46, MT(), (0, -2.22, 0), r=.28, seg=5); s.put(tint(o, lambda c: mix(L('#2c6c84'), L('#b8ecf8'), min(1, max(0, (c.y + 2.65) / .8))))); s.put(flat(box(2.0, .20, 1.6, MT(), (0, -1.76, 0), r=.09, seg=4), '#fff4dc')); s.put(flat(box(1.98, .10, 1.58, MT(), (0, -2.60, 0), r=.04, seg=3), '#fff4dc'))
    for a in range(4): s.M = T(0, 0, 0) @ RY(a * math.pi / 2); w, d = (1.90, 1.50) if a % 2 == 0 else (1.50, 1.90); [s.box(x - .035, x + .035, -2.62, -1.78, d / 2 - .02, d / 2 + .012, '#e8dcc8', '#fff8e8') for x in ((-w / 2 + .24, 0, w / 2 - .24))]
    s.M = Matrix(); tubes(s, [(0, -1.7, 0), (0, -1.1, 0), (.34, -.8, 0), (.34, -.2, 0), (.05, -.05, 0)], .06, '#6c6474', n=8, k=14); [cylz(s, x, .10, 0, .10, .07, '#8c8494', 14) for x in (-.22, .22)]; s.box(-.34, .34, -.10, .06, -.06, .06, '#8c8494', '#c0b8c0'); return s.done('che')


def ta():
    """缆车的支架：一根圆柱、一道横担，两头各一排滑轮。索在 y=13，脚往下埋 3"""
    s = Arch(103); s.put(tint(lathe([(.62, -3), (.50, 0), (.30, 12.6), (0, 12.6)], MT(), 14), lambda c: mix(L('#8c8494'), L('#f4ece4'), min(1, max(0, .2 + c.y * .07))))); s.box(-2.5, 2.5, 12.45, 12.85, -.22, .22, '#b83c34', '#f07c64')
    for e in (-1, 1): s.box(e * 2.3 - .1, e * 2.3 + .1, 12.55, 13.0, -.9, .9, '#6c6474', '#a89ca8'); [cylx(s, e * 2.3, 12.92, z, .14, .12, '#d8d0d0', 12) for z in (-.7, -.25, .25, .7)]
    return s.done('ta')


def zhuyu(name='zhuyu', lod=0):
    """茱萸：一丛细枝，绿里带红的叶子，枝头一簇簇红果"""
    s = Grow(104); R = s.R
    for b in range((11, 7)[lod]):
        a = b * GA_; l = R.uniform(1.3, 2.1); d = V((math.cos(a) * .42, 1, math.sin(a) * .42)).normalized(); p = V((math.cos(a) * .12, -.05, math.sin(a) * .12)); Q = s.limb([p, p + d * l * .5 + V((0, .1, 0)), p + d * l + V((math.cos(a) * .25, -.12, math.sin(a) * .25))], .028, .010, '#6a4038', '#a87058', seg=(5, 3)[lod], n=(7, 4)[lod], knob=.1)
        for i in range((26, 11)[lod]):
            q = Q[min(len(Q) - 1, int((.28 + .72 * R.random()) * len(Q)))]; b_ = i * GA_ + b; o = V((math.cos(b_), R.uniform(-.1, .5), math.sin(b_))).normalized(); c = mix(L('#3f7c48'), L('#d86c3c'), max(0, R.uniform(-.5, 1.0))); s.leaf('long', q, o, (o + UP).normalized(), R.uniform(.22, .32) * (1, 1.4)[lod], dim(c, .75), c, (o + UP).normalized(), 1.5)
        for i in range((4, 2)[lod]):
            q = Q[-1 - i * (2 if not lod else 1)] + V((R.uniform(-.06, .06), .02, R.uniform(-.06, .06)))
            for j in range((9, 4)[lod]): o = V((math.cos(j * GA_), R.uniform(-.7, .9), math.sin(j * GA_))); s.blob(q + o * .065 * (1, 1.3)[lod], (.036, .058)[lod], mix(L('#d82834'), L('#ff6c58'), R.random()), 1 if not lod else 0, 1)
    return s.done(name)


JU = lambda n, w, c, k: ([(0, 0, c * .2)] + [(math.sin(a + e) * r * (1 - k), math.cos(a + e) * r * (1 - k), z) for a in [i / n * TAU for i in range(n)] for e, r, z in ((-w, .66, c * .55), (0, 1, c), (w, .66, c * .55))], [t for i in range(n) for t in ((0, i * 3 + 2, i * 3 + 1), (0, i * 3 + 3, i * 3 + 2))])
JL = [JU(15, .16, .10, 0), JU(14, .17, .34, .16), JU(12, .20, .55, .40), JU(9, .26, .66, .66)]


def pen(name, seed, c0, c1, eye):
    """一盆菊花：蓝白瓷盆，一大蓬开得正好的花"""
    s = Arch(seed); s.put(tint(lathe([(.17, 0), (.18, .02), (.25, .22), (.27, .25), (.27, .29), (.235, .29), (.225, .24), (0, .24)], MT(), 26), lambda c: L('#4c7cb8') if .11 < c.y < .17 or c.y > .27 else L('#f4f8fa'))); g = Grow(seed); R = g.R
    for i in range(46): a = i * GA_; k = math.sqrt((i + .5) / 46); p = V((math.cos(a) * k * .40, .30 + .26 * (1 - k * k) + R.uniform(-.03, .03), math.sin(a) * k * .40)); n = V((math.cos(a) * k * .9, 1.05 - k * .45, math.sin(a) * k * .9)).normalized(); c = mix(L('#2f6c48'), L('#7cb05c'), R.random()); g.leaf('long', V((0, .26, 0)) + (p - V((0, .26, 0))) * .55, n, n, .24, dim(c, .7), c, n, 1.4)
    for i in range(27):
        a = i * GA_; k = math.sqrt((i + .5) / 27); p = V((math.cos(a) * k * .38, .36 + .28 * (1 - k * k) + R.uniform(-.02, .03), math.sin(a) * k * .38)); n = V((math.cos(a) * k * .8, 1.0 - k * .4, math.sin(a) * k * .8)).normalized(); f = R.uniform(.88, 1.12)
        for j in range(4): g.flower(JL[j], p, n, .112 * f, mix(L(c0), L(c1), .22 * j), mix(L(c0), L(c1), .30 + .23 * j), n, a + j * .22, None)
    return join([s.done('p'), g.done('g')], name)


ALL = dict(tai=tai, ya0=lambda: ya('ya0', 51), ya1=lambda: ya('ya1', 67), song=song, song2=lambda: song('song2', 1), ting=ting, qiao=qiao, zhu=zhu_, lian=lambda: lian('lian'), suo=lambda: lian('suo', 1), yi=yi, cha=cha, bao=bao, pai=pai, he=lambda: he('he'), hel=lambda: he('hel'), her=lambda: he('her'), che=che, ta=ta, zhuyu=zhuyu, zhuyu2=lambda: zhuyu('zhuyu2', 1),
           pen0=lambda: pen('pen0', 111, '#b8489c', '#ffc4ec', '#ffe07c'), pen1=lambda: pen('pen1', 112, '#e0562c', '#ffc07c', '#ffe89c'), pen2=lambda: pen('pen2', 113, '#d8486c', '#ffb4c0', '#ffe89c'), **{k + ('x' if l else ''): (lambda k=k, l=l: feng(k + ('x' if l else ''), l)) for k in PK for l in (0, 1)})
if __name__ == '__main__':
    O = sys.argv[1]; ONLY = sys.argv[2:]; bpy.ops.wm.read_factory_settings(use_empty=True); out = []
    for k, f in ALL.items():
        if ONLY and k not in ONLY: continue
        o = f(); o.name = k; out.append(o); print(f'{k:<12}{len(o.data.polygons):>7} 面')
    export(O, out)
