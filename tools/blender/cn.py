"""中式房子的一套零件：带瓦垄和翘角的屋顶（可以盖雪）、木柱梁白墙、花格门窗、灯笼、栏杆。
房子前面朝 +z，原点在地面中间。lod 0 近看，1 远看。灯笼的位置另外记在 LAMP 里，网页用来放光晕。"""
import sys, os, random, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from arch import *
from kit import _obj
from mathutils import noise
MATS_['snow'] = lambda: mat('snow', '#ffffff', .9)
LAMP = {}
NS = lambda x, y=0, z=0: noise.noise(V((x, y, z)))
# 两套颜色：蜀地山城（红褐木头、暖白墙）和江南水乡（白墙黑瓦）
SHAN = dict(wall='#f0dcd0', wood='#7c4438', wood2='#a8604a', tile='#46507c', tile2='#7884b4', rim='#c89a7c', stone='#a89cb0', stone2='#d8ccd4', door='#8c4a3a', snow=1)
JIANG = dict(wall='#f6f2ee', wood='#4c3a40', wood2='#7c5c58', tile='#2c3850', tile2='#5c6c8c', rim='#8c98ac', stone='#8c98a4', stone2='#c8d0d4', door='#5a3c3a', snow=0)
prof = lambda v: .58 * v + .42 * v * v


