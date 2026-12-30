"""夏天的海边小镇：两节电车、道口、站台、老房子、冰铺、贩卖机、灯塔、帆船、沙滩伞、消波块、草帽木箱、邮筒。
用法：python3 tools/blender/hai.py /tmp/hai.glb [只做这几件…]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cn import *
from kit import _obj
import bmesh
from feng import tubes, posy, wheel, hs, flat, shingles, T, RX, RY, RZ, MT, WD
from plants import Grow, FIVE
WH, WH2 = '#e8ecf0', '#ffffff'; IR, IR2 = '#4c5a6c', '#8494a8'; GL = lambda: mat('glaze', '#ffffff', .15)
def cylz(s, x, y, z, r, d, c, n=16): o = lathe([(0, -d / 2), (r, -d / 2), (r, d / 2), (0, d / 2)], MT(), n); o.data.transform(T(x, y, z) @ RX(math.pi / 2)); s.put(flat(o, c))
def cylx(s, x, y, z, r, d, c, n=16): o = lathe([(0, -d / 2), (r, -d / 2), (r, d / 2), (0, d / 2)], MT(), n); o.data.transform(T(x, y, z) @ RZ(-math.pi / 2)); s.put(flat(o, c))
def cyly(s, x, y, z, r, h, c, n=16, r2=None): s.put(flat(lathe([(0, 0), (r, 0), (r2 or r, h), (0, h)], MT(), n, (x, y, z)), c))


def glass(s, x0, x1, y0, y1, z, lod=0):
    """窗玻璃：下深上浅，斜着一道亮光"""
    s.rect(x0, x1, y0, y1, z, '#3a7cac', '#a4dcf6'); w, h = x1 - x0, y1 - y0
    if lod == 0: s.poly([(x0 + w * .12, y0, z + .003), (x0 + w * .34, y0, z + .003), (x0 + min(w, w * .34 + h * .42), y1, z + .003), (x0 + min(w * .9, w * .12 + h * .42), y1, z + .003)], '#d4f2ff')


def tram(lod=0):
    """一节电车：奶油色上身、绿下身，一道黄线；圆角的车头、大玻璃窗、车门、车灯、转向架、车顶的受电弓。车头朝 +x，长 9.6"""
    s = Arch(1); Lh, Wd, Y0, Y1, Y2 = 4.7, 1.22, .62, 1.62, 2.78; LO, LO2, UP, UP2 = '#1f7a5c', '#38a078', '#f0e4c4', '#fffaea'; st = 9; col = lambda y: None
    # 俯视的外形：两头圆一点
    out = [(-Lh, -Wd), (Lh - .55, -Wd)] + [(Lh - .55 + math.sin(a) * .55, -Wd + (1 - math.cos(a)) * .55 * .8) for a in [i / 5 * math.pi / 2 for i in range(1, 6)]]; half = out; ring = half + [(x, -z) for x, z in half[::-1]]; ring = [(x, z) for i, (x, z) in enumerate(ring) if i == 0 or (x, z) != ring[i - 1]]
    n = len(ring)
    def band(y0, y1, c, c2, k0=1.0, k1=1.0, m='masonry'):
        for i in range(n): (x0, z0), (x1, z1) = ring[i], ring[(i + 1) % n]; s.q((x1 * 1, y0, z1 * k0), (x0 * 1, y0, z0 * k0), (x0, y1, z0 * k1), (x1, y1, z1 * k1), c, c2, m)
    band(Y0 - .16, Y0, '#3a4450', '#56626e', .94, .97); band(Y0, Y1 - .10, LO, LO2); band(Y1 - .10, Y1, '#f0b838', '#ffd868', 1.012, 1.012); band(Y1, Y2, UP, UP2); band(Y2, Y2 + .14, '#8a9aa4', '#b8c6ce', 1.03, 1.0); band(Y2 + .14, Y2 + .34, '#c4d0d6', '#eef4f6', 1.0, .72); s.poly([(x, Y2 + .34, z * .72) for x, z in ring][::-1], '#e4ecf0')
    # 侧窗、车门
    for e in (-1, 1):
        s.M = Matrix() if e > 0 else RY(math.pi); xs = [-3.95, -2.85, -.62, .48, 1.58, 3.55]
        for x in xs: w = .46; s.box(x - w - .05, x + w + .05, Y1 + .06, Y2 - .12, Wd - .01, Wd + .022, '#c8d0d0', '#f4f8f8'); glass(s, x - w, x + w, Y1 + .12, Y2 - .18, Wd + .026); s.box(x - w, x + w, Y2 - .50, Y2 - .47, Wd + .02, Wd + .045, '#d8e0e0', '#ffffff')
        for x in (-1.74, 2.56): s.box(x - .52, x + .52, Y0 + .02, Y2 - .06, Wd - .01, Wd + .018, '#a8b4b8', '#dce4e6'); [(s.box(x + d - .23, x + d + .23, Y0 + .06, Y2 - .10, Wd + .012, Wd + .034, LO if False else '#2c8a68', '#58b890'), glass(s, x + d - .15, x + d + .15, Y1 - .02, Y2 - .20, Wd + .040)) for d in (-.25, .25)]; s.box(x - .60, x + .60, Y0 - .20, Y0 - .13, Wd - .02, Wd + .20, IR, IR2)
        s.box(-3.4, -1.0 - .3, Y2 + .02, Y2 + .12, Wd + .02, Wd + .06, '#3a5a88', '#4c74a8') if lod == 0 else None
        s.M = Matrix()
    # 车头：前窗、头灯、方向牌、保险杠、后视镜
    for z, w in ((-.72, .30), (0, .34), (.72, .30)): a = 0 if z == 0 else (.42 if z > 0 else -.42); s.M = T(Lh + .006 if z == 0 else Lh - .085, 0, z) @ RY(math.pi / 2 - a * (1 if z else 0)); s.box(-w - .04, w + .04, Y1 + .06, Y2 - .20, -.02, .016, '#c8d0d0', '#f4f8f8'); glass(s, -w, w, Y1 + .11, Y2 - .25, .022)
    s.M = Matrix(); s.box(Lh - .1, Lh + .03, Y2 - .16, Y2 + .05, -.42, .42, '#2c4468', '#3c5c88'); [(cylx(s, Lh + .02, Y0 + .44, e * .62, .13, .08, '#c8d0d4'), s.put(flat(ball(.10, mat('glow', '#fff0c0', .4, 0, '#ffd890', 2), (Lh + .05, Y0 + .44, e * .62), (.5, 1, 1), 12), '#ffffff')), s.put(flat(ball(.05, mat('masonry', '#ffffff', .9), (Lh + .03, Y0 + .20, e * .62), (.5, 1, 1), 8), '#e84838'))) for e in (-1, 1)]; s.box(Lh - .25, Lh + .16, Y0 - .22, Y0 - .04, -.95, .95, IR, IR2)
    # 车顶：空调箱、受电弓
    s.box(-3.2, -1.4, Y2 + .30, Y2 + .62, -.55, .55, '#a4b2ba', '#dce6ea'); [s.box(-3.1 + i * .28, -3.0 + i * .28, Y2 + .62, Y2 + .64, -.45, .45, '#7c8a94', '#8c9aa4') for i in range(6) if lod == 0]; s.box(.7, 2.1, Y2 + .30, Y2 + .42, -.5, .5, '#8a98a2', '#b4c0c8')
    for z in (-.42, .42): tubes(s, [(.85, Y2 + .45, z), (1.95, Y2 + .98, z * .9), (1.15, Y2 + 1.55, z * .8)], .026, '#5a6878', n=5, k=2)
    tubes(s, [(1.15, Y2 + 1.56, -.72), (1.15, Y2 + 1.60, 0), (1.15, Y2 + 1.56, .72)], .034, '#5a6878', n=6); tubes(s, [(1.95, Y2 + .98, -.38), (1.95, Y2 + .98, .38)], .024, '#5a6878', n=5)
    # 车底：转向架和车轮
    for x in (-2.95, 2.95):
        s.box(x - 1.0, x + 1.0, .28, .52, -.98, .98, '#2c343e', '#4a5662')
        for d in (-.62, .62): [cylz(s, x + d, .32, e * .80, .32, .12, '#5c6874', 20 if lod == 0 else 10) for e in (-1, 1)]; cylz(s, x + d, .32, 0, .05, 1.6, '#3c4650', 8)
    s.box(-1.5, 1.5, .24, .62, -.92, .92, '#333c46', '#505c68'); s.box(-Lh - .22, -Lh + .02, Y0 - .1, Y2 + .1, -.80, .80, '#3a4450', '#5c6874'); return s.done('tram')


def dao():
    """道口的立柱：黄黑相间的柱子、叉形牌、两盏红灯、喇叭，底下是横杆的机箱（横杆另做，红灯在网页里亮）"""
    s = Arch(2); [cyly(s, 0, i * .42, 0, .075, .42, '#f4c020' if i % 2 else '#2c2c34', 14) for i in range(9)]; cyly(s, 0, 0, 0, .20, .10, '#8a949c', 14)
    for a in (.62, -.62): s.M = T(0, 3.42, .10) @ RZ(a); [s.box(-.72 + i * .36, -.36 + i * .36, -.10, .10, -.015 if a > 0 else .012, .012 if a > 0 else .040, '#f4c020' if (i + (a > 0)) % 2 else '#2c2c34', '#ffd848' if (i + (a > 0)) % 2 else '#3c3c44') for i in range(4)]; s.M = Matrix()
    s.box(-.62, .62, 2.32, 2.42, -.03, .05, '#2c2c34', '#3c3c44'); [(cylz(s, e * .42, 2.36, .06, .23, .05, '#22222a', 20), cylz(s, e * .42, 2.36, .10, .15, .06, '#702020', 18), s.put(tint(skin([((e * .42 - .17, 2.40, .10), .025, (e * .42, 2.56, .20), .025), ((e * .42, 2.56, .20), .025, (e * .42 + .17, 2.40, .10), .025)], MT(), 1), lambda c: L('#22222a')))) for e in (-1, 1)]
    s.put(flat(lathe([(.03, 0), (.05, .10), (.16, .26), (.15, .26), (.04, .10)], MT(), 14, (0, 3.80, 0)), '#c8d0d4')); s.box(-.24, .24, .10, 1.12, -.62, -.12, '#d8b428', '#ffdc5c'); s.box(-.26, .26, 1.12, 1.18, -.64, -.10, '#a8b0b4', '#d4dce0'); cylx(s, 0, .92, -.36, .09, .66, '#4a5662', 12); return s.done('dao')


def gan():
    """横杆：原点在转轴，往 +x 伸 4.6，黄黑相间，垂着两盏小红灯"""
    s = Arch(3); n = 11; [cylx(s, (i + .5) * 4.6 / n, 0, 0, .052 - .0018 * i, 4.6 / n, '#ffcc28' if i % 2 else '#2c2c34', 10) for i in range(n)]; s.box(-.55, .05, -.10, .10, -.06, .06, '#4a5662', '#6c7a86'); s.box(-.78, -.45, -.20, .20, -.09, .09, '#3c4650', '#5a6672'); [s.put(flat(ball(.055, MT(), (x, -.10, 0), seg=8), '#e83c30')) for x in (1.6, 3.0, 4.3)]; return s.done('gan')


def vend(c='#e8443c', name='vend'):
    """饮料贩卖机"""
    s = Arch(4); W, D, H = 1.0, .78, 1.92; [s.box(e * .38 - .08, e * .38 + .08, 0, .08, -.3, .3, '#3a4450') for e in (-1, 1)]; s.box(-W / 2, W / 2, .08, H, -D / 2, D / 2, dim(c, .82), c); s.box(-W / 2 + .05, W / 2 - .05, .74, H - .10, D / 2, D / 2 + .02, '#e4eaee', '#ffffff'); s.rect(-W / 2 + .09, W / 2 - .09, .98, H - .14, D / 2 + .024, '#fffaf0', '#ffffff', 'paper'); cs = ['#ff5a4a', '#3a9ae0', '#5cc06c', '#ffc83c', '#ff9ab0', '#8a5cd0', '#ffffff', '#ff8a3c']
    for r in range(3):
        for i in range(7): x = -W / 2 + .16 + i * .113; y = 1.02 + r * .25; o = lathe([(0, 0), (.033, 0), (.033, .10), (.014, .135), (.014, .16), (0, .16)], MT(), 8, (x, y, D / 2 + .055)); k = cs[(i * 3 + r * 5) % 8]; s.put(tint(o, lambda q, k=k, y=y: L('#ffffff') if q.y > y + .12 else L(k))); s.box(x - .035, x + .035, y - .035, y - .015, D / 2 + .024, D / 2 + .034, '#3a9ae0', '#7cc4f4')
        s.box(-W / 2 + .09, W / 2 - .09, 1.0 + r * .25, 1.015 + r * .25, D / 2 + .02, D / 2 + .10, '#b8c4cc', '#dce4e8')
    s.box(-W / 2 + .12, W / 2 - .12, .20, .44, D / 2, D / 2 + .03, '#2c343c', '#48525c'); s.box(.22, .38, .56, .86, D / 2 + .01, D / 2 + .04, '#5a6672', '#98a4ae'); s.box(-.36, .10, .56, .70, D / 2 + .01, D / 2 + .03, '#ffffff', '#f0f4f8'); s.box(-W / 2 - .02, W / 2 + .02, H, H + .05, -D / 2 - .02, D / 2 + .04, dim(c, .7), dim(c, .9)); return s.done(name)


def gan2():
    """电线杆：水泥杆、两层横担、瓷瓶、变压器、脚钉"""
    s = Arch(5); s.put(tint(lathe([(.17, 0), (.11, 8.6), (0, 8.62)], MT(), 12), lambda c: mix(L('#8c949c'), L('#c8d0d4'), c.y / 8))); [cyly(s, 0, y, 0, .178 - y * .007, .22, k, 12) for y, k in ((1.5, '#f0c43c'), (1.74, '#2c2c34'), (1.98, '#f0c43c'))]
    for y, w in ((8.0, 1.25), (7.2, 1.0)): s.box(-w, w, y - .06, y + .06, -.06 - .13, .06 - .13, '#7c8890', '#b0bcc4'); [s.put(tint(lathe([(.02, 0), (.05, .02), (.05, .06), (.035, .08), (.055, .10), (.05, .14), (0, .17)], GL(), 9, (x * w, y + .06, -.13)), lambda c: L('#eef4f4'))) for x in (-.92, -.42, .42, .92)]
    cyly(s, .42, 5.7, .05, .27, .85, '#a8b4bc', 16); cyly(s, .42, 6.55, .05, .29, .06, '#8894a0', 16); [cyly(s, .42 + d, 6.6, .05, .035, .18, '#eef4f4', 8) for d in (-.12, .12)]; s.box(-.05, .45, 6.0, 6.08, .0, .10, IR, IR2); [tubes(s, [(e * .10, y, .0), (e * .32, y, .0)], .018, '#6c7884', n=4) for y, e in [(2.6 + i * .42, 1 if i % 2 else -1) for i in range(7)]]; s.box(-.16, .16, 3.0, 3.42, .12, .30, '#d0d8dc', '#eef2f4'); return s.done('gan2')


def zhan():
    """海边小站：水泥站台、黄色盲道、木头候车亭、长椅、站牌（字在网页里贴）、一串风铃。站台沿 x，轨道在 -z 那边"""
    s = Arch(6); W = 13.0; s.box(-W / 2, W / 2, -.8, .86, -1.7, 1.7, '#a8b2b8', '#d4dadc'); s.box(-W / 2 - .06, W / 2 + .06, .82, .94, -1.78, 1.78, '#c4ccce', '#eceeec'); [s.box(x + .03, x + .57, .94, .955, -1.38, -.98, '#f0b830', '#ffd860', skip='d') for x in [-W / 2 + i * .6 for i in range(21)]]; [s.box(x + .10 + a * .14, x + .16 + a * .14, .955, .968, -1.30, -1.06, '#ffe07c', '#ffe898', skip='d') for x in [-W / 2 + i * .6 for i in range(21)] for a in range(3)]
    [s.box(W / 2 + .06 + i * .34, W / 2 + .40 + i * .34, -.8, .62 - i * .31, -1.2, 1.2, '#a8b2b8', '#d8dedf') for i in range(3)]
    C, C2 = '#7a5844', '#b48868'; X = (-4.6, -1.6, 1.4); Y = .94
    for x in X: [s.box(x - .08, x + .08, Y, Y + 2.7 + (.0 if z < 0 else -.25), z - .08, z + .08, C, C2) for z in (-.55, 1.35)]
    s.box(-4.68, 1.48, Y + .0, Y + .98, 1.30, 1.40, '#d8e4e8', '#ffffff'); [s.box(x - .035, x + .035, Y, Y + (2.35 if i % 4 == 0 else .98), 1.26, 1.44, C, C2) for i, x in enumerate([-4.6 + i * .5 for i in range(13)])]; s.box(-4.7, 1.5, Y + .96, Y + 1.04, 1.22, 1.48, C, C2); s.box(-4.68, 1.48, Y + 2.02, Y + 2.08, 1.32, 1.38, C, C2); [s.box(x - .018, x + .018, Y + 2.08, Y + 2.36, 1.33, 1.37, C, C2) for x in [-4.55 + i * .2 for i in range(31)]]; [(s.box(x - .34, x + .34, Y + 1.04, Y + 1.20, 1.36, 1.56, '#a86848', '#d89870'), [s.put(flat(ball(.085, MT(), (x - .27 + i * .09, Y + 1.25 + .03 * hs(i, x), 1.46), seg=7), ('#ff6a8c', '#5cb068', '#ffd04c', '#5cb068', '#ff9ab8')[i % 5])) for i in range(7)]) for x in (-3.6, -1.6, .4)]; s.box(-4.68, -4.60, Y, Y + 2.3, .2, 1.35, '#e4d8c0', '#fff6e4')
    [s.box(-4.9, 1.7, Y + 2.68 - (0 if z < 0 else .24), Y + 2.80 - (0 if z < 0 else .24), z - .07, z + .07, C, C2) for z in (-.55, 1.35)]; a, b, c, d = (-5.2, Y + 2.52, 1.95), (2.0, Y + 2.52, 1.95), (2.0, Y + 3.02, -1.15), (-5.2, Y + 3.02, -1.15); shingles(s, a, b, c, d, 9, 22, ('#2f6f9c', '#6cb4d8'), 3, .04); s.poly([(p[0], p[1] - .02, p[2]) for p in (b, a, d, c)], C); s.box(-5.2, 2.0, Y + 2.92, Y + 3.10, -1.20, -1.12, C, C2)
    s.box(-4.2, .9, Y + .42, Y + .48, .72, 1.18, '#a87850', '#e0b080'); s.box(-4.2, .9, Y + .62, Y + .98, 1.18, 1.23, '#a87850', '#e0b080'); [s.box(x - .04, x + .04, Y, Y + .42, .76, 1.14, IR, IR2) for x in (-3.9, -1.65, .6)]
    # 站牌
    [s.box(x - .045, x + .045, Y, Y + 1.95, .55, .64, IR, IR2) for x in (3.1, 5.1)]; s.box(2.95, 5.25, Y + .98, Y + 2.0, .54, .65, '#d8e0e4', '#ffffff'); s.box(2.90, 5.30, Y + 2.0, Y + 2.06, .50, .69, '#2f6f9c', '#5ca4cc')
    # 风铃
    for i, k in enumerate(('#7cc8f0', '#ff9ab0', '#ffe07c', '#a8e0a0', '#c8a8f0')): x = -4.1 + i * 1.02; y = Y + 2.62; tubes(s, [(x, y, -.55), (x, y - .22, -.55)], .008, '#8894a0', n=3); s.put(tint(lathe([(.02, .16), (.09, .13), (.125, .05), (.10, -.03), (.115, -.05)], GL(), 14, (x, y - .38, -.55)), lambda c, k=k: mix(L('#ffffff'), L(k), .75 if c.y < y - .36 else .35))); tubes(s, [(x, y - .3, -.55), (x, y - .56, -.55)], .006, '#8894a0', n=3); s.box(x - .045, x + .045, y - .92, y - .56, -.553, -.547, dim(k, .95), k)
    return s.done('zhan')


def fang(name, seed, W, D, H, wall, roof, two=1, lod=0):
    """海边的老房子：白墙彩瓦，二楼有阳台，门口一道小檐，墙角摆着花盆"""
    s = Arch(seed); z = D / 2; w0, w1 = dim(wall, .90), wall; R = roof; s.box(-W / 2 - .06, W / 2 + .06, -2.4, .22, -z - .06, z + .06, '#98a4ac', '#c4ccd0', skip='td'); s.box(-W / 2, W / 2, .2, H, -z, z, w0, w1, skip='td')
    rh = D * .30; ov = .55; n, m = (9, max(8, round(W * 2.4))) if lod == 0 else (3, 5)
    for e in (-1, 1): s.poly([(e * W / 2, H, z * e), (e * W / 2, H, -z * e), (e * W / 2, H + rh, 0)], w1); q = ((-W / 2 - ov, H - .16, z + ov), (W / 2 + ov, H - .16, z + ov), (W / 2 + ov, H + rh + .06, 0), (-W / 2 - ov, H + rh + .06, 0)); q = q if e > 0 else tuple((-x, y, -a) for x, y, a in q); shingles(s, *q, n, m, R, seed + e, .05); s.poly([(p[0], p[1] - .05, p[2]) for p in (q[1], q[0], q[3], q[2])], '#f4f0e8'); s.box(*sorted((q[0][0], q[1][0])), H - .30, H - .14, *sorted((e * (z + ov) - .05, e * (z + ov) + .05)), '#e0e4e4', '#ffffff')
    tubes(s, [(-W / 2 - ov, H + rh + .08, 0), (W / 2 + ov, H + rh + .08, 0)], .11, dim(R[0], .9), n=6)
    def win(x, y, w, h, zz, f=1, M=None):
        s.M = (M or (Matrix() if f > 0 else RY(math.pi))) @ T(x, y, zz); s.box(-w / 2 - .07, w / 2 + .07, -h / 2 - .07, h / 2 + .07, -.01, .05, '#c8d0d4', '#ffffff'); glass(s, -w / 2, w / 2, -h / 2, h / 2, .055, lod); s.box(-.02, .02, -h / 2, h / 2, .05, .075, '#e8ecee', '#ffffff'); lod == 0 and s.box(-w / 2 - .12, w / 2 + .12, h / 2 + .08, h / 2 + .14, 0, .30, dim(R[0], .95), R[1]); s.M = Matrix()
    fl = H / 2 if two else H
    for f in (1, -1):
        for i in range(2 if W < 7 else 3):
            x = (i - (.5 if W < 7 else 1)) * W * (.46 if W < 7 else .31)
            if two and not (f > 0 and i == 0): win(x, fl + (H - fl) * .50, 1.15, 1.1, z, f)
            if not (f > 0 and i == 1): win(x, fl * .52 + .1, 1.25, 1.1, z, f)
    x = (.5 if W < 7 else 0) * W * .46 if W < 7 else 0; s.box(x - .56, x + .56, .1, 2.12, z - .01, z + .06, '#8a5a40', '#c08860'); glass(s, x - .40, x + .40, .9, 1.95, z + .066, lod); s.box(x - 1.0, x + 1.0, 2.36, 2.46, z, z + .95, dim(R[0], .9), R[1]); s.box(x - .8, x + .8, -1.0, .12, z, z + .8, '#a8b2b8', '#d8dedf')
    if two:      # 阳台
        x = -(.5 if W < 7 else 1) * W * (.46 if W < 7 else .31); s.box(x - 1.05, x + 1.05, fl - .02, fl + .10, z, z + 1.0, '#c4ccd0', '#f0f2f0'); [s.box(x - 1.05 + i * .21 - .018, x - 1.05 + i * .21 + .018, fl + .1, fl + .88, z + .95, z + .985, '#e8ecee', '#ffffff') for i in range(11 if lod == 0 else 5)]; s.box(x - 1.08, x + 1.08, fl + .88, fl + .95, z + .92, z + 1.01, '#e8ecee', '#ffffff'); [s.box(x + e * 1.04 - .02, x + e * 1.04 + .02, fl + .88, fl + .95, z, z + 1.0, '#e8ecee', '#ffffff') for e in (-1, 1)]; win(x, fl + (H - fl) * .46, 1.4, 1.7, z)
        lod == 0 and [s.put(flat(ball(.15, MT(), (x - .8 + i * .4, fl + 1.02, z + .86), (1, .8, 1), 8), k)) for i, k in enumerate(('#ff7a9a', '#58b068', '#ffb0c8', '#58b068', '#ff8a7a'))]
    for e in (-1, 1):      # 两头的山墙：木板条、腰线、窗、阁楼百叶、落水管、空调外机
        M = RY(e * math.pi / 2); X = W / 2; s.M = M; d0, d1 = dim(w1, .84), dim(w1, .90)
        if lod == 0:
            for k in range(1, int((H - .2) / .36)): s.rect(-z + .13, z - .13, .2 + k * .36, .2 + k * .36 + .028, X + .004, d0, d1)
            for k in range(1, int(rh / .36)): u = z * (1 - k * .36 / rh) - .06; s.rect(-u, u, H + k * .36, H + k * .36 + .028, X + .004, d0, d1)
            for k in (-1, 1): s.box(k * (z - .07) - .07, k * (z - .07) + .07, .2, H, X - .01, X + .035, '#d4dade', '#ffffff')
        s.box(-z, z, fl - .07, fl + .07, X - .01, X + .05, '#d4dade', '#ffffff') if two else None
        s.box(-.34, .34, H + .22, H + .22 + rh * .40, X - .01, X + .05, '#d4dade', '#ffffff'); [s.box(-.27, .27, H + .29 + k * rh * .065, H + .29 + k * rh * .065 + .03, X + .05, X + .07, '#8c9aa4', '#b8c4cc') for k in range(5 if lod == 0 else 2)]
        s.M = Matrix(); a = .24 * D * (1 if e > 0 else -1)
        if two: win(-a, fl + (H - fl) * .52, 1.0, 1.05, X, 1, M); win(a, fl + (H - fl) * .52, 1.0, 1.05, X, 1, M) if e > 0 or lod == 0 else None
        win(-a, fl * .52 + .1, 1.15, 1.1, X, 1, M)
        if lod == 0:
            s.M = M; q = a + (.1 if a > 0 else -.1); s.box(q - .42, q + .42, .42, 1.02, X + .10, X + .42, '#ccd4d8', '#ffffff'); cylz(s, q - .10, .72, X + .425, .23, .02, '#8c9aa4', 18); cylz(s, q - .10, .72, X + .44, .06, .02, '#e8eef0', 10); [s.box(q + k * .3 - .03, q + k * .3 + .03, .34, .42, X, X + .42, '#8c9aa4', '#b8c4cc') for k in (-1, 1)]
            tubes(s, [(q + .36, .9, X + .10), (q + .50, 1.05, X + .05), (q + .50, fl + .3, X + .05)], .028, '#e8eef0', n=5); tubes(s, [(z - .24, H - .1, X + .07), (z - .24, .1, X + .07)], .045, '#c8d0d4', n=6); s.M = Matrix()
    if lod == 0:
        s.box(W / 2 - 1.05, W / 2 - .25, .3, .92, z + .02, z + .38, '#dce2e4', '#ffffff') if W >= 7 else None; [(cyly(s, px, .0, z + .42, .17, .30, '#c87850', 12, .21), s.put(flat(ball(.24, MT(), (px, .46, z + .42), (1, .9, 1), 9), k))) for px, k in ((-W / 2 + .35, '#4fa860'), (-W / 2 + .85, '#7cc070'))]; tubes(s, [(W / 2 - .12, H - .2, z + .06), (W / 2 - .12, .1, z + .06)], .045, '#c8d0d4', n=6)
    return s.done(name)


def pu():
    """冰铺：木头小店，蓝白条纹的雨篷，柜台上摆着刨冰机和西瓜，门口两张高凳、一张小圆桌"""
    s = Arch(7); W, D, H = 5.0, 3.6, 2.8; z = D / 2; C, C2 = '#8a6248', '#c49470'; s.box(-W / 2 - .1, W / 2 + .1, -1.2, .14, -z - .1, z + .5, '#a8b2b8', '#d8dedf', skip='d'); s.box(-W / 2, W / 2, .14, H, -z, -z + .12, '#cfe4ea', '#f4fcff'); [s.box(e * W / 2 - .06, e * W / 2 + .06, .14, H, -z, z - .9, '#cfe4ea', '#f4fcff') for e in (-1, 1)]; [s.box(x - .09, x + .09, .14, H, z - .09, z + .09, C, C2) for x in (-W / 2, W / 2)]; s.box(-W / 2 - .1, W / 2 + .1, H - .1, H + .12, -z - .1, z + .1, C, C2)
    s.box(-W / 2 + .1, W / 2 - 1.3, .14, 1.08, z - .75, z - .2, '#3f8cb8', '#7cc4e4'); s.box(-W / 2 + .02, W / 2 - 1.2, 1.08, 1.17, z - .85, z - .08, '#b88860', '#ecc090'); [s.box(-W / 2 + .1 + i * .44 - .015, -W / 2 + .1 + i * .44 + .015, .2, 1.05, z - .2, z - .185, '#e8f4fa', '#ffffff') for i in range(9)]
    n = 12; [s.poly([(-W / 2 - .3 + (W + .6) * i / n, H + .30, z - .1), (-W / 2 - .3 + (W + .6) * i / n, H - .30, z + 1.35), (-W / 2 - .3 + (W + .6) * (i + 1) / n, H - .30, z + 1.35), (-W / 2 - .3 + (W + .6) * (i + 1) / n, H + .30, z - .1)][::g], '#3c9cd4' if i % 2 else '#ffffff') for i in range(n) for g in (1, -1)]
    for i in range(n): x0 = -W / 2 - .3 + (W + .6) * i / n; x1 = x0 + (W + .6) / n; q = [(x0, H - .30, z + 1.35), (x0, H - .50, z + 1.36), ((x0 + x1) / 2, H - .58, z + 1.36), (x1, H - .50, z + 1.36), (x1, H - .30, z + 1.35)]; [s.poly(q[::g], '#3c9cd4' if i % 2 else '#ffffff') for g in (1, -1)]
    [tubes(s, [(e * (W / 2 + .2), 0, z + 1.30), (e * (W / 2 + .2), H - .30, z + 1.30)], .04, '#e8ecee', n=7) for e in (-1, 1)]; s.box(-W / 2 - .15, W / 2 + .15, H + .12, H + .24, -z - .2, z + .1, '#4a88a8', '#7cbcd8'); s.box(-1.5, 1.5, H + .26, H + 1.02, z - .16, z - .04, '#f4f8fa', '#ffffff'); [s.box(x - .03, x + .03, H + .2, H + .9, z - .3, z - .16, C, C2) for x in (-1.2, 1.2)]
    # 刨冰机、西瓜、刨冰
    s.box(-1.9, -1.4, 1.17, 1.24, z - .72, z - .3, '#3a7a9c', '#5ca8cc'); cyly(s, -1.65, 1.24, z - .62, .05, .62, '#4c90b4', 10); s.box(-1.88, -1.42, 1.72, 1.92, z - .72, z - .36, '#3a7a9c', '#6cb8dc'); cylx(s, -1.32, 1.82, z - .54, .20, .03, '#c8d4d8', 18); s.put(flat(lathe([(.07, 0), (.16, .10), (.15, .10)], GL(), 14, (-1.65, 1.26, z - .42)), '#d8f0f8'))
    for x, k in ((-.9, '#ff6a7c'), (-.45, '#5cc4f0'), (0.0, '#8cd86c')): s.put(flat(lathe([(.05, 0), (.03, .04), (.11, .13), (.13, .13)], GL(), 14, (x, 1.17, z - .38)), '#dcf2fa')); s.put(tint(ball(.125, MT(), (x, 1.32, z - .38), (1, 1.05, 1), 12), lambda c, k=k: mix(L(k), L('#ffffff'), min(1, max(0, (1.40 - c.y) / .14))))); tubes(s, [(x + .04, 1.36, z - .34), (x + .13, 1.52, z - .30)], .010, k, n=5)
    s.put(tint(ball(.25, MT(), (.62, 1.41, z - .48), (1, .95, 1), 24), lambda c: L('#1f6a3c') if math.sin(math.atan2(c.z - z + .48, c.x - .62) * 9 + math.sin(c.y * 14) * .5) > .25 else L('#6cc060')))
    s.box(W / 2 - 1.0, W / 2 - .2, .14, 1.7, -z + .15, -z + .8, '#e8eef0', '#ffffff'); glass(s, W / 2 - .94, W / 2 - .26, .3, 1.6, -z + .81); [s.box(-W / 2 + .3, .6, y, y + .05, -z + .12, -z + .42, C, C2) for y in (1.5, 2.0)]; [cyly(s, -W / 2 + .5 + i * .26, 1.55 + .5 * (i % 2), -z + .27, .07, .24, k, 10) for i, k in enumerate(('#ff8a5c', '#ffd45c', '#7cc8f0', '#ff9ab8', '#a8e08c', '#c8a8f0', '#ff7a7a', '#ffe08c'))]
    for x in (-1.5, -.5): cyly(s, x, .14, z + .25, .17, .56, '#d0a070', 14, .15); cyly(s, x, .68, z + .25, .20, .07, '#e84c40', 16)
    return s.done('pu')


def ta(lod=0):
    """灯塔：白塔身、红腰带、栏杆、玻璃灯室、红顶"""
    s = Arch(8); n = 26 if lod == 0 else 12; s.put(tint(lathe([(2.1, -2), (2.05, .4), (1.75, .5), (1.56, 3.3), (1.555, 3.36), (1.41, 5.58), (1.405, 5.64), (1.30, 7.4), (1.18, 9.2), (1.55, 9.5), (1.55, 9.7), (0, 9.7)], MT(), n), lambda c: L('#e85040') if 3.33 < c.y < 5.6 else mix(L('#dce6ec'), L('#ffffff'), min(1, c.y / 6)))); [tubes(s, [(math.cos(a) * 1.5, 9.7, math.sin(a) * 1.5), (math.cos(a) * 1.5, 10.6, math.sin(a) * 1.5)], .03, '#f0f4f6', n=4) for a in [i / 14 * TAU for i in range(14)]]; [tubes(s, [(math.cos(a) * 1.5, y, math.sin(a) * 1.5) for a in [i / 20 * TAU for i in range(20)]], .035, '#f0f4f6', n=4, k=30, closed=True) for y in (10.15, 10.6)]
    s.put(tint(lathe([(.85, 9.7), (.85, 11.3)], mat('glassy', '#ffffff', .05), 16), lambda c: L('#cdeefa'))); s.put(flat(ball(.42, mat('glow', '#fff0c0', .4, 0, '#ffd890', 2), (0, 10.5, 0), seg=14), '#ffffff')); [tubes(s, [(math.cos(a) * .87, 9.7, math.sin(a) * .87), (math.cos(a) * .87, 11.3, math.sin(a) * .87)], .035, '#e8eef0', n=4) for a in [i / 8 * TAU for i in range(8)]]; s.put(flat(lathe([(1.05, 11.3), (1.0, 11.5), (.5, 12.15), (.1, 12.4), (.1, 12.7), (0, 12.75)], MT(), n), '#e85040')); s.box(-.5, .5, .4, 2.4, 1.68, 1.86, '#3a7ab0', '#5ca4d8'); [s.box(-.2, .2, y, y + .7, 1.42 - (y - 3) * .06, 1.60 - (y - 3) * .06, '#4c7898', '#a8d4ec') for y in (6.3, 7.9)]; return s.done('ta')


def fan(name, c):
    """小帆船"""
    s = Arch(9); o = skin([((-1.7, .16, 0), .30, (-.4, .06, 0), .56), ((-.4, .06, 0), .56, (1.0, .10, 0), .44), ((1.0, .10, 0), .44, (2.1, .34, 0), .10)], MT(), 3); s.put(tint(o, lambda q: L('#ffffff') if q.y > -.05 else L(c))); s.box(-1.5, 1.3, .38, .46, -.40, .40, '#c89868', '#ecc490'); tubes(s, [(.35, .4, 0), (.35, 5.6, 0)], .05, '#e8ecee', n=6); tubes(s, [(.35, .95, 0), (-1.75, .88, .10)], .04, '#e8ecee', n=5)
    for g, zz in ((1, .015), (-1, -.015)):
        for i in range(5):      # 主帆分五幅
            t0, t1 = i / 5, (i + 1) / 5; a, b = V((.28, 1.0, 0)).lerp(V((.32, 5.4, 0)), t0), V((.28, 1.0, 0)).lerp(V((.32, 5.4, 0)), t1); e = lambda t: V((-1.7, .98, .12)).lerp(V((.26, 5.4, 0)), t) + V((-.16, 0, .20)) * math.sin(t * math.pi); s.poly([tuple(p + V((0, 0, zz))) for p in (a, b, e(t1), e(t0))][::g], c if i in (1, 3) else '#ffffff')
        s.poly([(.45, 1.0, zz), (2.0, .55, zz + .10), (.42, 4.6, zz)][::g], '#fff8ec')
    return s.done(name)


def tan():
    """沙滩一角：条纹伞、两张躺椅、小冰桶、充气泳圈"""
    s = Arch(10); n = 16; R_ = 1.7
    for i in range(n):
        a0, a1 = i / n * TAU, (i + 1) / n * TAU; k = '#ff6a5a' if i % 2 else '#fffaf0'; P = lambda a, t: (math.cos(a) * R_ * t, 2.75 - .62 * t ** 1.8, math.sin(a) * R_ * t)
        for t0, t1 in ((0, .4), (.4, .75), (.75, 1)): q = [P(a0, t0), P(a1, t0), P(a1, t1), P(a0, t1)]; s.poly(q, k); s.poly([(x, y - .015, z) for x, y, z in q][::-1], dim(k, .88))
        q = [P(a0, 1), P(a1, 1)]; m = [(p[0] * 1.01, p[1] - .17, p[2] * 1.01) for p in q]; s.poly([q[0], q[1], m[1], m[0]], dim(k, .96)); s.poly([m[0], m[1], q[1], q[0]], dim(k, .86))
    tubes(s, [(0, -.3, 0), (0, 2.9, 0)], .035, '#e8ecee', n=7); s.put(flat(ball(.07, MT(), (0, 2.93, 0), seg=9), '#ff6a5a'))
    for e in (-1, 1): M = T(e * 1.05, 0, .35) @ RY(e * .12); s.M = M; [s.box(-.30, .30, .30, .335, -.2 + i * .13, -.1 + i * .13, k, dim(k, 1.05)) for i, k in enumerate(['#4cb0dc', '#ffffff'] * 5)]; s.M = M @ T(0, .32, -.22) @ RX(-.62); [s.box(-.30, .30, i * .13, .10 + i * .13, -.02, .015, k, dim(k, 1.05)) for i, k in enumerate(['#ffffff', '#4cb0dc'] * 3)]; s.M = M; [tubes(s, [(d * .32, .29, 1.15), (d * .32, .29, -.25), (d * .32, .98, -.72)], .026, '#d8a870', n=5, k=2) for d in (-1, 1)]; [tubes(s, [(d * .32, .29, zz), (d * .32, .0, zz + .1)], .024, '#d8a870', n=5) for d in (-1, 1) for zz in (.95, -.1)]; s.M = Matrix()
    s.box(-.26, .26, .02, .40, .25, .62, '#e84c40', '#ff7a68'); s.box(-.28, .28, .40, .48, .23, .64, '#f4f8fa', '#ffffff'); o = tube([(math.cos(a) * .42, 0, math.sin(a) * .42) for a in [i / 24 * TAU for i in range(24)]], .15, MT(), 12, 36, True); o.data.transform(T(2.1, .17, .9)); s.put(tint(o, lambda c: L('#ff8aa8') if math.sin(math.atan2(c.z - .9, c.x - 2.1) * 4) > 0 else L('#ffffff'))); return s.done('tan')


def ban():
    """三块冲浪板插在沙里"""
    s = Arch(11)
    for x, h, a, k, k2 in ((-.62, 2.3, .10, '#ff7a5c', '#fff4d8'), (0, 2.55, -.04, '#3cb4dc', '#ffffff'), (.60, 2.2, -.13, '#ffd050', '#ff8a5c')):
        o = board(h); o.data.transform(T(x, -.25, 0) @ RZ(a) @ RX(-.10)); s.put(tint(o, lambda c, x=x, k=k, k2=k2, h=h: L(k2) if abs(c.y - h * .62) < .16 or abs(c.y - h * .42) < .05 else L(k)))
    return s.done('ban')
def board(h):
    n, m = 18, 10; vs, fs = [], []
    for i in range(n + 1):
        t = i / n; w = .27 * (math.sin(math.pi * min(1, t * .96 + .03)) ** .62); y = t * h; b = .16 * t ** 3
        for j in range(m): a = j / m * TAU; vs.append((math.cos(a) * w, y, math.sin(a) * .045 + b))
    for i in range(n):
        for j in range(m): a, b = i * m + j, i * m + (j + 1) % m; fs.append((a, a + m, b + m, b))
    bm = bmesh.new(); V_ = [bm.verts.new(v) for v in vs]; [bm.faces.new([V_[i] for i in f]) for f in fs]; return _obj(bm, MT(), 'b')


def tun():
    """跃出水面的小海豚，头朝 +x"""
    s = Arch(16); P = [(-1.05, -.16, 0), (-.7, .02, 0), (-.2, .18, 0), (.3, .20, 0), (.72, .10, 0), (.98, -.02, 0)]; R = [.05, .14, .25, .26, .19, .06]; o = skin([(P[i], R[i], P[i + 1], R[i + 1]) for i in range(5)] + [((.86, .03, 0), .10, (1.20, -.06, 0), .045)], MT(), 2); s.put(tint(o, lambda c: mix(L('#f4fafc'), L('#4c84b4'), min(1, max(0, (c.y - (.16 - .24 * (c.x - .1) ** 2) + .16) / .07)))))
    f = lambda pts, k: [s.poly([(x, y, z + e * .012) for x, y, z in pts][::e], k) for e in (1, -1)]; f([(.12, .40, 0), (-.30, .74, 0), (-.34, .66, 0), (-.26, .36, 0)][::-1], '#3c74a4')
    for e in (-1, 1): q = [(.42, .02, e * .20), (.14, -.30, e * .52), (.04, -.26, e * .48), (.10, .0, e * .20)]; [s.poly([(x, y + d * .012, z) for x, y, z in q][::d], '#3c74a4') for d in (1, -1)]; q = [(-.98, -.12, 0), (-1.34, -.16, e * .40), (-1.44, -.20, e * .36), (-1.20, -.20, 0)]; [s.poly([(x, y + d * .014, z) for x, y, z in q][::d], '#3c74a4') for d in (1, -1)]; s.put(flat(ball(.026, mat('ink', '#ffffff', .2), (.84, .10, e * .13), seg=7), '#1c2430'))
    return s.done('tun')


def xiao():
    """消波块：四条腿的水泥墩"""
    s = Arch(12); d = [V((0, 1, 0)), V((.943, -.333, 0)), V((-.471, -.333, .816)), V((-.471, -.333, -.816))]
    for k in d: q = V((0, 1, 0)).rotation_difference(k).to_matrix().to_4x4(); o = lathe([(.42, 0), (.27, 1.05), (.20, 1.13), (0, 1.13)], MT(), 8); o.data.transform(q); s.put(tint(o, lambda c: mix(L('#8c989c'), L('#ccd4d2'), min(1, max(0, .5 + c.y * .5)))))
    return s.done('xiao')


def xiang():
    """木箱上放着草帽、旧相机、海螺（照片在网页里插）"""
    s = Arch(13); C, C2 = '#a87c54', '#e0b888'; [s.box(-.55, .55, y, y + .17, z - .02, z + .02, C, C2) for y in (.03, .23, .43) for z in (-.36, .36)]; [s.box(x - .02, x + .02, y, y + .17, -.36, .36, C, C2) for y in (.03, .23, .43) for x in (-.55, .55)]; [s.box(x - .04, x + .04, .0, .62, z - .04, z + .04, dim(C, .9), C2) for x in (-.51, .51) for z in (-.32, .32)]; [s.box(-.58 + i * .195, -.58 + i * .195 + .18, .60, .64, -.39, .39, dim(C, 1.05), dim(C2, .96 + .06 * (i % 2))) for i in range(6)]
    f = lambda c: dim('#e8c070', .86 + .22 * ((round(math.hypot(c.x + .2, c.z + .02) * 60) + round(c.y * 60)) % 2)); s.put(tint(lathe([(.36, .010), (.38, .035), (.24, .045), (.185, .06), (.165, .17), (.10, .215), (0, .22), ], MT(), 30, (-.20, .64, -.02)), f)); s.put(flat(lathe([(.190, .055), (.196, .058), (.186, .105), (.180, .105)], MT(), 30, (-.20, .64, -.02)), '#e8503c')); g = Grow(5); g.flower(FIVE(.62, .1), V((-.02, .74, .10)), V((.6, .5, .7)).normalized(), .085, '#ff8a5c', '#ffd23c', V((0, 1, 0)), eye='#8a4a20')
    s.box(.20, .46, .64, .80, -.06, .06, '#4a3a34', '#6c5648'); s.box(.20, .46, .77, .815, -.06, .06, '#c8d0d4', '#f4f8f8'); cylz(s, .33, .715, .09, .062, .07, '#c8d0d4', 18); cylz(s, .33, .715, .125, .046, .02, '#22283a', 16); cyly(s, .42, .815, 0, .022, .02, '#e0e6e8', 10); s.box(.28, .38, .815, .845, -.03, .03, '#c8d0d4', '#ffffff'); tubes(s, [(.19, .77, 0), (.10, .70, .16), (.16, .655, .30), (.36, .652, .30), (.52, .68, .16), (.47, .77, 0)], .010, '#8a5438', n=5, k=24)
    o = lathe([(0, 0), (.055, .03), (.05, .07), (.03, .10), (.032, .12), (.012, .15), (0, .17)], MT(), 12); o.data.transform(T(.12, .69, .24) @ RZ(1.2)); s.put(tint(o, lambda c: mix(L('#ffb89c'), L('#fff4e8'), .5 + .5 * math.sin(c.x * 90)))); return join([s.done('s'), g.done('f')], 'xiang')


def tong():
    """老式圆邮筒，红的"""
    s = Arch(14); s.put(tint(lathe([(.30, 0), (.30, .12), (.25, .16), (.25, 1.12), (.31, 1.16), (.31, 1.22), (.24, 1.30), (.12, 1.40), (.05, 1.42), (0, 1.47)], MT(), 28), lambda c: L('#8a2420') if c.y < .13 else mix(L('#c83428'), L('#f8604c'), c.y / 1.4))); s.box(-.15, .15, .96, 1.02, .22, .268, '#3a1814'); s.box(-.17, .17, 1.03, 1.06, .20, .30, '#c83428', '#ff7a64'); s.box(-.13, .13, .40, .72, .235, .262, '#fff4e4', '#ffffff'); return s.done('tong')


def tai():
    """海滩边的小木牌堆：漂流瓶、贝壳、小桶"""
    s = Arch(15); s.put(tint(lathe([(.13, 0), (.19, .30), (.20, .30), (.20, .32), (.12, .02)], MT(), 18), lambda c: L('#3cb0e0') if c.y < .2 else L('#7cd0f0'))); s.put(flat(tube([(-.19, .30, 0), (-.14, .46, 0), (.14, .46, 0), (.19, .30, 0)], .010, MT(), 5, 14), '#ffffff')); s.put(tint(ball(.17, MT(), (0, .27, 0), (1, .5, 1), 12), lambda c: L('#f0d8a4'))); return s.done('tai')


ALL = dict(tram=tram, tram2=lambda: None, dao=dao, gan=gan, vend=vend, vend2=lambda: vend('#3a86d0', 'vend2'), gan2=gan2, zhan=zhan, fang1=lambda: fang('fang1', 1, 6.4, 5.2, 5.0, '#fffaf0', ('#c85a3c', '#ff9a6c')), fang2=lambda: fang('fang2', 2, 7.6, 5.6, 5.2, '#f4f8fa', ('#2c78a8', '#6cbce0')), fang3=lambda: fang('fang3', 3, 5.6, 5.0, 2.9, '#fff4dc', ('#3a8c7c', '#7cd0b8'), 0), fang1f=lambda: fang('fang1f', 1, 6.4, 5.2, 5.0, '#fffaf0', ('#c85a3c', '#ff9a6c'), 1, 1), fang2f=lambda: fang('fang2f', 2, 7.6, 5.6, 5.2, '#f4f8fa', ('#2c78a8', '#6cbce0'), 1, 1), fang3f=lambda: fang('fang3f', 3, 5.6, 5.0, 2.9, '#fff4dc', ('#3a8c7c', '#7cd0b8'), 0, 1), pu=pu, ta=ta, fan=lambda: fan('fan', '#ff6a5a'), fan2=lambda: fan('fan2', '#3c9cd8'), tan=tan, ban=ban, xiao=xiao, xiang=xiang, tong=tong, tai=tai, tun=tun)
ALL.pop('tram2')
if __name__ == '__main__':
    reset(); out, only = sys.argv[1], sys.argv[2:]; O = [f() for n, f in ALL.items() if not only or n in only]
    for o in O:
        if o.name in ('xiang', 'tai', 'xiao', 'dao', 'tong'): bake_ao([o], .4, 20)
    export(out, O)
