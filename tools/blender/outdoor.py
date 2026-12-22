"""户外的东西：北方农舍和灶台、原木小屋、长城、雪橇、篝火、小拱桥、栈桥、小木船、灯塔、帆船、躺椅、冲浪板、
西瓜椰子、海星贝壳、花草、篱笆。brickface / stoneface 由网页贴照片纹理，paper / lampglass 由网页打光。
用法：python3 tools/blender/outdoor.py /tmp/outdoor.glb [--save]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _obj
from cn import Strips, tint_tiles, tile, ridge, snowm, paper, sst, mixl
TAU = math.tau; V = Vector
log = lambda: mat('log', '#ffffff', 0.85); wd = lambda: mat('wood', '#ffffff', 0.7); dk = lambda: mat('darkwood', '#4a2f22', 0.8); brick = lambda: mat('brickface', '#ffffff', 0.95); stone = lambda: mat('stoneface', '#ffffff', 0.95); iron = lambda: mat('iron', '#26262b', 0.5, 0.6)
pol = lambda a, r, y=0: V((math.cos(a) * r, y, math.sin(a) * r))
def grain(o, a, b, ax=0, f=1.0):
    """木纹：沿 ax 方向拉长的噪声"""
    A, B = lin(a), lin(b); s = [14 * f] * 3; s[ax] = 0.9 * f
    return tint(o, lambda c: mixl(A, B, 0.5 + 0.9 * noise.noise(V((c.x * s[0], c.y * s[1], c.z * s[2])))))
def flat_tint(o, k): return tint(o, lambda c: (k, k, k))


def snowcap(w, d, x, y, z, h=0.12, seed=0):
    """窗台、烟囱、栏杆顶上积的雪"""
    o = box(w, h, d, snowm(), (0, h / 2, 0), r=min(h * 0.45, w * 0.4, d * 0.4), seg=3); return move(o, (x, y, z))


def farmhouse():
    W, D, H, R = 11.0, 5.0, 3.7, 2.1; q = [box(W, H, D, brick(), (0, H / 2, 0), r=0, cuts=6), box(W + 0.3, 0.45, D + 0.3, stone(), (0, 0.2, 0), r=0.02)]; b = D / 2 + 0.65; Y = lambda t: H + R * (1 - t) ** 1.12
    for s in (-1, 1):      # 山墙、博风、墀头
        prof = [(-b * 0.8, H - 0.02)] + [(b * k / 6 * 0.8 * 1.0, Y(abs(k) / 6 * 0.8) - 0.05) for k in range(-6, 7)] + [(b * 0.8, H - 0.02)]; o = plate(prof, 0.34, brick(), 0); o.data.transform(Matrix.Translation((s * (W / 2 - 0.17), 0, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'Y')); q.append(o)
        for e in (-1, 1): q += [tube([V((s * (W / 2 + 0.06), Y(k / 6) - 0.05, e * b * k / 6)) for k in range(7)], 0.13, tile(), 6, 14, flat=0.6), box(0.36, 0.5, 0.62, stone(), (s * (W / 2 - 0.17), H - 0.35, e * (D / 2 + 0.2)), r=0.03)]
    T, S = Strips(tile()), Strips(tile())
    for sg in (1, -1):
        n = 34; S.sheet([[V((-W / 2 - 0.1 + i / 10 * (W + 0.2), Y(k / 6), sg * b * k / 6)) for i in range(11)] for k in range(7)])
        for i in range(n): x = -W / 2 + (i + 0.5) / n * W; T.tube([V((x, Y(k / 6) + 0.03, sg * b * k / 6)) for k in range(7)], 0.08, side=V((1, 0, 0)))
        q.append(box(W, 0.12, 0.1, dk(), (0, Y(1) - 0.08, sg * (b - 0.08)), r=0))
        for i in range(24): q.append(box(0.1, 0.12, 0.6, dk(), (-W / 2 + (i + 0.5) / 24 * W, Y(0.92) - 0.17, sg * (b - 0.36)), (sg * 0.55, 0, 0), r=0))
    q += [tint_tiles(T.obj()), tint_tiles(S.obj(), '#8d959a', '#c4cacd'), box(W + 0.2, 0.3, 0.26, ridge(), (0, H + R + 0.1, 0), r=0.06)]
    sn = Strips(snowm())      # 一整层厚雪，檐口处露出一溜瓦头
    for sg in (1, -1): sn.sheet([[V((-W / 2 - 0.16 + i / 60 * (W + 0.32), Y(t) + 0.06 + 0.2 * min(1, (1 - k / 16) * 6 + 0.12) + 0.05 * noise.noise(V((i * 0.2, k * 0.35, sg))), sg * b * t)) for i in range(61) for t in [k / 16 * (0.93 + 0.05 * noise.noise(V((i * 0.17, sg * 5, 0))))]] for k in range(17)])
    s0 = sn.obj(); q.append(mod(s0, 'SOLIDIFY', thickness=0.05)); q.append(tube([(-W / 2 - 0.1, H + R + 0.27, 0), (0, H + R + 0.3, 0), (W / 2 + 0.1, H + R + 0.27, 0)], lambda t: 0.19 + 0.02 * math.sin(t * 37), snowm(), 8, 40))
    R_ = random.Random(3)
    for i in range(38): x = -W / 2 + 0.2 + i * (W - 0.4) / 37; L = 0.16 + 0.4 * R_.random() ** 2; q.append(lathe([(0.026, 0), (0.018, -L * 0.5), (0, -L)], mat('ice', '#dcecfa', 0.1), 6, (x, Y(1) - 0.02, b - 0.03)))
    f = D / 2      # 门窗
    for s in (-1, 1):
        x = s * 3.5; w, h = 3.0, 1.75; y = 2.1; q += [box(w + 0.3, h + 0.3, 0.1, dk(), (x, y, f), r=0.02), box(w, h, 0.03, paper(), (x, y, f + 0.05), r=0), box(w + 0.6, 0.16, 0.42, stone(), (x, y - h / 2 - 0.2, f + 0.12), r=0.02), snowcap(w + 0.5, 0.36, x, y - h / 2 - 0.13, f + 0.14, 0.13)]
        for i in range(1, 4): q.append(box(0.07, h, 0.08, dk(), (x - w / 2 + w * i / 4, y, f + 0.08), r=0))
        q += [box(w, 0.07, 0.08, dk(), (x, y + 0.42, f + 0.08), r=0)] + [box(0.035, 0.44, 0.05, dk(), (x - w / 2 + w * (i + 0.5) / 12, y + 0.64, f + 0.07), r=0) for i in range(12)]
        for e in (-1, 1):      # 窗花：六瓣雪花纹
            c = V((x + e * w * 0.25, y - 0.22, f + 0.072)); rd = mat('redpaper', '#c21f28', 0.8)
            for i in range(6):
                a = i * TAU / 6; d = V((math.cos(a), math.sin(a), 0)); n = V((-d.y, d.x, 0)); q.append(box(0.5, 0.05, 0.01, rd, c + d * 0.27, (0, 0, a), r=0)); q.append(ball(0.055, rd, c + d * 0.54, (1, 1, 0.15), 8))
                for t in (0.22, 0.37): q += [box(0.17, 0.035, 0.01, rd, c + d * (t + 0.05) + n * g * 0.055, (0, 0, a + g * 0.8), r=0) for g in (-1, 1)]
            q.append(lathe([(0, 0.006), (0.12, 0.006), (0.12, -0.006), (0, -0.006)], rd, 16, c, (math.pi / 2, 0, 0)))
    q += [box(1.75, 2.75, 0.14, dk(), (0, 1.5, f), r=0.02)] + [grain(box(0.72, 2.45, 0.08, wd(), (s * 0.38, 1.42, f + 0.07), r=0.015), '#5a2a1c', '#8a4630', 1) for s in (-1, 1)] + [box(0.42, 0.9, 0.02, mat('redpaper'), (s * 0.38, 1.9, f + 0.12), r=0) for s in (-1, 1)] + [tube([V((s * 0.12, 1.25, f + 0.13)) + V((math.cos(i / 14 * TAU) * 0.07, math.sin(i / 14 * TAU) * 0.07, 0.02)) for i in range(14)], 0.012, mat('gild', '#d9a946', 0.35, 0.6), 5, closed=True) for s in (-1, 1)] + [box(2.2, 0.24, 0.9, stone(), (0, 0.12, f + 0.5), r=0.03), snowcap(2.1, 0.5, 0, 0.23, f + 0.68, 0.07)]
    q += [box(0.36, 2.3, 0.02, mat('redpaper'), (s * 1.16, 1.65, f + 0.02), r=0) for s in (-1, 1)] + [box(1.7, 0.36, 0.02, mat('redpaper'), (0, 3.08, f + 0.03), r=0)]
    q += [box(0.85, 2.0, 0.85, brick(), (3.2, H + R + 0.35, -0.7), r=0), box(1.02, 0.16, 1.02, stone(), (3.2, H + R + 1.35, -0.7), r=0.02), snowcap(0.98, 0.98, 3.2, H + R + 1.42, -0.7, 0.2)]
    for x, corn in ((-1.72, 1), (1.72, 0), (-5.2, 0), (5.2, 1)):      # 檐下挂的玉米、辣椒
        for i in range(24 if corn else 40):
            a = i * 2.4; y = H - 0.45 - i * (0.075 if corn else 0.045); c = V((x + math.cos(a) * 0.1, y, f + 0.2 + math.sin(a) * 0.08)); o = ball(1, mat('corn', '#eeb02a', 0.55) if corn else mat('chili', '#c81e1c', 0.35), scale=(0.055, 0.17, 0.055) if corn else (0.026, 0.13, 0.026), seg=8 if corn else 6); q.append(move(o, c, (math.sin(a) * 0.35, 0, -math.cos(a) * 0.5)))
            if corn and i % 2: q.append(move(ball(1, mat('husk', '#d8cc9a', 0.9), scale=(0.03, 0.09, 0.03), seg=5), c + V((0, 0.17, 0)), (0, 0, -math.cos(a) * 0.5)))
    return join(q, 'farmhouse')


def stove():
    q = [lathe([(0, 0), (1.12, 0), (1.12, 0.12), (1.04, 0.14), (1.0, 0.9), (0, 0.9)], brick(), 40), lathe([(0.7, 0.88), (1.1, 0.88), (1.12, 0.93), (1.12, 1.0), (1.08, 1.04), (0.8, 1.04), (0.76, 1.0)], stone(), 40), lathe([(0, 0.7), (0.55, 0.78), (0.82, 1.0), (0.92, 1.13), (0.91, 1.17), (0.88, 1.16), (0.84, 1.06), (0.54, 0.82), (0, 0.76)], iron(), 44), lathe([(0, 1.07), (0.85, 1.07)], mat('soup', '#efe6d2', 0.1), 40)]
    for s in (-1, 1): q.append(tube([(s * 0.86, 1.13, -0.16), (s * 1.02, 1.2, -0.12), (s * 1.02, 1.2, 0.12), (s * 0.86, 1.13, 0.16)], 0.028, iron(), 6, 12))
    from treats import dumpling
    do = mat('dough', '#fbf1de', 0.45); q += [move(dumpling(do, 0.95), pol(i * 2.4, math.sqrt(i / 12) * 0.62, 1.05), (0.15 * math.sin(i), i * 1.3, 0)) for i in range(12)]
    q += [box(0.62, 0.5, 0.2, iron(), (0, 0.4, 0.97), r=0.02), box(0.46, 0.34, 0.06, mat('ember', '#2a1008', 0.9, 0, '#ff5a1c', 0.8), (0, 0.38, 1.06), r=0)]
    for i in range(7): a = 2.2 + i * 0.13; o = grain(tube([(0, 0, 0), (0.35, 0.02, 0), (0.72, 0, 0)], 0.075, log(), 8, 4), '#6a4a34', '#a07a54', 0); q.append(move(o, (-1.65 + 0.03 * i, 0.08 + 0.14 * (i // 3), 0.4 + (i % 3) * 0.17 + (i // 3) * 0.06), (0, 0.06 * (i % 3 - 1), 0)))
    q.append(tube([(0.2, 1.06, 0.1), (0.6, 1.3, 0.3), (1.15, 1.75, 0.55)], lambda t: 0.022, dk(), 6, 6)); return join(q, 'stove')


def cabin(name, snow):
    """原木小屋：正面两层，圆木互搭出头，石头烟囱，前廊、台阶、吊灯"""
    W, D, H, A = 6.0, 5.2, 2.5, 5.7; q = []; r = 0.155; R = random.Random(8); n = int(H / (r * 1.8)); ca, cb = '#6e3f26', '#a5683f'; al = math.atan2(A - H, W / 2)
    def lg(p0, p1, k=1.0): o = tube([p0, V(p0).lerp(V(p1), 0.5), p1], lambda t: r * k * R.uniform(0.96, 1.03), log(), 10, 5); d = V(p1) - V(p0); return grain(o, ca, cb, 0 if abs(d.x) > abs(d.z) else 2)
    end = lambda p, ax: tint(lathe([(0, 0.004), (r * 0.5, 0.004), (r * 0.98, 0.0)], log(), 10, p, (math.pi / 2, 0, 0) if ax == 'z' else (0, 0, math.pi / 2)), lambda c: lin('#c99a68'))
    for i in range(n + 1):
        y = r + i * r * 1.8
        for z in (0, -D): q.append(lg((-W / 2 - 0.32, y, z), (W / 2 + 0.32, y, z)))
        for x in (-1, 1): q.append(lg((x * W / 2, y + r * 0.9, -D - 0.32), (x * W / 2, y + r * 0.9, 0.32))); q.append(end((x * W / 2, y + r * 0.9, 0.325), 'z'))
    i = n + 1
    while True:
        y = r + i * r * 1.8; hw = (A - y) / (A - H) * W / 2 - 0.02
        if hw < 0.25: break
        q += [lg((-hw, y, z), (hw, y, z), 1.0) for z in (0, -D)]; i += 1
    q.append(box(W - 0.2, H, D - 0.1, dk(), (0, H / 2, -D / 2), r=0)); ov = 0.85; L = math.hypot(W / 2 + ov, (W / 2 + ov) * math.tan(al)); f = 0.17
    for s in (-1, 1):      # 屋面：木瓦一排排
        m = Matrix.Translation((0, A + 0.18, 0)) @ Matrix.Rotation(-s * al, 4, 'Z')
        b = box(L, 0.1, D + 2.0, dk(), (s * L / 2, 0, -D / 2 + 0.25), r=0); b.data.transform(m); q.append(b); sh = []
        if not snow:
            for k in range(13):
                for j in range(20): c = (k + 0.5) / 13 * L; w = (D + 2.0) / 20; o = box(L / 13 * 1.35, 0.045, w * 0.95, wd(), (0, 0, 0), (0, 0, -s * 0.07 * -1), r=0); v = R.uniform(0.6, 1.1); tint(o, lambda c, v=v: tuple(a * v for a in lin('#7a5240'))); o.data.transform(m @ Matrix.Translation((s * c, 0.09, -D / 2 + 0.25 - (D + 2.0) / 2 + (j + 0.5) * w))); sh.append(o)
            q += sh
        else:
            bm = bmesh.new(); NU, NV = 26, 34; top = [[bm.verts.new((s * (u / NU) * (L + 0.1 + 0.07 * noise.noise(V((v * 0.3, s * 3, 0)))), 0.05 + (0.36 + 0.07 * noise.noise(V((u * 0.25, v * 0.22, s)))) * min(1, (1 - abs(v / NV * 2 - 1)) * 9 + 0.0) ** 0.45 * min(1, (1 - u / NU) * 9) ** 0.45, -D / 2 + 0.25 + (v / NV - 0.5) * (D + 2.12))) for v in range(NV + 1)] for u in range(NU + 1)]
            for A_, B_ in zip(top, top[1:]):
                for v in range(NV): bm.faces.new((A_[v], A_[v + 1], B_[v + 1], B_[v]))
            o = _obj(bm, snowm()); o.data.transform(m); q.append(mod(o, 'SOLIDIFY', thickness=0.03))
        for z in (1.24, -D - 0.74): o = grain(box(L + 0.35, 0.3, 0.1, wd(), (s * (L / 2 - 0.05), 0, z), r=0.02), '#4a2a1a', '#6e4530'); o.data.transform(m); q.append(o)
    if snow: q.append(tube([(0, A + 0.46, -D - 0.75), (0, A + 0.5, -D / 2), (0, A + 0.46, 1.25)], 0.17, snowm(), 9, 16, flat=1.2))
    else: q.append(grain(tube([(0, A + 0.26, -D - 0.78), (0, A + 0.27, -D / 2), (0, A + 0.26, 1.28)], 0.13, log(), 8, 4), '#4a2a1a', '#6e4530', 2))
    for x in (-1.85, 1.85):      # 窗：窗板、窗台、花箱
        y = 1.5; q += [box(1.16, 1.24, 0.12, dk(), (x, y, 0.16), r=0.02), box(0.98, 1.06, 0.03, paper(), (x, y, 0.225), r=0), box(0.05, 1.06, 0.05, dk(), (x, y, 0.25), r=0), box(0.98, 0.05, 0.05, dk(), (x, y + 0.1, 0.25), r=0)]
        for s in (-1, 1): o = grain(box(0.42, 1.24, 0.07, wd(), (x + s * 0.8, y, 0.2), r=0.015), '#2f5648', '#4a7a66', 1); q.append(o); q += [grain(box(0.34, 0.06, 0.03, wd(), (x + s * 0.8, y + e, 0.245), r=0), '#2f5648', '#3f6a58') for e in (-0.4, 0.4)]
        q.append(grain(box(1.3, 0.24, 0.28, wd(), (x, y - 0.78, 0.3), r=0.02), '#6e4530', '#8a5a3c'))
        for k in range(14): p = V((x - 0.58 + k * 0.09, y - 0.62 + R.random() * 0.06, 0.3 + R.uniform(-0.08, 0.1))); q.append(ball(0.085, mat('fir', '#2f5a3c', 0.9), p, seg=6)); k % 3 == 0 and q.append(ball(0.04, mat('berry', '#c8242a', 0.4), p + V((0, 0.07, 0.05)), seg=6))
        if snow: q.append(snowcap(1.24, 0.3, x, y + 0.6, 0.2, 0.1))
    q += [lathe([(0.0, 0.0), (0.46, 0.0)], paper(), 28, (0, 3.75, 0.225), (math.pi / 2, 0, 0)), tube([V((0, 3.75, 0.24)) + V((math.cos(i / 28 * TAU), math.sin(i / 28 * TAU), 0)) * 0.49 for i in range(28)], 0.06, dk(), 7, closed=True), box(0.92, 0.05, 0.05, dk(), (0, 3.75, 0.25), r=0), box(0.05, 0.92, 0.05, dk(), (0, 3.75, 0.25), r=0)]
    q += [box(1.24, 2.2, 0.14, dk(), (0, 1.1, 0.16), r=0.02)] + [grain(box(0.19, 2.02, 0.05, wd(), (-0.4 + i * 0.2, 1.03, 0.24), r=0.01), '#7a2a20', '#a03c2c', 1) for i in range(5)] + [ball(0.045, mat('gild', '#d9a946', 0.35, 0.6), (0.36, 1.0, 0.31), seg=8), box(0.3, 0.3, 0.02, paper(), (0, 1.62, 0.268), r=0)]
    for i in range(26): a = i / 26 * TAU; q.append(ball(0.075, mat('fir', '#2f5a3c', 0.9), (math.cos(a) * 0.25, 1.62 + math.sin(a) * 0.25, 0.31), seg=6)); i % 5 == 0 and q.append(ball(0.036, mat('berry', '#c8242a', 0.4), (math.cos(a) * 0.25, 1.62 + math.sin(a) * 0.25, 0.38), seg=6))
    q += [grain(box(1.9, 0.14, 0.8, wd(), (0, 0.07, 0.75), r=0.02), '#6e4a34', '#9a7150'), grain(box(1.6, 0.14, 0.5, wd(), (0, 0.2, 0.55), r=0.02), '#6e4a34', '#9a7150')]
    for x in (-0.95, 0.95): q += [tube([(x, 2.3, 0.2), (x, 2.36, 0.42), (x, 2.24, 0.45)], 0.016, iron(), 5, 6), box(0.19, 0.24, 0.19, mat('lampglass', '#fff0c8', 0.4, 0, '#ffc060', 1.2), (x, 2.02, 0.45), r=0.02), lathe([(0.17, 0), (0.05, 0.12), (0, 0.14)], iron(), 4, (x, 2.13, 0.45), (0, math.pi / 4, 0)), box(0.22, 0.03, 0.22, iron(), (x, 1.89, 0.45), r=0)]
    ch = [box(1.0, 5.6, 0.95, stone(), (1.75, 2.9, -3.4), r=0), box(1.16, 0.18, 1.1, stone(), (1.75, 5.72, -3.4), r=0.03)] + ([snowcap(1.12, 1.06, 1.75, 5.8, -3.4, 0.24)] if snow else [box(0.4, 0.3, 0.4, mat('clay', '#a85a3c', 0.9), (1.75, 5.95, -3.4), r=0.03)]); q += ch
    return join(q, name)


def wall():
    """长城：一段 2 米长的墙（沿 x），一座敌楼。城砖一层层，垛口、箭窗、铺房"""
    st, top, dkk = mat('citybrick', '#ffffff', 0.95), mat('wallcap', '#c8bca4', 0.95), mat('void', '#2a2220', 0.95); A, B = lin('#c4b49a'), lin('#f4e8d0')
    lay = lambda o: tint(o, lambda c: mixl(A, B, 0.5 + 0.7 * noise.noise(c * 1.3))); q = [lay(box(2.06, 6.0, 1.8, st, (0, -1.4, 0), r=0, cuts=3)), box(2.06, 0.12, 1.96, top, (0, 1.58, 0), r=0), box(2.06, 0.1, 1.5, mat('walk', '#a89a86', 0.95), (0, 1.64, 0), r=0)]
    for s in (-1, 1):
        q += [lay(box(2.06, 0.5, 0.24, st, (0, 1.88, s * 0.84), r=0))] + [lay(box(0.62, 0.5, 0.24, st, (x, 2.36, s * 0.84), r=0)) for x in (-0.5, 0.5)] + [box(0.7, 0.07, 0.32, top, (x, 2.64, s * 0.84), r=0.01, seg=1) for x in (-0.5, 0.5)] + [box(0.16, 0.2, 0.26, dkk, (x, 1.9, s * 0.845), r=0) for x in (-0.5, 0.5)]
    seg = join(q, 'wallseg'); q = []; o = box(4.2, 9.0, 4.0, st, (0, 0.8, 0), r=0, cuts=4)
    for v in o.data.vertices: k = 1 + 0.035 * (5.3 - v.co.y) / 3; v.co.x *= k; v.co.z *= k
    q += [lay(o), box(4.5, 0.18, 4.3, top, (0, 5.35, 0), r=0.02), box(4.42, 0.12, 4.22, top, (0, 2.0, 0), r=0)]
    for s in (-1, 1):
        for x in (-1.2, 0, 1.2):      # 券窗
            for ax in (0, 1): a = [(-0.27, 0), (0.27, 0), (0.27, 0.6)] + [(0.27 * math.cos(k / 6 * math.pi), 0.6 + 0.27 * math.sin(k / 6 * math.pi)) for k in range(1, 6)] + [(-0.27, 0.6)]; o = plate(a, 0.06, dkk, 0); fr = tube([(p[0] * 1.12, p[1] * 1.06, 0) for p in a[1:]], 0.045, top, 4, 16); [move(e, (x, 3.2, 2.03)) for e in (o, fr)]; [e.data.transform(Matrix.Scale(1, 4) @ Matrix.Rotation((0 if s > 0 else math.pi) + ax * math.pi / 2, 4, 'Y')) for e in (o, fr)]; q += [o, fr]
        for i in range(5):
            for ax in (0, 1): o = lay(box(0.52, 0.6, 0.26, st, (-1.72 + i * 0.86, 5.98, s * 1.9), r=0)); c = box(0.6, 0.08, 0.34, top, (-1.72 + i * 0.86, 6.31, s * 1.9), r=0.01, seg=1); [e.data.transform(Matrix.Rotation(ax * math.pi / 2, 4, 'Y')) for e in (o, c)]; q += [o, c]
        for ax in (0, 1): o = lay(box(4.06, 0.3, 0.26, st, (0, 5.56, s * 1.9), r=0)); o.data.transform(Matrix.Rotation(ax * math.pi / 2, 4, 'Y')); q.append(o)
    rd = mat('lacquer', '#96281e', 0.5); q += [box(2.5, 1.5, 2.1, rd, (0, 6.2, 0), r=0)] + [cyl(0.09, 0.09, 1.5, mat('lacq2', '#7a1f17', 0.5), 8, (x, 6.2, s * 1.1)) for x in (-1.2, -0.42, 0.42, 1.2) for s in (-1, 1)] + [box(0.6, 1.0, 0.04, paper(), (x, 6.2, s * 1.08), r=0) for x in (-0.8, 0, 0.8) for s in (-1, 1)]
    T, S = Strips(tile()), Strips(tile()); b, h = 1.75, 1.15; Y = lambda t: 6.95 + h * (1 - t) ** 1.25
    for sg in (1, -1):
        S.sheet([[V((-1.6 + 3.2 * i / 8, Y(k / 5) + 0.16 * abs(i / 4 - 1) ** 4 * (k / 5) ** 2, sg * b * k / 5)) for i in range(9)] for k in range(6)])
        for i in range(12): x = -1.55 + 3.1 * i / 11; T.tube([V((x, Y(k / 5) + 0.03 + 0.16 * abs(x / 1.6) ** 4 * (k / 5) ** 2, sg * b * k / 5)) for k in range(6)], 0.08, side=V((1, 0, 0)), seg=3)
    q += [tint_tiles(T.obj()), tint_tiles(S.obj(), '#8d959a', '#c4cacd'), box(3.3, 0.24, 0.2, ridge(), (0, 6.95 + h + 0.1, 0), r=0.04)]
    for s in (-1, 1): a = plate([(-b * 0.92, 6.95)] + [(b * 0.92 * k / 5, Y(abs(k) / 5 * 0.92) - 0.04) for k in range(-5, 6)] + [(b * 0.92, 6.95)], 0.1, rd, 0); a.data.transform(Matrix.Translation((s * 1.35, 0, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'Y')); q += [a, tube([(s * 1.55, 6.95 + h + 0.2, 0), (s * 1.75, 6.95 + h + 0.35, 0), (s * 1.72, 6.95 + h + 0.62, 0)], lambda t: 0.1 - 0.06 * t, ridge(), 6, 6)]
    return [seg, join(q, 'tower')]


def winter_bits():
    R = random.Random(4); out = []; rd = mat('sledred', '#b4232c', 0.35); q = []
    for s in (-1, 1): q += [tube([(-1.35, 0.06, s * 0.42), (0.7, 0.06, s * 0.42), (1.35, 0.26, s * 0.4), (1.5, 0.72, s * 0.3), (1.22, 0.95, s * 0.2), (1.0, 0.8, s * 0.16)], 0.042, rd, 8, 34)] + [tube([(x, 0.08, s * 0.42), (x + 0.02, 0.28, s * 0.38), (x, 0.46, s * 0.33)], 0.032, rd, 7, 6) for x in (-1.0, -0.1, 0.75)]
    q += [tube([(1.36, 0.92, -0.24), (1.4, 0.93, 0), (1.36, 0.92, 0.24)], 0.04, rd, 7, 8)] + [box(0.09, 0.05, 0.86, dk(), (x, 0.48, 0), r=0.01) for x in (-1.0, -0.1, 0.75)] + [grain(box(2.35 - 0.2 * abs(i - 2) * (abs(i - 2) == 2), 0.05, 0.155, wd(), (-0.12, 0.535, (i - 2) * 0.175), r=0.02), '#9a6a40', '#d8a870') for i in range(5)]
    q += [box(0.95, 0.12, 0.7, mat('cloth', '#c84038', 0.95), (-0.65, 0.62, 0), r=0.05, seg=3), box(0.12, 0.125, 0.71, mat('white', '#f4ead8', 0.9), (-0.45, 0.622, 0), r=0.05), box(0.12, 0.125, 0.71, mat('white'), (-0.85, 0.622, 0), r=0.05), tube([(1.38, 0.9, 0), (1.8, 0.5, 0.2), (2.0, 0.1, 0.5), (1.7, 0.04, 0.7)], 0.018, mat('rope', '#d8c090', 0.9), 5, 20)]; out.append(join(q, 'sled')); q = []
    for i in range(12): a = i / 12 * TAU; o = ball(1, stone(), seg=12); rough(o, 0.22, 1.1, i); q.append(move(o, pol(a, 0.92, 0.12), (0, a * 3, 0), (0.27, 0.2 + 0.05 * R.random(), 0.23)))
    for i in range(7):
        a = i * TAU / 7; o = tube([pol(a, 0.62, 0.06), pol(a, 0.34, 0.5), pol(a + 0.2, 0.05, 0.98)], lambda t: 0.1 - 0.025 * t, log(), 9, 8); rough(o, 0.02, 6, i); tint(o, lambda c: mixl(lin('#1c1210'), lin('#6a4a34'), max(0, 1.2 * math.hypot(c.x, c.z) / 0.5 - 0.35))); q.append(o)
    for i in range(16): p = pol(R.random() * 6.3, R.random() * 0.45, 0.08); q.append(ball(0.07 + 0.05 * R.random(), mat('ember', '#2a1008', 0.9, 0, '#ff5a1c', 0.8), p, (1, 0.7, 1), 6))
    out.append(join(q, 'campfire')); o = tube([(-1.2, 0.27, 0), (0, 0.29, 0), (1.2, 0.27, 0)], 0.27, log(), 18, 14); rough(o, 0.02, 4); tint(o, lambda c: mixl(lin('#4a3424'), lin('#8a6a4a'), 0.5 + 1.2 * noise.noise(V((c.x * 1.2, c.y * 14, c.z * 14))))); q = [o]
    for s in (-1, 1): q.append(tint(lathe([(0, 0.02), (0.08, 0.02), (0.16, 0.018), (0.255, 0.0)], log(), 20, (s * 1.2, 0.27, 0), (0, 0, -s * math.pi / 2)), lambda c: mixl(lin('#e0b884'), lin('#a87648'), abs(math.sin(math.hypot(c.y - 0.27, c.z) * 40)))))
    out.append(join(q, 'logseat')); q = []      # 篱笆一格（长 1.5，沿 z）
    for z in (0, 0.5, 1.0): h = 1.35 + 0.06 * math.sin(z * 9); q += [grain(box(0.13, h, 0.13, wd(), (0, h / 2, z), r=0.02, seg=1), '#4f3a2c', '#86684e', 1), snowcap(0.19, 0.19, 0, h - 0.02, z, 0.11)]
    for y in (0.5, 1.02): q += [grain(box(0.055, 0.12, 1.52, wd(), (0.08, y, 0.5), (0.02, 0, 0), r=0.01, seg=1), '#5a4434', '#8f7258', 2), snowcap(0.07, 1.4, 0.08, y + 0.05, 0.5, 0.05)]
    out.append(join(q, 'fence')); return out


def water_bits():
    out = []; q = []; Y = lambda x: 1.15 * math.cos(x / 4.4 * math.pi / 2); rd = mat('bridgered', '#b23a32', 0.45)
    for i in range(34): x = (i / 33 - 0.5) * 8.2; q.append(grain(box(0.225, 0.08, 2.0, wd(), (x, Y(x), 0), (0, 0, -math.atan(1.15 * math.pi / 8.8 * math.sin(x / 4.4 * math.pi / 2))), r=0.012, seg=1), '#7a4e34', '#b88458', 2))
    for s in (-1, 1):
        P = [V((x, Y(x), s * 0.98)) for x in [-4.15 + 8.3 * k / 16 for k in range(17)]]; q += [tube([p + V((0, -0.16, -s * 0.12)) for p in P], 0.15, rd, 6, 36, flat=0.5), tube([p + V((0, 0.92, 0)) for p in P], 0.062, rd, 9, 40), tube([p + V((0, 0.5, 0)) for p in P], 0.035, rd, 6, 36)]
        for k in range(0, 17, 2): p = P[k]; q += [box(0.13, 1.12, 0.13, rd, p + V((0, 0.5, 0)), r=0.02), lathe([(0.085, 0), (0.1, 0.03), (0.055, 0.07), (0.085, 0.14), (0.0, 0.22)], mat('gild', '#d9a946', 0.35, 0.6), 12, p + V((0, 1.05, 0)))]
        for k in range(1, 17, 2): q.append(tube([P[k] + V((0, 0.05, 0)), P[k] + V((0, 0.5, 0))], 0.028, rd, 5, 2))
    out.append(join(q, 'footbridge')); q = [grain(box(0.27, 0.07, 2.1, wd(), (x, 0.02 * math.sin(x * 9), 0.03 * math.sin(x * 5)), (0, 0.01 * math.sin(x * 7), 0), r=0.015, seg=1), '#6a5442', '#a88a6a', 2) for x in [-3 + i * 0.3 for i in range(21)]]
    for s in (-1, 1): q.append(box(6.2, 0.14, 0.12, dk(), (0, -0.1, s * 0.85), r=0)); q += [grain(cyl(0.1, 0.11, 2.2, log(), 9, (x, -0.55, s * 1.0)), '#5a4636', '#8a7058', 1) for x in (-2.7, -0.9, 0.9, 2.7)] + [tube([(x, 0.34, s), (x + 0.9, 0.12, s), (x + 1.8, 0.34, s)], 0.028, mat('rope', '#d8c090', 0.9), 5, 12) for x in (-2.7, -0.9, 0.9)]
    out.append(join(q, 'jetty')); N, M = 26, 10; q = []      # 小木船
    sec = lambda t, a, k: V((t * 1.9, 0.42 * abs(a) ** 2.4 + 0.14 * t * t + (0.05 if k < 1 else 0), (0.62 * (1 - abs(t) ** 2.4) + 0.03) * k * math.copysign(abs(a) ** 0.75, a)))
    for k in (1, 0.92):
        bm = bmesh.new(); g = [[bm.verts.new(sec(i / N * 2 - 1, j / M * 2 - 1, k)) for j in range(M + 1)] for i in range(N + 1)]
        for A, B in zip(g, g[1:]):
            for j in range(M): f = (A[j], A[j + 1], B[j + 1], B[j]); bm.faces.new(f if k < 1 else f[::-1])
        q.append(grain(_obj(bm, wd()), *(('#7a4a34', '#a86c4a') if k == 1 else ('#8a6448', '#c09468'))))
    q += [tube([sec(i / 18 * 2 - 1, s, 1) + V((0, 0.02, 0)) for i in range(19)], 0.035, dk(), 6, 34) for s in (-1, 1)] + [grain(box(0.28, 0.04, 1.0, wd(), (x, 0.34, 0), r=0.01), '#8a6448', '#c09468', 2) for x in (-0.7, 0.45)] + [grain(tube([(-0.9, 0.46, s * 0.75), (0.7, 0.42, s * 0.3)], 0.025, wd(), 6, 3), '#8a6448', '#c09468') for s in (-1, 1)]; out.append(join(q, 'rowboat')); return out


def sea():
    out = []; wh, rd, gl = mat('white2', '#f6f1e6', 0.55), mat('lightred', '#c8322c', 0.45), mat('lampglass', '#fff0c8', 0.4, 0, '#ffc060', 1.2); q = []; rr = lambda y: 1.55 - 0.72 * (y / 10.5) ** 0.85
    for i in range(6): q.append(lathe([(rr(y), y) for y in [i * 1.75 + k * 1.75 / 4 for k in range(5)]], rd if i % 2 else wh, 40))
    q += [lathe([(0, -1.2), (2.3, -1.2), (2.2, -0.1), (2.0, 0.05), (1.6, 0.05)], stone(), 32), lathe([(0.8, 10.4), (1.25, 10.5), (1.28, 10.62), (0.7, 10.64)], iron(), 32), lathe([(0.6, 10.6), (0.62, 10.62), (0.62, 11.75), (0, 11.75)], gl, 24), lathe([(0.86, 11.72), (0.88, 11.8), (0.6, 12.15), (0.2, 12.42), (0.09, 12.5), (0.12, 12.62), (0, 12.75)], rd, 28), tube([(0, 12.7, 0), (0, 13.5, 0)], 0.022, iron(), 4, 2)]
    for i in range(8): a = i * TAU / 8; q += [tube([pol(a, 0.65, 10.6), pol(a, 0.65, 11.75)], 0.03, iron(), 5, 2)]
    for i in range(16): a = i * TAU / 16; q.append(tube([pol(a, 1.2, 10.6), pol(a, 1.2, 11.1)], 0.02, iron(), 4, 2))
    q += [tube([pol(i / 32 * TAU, 1.2, y) for i in range(32)], 0.024, iron(), 5, closed=True) for y in (10.86, 11.1)]
    for i, y in enumerate((2.3, 4.6, 7.0)): a = math.pi / 2 + (i - 1) * 0.35; o = box(0.34, 0.56, 0.12, dk(), (0, 0, 0), r=0.02); g2 = box(0.24, 0.44, 0.13, gl, (0, 0, 0.01), r=0); [e.data.transform(Matrix.Translation(pol(a, rr(y) + 0.01, y)) @ Matrix.Rotation(math.pi / 2 - a, 4, 'Y')) for e in (o, g2)]; q += [o, g2]
    q += [box(0.7, 1.3, 0.2, dk(), (0, 0.7, 1.53), r=0.03)]      # 守塔人的小屋
    q += [box(2.6, 1.7, 2.0, wh, (2.7, 0.75, 0), r=0.02)]
    for s in (-1, 1): q.append(box(3.0, 0.1, 1.45, rd, (2.7, 1.98, s * 0.58), (s * 0.62, 0, 0), r=0.01))
    for s in (-1, 1): q.append(plate([(-1.0, 1.55), (1.0, 1.55), (0, 2.3)], 0.06, wh, 0, pos=(2.7 + s * 1.27, 0, 0), rot=(0, math.pi / 2, 0)))
    q += [box(0.5, 0.6, 0.06, gl, (x, 0.9, 1.0), r=0) for x in (2.1, 3.3)]; out.append(join(q, 'lighthouse')); q = []      # 帆船
    N, M = 26, 10; sec = lambda t, a: V((t * 2.7 + 0.12, 0.75 * abs(a) ** 1.8 - 0.25 + 0.2 * max(0, t) ** 2, (0.85 * (1 - max(0, t) ** 2.2) * (1 - 0.35 * max(0, -t) ** 3)) * math.copysign(abs(a) ** 0.8, a) + 1e-3 * a)); bm = bmesh.new(); g = [[bm.verts.new(sec(i / N * 2 - 1, j / M * 2 - 1)) for j in range(M + 1)] for i in range(N + 1)]
    for A, B in zip(g, g[1:]):
        for j in range(M): bm.faces.new((A[j + 1], A[j], B[j], B[j + 1]))
    bm.faces.new(g[0]); hl = _obj(bm, mat('hull', '#ffffff', 0.3)); tint(hl, lambda c: lin('#24507a') if c.y < 0.1 else lin('#f4efe4') if c.y < 0.34 else lin('#8a5230')); bm = bmesh.new(); g = [[bm.verts.new(sec(i / N * 2 - 1, s) - V((0, 0.05, 0))) for s in (-1, 1)] for i in range(N + 1)]; [bm.faces.new((A[0], A[1], B[1], B[0])) for A, B in zip(g, g[1:])]; q += [hl, grain(_obj(bm, wd()), '#a87a50', '#d8b080'), box(1.3, 0.42, 0.9, mat('white2'), (0.3, 0.68, 0), r=0.1, seg=3), box(1.0, 0.16, 0.92, mat('void', '#2a3a4a', 0.2), (0.35, 0.72, 0), r=0.02), tube([(0.35, 0.5, 0), (0.33, 6.9, 0)], 0.05, dk(), 8, 3), tube([(0.32, 1.35, 0), (-2.3, 1.3, 0.35)], 0.04, dk(), 7, 3), tube([(2.85, 0.72, 0), (0.34, 6.4, 0)], 0.012, iron(), 3, 2), tube([(-2.55, 0.5, 0), (0.33, 6.85, 0)], 0.012, iron(), 3, 2)]
    def sail(a, b, c, bulge, col):      # 迎风鼓起的帆：a 桅底 b 帆角 c 桅顶
        bm = bmesh.new(); n = 14; a, b, c = V(a), V(b), V(c); g = []
        for i in range(n + 1): t = i / n; L, R_ = a.lerp(c, t), b.lerp(c, t) + V((-0.22 * math.sin(math.pi * t) * (1 if b.x < 0 else -0.6), 0, 0)); g.append([bm.verts.new(L.lerp(R_, u / 8) + V((0, 0, bulge * math.sin(math.pi * u / 8) * (1 - t) ** 0.6))) for u in range(9)])
        for A, B in zip(g, g[1:]):
            for u in range(8): bm.faces.new((A[u], A[u + 1], B[u + 1], B[u]))
        o = mod(_obj(bm, mat('sail', '#ffffff', 0.85)), 'SOLIDIFY', thickness=0.012); y0, y1 = a.y, c.y; return tint(o, lambda p: lin(col[1]) if col[1] and 0.16 < (p.y - y0) / (y1 - y0) < 0.27 else tuple(k * (0.82 if abs(((p.y - y0) * 1.4) % 1) < 0.08 else 1) for k in lin(col[0])))
    q += [sail((0.28, 1.5, 0), (-2.25, 1.45, 0.35), (0.28, 6.8, 0), 0.4, ('#fbf5e8', '#d8553c')), sail((0.55, 1.2, 0.25), (2.75, 0.85, 0.0), (0.42, 5.9, 0), 0.35, ('#fbf5e8', None)), plate([(0, 0), (-0.55, 0.12), (0, 0.26)], 0.01, rd, 0, pos=(0.33, 6.9, 0))]; out.append(join(q, 'sailboat')); return out


def beach():
    out = []; q = []; r1, r2 = '#a8743f', '#dcab70'; bar = lambda a, b, t=0.05: grain(tube([a, V(a).lerp(V(b), 0.5), b], t, wd(), 8, 3), r1, r2, 2)      # 躺椅
    for s in (-1, 1): q += [bar((s * 0.64, 0.02, 1.25), (s * 0.64, 2.05, -1.2)), bar((s * 0.56, 0.02, -1.05), (s * 0.56, 0.92, 1.3)), bar((s * 0.6, 0.62, 0.52), (s * 0.6, 0.95, -0.25), 0.035), ball(0.05, mat('gild', '#d9a946', 0.35, 0.6), (s * 0.7, 0.62, 0.53), seg=8), grain(box(0.11, 0.05, 1.0, wd(), (s * 0.66, 1.05, 0.28), (0.05, 0, 0), r=0.02), r1, r2, 2)]
    q += [bar((-0.68, 2.02, -1.17), (0.68, 2.02, -1.17)), bar((-0.62, 0.9, 1.27), (0.62, 0.9, 1.27)), bar((-0.62, 0.06, -1.0), (0.62, 0.06, -1.0), 0.035), bar((-0.62, 0.12, 1.15), (0.62, 0.12, 1.15), 0.035)]
    P = spline([(0, 0.92, 1.27), (0, 0.55, 0.72), (0, 0.45, 0.2), (0, 0.78, -0.32), (0, 1.45, -0.82), (0, 2.03, -1.17)], 40); bm = bmesh.new(); g = [[bm.verts.new((x * 0.56, p.y - 0.07 * (1 - x * x) * math.sin(math.pi * i / 39), p.z)) for x in [k / 14 - 1 for k in range(29)]] for i, p in enumerate(P)]
    for A, B in zip(g, g[1:]):
        for k in range(28): bm.faces.new((A[k], A[k + 1], B[k + 1], B[k]))
    o = mod(_obj(bm, mat('canvas', '#ffffff', 0.9)), 'SOLIDIFY', thickness=0.018); a, b = lin('#c9c0ac'), lin('#23707f'); tint(o, lambda c: b if math.floor((c.x + 0.56) / 1.12 * 7 + 1e-4) % 2 == 0 else a); q.append(o); pl = box(0.86, 0.34, 0.2, mat('cloth2', '#f0b860', 0.95), r=0.09, seg=4); q.append(move(pl, (0, 1.72, -0.86), (-0.6, 0, 0))); out.append(join(q, 'deckchair'))
    bm = bmesh.new(); N, M = 36, 14; g = []      # 冲浪板
    for i in range(N + 1):
        t = i / N; w = 0.44 * math.sin(math.pi * min(1, 0.03 + 0.96 * t)) ** 0.5 * (1 - 0.2 * (t - 0.42) ** 2 * 4) * (0.99 if t < 0.97 else 0.7); g.append([bm.verts.new((math.cos(a) * w, t * 3.4, math.sin(a) * 0.055 * (w / 0.44) ** 0.5 + 0.22 * (t - 0.4) ** 2 * (1 if t > 0.4 else 0.35))) for a in [k / M * TAU for k in range(M)]])
    for A, B in zip(g, g[1:]):
        for k in range(M): bm.faces.new((A[k], A[(k + 1) % M], B[(k + 1) % M], B[k]))
    bm.faces.new(g[0]); bm.faces.new(g[-1]); o = _obj(bm, mat('board', '#ffffff', 0.18)); W, K = lin('#ffffff'), lin('#fff2dc'); tint(o, lambda c: W); z = lambda y: 0.057 + 0.22 * (y / 3.4 - 0.4) ** 2 * (1 if y > 1.36 else 0.35); q = [o, tube([(0, y, z(y) - 0.004) for y in (0.12, 0.9, 1.7, 2.5, 3.28)], 0.018, mat('white2', '#f6f1e6', 0.55), 5, 30)]
    for i in range(5):      # 一朵扶桑花
        a = i * TAU / 5 + 0.3; q.append(move(ball(1, mat('white2'), scale=(0.115, 0.07, 0.008), seg=12), (math.cos(a) * 0.12, 2.35 + math.sin(a) * 0.12, z(2.35)), (0, 0, a)))
    q += [ball(0.035, mat('gild', '#d9a946', 0.35, 0.6), (0, 2.35, z(2.35) + 0.01), (1, 1, 0.5), 8), box(0.86, 0.09, 0.012, mat('white2'), (0, 0.95, z(0.95) + 0.0), r=0), box(0.88, 0.04, 0.012, mat('white2'), (0, 1.08, z(1.08)), r=0), plate([(0, 0), (0.22, 0.02), (0.1, 0.3)], 0.02, mat('iron'), 0.004, 1, pos=(0, 0.2, -0.08), rot=(0, math.pi / 2, 0))]; out.append(join(q, 'surfboard'))
    q = [lathe([(0, 0), (0.3, 0), (0.46, 0.05), (0.5, 0.07), (0.49, 0.08), (0.42, 0.055), (0, 0.03)], mat('ceramic', '#ffffff', 0.22), 40)]; rn, wt, fl, sd = mat('rind', '#ffffff', 0.4), mat('rindw', '#e8f0c8', 0.5), mat('melon', '#e23a44', 0.3), mat('seed', '#1a1210', 0.4)
    def wedge(R_, m, th, y0=0.0): a = [(math.cos(k / 14 * math.pi) * R_, -math.sin(k / 14 * math.pi) * R_) for k in range(15)]; return plate(a, th, m, 0.006, 1)
    for i in range(5):
        l = [tint(wedge(0.3, rn, 0.1), lambda c: lin('#1f5a2a') if math.sin(math.atan2(c.y, c.x) * 15) > 0 else lin('#5a9a48')), wedge(0.282, wt, 0.104), wedge(0.262, fl, 0.108)] + [ball(0.014, sd, (math.cos(a) * r, -math.sin(a) * r, s * 0.054), (0.7, 1.2, 0.4), 6) for s in (-1, 1) for r, n in ((0.2, 6), (0.12, 3)) for a in [math.pi * (k + 0.5) / n for k in range(n)]]
        [move(o, (0, 0.33, -0.24 + i * 0.12), (-0.32, 0.12 * (i - 2), 0.1 * math.sin(i * 2))) for o in l]; q += l
    out.append(join(q, 'melon')); o = ball(0.26, mat('coco', '#ffffff', 0.6), (0, 0.25, 0), (1, 1.05, 1), 24); grain(o, '#5a8a34', '#9ab85a', 1, 0.6)
    for v in o.data.vertices: v.co.y = min(v.co.y, 0.47)
    q = [o, lathe([(0, 0.475), (0.13, 0.475), (0.142, 0.468)], mat('white2'), 20), lathe([(0, 0.482), (0.085, 0.482)], mat('milk', '#eef4ee', 0.1), 16), tube([(0.02, 0.46, 0), (0.05, 0.75, 0), (0.09, 0.86, 0), (0.2, 0.9, 0)], 0.016, mat('straw', '#e8504a', 0.4), 7, 12), lathe([(0.0, 0.0), (0.17, -0.05)], mat('paperfan', '#f0b040', 0.7), 10, (-0.12, 0.82, 0.03), (0, 0, 0.3), 0.1), tube([(-0.04, 0.48, 0.02), (-0.12, 0.83, 0.03)], 0.006, wd(), 4, 2)]; out.append(join(q, 'coconut'))
    o = None; bm = bmesh.new(); c = bm.verts.new((0, 0.05, 0)); ring = []      # 海星
    for i in range(60): a = i / 60 * TAU; k = abs(((a / TAU * 5) % 1) - 0.5) * 2; r = 0.075 + 0.16 * k ** 2.2; ring.append((a, r, k))
    rows = [[bm.verts.new(pol(a, r * t, 0.05 * (1 - t ** 2) ** 0.6 * (0.6 + 0.4 * (1 - t)))) for a, r, k in ring] for t in (0.35, 0.7, 0.92, 1.0)]
    for i in range(60): bm.faces.new((c, rows[0][i], rows[0][(i + 1) % 60]))
    for A, B in zip(rows, rows[1:]):
        for i in range(60): bm.faces.new((A[i], B[i], B[(i + 1) % 60], A[(i + 1) % 60]))
    o = _obj(bm, mat('starf', '#ffffff', 0.8)); tint(o, lambda c: mixl(lin('#e8823c'), lin('#ffd09a'), 0.25 + (0.7 if noise.noise(c * 70) > 0.15 else 0))); o.name = 'starfish'; out.append(join([o], 'starfish'))
    bm = bmesh.new(); g = []      # 扇贝
    for i in range(33): a = (i / 32 - 0.5) * 2.5; k = 1 + 0.06 * math.cos(i * math.pi / 2); g.append([bm.verts.new((math.sin(a) * 0.17 * t * (1 + 0.03 * math.cos(i * math.pi / 2) * t), 0.012 + 0.07 * math.sin(math.pi * min(1, t * 0.9)) * math.cos(a * 0.62) + 0.008 * math.cos(i * math.pi / 2) * t, 0.08 - math.cos(a) * 0.17 * t)) for t in [0.04 + 0.96 * j / 7 for j in range(8)]])
    for A, B in zip(g, g[1:]):
        for j in range(7): bm.faces.new((A[j], A[j + 1], B[j + 1], B[j]))
    o = mod(_obj(bm, mat('shell', '#ffffff', 0.45)), 'SOLIDIFY', thickness=0.006); tint(o, lambda c: mixl(lin('#fff4ea'), lin('#eaa48c'), 0.5 + 0.5 * math.sin((c - V((0, 0, 0.08))).length * 95))); out.append(join([o], 'scallop')); return out


def petals(m, items):
    """一圈花瓣：每瓣两折四个三角。items=[(中心, 朝向角, 上翘角, 长, 宽, 明暗)]"""
    bm = bmesh.new(); cs = []
    for c, a, up, L, w, k in items:
        d = V((math.cos(a) * math.cos(up), math.sin(up), math.sin(a) * math.cos(up))); s = V((-math.sin(a), 0, math.cos(a))) * w; c = V(c); v = [bm.verts.new(p) for p in (c, c + d * L * 0.62 + s + V((0, w * 0.35, 0)), c + d * L, c + d * L * 0.62 - s + V((0, w * 0.35, 0)), c + d * L * 0.6)]; cs += [k * 0.72, k, k * 1.05, k, k * 0.88]
        for i in range(4): bm.faces.new((v[i], v[(i + 1) % 4], v[4]))
    o = _obj(bm, m); a = o.data.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for i, k in enumerate(cs): a.data[i].color = (k, k, k, 1)
    return o


def meadow():
    """草地上的小花：雏菊、郁金香、草丛、万寿菊（花坛）"""
    R = random.Random(6); out = []; gr = mat('grass', '#ffffff', 0.8); pt = mat('petalw', '#ffffff', 0.6); ct = mat('pistil', '#f0b428', 0.7)
    def blade(p, h, lean, a, w=0.02):
        bm = bmesh.new(); d, s = pol(a, 1), pol(a + math.pi / 2, 1); g = [[bm.verts.new(V(p) + d * lean * t * t + V((0, h * t, 0)) + s * e * w * (1 - t ** 1.5)) for e in (-1, 1)] for t in (0, 0.35, 0.7, 1)]
        for A, B in zip(g, g[1:]): bm.faces.new((A[0], A[1], B[1], B[0]))
        o = _obj(bm, gr); return tint(o, lambda c: mixl(lin('#3f7034'), lin('#a6cc68'), (c.y - p[1]) / h))
    out.append(join([blade((R.gauss(0, 0.05), 0, R.gauss(0, 0.05)), R.uniform(0.2, 0.42), R.uniform(0.04, 0.2), R.random() * 6.3) for _ in range(11)], 'tuft')); q = []
    for f in range(3):
        c = V((R.uniform(-0.12, 0.12), 0.3 + f * 0.06, R.uniform(-0.12, 0.12))); q += [tube([(c.x * 0.3, 0, c.z * 0.3), c * 0.6, c], 0.008, mat('stem', '#5a8a4a', 0.7), 4, 4), ball(0.032, ct, c + V((0, 0.012, 0)), (1, 0.6, 1), 6)]
        q.append(petals(pt, [(c, i * TAU / 9, 0.12, 0.115, 0.024, 1) for i in range(9)]))
    q += [blade((0, 0, 0), 0.2, 0.12, i * 1.6, 0.022) for i in range(4)]; out.append(join(q, 'daisy')); q = [tube([(0, 0, 0), (0.01, 0.2, 0), (0, 0.4, 0)], 0.011, mat('stem'), 5, 4)] + [blade((0, 0, 0), 0.34, 0.12, a, 0.03) for a in (0.4, 2.6, 4.4)]
    q.append(lathe([(0.012, 0.39), (0.055, 0.42), (0.068, 0.47), (0.05, 0.53)], pt, 9)); q.append(petals(pt, [(pol(a, 0.03, 0.42), a, 1.25, 0.15, 0.045, 0.9 + 0.1 * (i % 2)) for i, a in enumerate([k * TAU / 6 for k in range(6)])]))
    out.append(join(q, 'tulip')); q = [tube([(0, 0, 0), (0, 0.16, 0), (0, 0.3, 0)], 0.014, mat('stem'), 5, 3)]
    for k, (n, r, y) in enumerate(((11, 0.11, 0.3), (9, 0.085, 0.335), (7, 0.055, 0.365), (4, 0.022, 0.385))):
        q.append(petals(pt, [(pol(a, r * 0.35, y), a, 0.15 + 0.32 * k, 0.05 + r * 0.8, 0.036, 0.62 + 0.13 * k) for a in [(i + k * 0.5) * TAU / n for i in range(n)]]))
    for i in range(4): q.append(blade((0, 0.03, 0), 0.2, 0.17, i * 1.6, 0.045))
    out.append(join(q, 'marigold')); return out


if __name__ == '__main__':
    reset(); out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/outdoor.glb'; objs = []
    for f, d, k, g in ((farmhouse, 0.8, 0.7, True), (stove, 0.4, 0.7, True), (lambda: cabin('cabin', 0), 0.6, 0.7, True), (lambda: cabin('cabinsnow', 1), 0.6, 0.7, True), (wall, 0.6, 0.6, False), (winter_bits, 0.3, 0.6, True), (water_bits, 0.4, 0.6, False), (sea, 0.6, 0.6, False), (beach, 0.25, 0.6, True), (meadow, 0.1, 0.5, True)):
        l = f(); l = l if isinstance(l, list) else [l]
        for o in l: bake_ao([o], d, 20, ground=g, k=k); objs.append(o)
    export(out, objs)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath='/tmp/outdoor.blend')