class Cn(Arch):
    def __init__(s, seed=1, st=SHAN, lod=0): super().__init__(seed); s.st, s.lod, s.lan = st, lod, []
    def snowm(s): return MATS_['snow']() if s.lod == 0 else MATS_['masonry']()
    def done(s, name): LAMP[name] = s.lan; return super().done(name)
    def lamp(s, x, y, z, r=.20, tas=True):
        """红灯笼：y 是挂钩的高度"""
        p = s.M @ V((x, y - r * 1.5, z)); s.lan.append([round(p.x, 2), round(p.y, 2), round(p.z, 2), round(r, 2)]); n = 12 if s.lod == 0 else 6; m = 7 if s.lod == 0 else 4; R0 = lambda t: r * (.42 + .62 * math.sin(math.pi * (.10 + .80 * t)) ** .8); pr = [(R0(i / (m - 1)), y - r * 2.35 + i / (m - 1) * r * 1.7) for i in range(m)]
        for (a, b), (c, d) in zip(pr, pr[1:]):
            for j in range(n):
                t0, t1 = j / n * TAU, (j + 1) / n * TAU; k0, k1 = [mix(L('#c8141a'), L('#ff4a2c'), .25 + .75 * math.sin(math.pi * min(1, max(0, (q - (y - r * 2.35)) / (r * 1.7))))) for q in (b, d)]; s.q((x + math.sin(t0) * a, b, z + math.cos(t0) * a), (x + math.sin(t1) * a, b, z + math.cos(t1) * a), (x + math.sin(t1) * c, d, z + math.cos(t1) * c), (x + math.sin(t0) * c, d, z + math.cos(t0) * c), k0, k1, 'paper')
        g = '#e8b04c'; e = r * .42; s.box(x - e, x + e, y - r * .68, y - r * .52, z - e, z + e, g); s.box(x - e, x + e, y - r * 2.5, y - r * 2.33, z - e, z + e, g); s.box(x - .012, x + .012, y - r * .55, y, z - .012, z + .012, '#5a3030', skip='tb')
        if tas and s.lod == 0: s.box(x - .03, x + .03, y - r * 3.7, y - r * 2.5, z - .03, z + .03, '#c8281e', '#ff6a3a', skip='t')
    def lattice(s, x0, x1, y0, y1, z, lit=1, kind=0, fr=None):
        """花格窗：后面一张透亮的窗纸，前面一格格木条"""
        w, h = x1 - x0, y1 - y0; W = fr or s.st['wood']; a, b = ('#ffb458', '#ffe6a0') if lit > .5 else ('#8a6a7c', '#b89498') if lit > .2 else ('#4c4a70', '#6a6890'); s.q((x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z), a, b, 'paper'); t = .022; Z = z + .02; bar = lambda a, b, c, d: s.rect(a, b, c, d, Z, dim(W, .95))
        if s.lod: bar(x0 + w / 2 - t, x0 + w / 2 + t, y0, y1); bar(x0, x1, y0 + h * .5 - t, y0 + h * .5 + t); return
        if kind == 0:      # 步步锦：横竖条绕着中间一块
            for u in (.18, .5, .82): bar(x0 + w * u - t / 2, x0 + w * u + t / 2, y0, y1) if u != .5 else (bar(x0 + w * u - t / 2, x0 + w * u + t / 2, y0, y0 + h * .26), bar(x0 + w * u - t / 2, x0 + w * u + t / 2, y1 - h * .26, y1))
            for v in (.12, .26, .40, .60, .74, .88): bar(x0, x1, y0 + h * v - t / 2, y0 + h * v + t / 2) if v in (.26, .74) else (bar(x0, x0 + w * .18, y0 + h * v - t / 2, y0 + h * v + t / 2), bar(x1 - w * .18, x1, y0 + h * v - t / 2, y0 + h * v + t / 2))
        elif kind == 1:      # 方格
            n, m = max(2, round(w / .17)), max(2, round(h / .19)); [bar(x0 + w * i / n - t / 2, x0 + w * i / n + t / 2, y0, y1) for i in range(1, n)]; [bar(x0, x1, y0 + h * i / m - t / 2, y0 + h * i / m + t / 2) for i in range(1, m)]
        else:      # 冰裂纹
            R = random.Random(round((x0 + y0 * 3 + z) * 100)); 
            for i in range(9): p = V((x0 + w * R.random(), y0 + h * R.random(), Z)); ang = R.random() * math.pi; d = V((math.cos(ang), math.sin(ang), 0)); l = .55 * max(w, h); q = [p - d * l, p + d * l]; q = [V((min(x1, max(x0, e.x)), min(y1, max(y0, e.y)), Z)) for e in q]; e = V((-d.y, d.x, 0)) * t * .5; s.poly([q[0] + e, q[0] - e, q[1] - e, q[1] + e], dim(W, .95))
        for a, b, c, d in ((x0 - .05, x0, y0 - .05, y1 + .05), (x1, x1 + .05, y0 - .05, y1 + .05), (x0, x1, y0 - .05, y0), (x0, x1, y1, y1 + .05)): s.box(a, b, c, d, z - .02, z + .06, W, dim(W, 1.15), skip='b')
    def door(s, x0, x1, y0, y1, z, n=4, lit=1, col=None):
        """隔扇门：上面花格、下面木板"""
        W = col or s.st['door']; w = (x1 - x0) / n
        for i in range(n): a = x0 + i * w; k = y0 + (y1 - y0) * .40; s.lattice(a + .07, a + w - .07, k + .05, y1 - .07, z, lit, 1 if s.lod == 0 else 0, W); s.box(a + .02, a + w - .02, y0, k, z - .03, z + .05, W, dim(W, 1.2), skip='b'); s.lod == 0 and s.box(a + .12, a + w - .12, y0 + .12, k - .12, z + .05, z + .075, dim(W, 1.15), dim(W, 1.35), skip='b')
    def leaf2(s, x0, x1, y0, y1, z, col='#a83228'):
        """两扇大木门：铜钉、铺首；左右各贴一条红对子，中间两张倒过来的福字红纸（字在网页里贴）"""
        m = (x0 + x1) / 2; W = col
        for a, b, e in ((x0, m - .012, -1), (m + .012, x1, 1)):
            s.box(a, b, y0, y1, z - .05, z + .02, dim(W, .82), W, skip='b')
            for i in range(4 if s.lod == 0 else 0):
                for j in range(5): cx, cy = a + (b - a) * (i + .5) / 4, y0 + (y1 - y0) * (j + .6) / 5.2; s.box(cx - .028, cx + .028, cy - .028, cy + .028, z + .02, z + .05, '#d89a3c', '#ffd880', skip='b')
            h = m + e * .13; s.box(h - .05, h + .05, y0 + (y1 - y0) * .46, y0 + (y1 - y0) * .54, z + .02, z + .07, '#e0a040', '#ffe090', skip='b')
        s.box(x0 - .14, x0, y0, y1 + .14, z - .06, z + .10, s.st['wood'], s.st['wood2'], skip='b'); s.box(x1, x1 + .14, y0, y1 + .14, z - .06, z + .10, s.st['wood'], s.st['wood2'], skip='b'); s.box(x0 - .14, x1 + .14, y1, y1 + .16, z - .06, z + .12, s.st['wood'], s.st['wood2'], skip='b'); s.box(x0 - .10, x1 + .10, y0 - .02, y0 + .10, z - .06, z + .14, s.st['stone'], s.st['stone2'], skip='b')
    def rail(s, x0, x1, y, z, h=.62, col=None):
        """木栏杆，沿 x"""
        W = col or s.st['wood2']; s.box(x0, x1, y + h - .05, y + h + .02, z - .035, z + .035, W, dim(W, 1.2)); s.box(x0, x1, y + .08, y + .13, z - .025, z + .025, W, skip='d')
        n = max(1, round((x1 - x0) / (.16 if s.lod == 0 else .5))); [s.box(x0 + (x1 - x0) * i / n - .016, x0 + (x1 - x0) * i / n + .016, y + .1, y + h - .04, z - .016, z + .016, dim(W, .9), skip='td' + ('b' if s.lod else '')) for i in range(n + 1)]
        for x in (x0, x1): s.box(x - .045, x + .045, y, y + h + .10, z - .045, z + .045, dim(W, .9), W, skip='d')
    def posts(s, W, D, y0, y1, nx, nz, r=.10, col=None):
        """露在外面的柱子和梁，一圈"""
        C = col or s.st['wood']
        for i in range(nx + 1):
            for z in (-D / 2, D / 2): x = -W / 2 + W * i / nx; s.box(x - r, x + r, y0, y1, z - r, z + r, dim(C, .85), C, skip='td')
        for j in range(1, nz):
            for x in (-W / 2, W / 2): z = -D / 2 + D * j / nz; s.box(x - r, x + r, y0, y1, z - r, z + r, dim(C, .85), C, skip='td')
        for y in (y1 - .18,): s.box(-W / 2 - r, W / 2 + r, y, y1, D / 2 - r * .7, D / 2 + r * 1.2, C, s.st['wood2']); s.box(-W / 2 - r, W / 2 + r, y, y1, -D / 2 - r * 1.2, -D / 2 + r * .7, C, s.st['wood2']); s.box(-W / 2 - r * 1.2, -W / 2 + r * .7, y, y1, -D / 2, D / 2, C, s.st['wood2']); s.box(W / 2 - r * .7, W / 2 + r * 1.2, y, y1, -D / 2, D / 2, C, s.st['wood2'])
    def body(s, W, D, y0, y1, inset=.05, col=None):
        c = col or s.st['wall']; s.box(-W / 2 + inset, W / 2 - inset, y0, y1, -D / 2 + inset, D / 2 - inset, dim(c, .84), c, skip='td')
    # ---------- 屋顶 ----------
    def slope(s, X, Z, y0, h, lift, rib=.33, vm=1.0, snow=None, edge=.10):
        """一面坡：X(v) 是半宽、Z(v) 是离中心多远，v 从檐口 0 到屋脊 1。瓦垄一条条顺着坡走，四角往上翘"""
        st, lod = s.st, s.lod; sn = st['snow'] if snow is None else snow; a, b = L(st['tile']), L(st['tile2'])
        def P(x, v, up=0):
            w = max(1e-4, X(v)); t = min(1, abs(x) / w); k = t ** 5 * (1 - v) ** 2 * lift; return (x * (1 + .05 * k / max(.3, w)), y0 + h * prof(v) + k + up, Z(v) + .34 * k)
        nu, nv = (12, 6) if lod == 0 else (6, 3); col = lambda v: mix(a, b, .25 + .5 * v)
        for j in range(nv):
            v0, v1 = vm * j / nv, vm * (j + 1) / nv
            for i in range(nu): u0, u1 = -1 + 2 * i / nu, -1 + 2 * (i + 1) / nu; s.q(P(u0 * X(v0), v0), P(u1 * X(v0), v0), P(u1 * X(v1), v1), P(u0 * X(v1), v1), dim(col(v0), .72), dim(col(v1), .72))
            if j == 0:      # 檐口的封板和底下
                for i in range(nu): u0, u1 = -1 + 2 * i / nu, -1 + 2 * (i + 1) / nu; A_, B_ = P(u0 * X(0), 0), P(u1 * X(0), 0); lo = lambda p, e=edge: (p[0], p[1] - e, p[2] - .01); s.q(lo(A_), lo(B_), B_, A_, st['wood'], st['rim']); C_, D_ = P(u0 * X(.42), .42, -.16), P(u1 * X(.42), .42, -.16); s.q(C_, D_, lo(B_), lo(A_), dim(st['wood'], .55), dim(st['wood2'], .8))
        n = max(2, round(2 * X(0) / rib)); top = .085
        for i in range(n):      # 瓦垄
            x = -X(0) + (i + .5) * 2 * X(0) / n; v1 = vm
            if X(vm) < abs(x):
                lo_, hi_ = 0, vm
                for _ in range(12): m = (lo_ + hi_) / 2; (lo_, hi_) = (m, hi_) if X(m) >= abs(x) else (lo_, m)
                v1 = lo_
            if sn: v1 = min(v1, .16)
            r = rib * .30; m = (5 if not sn else 1) if lod == 0 else (2 if not sn else 1); pr = [(-r, 0), (-r * .55, top), (r * .55, top), (r, 0)] if lod == 0 else [(-r, 0), (0, top), (r, 0)]
            for j in range(m):
                a0, a1 = v1 * j / m, v1 * (j + 1) / m; p0, p1 = P(x, a0), P(x, a1)
                for (d0, e0), (d1, e1) in zip(pr, pr[1:]): k = .72 + .5 * (e0 + e1) / (2 * top); s.q((p0[0] + d0, p0[1] + e0, p0[2]), (p0[0] + d1, p0[1] + e1, p0[2]), (p1[0] + d1, p1[1] + e1, p1[2]), (p1[0] + d0, p1[1] + e0, p1[2]), dim(col(a0), k), dim(col(a1), k))
            if lod == 0: p = P(x, 0); s.poly([(p[0] + math.cos(t) * r * 1.05, p[1] + .035 + math.sin(t) * r * 1.05, p[2] + .02) for t in [e / 6 * TAU for e in range(6)]], st['rim']); q = P(x + rib / 2, 0); s.poly([(q[0] - rib * .22, q[1] - .01, q[2] + .015), (q[0], q[1] - .12, q[2] + .015), (q[0] + rib * .22, q[1] - .01, q[2] + .015)], dim(st['rim'], .8))
        if lod == 0:      # 椽子
            for i in range(n + 1): x = -X(0) + i * 2 * X(0) / n; x = max(-X(0) * .97, min(X(0) * .97, x)); p, q = P(x, .02, -edge - .02), P(min(X(.3), max(-X(.3), x)), .3, -.14); s.q((p[0] - .035, p[1] - .05, p[2]), (p[0] + .035, p[1] - .05, p[2]), (p[0] + .035, p[1] + .03, p[2]), (p[0] - .035, p[1] + .03, p[2]), st['wood2']); s.q((q[0] - .035, q[1] - .05, q[2]), (q[0] + .035, q[1] - .05, q[2]), (p[0] + .035, p[1] - .05, p[2]), (p[0] - .035, p[1] - .05, p[2]), dim(st['wood2'], .7))
        if sn:      # 厚厚一层雪，边上圆鼓鼓的，隐约还看得见瓦垄
            bm = bmesh.new(); mu = max(10, round(2 * X(0) / (.26 if lod == 0 else 1.0))); mv = 7 if lod == 0 else 3; G = []; M = s.M
            for j in range(mv + 2):
                r = []
                for i in range(mu + 1):
                    u = -1 + 2 * i / mu; e0 = .045 + .035 * NS(u * X(0) * 1.3, y0) + .03 * NS(u * X(0) * 4, y0 + 5); v = e0 if j < 2 else e0 + (vm - e0) * ((j - 1) / mv) ** .9; x = u * X(v) * .985; th = 0 if j == 0 else (.10 if j == 1 else .17 + .05 * NS(x * .9, v * 3, y0)) + (.022 * math.cos(x / rib * TAU * (X(0) / max(.01, X(v)))) if lod == 0 and j < mv else 0); p = P(x, v, th + .03); r.append(bm.verts.new(M @ V((p[0], p[1], p[2] + (.05 if j == 1 else 0)))))
                G.append(r)
            for c, d in zip(G, G[1:]):
                for i in range(mu): bm.faces.new((c[i], c[i + 1], d[i + 1], d[i]))
            o = _obj(bm, s.snowm()); tint(o, lambda c: L('#ffffff')); keep = s.M; s.M = Matrix.Identity(4); s.put(o); s.M = keep
        return P
    def spine(s, pts, w=.16, h=.24, tip=None):
        """屋脊：一条带线脚的脊，两头翘起来；有雪时顶上一条雪"""
        st = s.st; P = spline(pts, 13 if s.lod == 0 else 6) if len(pts) > 2 else [V(p) for p in pts]; pr = [(w / 2, 0), (w / 2, h * .35), (w * .8, h * .42), (w * .8, h * .56), (w * .45, h * .64), (w * .45, h), (-w * .45, h), (-w * .45, h * .64), (-w * .8, h * .56), (-w * .8, h * .42), (-w / 2, h * .35), (-w / 2, 0)] if s.lod == 0 else [(w / 2, 0), (w / 2, h), (-w / 2, h), (-w / 2, 0)]; a, b = L(st['tile']), L(st['rim'])
        R = []
        for i, p in enumerate(P): t = (P[min(i + 1, len(P) - 1)] - P[max(0, i - 1)]); d = V((t.z, 0, -t.x)); d = d.normalized() if d.length > 1e-5 else V((1, 0, 0)); R.append([p + d * e + V((0, f, 0)) for e, f in pr])
        for A_, B_ in zip(R, R[1:]):
            for i in range(len(pr) - 1): c0, c1 = [mix(a, b, .25 + .6 * pr[k][1] / h) for k in (i, i + 1)]; s.shell('masonry').add([s.M @ q for q in (A_[i], B_[i], B_[i + 1], A_[i + 1])][::-1], [c0, c0, c1, c1][::-1])
        for E_ in (R[0][::-1], R[-1]): s.shell('masonry').add([s.M @ q for q in E_], [b] * len(E_))
        if st['snow']: o = tube([tuple(p + V((0, h + .02, 0))) for p in P], w * .62, s.snowm(), 7 if s.lod == 0 else 5, len(P), flat=.7); s.put(tint(o, lambda c: L('#ffffff')))
    def gable(s, W, D, y, h, ov=(.55, .85), lift=.30, cols=None):
        """两面坡的屋顶，山墙封到顶"""
        X0 = W / 2 + ov[0]; Z0 = D / 2 + ov[1]; M0 = s.M
        for e in (0, math.pi): s.M = M0 @ Matrix.Rotation(e, 4, 'Y'); s.slope(lambda v: X0, lambda v: Z0 * (1 - v), y, h, lift)
        s.M = M0; k = D / 2 / Z0; yy = lambda z: y + h * prof(1 - abs(z) / Z0) - .10; c = s.st['wall']; zs = [-D / 2 + D * i / 8 for i in range(9)]
        for e in (-1, 1):
            x = e * (W / 2 - .04)
            for a, b in zip(zs, zs[1:]): q = [(x, y - .3, a), (x, y - .3, b), (x, yy(b), b), (x, yy(a), a)]; s.poly(q[::-1] if e > 0 else q, c)
            for z in (-D / 4, 0, D / 4): s.box(x - .06 if e < 0 else x, x if e < 0 else x + .06, y - .3, yy(z), z - .07, z + .07, s.st['wood'], skip='td')      # 山墙上露出来的木柱
            s.box(x - .05 if e < 0 else x, x if e < 0 else x + .05, y + h * .30, y + h * .30 + .13, -D * .33, D * .33, s.st['wood'], skip='')
            P = [(e * X0, y + h * prof(1 - abs(z) / Z0) - .05 + (lift * (abs(z) / Z0) ** 2 if 1 else 0), z) for z in [-Z0 + 2 * Z0 * i / 12 for i in range(13)]]      # 封檐板
            for a, b in zip(P, P[1:]): lo = lambda p: (p[0], p[1] - .20, p[2]); q = [a, b, lo(b), lo(a)]; s.poly(q if e < 0 else q[::-1], s.st['wood2'])
        s.spine([(-X0 - .02, y + h + .22, 0), (-X0 * .72, y + h + .02, 0), (0, y + h - .02, 0), (X0 * .72, y + h + .02, 0), (X0 + .02, y + h + .22, 0)], .20, .26)
    def hip(s, W, D, y, h, ov=.9, lift=.62, ridge=.42, gab=0.0):
        """四面坡，四角高高翘起；gab > 0 是歇山顶（上面还有一截山花）"""
        A0, B0 = W / 2 + ov, D / 2 + ov; rx = W / 2 * ridge if gab == 0 else A0 - (B0 * gab) * 1.05; M0 = s.M; g = gab or 1.0; XF = lambda v: A0 + (rx - A0) * min(1, v / g); ZF = lambda v: B0 * (1 - v); XS = lambda v: B0 * (1 - v); ZS = lambda v: A0 + (rx - A0) * v / g
        for e in (0, math.pi): s.M = M0 @ Matrix.Rotation(e, 4, 'Y'); F_ = s.slope(XF, ZF, y, h, lift)
        for e in (math.pi / 2, -math.pi / 2): s.M = M0 @ Matrix.Rotation(e, 4, 'Y'); s.slope(XS, ZS, y, h, lift, vm=min(.999, g))
        s.M = M0
        for sx in (-1, 1):
            for sz in (-1, 1):
                V_ = [0, .12, .3, .55, .8, 1] if not gab else [0, .1, .25, .5, .8, 1]; pts = [(sx * (XF(v * g) + (.05 + .34) * lift * (1 - v * g) ** 2 * .9), y + h * prof(v * g) + lift * (1 - v * g) ** 2 + .03, sz * (ZF(v * g) + .34 * lift * (1 - v * g) ** 2)) for v in V_]; p0 = pts[0]; s.spine([(p0[0] + sx * .16, p0[1] + .20 + lift * .22, p0[2] + sz * .16)] + pts, .13, .17)
        if gab:
            for sx in (-1, 1):
                x = sx * (rx - .10); n = 6; Z1 = ZF(g); zs = [-Z1 + 2 * Z1 * i / n for i in range(n + 1)]; yy = lambda z: y + h * prof(1 - abs(z) / B0) - .06
                for a, b in zip(zs, zs[1:]): q = [(x, y + h * prof(g) - .05, a), (x, y + h * prof(g) - .05, b), (x, yy(b), b), (x, yy(a), a)]; s.poly(q[::-1] if sx > 0 else q, s.st['wood2'], )
        s.spine([(-rx - .10, y + h + .30, 0), (-rx * .75, y + h + .04, 0), (0, y + h, 0), (rx * .75, y + h + .04, 0), (rx + .10, y + h + .30, 0)], .22, .30) if rx > .5 else s.top(y + h)
    def top(s, y, k=1.0):
        """宝顶"""
        s.put(tint(lathe([(.30 * k, -.12 * k), (.34 * k, 0), (.20 * k, .12 * k), (.16 * k, .22 * k), (.30 * k, .40 * k), (.26 * k, .60 * k), (.10 * k, .74 * k), (.05 * k, 1.0 * k), (0, 1.1 * k)], MATS_['masonry'](), 12 if s.lod == 0 else 7, (0, y, 0)), lambda c: mix(L('#c8883c'), L('#ffe08c'), (c.y - y) / k)))
    def ngon(s, n, R, y, h, ov=.8, lift=.55, inner=0.0, rot=0.0):
        """n 角的攒尖顶；inner > 0 只做一圈腰檐，套在上一层的墙外面"""
        R0 = (R + ov); t = math.tan(math.pi / n); M0 = s.M; Z = lambda v: R0 + (inner - R0) * v; X = lambda v: Z(v) * t
        for i in range(n): s.M = M0 @ Matrix.Rotation(i * TAU / n + rot, 4, 'Y'); s.slope(X, Z, y, h, lift)
        s.M = M0
        for i in range(n):
            a = (i + .5) * TAU / n + rot; c = 1 / math.cos(math.pi / n); D_ = V((math.sin(a), 0, math.cos(a))); pts = [tuple(D_ * (Z(v) * c + .42 * lift * (1 - v) ** 2) + V((0, y + h * prof(v) + lift * (1 - v) ** 2 + .03, 0))) for v in (0, .15, .4, .7, 1)]; p0 = V(pts[0]) + D_ * .20 + V((0, .22 + lift * .2, 0)); s.spine([tuple(p0)] + pts, .13, .17)
        if not inner: s.top(y + h - .05)
    def eave(s, W, D, y, h, out=.85, lift=.35, sides='fblr'):
        """腰檐：贴着墙伸出去的一圈（或几面）小屋顶"""
        M0 = s.M
        for k, w, d, ry in (('f', W, D, 0), ('b', W, D, math.pi), ('r', D, W, math.pi / 2), ('l', D, W, -math.pi / 2)):
            if k not in sides: continue
            full = len(sides) == 4; s.M = M0 @ Matrix.Rotation(ry, 4, 'Y'); s.slope(lambda v, w=w: w / 2 + out * (1 - v) * full + (.25 if not full else 0), lambda v, d=d: d / 2 + out * (1 - v), y, h, lift if full else lift * .4)
        s.M = M0
        if len(sides) == 4:
            for sx in (-1, 1):
                for sz in (-1, 1): pts = [(sx * (W / 2 + out * (1 - v) + .36 * lift * (1 - v) ** 2), y + h * prof(v) + lift * (1 - v) ** 2 + .03, sz * (D / 2 + out * (1 - v) + .34 * lift * (1 - v) ** 2)) for v in (0, .3, .65, 1)]; p = pts[0]; s.spine([(p[0] + sx * .12, p[1] + .16, p[2] + sz * .12)] + pts, .11, .14)
    def horse(s, x, D, y, h, st=2, w=.34):
        """马头墙：一级一级跌落的山墙，顶上压着小瓦檐"""
        c = s.st['wall']; Z0 = D / 2 + .35; n = st; run = Z0 / (n + .6)
        for sz in (-1, 1):
            for i in range(n + 1):
                za, zb = i * run * (1.0 if i else 0) if i else 0, min(Z0, (i + (.6 if i == 0 else .6)) * run + (0 if i == 0 else 0)); za = 0 if i == 0 else (i - .4) * run; top = y + h * (1 - .92 * i / (n + .35)) + .55; a, b = sorted((sz * za, sz * zb)); s.box(x - w / 2, x + w / 2, 0, top, a, b, dim(c, .80), c, skip='t')
                e = .20; a2, b2 = a - (e if sz < 0 else .02), b + (e if sz > 0 else .02); s.box(x - w / 2 - .07, x + w / 2 + .07, top - .05, top + .06, a2, b2, s.st['tile2'], s.st['rim']); s.poly([(x - w / 2 - .20, top + .06, b2), (x + w / 2 + .20, top + .06, b2), (x, top + .30, b2)], s.st['tile2']); s.poly([(x + w / 2 + .20, top + .06, a2), (x - w / 2 - .20, top + .06, a2), (x, top + .30, a2)], s.st['tile2'])
                for e2 in (-1, 1): q = [(x + e2 * (w / 2 + .20), top + .06, a2), (x + e2 * (w / 2 + .20), top + .06, b2), (x, top + .30, b2), (x, top + .30, a2)]; s.poly(q[::-1] if e2 > 0 else q, s.st['tile'])
                tip = sz * max(abs(a2), abs(b2)); s.box(x - .06, x + .06, top + .24, top + .52, min(tip, tip - sz * .30), max(tip, tip - sz * .30), s.st['tile'], s.st['tile2'])
