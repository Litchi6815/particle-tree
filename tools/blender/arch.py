"""盖楼用的零件：墙上开窗、线脚、柱子、栏杆、屋顶。外滩的老楼、对岸的高楼、弄堂都用它。
Shell 直接往里加面，不走修改器，几千个窗也很快；一栋楼按材质分几个 Shell，最后并成一件。"""
import math, random
from kit import *
from kit import _obj
from xmas import mix, sst, paint, grain
TAU = math.tau; V = Vector


class Shell:
    """一堆互不相连的平面，每个角带颜色"""
    def __init__(s, m, smooth=False): s.v, s.f, s.c, s.m, s.smooth = [], [], [], m, smooth
    def add(s, pts, cols): n = len(s.v); s.v += pts; s.c += cols; s.f.append(tuple(range(n, n + len(pts))))
    def done(s, name='p'):
        me = bpy.data.meshes.new(name); me.from_pydata(s.v, [], s.f); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); me.materials.append(s.m)
        a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', [x for c in s.c for x in (*c, 1)]); return o


C_ = {}
def L(c):
    if isinstance(c, str): C_.setdefault(c, lin(c)); return C_[c]
    return c
def dim(c, k): return tuple(x * k for x in L(c))


class Arch:
    """一栋楼。M 是当前的摆放矩阵：先转到哪面墙，再往上加东西"""
    def __init__(s, seed=1): s.sh, s.M, s.R, s.extra = {}, Matrix.Identity(4), random.Random(seed), []
    def shell(s, n, smooth=False):
        if n not in s.sh: s.sh[n] = Shell(MATS_[n](), smooth)
        return s.sh[n]
    def at(s, x=0, y=0, z=0, ry=0): s.M = Matrix.Translation((x, y, z)) @ Matrix.Rotation(ry, 4, 'Y'); return s
    def q(s, a, b, c, d, col, top=None, m='masonry'):
        """a b 是下面左右两角，c d 是上面右左两角（从外面看逆时针）"""
        lo, hi = L(col), L(top or col); s.shell(m).add([s.M @ V(p) for p in (a, b, c, d)], [lo, lo, hi, hi])
    def poly(s, pts, col, m='masonry'): c = L(col); s.shell(m).add([s.M @ V(p) for p in pts], [c] * len(pts))
    def rect(s, x0, x1, y0, y1, z, col, top=None, m='masonry'): s.q((x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z), col, top, m)
    def box(s, x0, x1, y0, y1, z0, z1, col, top=None, m='masonry', skip=''):
        """skip 里写不要的面：f 前 b 后 l 左 r 右 t 顶 d 底"""
        lo, hi = L(col), L(top or col)
        if 'f' not in skip: s.q((x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1), lo, hi, m)
        if 'b' not in skip: s.q((x1, y0, z0), (x0, y0, z0), (x0, y1, z0), (x1, y1, z0), lo, hi, m)
        if 'l' not in skip: s.q((x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0), lo, hi, m)
        if 'r' not in skip: s.q((x1, y0, z1), (x1, y0, z0), (x1, y1, z0), (x1, y1, z1), lo, hi, m)
        if 't' not in skip: s.q((x0, y1, z1), (x1, y1, z1), (x1, y1, z0), (x0, y1, z0), hi, hi, m)
        if 'd' not in skip: s.q((x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1), dim(lo, .6), dim(lo, .6), m)
    def ring(s, w, d, prof, col, m='masonry', y=0, close=True, cz=0, cx=0):
        """绕一圈的线脚：prof = [(往外多少, 多高)…]，四个角斜接。close：最上面盖上"""
        c = L(col); P = [[(cx + sx * (w / 2 + o), y + h, cz + sz * (d / 2 + o)) for sx, sz in ((-1, 1), (1, 1), (1, -1), (-1, -1))] for o, h in prof]
        for (o0, h0), (o1, h1), A, B in zip(prof, prof[1:], P, P[1:]):
            k = 1.06 if h1 - h0 < 1e-4 and o1 < o0 else .70 if o1 > o0 and h1 - h0 < abs(o1 - o0) * .6 else 1
            for i in range(4): j = (i + 1) % 4; s.q(A[i], A[j], B[j], B[i], dim(c, k), dim(c, k), m)
        if close: s.poly(P[-1], c, m)
    def cornice(s, w, d, y, col, k=1.0, cz=0, cx=0, dent=0.0, close=True):
        """出挑的檐口：几层线脚叠出来，下面一排齿饰"""
        s.ring(w, d, [(0, -.42 * k), (.05 * k, -.42 * k), (.05 * k, -.26 * k), (.16 * k, -.20 * k), (.34 * k, -.12 * k), (.34 * k, 0), (.40 * k, .03 * k), (.40 * k, .10 * k), (0, .12 * k)], col, y=y, cz=cz, cx=cx, close=close)
        if dent:
            M0 = s.M
            for (ww, dd, ry) in ((w, d, 0), (d, w, math.pi / 2), (w, d, math.pi), (d, w, -math.pi / 2)):
                s.M = M0 @ Matrix.Translation((cx, 0, cz)) @ Matrix.Rotation(ry, 4, 'Y'); n = int(ww / dent)
                for i in range(n): x = -ww / 2 + (i + .5) * ww / n; s.box(x - dent * .28, x + dent * .28, y - .26 * k, y - .15 * k, dd / 2, dd / 2 + .14 * k, col, skip='bt')
            s.M = M0
    def window(s, x0, x1, y0, y1, z=0, arch=False, bars=(2, 3), deep=.22, stone='#f0dcc4', frame='#f8eedc', trim=.10, sill=True, hood=None, lit=.10, n=8):
        """凹进墙里的一扇窗：侧壁、玻璃（有的拉着窗帘，有的亮着灯）、窗格、石头窗套、窗台、窗楣"""
        cx, r = (x0 + x1) / 2, (x1 - x0) / 2; zi = z - deep; dk = dim(stone, .62); R = s.R; top = [(cx + r * math.cos(a), y1 + r * math.sin(a)) for a in [i / n * math.pi for i in range(n + 1)]] if arch else [(x1, y1), (x0, y1)]; out = [(x0, y0), (x1, y0)] + top
        for (ax, ay), (bx, by) in zip(out, out[1:] + out[:1]): s.q((bx, by, z), (ax, ay, z), (ax, ay, zi), (bx, by, zi), dk, dim(stone, .78))
        on = R.random() < lit; hi = y1 + (r if arch else 0); H = hi - y0
        if on: g = lambda y: mix(lin('#ffb85c'), lin('#fff0b4'), (y - y0) / H)
        else: k = R.uniform(.8, 1.15); g = lambda y: mix(dim('#4a5484', k), dim('#8a98c8', k), (y - y0) / H)
        s.shell('paper' if on else 'glaze').add([s.M @ V((x, y, zi)) for x, y in out], [g(y) for x, y in out])
        if not on and R.random() < .55:      # 窗帘或者放下一半的帘子
            c = R.choice(['#e8d4c4', '#d8c0b8', '#f0e4d4', '#c8a8a4']); yb = y1 - (y1 - y0) * R.choice([.25, .45, .6])
            if R.random() < .5: s.rect(x0, x1, yb, y1, zi + .015, dim(c, .72), dim(c, .92))
            else:
                for a, b in ((x0, x0 + r * .5), (x1 - r * .5, x1)): s.rect(a, b, y0, y1, zi + .015, dim(c, .74), dim(c, .92))
        t = min(.06, r * .12); f = lin(frame)
        for i in range(bars[0] + 1): x = x0 + (x1 - x0) * i / bars[0]; a, b = max(x0, x - t / 2), min(x1, x + t / 2); s.rect(a if 0 < i else x0, b if i < bars[0] else x1, y0, hi if arch and i * 2 == bars[0] else y1, zi + .03, dim(f, .86), f)
        for j in range(bars[1] + 1): y = y0 + (y1 - y0) * j / bars[1]; s.rect(x0, x1, max(y0, y - t / 2), min(y1 + (t / 2 if arch else 0), y + t / 2), zi + .032, f)
        if trim:
            tr = dim(stone, 1.06); zz = z + .05
            for a, b in ((x0 - trim, x0), (x1, x1 + trim)): s.box(a, b, y0, y1, z, zz, dim(tr, .93), tr, skip='bdt')
            if arch:
                for i in range(n):
                    a0, a1 = i / n * math.pi, (i + 1) / n * math.pi; P = lambda a, rr: (cx + rr * math.cos(a), y1 + rr * math.sin(a), zz); s.q(P(a0, r), P(a0, r + trim), P(a1, r + trim), P(a1, r), tr, dim(tr, 1.02)); o0, o1 = P(a0, r + trim), P(a1, r + trim); s.q((o0[0], o0[1], z), (o0[0], o0[1], zz), (o1[0], o1[1], zz), (o1[0], o1[1], z), dim(tr, .8))
                k = trim * 1.1; s.box(cx - k * .7, cx + k * .7, y1 + r - .02, y1 + r + trim * 2.4, z, zz + .06, tr, dim(tr, 1.04), skip='b')
            else: s.box(x0 - trim, x1 + trim, y1, y1 + trim, z, zz, tr, dim(tr, 1.03), skip='b')
        if sill: s.box(x0 - trim * 1.5, x1 + trim * 1.5, y0 - .10, y0, z, z + .16, dim(stone, .9), dim(stone, 1.06), skip='b')
        if hood == 'flat': s.box(x0 - trim * 2, x1 + trim * 2, y1 + trim * 2.2, y1 + trim * 3.2, z, z + .22, dim(stone, .85), dim(stone, 1.06), skip='b')
        if hood in ('ped', 'seg'):
            a, b, yy, zz = x0 - trim * 2, x1 + trim * 2, y1 + trim * 2, z + .22; s.box(a, b, yy, yy + .09, z, zz, dim(stone, .85), dim(stone, 1.0), skip='b'); w = b - a; h = w * .26
            pts = [(a, yy + .09), (b, yy + .09), (cx, yy + .09 + h)] if hood == 'ped' else [(a, yy + .09), (b, yy + .09)] + [(cx + w / 2 * math.cos(t), yy + .09 + h * .8 * math.sin(t)) for t in (.52, 1.05, 1.57, 2.09, 2.62)]
            s.poly([(x, y, zz - .03) for x, y in pts], dim(stone, .96))
            for (ax, ay), (bx, by) in zip(pts[1:], pts[2:] + pts[:1]): s.q((bx, by, z), (ax, ay, z), (ax, ay, zz + .02), (bx, by, zz + .02), dim(stone, 1.08), dim(stone, 1.08))
    def wall(s, W, floors, nb, S, z=0, y=0, lit=.10, frame='#f8eedc', only=None):
        """一面墙：floors = [dict(h=层高, w=窗占几成宽, a=窗台高, t=窗高, arch, hood, bars, rust=几道横缝, trim)]，nb 个开间。返回墙高"""
        for fi, f in enumerate(floors):
            h, bw = f['h'], W / nb; n = f.get('nb', nb); bw = W / n
            for i in range(n):
                x = -W / 2 + i * bw; j = 1 + s.R.uniform(-.035, .035); lo, hi = dim(S, (.90 if fi else .82) * j), dim(S, 1.02 * j)
                if f.get('w', 0) <= 0 or (only and not only(fi, i, n)): s.rect(x, x + bw, y, y + h, z, lo, hi); continue
                ww = f['w'] * bw; a, b = x + (bw - ww) / 2, x + (bw + ww) / 2; y0, y1 = y + f['a'], y + f['a'] + f['t']; ar = f.get('arch'); mid = lambda yy: mix(lo, hi, (yy - y) / h)
                s.rect(x, a, y, y + h, z, lo, hi); s.rect(b, x + bw, y, y + h, z, lo, hi)
                if y0 > y + .01: s.rect(a, b, y, y0, z, lo, mid(y0))
                if ar:
                    r = ww / 2; m = 8; P = [((a + b) / 2 + r * math.cos(k / m * math.pi), y1 + r * math.sin(k / m * math.pi)) for k in range(m + 1)]
                    for (px, py), (qx, qy) in zip(P, P[1:]): s.q((qx, qy, z), (px, py, z), (px, y + h, z), (qx, y + h, z), mid(py), hi)
                else: s.rect(a, b, y1, y + h, z, mid(y1), hi)
                s.window(a, b, y0, y1, z, ar, f.get('bars', (2, 3)), f.get('deep', .22), S, frame, f.get('trim', .10), f.get('sill', True), f.get('hood'), lit)
            if f.get('rust'):      # 底层粗石墙：一道道横缝
                m = f['rust']
                for k in range(1, m): yy = y + h * k / m; [s.rect(x0, x1, yy - .025, yy + .025, z + .004, dim(S, .58)) for x0, x1 in ([(-W / 2 + i * bw + (0 if e else (bw + f['w'] * bw) / 2 + f.get('trim', .1)), -W / 2 + i * bw + ((bw - f['w'] * bw) / 2 - f.get('trim', .1) if e else bw)) for i in range(n) for e in (1, 0)] if f['a'] < h * k / m < f['a'] + f['t'] + (f['w'] * bw / 2 if f.get('arch') else 0) else [(-W / 2, W / 2)])]
            y += h
        return y
    def round4(s, W, D, floors, nb, S, y=0, cz=0, cx=0, nd=None, back=True, **k):
        """四面墙。W×D 的一层体块，中心在 (cx, cz)"""
        M0 = s.M; nd = nd or max(1, round(nb * D / W)); t = 0
        for w, d, ry, n in ((W, D, 0, nb), (D, W, math.pi / 2, nd), (W, D, math.pi, nb), (D, W, -math.pi / 2, nd)):
            if ry == math.pi and not back: continue
            s.M = M0 @ Matrix.Translation((cx, 0, cz)) @ Matrix.Rotation(ry, 4, 'Y') @ Matrix.Translation((0, 0, d / 2)); t = s.wall(w, floors, n, S, 0, y, **k)
        s.M = M0; return t
    def quoins(s, W, D, y0, y1, col, h=.42, k=.05, cz=0, cx=0):
        """转角的隅石，一长一短咬着砌"""
        n = max(1, round((y1 - y0) / h)); h = (y1 - y0) / n
        for sx in (-1, 1):
            for sz in (-1, 1):
                for i in range(n):
                    a, b = (.62, .40) if i % 2 else (.40, .62); x, z = cx + sx * W / 2, cz + sz * D / 2; c = dim(col, s.R.uniform(.94, 1.05)); xs = sorted((x + sx * k, x - sx * a)); zs = sorted((z + sz * k, z - sz * b)); s.box(xs[0], xs[1], y0 + i * h + .03, y0 + (i + 1) * h - .03, zs[0], zs[1], c)
    def roof(s, W, D, y, col, cz=0, cx=0): s.q((cx - W / 2, y, cz + D / 2), (cx + W / 2, y, cz + D / 2), (cx + W / 2, y, cz - D / 2), (cx - W / 2, y, cz - D / 2), col)
    def parapet(s, W, D, y, h, col, t=.25, cz=0, cx=0, holes=0.0):
        """屋顶一圈女儿墙；holes 是花格的间距"""
        M0 = s.M
        for w, d, ry in ((W, D, 0), (D, W, math.pi / 2), (W, D, math.pi), (D, W, -math.pi / 2)):
            s.M = M0 @ Matrix.Translation((cx, 0, cz)) @ Matrix.Rotation(ry, 4, 'Y')
            if holes:
                s.box(-w / 2, w / 2, y, y + h * .22, d / 2 - t, d / 2, dim(col, .92), col, skip='d'); s.box(-w / 2, w / 2, y + h * .80, y + h, d / 2 - t - .03, d / 2 + .03, dim(col, .95), dim(col, 1.05)); n = int(w / holes)
                for i in range(n): x = -w / 2 + (i + .5) * w / n; big = i % 6 == 0; e = holes * (.42 if big else .20); s.box(x - e, x + e, y + h * .2, y + h * .8, d / 2 - t * .8, d / 2 - t * .2 + (.05 if big else 0), dim(col, .88), col, skip='td')
            else: s.box(-w / 2, w / 2, y, y + h, d / 2 - t, d / 2, dim(col, .92), dim(col, 1.04), skip='d')
        s.M = M0
    def column(s, x, z, y0, y1, r, col, seg=12, flute=True, cap='ion'):
        """有收分的柱子：柱础、柱身、柱头"""
        H = y1 - y0; c = L(col); o = lathe([(r * 1.35, 0), (r * 1.35, r * .35), (r * 1.15, r * .5), (r, r * .7), (r * .96, H * .5), (r * .84, H - r * 1.5), (r * 1.0, H - r * 1.35), (r * 1.3, H - r * .55), (r * 1.3, H)], MATS_['masonry'](), seg, (0, 0, 0), smooth_angle=.9, cap=False, wob=(lambda a, y: 1 - .06 * (math.sin(a * seg / 2) ** 2) if flute and r * .7 < y < H - r * 1.5 else 1)); tint(o, lambda p: mix(dim(c, .84), dim(c, 1.05), p.y / H)); move(o, (x, y0, z)); o.data.transform(s.M); s.extra.append(o)
        for a, b in ((0, r * .3), (H - r * .35, H)): s.box(x - r * 1.5, x + r * 1.5, y0 + a, y0 + b, z - r * 1.5, z + r * 1.5, c)
    def put(s, o): o.data.transform(s.M); s.extra.append(o); return o      # 另外做好的件（圆顶、球、钟）跟着摆进来
    def done(s, name): return join([x.done() for x in s.sh.values()] + s.extra, name)


MATS_ = {'masonry': lambda: mat('masonry', '#ffffff', .92), 'glaze': lambda: mat('glaze', '#ffffff', .1), 'paper': lambda: mat('paper', '#ffffff', .5, 0, '#ffffff', 1), 'copper': lambda: mat('masonry', '#ffffff', .92), 'curtain': lambda: mat('curtainwall', '#ffffff', .1), 'glassy': lambda: mat('glassy', '#ffffff', .05), 'iron': lambda: mat('ironwork', '#3c3a56', .45), 'brass': lambda: mat('brass', '#f0b848', .25)}
