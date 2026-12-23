"""操作栏：一条胡桃木窄架，架上摆着相册、放映机、相机、雪花球，正中一颗玻璃球。
用 Cycles 直接渲染成透明底图片，网页里就是普通图片，不占 3D 的开销。
用法：python3 tools/blender/buttons.py 输出目录 [名字,名字…] [--fast]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

out = sys.argv[1]; fast = '--fast' in sys.argv
only = [a for a in sys.argv[2:] if not a.startswith('--')]; only = only[0].split(',') if only else None
s = reset()


# ---------- 材质 ----------
def bsdf(m): return next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')


def fancy(name, color, rough=0.5, metal=0.0, bump=0.0, bscale=60, coat=0.0, dark=None, grain=None, emit=None, ek=0):
    """在基本材质上加：细小凹凸 bump、清漆 coat、深浅变化 dark（grain=(x,y,z) 拉成木纹）"""
    m = mat(name, color, rough, metal, emit, ek); nt = m.node_tree; b = bsdf(m)
    if len(nt.nodes) > 2: return m
    b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = 0.12
    co = nt.nodes.new('ShaderNodeTexCoord')
    if dark:
        mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = grain or (3, 3, 3)
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1; n.inputs['Detail'].default_value = 7; n.inputs['Distortion'].default_value = 0.6
        r = nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = 0.36; r.color_ramp.elements[1].position = 0.66
        r.color_ramp.elements[0].color = (*lin(dark), 1); r.color_ramp.elements[1].color = (*lin(color), 1)
        nt.links.new(co.outputs['Object'], mp.inputs[0]); nt.links.new(mp.outputs[0], n.inputs['Vector']); nt.links.new(n.outputs[0], r.inputs[0]); nt.links.new(r.outputs[0], b.inputs['Base Color'])
    if bump:
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = bscale; n.inputs['Detail'].default_value = 3
        k = nt.nodes.new('ShaderNodeBump'); k.inputs['Strength'].default_value = bump; k.inputs['Distance'].default_value = 0.01
        nt.links.new(co.outputs['Object'], n.inputs['Vector']); nt.links.new(n.outputs[0], k.inputs['Height']); nt.links.new(k.outputs[0], b.inputs['Normal'])
    return m


def clear(name, tintc='#ffffff', fres=1.18):
    """薄玻璃：正面透明，边缘和高光反射"""
    m = mat(name); nt = m.node_tree; nt.nodes.clear()
    o = nt.nodes.new('ShaderNodeOutputMaterial'); mx = nt.nodes.new('ShaderNodeMixShader'); t = nt.nodes.new('ShaderNodeBsdfTransparent'); g = nt.nodes.new('ShaderNodeBsdfGlossy'); f = nt.nodes.new('ShaderNodeFresnel')
    f.inputs[0].default_value = fres; g.inputs['Roughness'].default_value = 0.03; t.inputs[0].default_value = (*lin(tintc), 1)
    nt.links.new(f.outputs[0], mx.inputs[0]); nt.links.new(t.outputs[0], mx.inputs[1]); nt.links.new(g.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], o.inputs[0]); return m


gold = lambda: fancy('gold', '#d9a548', 0.24, 1, bump=0.12, bscale=14)
brass = lambda: fancy('brass', '#b98a45', 0.34, 1, bump=0.2, bscale=20)
walnut = lambda: fancy('walnut', '#6e432a', 0.42, bump=0.25, bscale=40, coat=0.35, dark='#3a1f12', grain=(1.3, 17, 17))
paper = lambda: fancy('paper', '#f3e8d2', 0.8)
black = lambda: fancy('black', '#1c1715', 0.35, coat=0.3)


def star(r, k=0.42, n=5): return [(math.sin(i * math.pi / n) * (r if i % 2 == 0 else r * k), math.cos(i * math.pi / n) * (r if i % 2 == 0 else r * k)) for i in range(n * 2)]


# ---------- 物件（底在 y=0，高约 1，正面朝 +z）----------
def album():
    L = fancy('leather', '#7d2027', 0.46, bump=0.55, bscale=38, coat=0.12, dark='#5a141b', grain=(4, 4, 4)); G = gold(); P = []
    w, h, d = 0.8, 0.98, 0.26
    P += [box(w - 0.05, h - 0.07, d - 0.07, paper(), (0.015, h / 2, 0), r=0.01)]
    for i in range(9): P.append(box(0.004, h - 0.075, 0.004, fancy('edge', '#c9b896', 0.9), (w / 2 - 0.008, h / 2, -0.08 + i * 0.02), r=0))
    for z in (-1, 1): P.append(box(w, h, 0.045, L, (0, h / 2, z * (d / 2 - 0.022)), r=0.02, seg=4))
    P.append(cyl(d / 2, d / 2, h, L, 32, (-w / 2 + 0.03, h / 2, 0), bev=0.02))
    for y in (0.2, 0.36, 0.66, 0.82): P.append(cyl(d / 2 + 0.014, d / 2 + 0.014, 0.03, L, 32, (-w / 2 + 0.03, y, 0), bev=0.013))
    f = d / 2 + 0.004
    for x, y, a in ((w / 2, h, 0), (w / 2, 0, -math.pi / 2)): P.append(plate([(0.005, 0.005), (-0.2, 0.005), (0.005, -0.2)], 0.022, G, 0.008, 3, (x, y, f), (0, 0, a)))
    # 封面上嵌一张小照片：金框、雪夜里的一棵树
    P += [box(0.46, 0.5, 0.02, G, (0.03, 0.54, f), r=0.012, seg=3), box(0.4, 0.44, 0.024, fancy('photo', '#27486b', 0.4, dark='#5b86a5', grain=(0.1, 3, 1)), (0.03, 0.54, f + 0.002), r=0.004)]
    P.append(plate([(-0.2, -0.215), (0.2, -0.215), (0.2, -0.1), (0.05, -0.12), (-0.08, -0.075), (-0.2, -0.11)], 0.008, paper(), 0.002, 1, (0.03, 0.54, f + 0.016)))
    for k, (r, y) in enumerate(((0.115, -0.12), (0.092, -0.035), (0.066, 0.045))): P.append(plate([(-r, y), (r, y), (0, y + 0.13)], 0.008, fancy('fir', '#2f7a55', 0.7), 0.002, 1, (0.03, 0.54, f + 0.024 + k * 0.004)))
    P.append(plate(star(0.034), 0.01, G, 0.002, 1, (0.03, 0.72, f + 0.034)))
    P.append(ribbon([(0.22, 0.04, 0.02), (0.24, -0.0, 0.1), (0.25, 0.012, 0.2), (0.3, 0.012, 0.33)], 0.05, fancy('silk', '#e0b354', 0.4), 20, 0.008, (1, 0, 0.1)))
    return P, -0.42


def projector():
    B = fancy('enamel', '#1f4a43', 0.32, coat=0.6, bump=0.05); G = brass(); K = black(); P = []
    P += [box(0.86, 0.09, 0.46, walnut(), (0, 0.045, 0), r=0.025, seg=4), box(0.56, 0.4, 0.36, B, (0.06, 0.3, 0), r=0.05, seg=5), box(0.58, 0.025, 0.375, G, (0.06, 0.16, 0), r=0.008), box(0.58, 0.018, 0.375, G, (0.06, 0.44, 0), r=0.006)]
    for i in range(5): P.append(box(0.17, 0.014, 0.012, K, (0.2, 0.24 + i * 0.033, 0.183), r=0.004))
    P += [cyl(0.055, 0.055, 0.03, G, 28, (-0.06, 0.3, 0.19), (math.pi / 2, 0, 0), 0.01), cyl(0.024, 0.024, 0.05, K, 20, (-0.06, 0.3, 0.2), (math.pi / 2, 0, 0), 0.006)]
    # 镜头朝左前，里面亮着
    P += [cyl(0.115, 0.115, 0.1, G, 36, (-0.26, 0.3, 0.02), (0, 0, math.pi / 2), 0.02), cyl(0.09, 0.09, 0.16, K, 36, (-0.36, 0.3, 0.02), (0, 0, math.pi / 2), 0.012), cyl(0.122, 0.112, 0.07, G, 36, (-0.46, 0.3, 0.02), (0, 0, math.pi / 2), 0.015),
          ball(0.094, fancy('lamp', '#ffe2a8', 0.2, emit='#ffc46a', ek=5), (-0.47, 0.3, 0.02), (0.42, 1, 1), 28)]
    for x, y, R in ((-0.16, 0.74, 0.235), (0.33, 0.68, 0.19)):
        for z in (0.045, 0.125):
            P.append(tube([(x + math.cos(i / 48 * math.tau) * R, y + math.sin(i / 48 * math.tau) * R, z) for i in range(48)], 0.017, G, 10, closed=True))
            for i in range(5): a = i / 5 * math.tau + 0.3; P.append(box(R - 0.01, 0.036, 0.012, G, (x + math.cos(a) * R / 2, y + math.sin(a) * R / 2, z), (0, 0, a), 0.004))
            P.append(cyl(0.05, 0.05, 0.02, G, 28, (x, y, z), (math.pi / 2, 0, 0), 0.006))
        P += [cyl(R * 0.8, R * 0.8, 0.055, fancy('filmroll', '#3a2620', 0.3, coat=0.5), 44, (x, y, 0.085), (math.pi / 2, 0, 0), 0.004), cyl(0.022, 0.022, 0.26, G, 16, (x, y, 0.03), (math.pi / 2, 0, 0), 0.006)]
    P += [tube([(-0.06, 0.4, 0), (-0.1, 0.55, 0), (-0.16, 0.74, 0)], 0.035, B, 12), tube([(0.24, 0.4, 0), (0.29, 0.55, 0), (0.33, 0.68, 0)], 0.035, B, 12)]
    return P, -0.45


def camera():
    L = fancy('camleather', '#7a4a2c', 0.55, bump=0.7, bscale=55, dark='#5c3520', grain=(5, 5, 5)); C = fancy('cream', '#efe3cb', 0.36, coat=0.4); G = gold(); K = black(); P = []
    P += [box(1.02, 0.17, 0.36, C, (0, 0.095, 0), r=0.05, seg=5), box(1.0, 0.36, 0.34, L, (0, 0.33, 0), r=0.04, seg=4), box(1.02, 0.15, 0.36, C, (0, 0.56, 0), r=0.05, seg=5), box(0.4, 0.16, 0.3, C, (0, 0.66, 0), r=0.05, seg=5)]
    for y in (0.178, 0.488): P.append(box(1.026, 0.016, 0.366, G, (0, y, 0), r=0.006))
    P += [box(0.22, 0.1, 0.03, G, (0, 0.675, 0.145), r=0.015, seg=3), box(0.18, 0.066, 0.034, fancy('window', '#38545f', 0.08, coat=1), (0, 0.675, 0.148), r=0.01, seg=3)]
    P += [cyl(0.08, 0.08, 0.06, G, 36, (0.36, 0.66, 0), bev=0.012), cyl(0.045, 0.045, 0.05, fancy('redbtn', '#b3262b', 0.3, coat=0.6), 28, (0.36, 0.7, 0), bev=0.014), cyl(0.09, 0.09, 0.045, G, 40, (-0.36, 0.655, 0), bev=0.01)]
    # 镜头一圈一圈
    for r, h, z, m in ((0.255, 0.07, 0.2, G), (0.225, 0.14, 0.24, K), (0.232, 0.03, 0.29, G), (0.2, 0.05, 0.31, K)): P.append(lathe([(r * 0.72, -h / 2), (r - 0.012, -h / 2), (r, -h / 2 + 0.012), (r, h / 2 - 0.012), (r - 0.012, h / 2), (r * 0.76, h / 2), (r * 0.68, h / 2 - 0.045)], m, 56, (0, 0.33, z), (math.pi / 2, 0, 0)))
    P += [ball(0.165, fancy('lens', '#16304a', 0.04, coat=1, dark='#4a2a62', grain=(3, 3, 3)), (0, 0.33, 0.27), (1, 1, 0.42), 40)]
    # 顶上正吐出一张照片
    P += [box(0.36, 0.42, 0.012, paper(), (0.0, 0.86, -0.1), (-0.1, 0, 0.1), 0.004), box(0.3, 0.26, 0.012, fancy('photo2', '#e8a35c', 0.45, dark='#7d96b8', grain=(0.2, 3.5, 1)), (-0.005, 0.9, -0.094), (-0.1, 0, 0.1), 0.002)]
    return P, 0.36


def globe():
    W = walnut(); G = gold(); P = []; random.seed(4)
    P += [lathe([(0.0, 0), (0.4, 0), (0.42, 0.02), (0.42, 0.06), (0.38, 0.09), (0.36, 0.13), (0.345, 0.2), (0.33, 0.22), (0, 0.22)], W, 64), lathe([(0.36, 0.085), (0.392, 0.092), (0.392, 0.108), (0.36, 0.115)], G, 64), lathe([(0.3, 0.205), (0.348, 0.21), (0.348, 0.235), (0.3, 0.245)], G, 64)]
    c, R = 0.6, 0.425
    P.append(lathe([(0, 0.24), (0.27, 0.27), (0.33, 0.325), (0.355, 0.375), (0.3, 0.415), (0.17, 0.445), (0, 0.46)], fancy('snow', '#f4f7fb', 0.85, bump=0.4, bscale=30), 48))
    fir = fancy('fir2', '#2f7d58', 0.65, bump=0.5, bscale=50)
    for x, z, k in ((-0.08, 0.03, 1.0), (0.2, -0.08, 0.62)):
        P.append(cyl(0.022 * k, 0.026 * k, 0.1, W, 10, (x, 0.45, z)))
        for r, y, h in ((0.15, 0.47, 0.17), (0.12, 0.57, 0.15), (0.085, 0.665, 0.14)):
            P.append(lathe([(r * k * 0.5, (y - 0.47) * k + 0.475), (r * k, (y - 0.47) * k + 0.47), (r * k * 0.93, (y - 0.47) * k + 0.49), (0, (y + h - 0.47) * k + 0.47)], fir, 66, (x, 0, z), wob=lambda a, yy: 1 + 0.06 * math.sin(a * 11)))
        for i in range(int(14 * k)): t = i / 14 / k; a = i * 2.4; P.append(ball(0.014, fancy('bead', '#ffd98a', 0.3, emit='#ffc968', ek=3) if i % 2 else fancy('beadr', '#c22f35', 0.2, coat=1), (x + math.cos(a) * 0.135 * k * (1 - t * 0.8), 0.485 + t * 0.27 * k, z + math.sin(a) * 0.135 * k * (1 - t * 0.8)), seg=10))
    P.append(plate(star(0.05), 0.02, fancy('starlit', '#ffd98a', 0.3, emit='#ffc968', ek=3), 0.005, 2, (-0.08, 0.83, 0.03)))
    P += [box(0.13, 0.1, 0.12, fancy('hut', '#a5583a', 0.7), (0.17, 0.46, 0.14), (0, -0.3, 0), 0.008), box(0.03, 0.04, 0.01, fancy('lit', '#ffd98a', 0.3, emit='#ffb950', ek=5), (0.15, 0.465, 0.206), (0, -0.3, 0), 0.002), plate([(-0.1, 0), (0.1, 0), (0, 0.09)], 0.16, fancy('snow', '#f4f7fb'), 0.014, 3, (0.17, 0.505, 0.14), (0, -0.3, 0))]
    for i in range(34):
        a, b, r = random.random() * math.tau, math.acos(random.uniform(-0.4, 1)), random.uniform(0.18, 0.39); P.append(ball(random.uniform(0.006, 0.012), fancy('snow', '#f4f7fb'), (math.cos(a) * math.sin(b) * r, c + math.cos(b) * r, math.sin(a) * math.sin(b) * r), seg=8))
    # 球里的夜色做成背面的半个壳，前面是一层透明玻璃
    bk = ball(R * 0.985, fancy('dusk', '#2c5480', 0.9, dark='#7fa6c4', grain=(0.2, 1.6, 0.2), emit='#3a6796', ek=0.35), (0, c, 0), seg=64); bm = bmesh.new(); bm.from_mesh(bk.data); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z > -0.02 or v.co.y < 0.25], context='VERTS'); bm.to_mesh(bk.data); bm.free(); P.append(bk)
    P.append(ball(R, clear('glass'), (0, c, 0), seg=72)); return P, 0.0


def bauble():
    """圣诞：红玻璃球，金腰线，金帽"""
    R = 0.5; G = gold(); P = [ball(R, fancy('ruby', '#7d0a15', 0.16, 0.75, coat=0.25), (0, R, 0), seg=96)]
    for k in (-1, 1):
        y = R + k * 0.33; r = math.sqrt(R * R - 0.33 ** 2) + 0.002; P.append(tube([(math.cos(i / 96 * math.tau) * r, y, math.sin(i / 96 * math.tau) * r) for i in range(96)], 0.012, G, 10, closed=True))
        for i in range(30): a = i / 30 * math.tau; yy = R + k * 0.375; rr = math.sqrt(R * R - 0.375 ** 2); P.append(ball(0.015, G, (math.cos(a) * rr, yy, math.sin(a) * rr), seg=12))
    P += [lathe([(0.1, 0.965), (0.125, 0.97), (0.125, 1.0), (0.115, 1.01), (0.115, 1.06), (0.09, 1.08), (0, 1.085)], G, 48, wob=lambda a, y: 1 + 0.05 * math.sin(a * 16)), tube([(math.cos(i / 32 * math.tau) * 0.055, 1.13 + math.sin(i / 32 * math.tau) * 0.055, 0) for i in range(32)], 0.013, G, 10, closed=True)]
    return P, 0.0


def seal():
    """其余节日：朱漆圆牌，金绳边"""
    R = 0.5; G = gold(); P = [lathe([(0, -0.05), (R - 0.03, -0.05), (R, -0.02), (R, 0.03), (R - 0.03, 0.06), (R - 0.09, 0.062), (R - 0.12, 0.03), (0, 0.03)], fancy('lacquer', '#861418', 0.3, 0.3, coat=0.25, dark='#6d0f14', grain=(2, 2, 2)), 96, (0, R, 0), (math.pi / 2, 0, 0))]
    for q in range(2): P.append(tube([(math.cos(a) * (R - 0.055 + 0.016 * math.cos(a * 30 + q * math.pi)), R + math.sin(a) * (R - 0.055 + 0.016 * math.cos(a * 30 + q * math.pi)), 0.075 + 0.016 * math.sin(a * 30 + q * math.pi)) for a in [i / 480 * math.tau for i in range(480)]], 0.019, G, 8, closed=True))
    return P, 0.0


def shelf():
    """窄架：两头包黄铜，正面嵌一道铜线，上沿倒圆"""
    W = fancy('plank', '#744629', 0.5, bump=0.3, bscale=40, coat=0.12, dark='#4a2815', grain=(0.7, 13, 13)); G = brass(); w = 7.6; P = [box(w, 0.56, 1.0, W, (0, -0.28, 0), r=0.07, seg=6, cuts=0), box(w - 0.2, 0.012, 0.02, G, (0, -0.075, 0.497), r=0.004), box(w - 0.2, 0.012, 0.02, G, (0, -0.5, 0.497), r=0.004)]
    for k in (-1, 1):
        P.append(box(0.17, 0.6, 1.04, G, (k * (w / 2 - 0.06), -0.28, 0), r=0.07, seg=6))
        P.append(cyl(0.04, 0.036, 0.03, gold(), 32, (k * (w / 2 - 0.06), -0.28, 0.53), (math.pi / 2, 0, 0), 0.012))
    return P, 0.0


def wax(R=0.15, z=0.0, y=0.5, x=0.0):
    """火漆印：边缘不齐的一团红蜡，中间压着一颗星"""
    W = fancy('wax', '#9c1a1e', 0.3, bump=0.12, bscale=9, coat=0.35); wob = lambda a, yy: 1 + 0.05 * math.sin(a * 3 + 1) + 0.035 * math.sin(a * 7 + 2) + 0.02 * math.sin(a * 11)
    P = [lathe([(0, 0), (R * 0.98, 0), (R * 1.04, R * 0.10), (R * 0.98, R * 0.24), (R * 0.84, R * 0.27), (R * 0.76, R * 0.15), (0, R * 0.14)], W, 96, (x, y, z), (math.pi / 2, 0, 0), wob=wob)]
    P.append(plate(star(R * 0.56), R * 0.12, W, r=R * 0.05, seg=3, pos=(x, y, z + R * 0.18))); return P


def waxseal():
    return wax(0.5, 0, 0.5), 0.0


def letter():
    """一封信：米白信封，翻盖压着火漆印，信纸露出一角"""
    E = fancy('envelope', '#f1e2c4', 0.72, bump=0.18, bscale=70); F = fancy('envflap', '#e6d0a6', 0.72, bump=0.18, bscale=70); N = fancy('envin', '#234f43', 0.6); w, h = 1.16, 0.80; P = []
    P += [box(w, h, 0.035, E, (0, h / 2, 0), r=0.02, seg=3), box(w * 0.88, h * 0.5, 0.012, paper(), (0.03, h * 0.86, -0.03), (0, 0, -0.045), r=0.006), box(w * 0.88, h * 0.5, 0.012, N, (-0.03, h * 0.80, -0.045), (0, 0, 0.05), r=0.006)]
    for k in (-1, 1): P.append(plate([(k * w / 2 * 0.985, 0.02), (k * w / 2 * 0.985, h - 0.02), (k * 0.03, h * 0.44)][::k], 0.012, F, r=0.004, pos=(0, 0, 0.022)))
    P.append(plate([(-w / 2 * 0.985, 0.012), (w / 2 * 0.985, 0.012), (0.05, h * 0.50), (-0.05, h * 0.50)], 0.014, E, r=0.005, pos=(0, 0, 0.032)))
    P.append(plate([(-w / 2 * 0.99, h - 0.008), (-0.06, h * 0.36), (0.06, h * 0.36), (w / 2 * 0.99, h - 0.008)], 0.016, F, r=0.006, pos=(0, 0, 0.046)))
    P += wax(0.155, 0.055, h * 0.43); return P, -0.30


def quill():
    """写贺卡：墨水瓶里插着羽毛笔，旁边斜立一张卡片"""
    G = gold(); I = fancy('ink', '#16294a', 0.08, coat=0.8); P = []
    P.append(lathe([(0, 0), (0.24, 0), (0.27, 0.03), (0.27, 0.20), (0.22, 0.27), (0.12, 0.31), (0.12, 0.37), (0.15, 0.38), (0.15, 0.42), (0.09, 0.42), (0.09, 0.3), (0, 0.3)], I, 64, (-0.12, 0, 0.12)))
    P.append(tube([(-0.12 + math.cos(i / 48 * math.tau) * 0.125, 0.335, 0.12 + math.sin(i / 48 * math.tau) * 0.125) for i in range(48)], 0.016, G, 10, closed=True))
    C_ = fancy('cardgreen', '#1f5a48', 0.55, bump=0.1); P += [box(0.62, 0.80, 0.02, paper(), (0.24, 0.42, -0.16), (-0.16, -0.12, -0.10), r=0.008), box(0.54, 0.72, 0.022, C_, (0.24, 0.42, -0.153), (-0.16, -0.12, -0.10), r=0.006)]
    P.append(move(plate(star(0.17), 0.02, G, r=0.008), (0.25, 0.46, -0.13), (-0.16, -0.12, -0.10)))
    V_ = fancy('feather', '#fbf4e6', 0.75); A = [Vector((-0.10, 0.30, 0.12)), Vector((-0.17, 0.62, 0.12)), Vector((-0.30, 0.92, 0.10)), Vector((-0.50, 1.14, 0.06))]
    P.append(tube([tuple(a) for a in A], lambda t: 0.014 * (1 - 0.7 * t), fancy('shaft', '#e8c98a', 0.4), 10, 40))
    S = spline([tuple(a) for a in A], 60)
    for s_ in (-1, 1):      # 羽片：一根根细羽枝，边上有两个豁口
        for i in range(16, 60):
            t = (i - 16) / 43; p = S[i]; d = (S[min(i + 1, 59)] - S[i - 1]).normalized(); n = Vector((-d.y, d.x, 0)) * s_; L = 0.155 * math.sin(min(1, t * 1.25 + 0.12) * math.pi * 0.62) * (0.62 if i in (30, 31, 44) else 1) * (1 - 0.55 * max(0, t - 0.75) * 4)
            q = p + n * L + d * L * 0.85; P.append(ribbon([tuple(p), tuple(p + n * L * 0.55 + d * L * 0.30 + Vector((0, 0, 0.012))), tuple(q)], 0.020, V_, 8, 0.004, side=tuple(d), wfn=lambda u: 1 - 0.6 * u))
    return P, 0.0


# ---------- 影棚：左上暖主光，右侧冷轮廓光，大柔光板给金属和玻璃留高光 ----------
def light(pos, size, power, color, to=(0, 0.4, 0)):
    d = bpy.data.lights.new('a', 'AREA'); d.size = size; d.energy = power; d.color = lin(color); o = bpy.data.objects.new('a', d); s.collection.objects.link(o)
    o.location = pos; o.rotation_euler = (Vector(to) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler(); return o


light((-3, 4.5, 4), 2.4, 330, '#ffe2bd'); light((3.6, 2.2, -2.4), 2, 260, '#ffd09a'); light((4, 2, 4), 3, 80, '#cfe0ff'); light((-3.5, 1.5, -2.5), 1.6, 130, '#ffc98e')
s.world.use_nodes = True; bg = s.world.node_tree.nodes['Background']; bg.inputs[0].default_value = (*lin('#ffe9d0'), 1); bg.inputs[1].default_value = 0.32
s.render.film_transparent = True; s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'; s.view_settings.exposure = 0.35
s.cycles.samples = 24 if fast else 96; s.cycles.use_denoising = True; s.cycles.transparent_max_bounces = 16
s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'; s.render.image_settings.compression = 15
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); s.collection.objects.link(cam); s.camera = cam; cam.data.type = 'ORTHO'
PITCH = 0.23


def shoot(name, w, h, cx, cy, span):
    """span = 画面宽对应的长度"""
    s.render.resolution_x, s.render.resolution_y = w, h; cam.data.ortho_scale = span if w >= h else span * h / w
    z = Vector((0, math.sin(PITCH), math.cos(PITCH))); x = Vector((1, 0, 0)); y = z.cross(x)
    cam.matrix_world = Matrix.Translation(Vector((cx, 0, 0)) + y * cy + z * 12) @ Matrix((x, y, z)).transposed().to_4x4()
    s.render.filepath = f'{out}/{name}.png'; bpy.ops.render.render(write_still=True)


SET = {'letter': (400, 400, 0, 0.47, 1.36), 'quill': (400, 400, -0.02, 0.56, 1.30), 'waxseal': (300, 300, 0, 0.5, 1.16), 'album': (320, 320, 0, 0.5, 1.3), 'projector': (320, 320, 0, 0.5, 1.3), 'camera': (320, 320, 0, 0.5, 1.3), 'globe': (320, 320, 0, 0.5, 1.3), 'bauble': (400, 440, 0, 0.56, 1.14), 'seal': (400, 440, 0, 0.56, 1.14), 'shelf': (1600, 200, 0, -0.21, 7.8)}
os.makedirs(out, exist_ok=True)
for n, a in SET.items():
    if only and n not in only: continue
    P, yaw = globals()[n]()
    if n == 'shelf':      # 架子很长，换成平行光才亮得均匀
        for o in list(bpy.data.objects):
            if o.type == 'LIGHT': bpy.data.objects.remove(o)
        d = bpy.data.lights.new('sun', 'SUN'); d.energy = 2.6; d.angle = 0.5; d.color = lin('#ffe2bd'); o = bpy.data.objects.new('sun', d); s.collection.objects.link(o); o.rotation_euler = Vector((0.35, -0.75, -0.85)).to_track_quat('-Z', 'Y').to_euler()
    for o in P: move(o, rot=(0, yaw, 0))
    shoot(n, *a)
    for o in P: bpy.data.objects.remove(o)
