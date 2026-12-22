#!/usr/bin/env python3
"""用距离场（SDF）捏出小屋里的软装和玩偶，烘焙接触阴影到顶点色，输出 vendor/room/sculpt.glb。

需要：pip install numpy scikit-image fast-simplification；压缩：npx @gltf-transform/cli meshopt
用法：python3 tools/sculpt.py /tmp/sculpt.glb
      npx @gltf-transform/cli meshopt /tmp/sculpt.glb vendor/room/sculpt.glb
"""
import json, struct, sys
import numpy as np
from skimage.measure import marching_cubes
import fast_simplification

V = lambda *a: np.array(a, np.float32)


# ---------- 距离场基本形 ----------
def length(p): return np.sqrt((p * p).sum(-1))
def sph(p, c, r): return length(p - V(*c)) - r
def ell(p, c, r):
    q = p - V(*c); r = V(*r)
    k0, k1 = length(q / r), length(q / (r * r))
    return k0 * (k0 - 1) / np.maximum(k1, 1e-6)
def box(p, c, h, r=0.1):
    q = np.abs(p - V(*c)) - V(*h) + r
    return length(np.maximum(q, 0)) + np.minimum(q.max(-1), 0) - r
def cap(p, a, b, r0, r1=None):
    a, b = V(*a), V(*b); r1 = r0 if r1 is None else r1
    ba = b - a; t = np.clip(((p - a) @ ba) / (ba @ ba), 0, 1)
    return length(p - a - t[..., None] * ba) - (r0 + (r1 - r0) * t)
def torus(p, c, R, r, axis=1):
    q = p - V(*c); o = [i for i in range(3) if i != axis]
    return np.sqrt((np.sqrt(q[..., o[0]] ** 2 + q[..., o[1]] ** 2) - R) ** 2 + q[..., axis] ** 2) - r
def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)
def su(k, *d):
    o = d[0]
    for x in d[1:]: o = smin(o, x, k)
    return o
def rot(p, c, ax, ang):
    """绕点 c、沿 ax 轴转 ang 之后的局部坐标（仍以 c 为原点平移回去）"""
    q = p - V(*c); s, k = np.sin(ang), np.cos(ang); o = q.copy()
    i, j = {'x': (1, 2), 'y': (2, 0), 'z': (0, 1)}[ax]
    o[..., i] = k * q[..., i] + s * q[..., j]; o[..., j] = -s * q[..., i] + k * q[..., j]
    return o + V(*c)
def mx(p, x=0.0):
    q = p.copy(); q[..., 0] = np.abs(q[..., 0] - x); return q
def hexc(h): 
    c = np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


# ---------- 物件：返回 [(距离, 颜色或颜色函数), ...] ----------
WHITE, WOOD = '#ffffff', '#5a3520'

def tuft(q, z0, y0, dx, dy, depth, xr):
    """菱形拉扣：在布面上按格子压出小坑和斜缝"""
    u, v = q[..., 0] / dx, (q[..., 1] - y0) / dy
    a, b = u + v, u - v
    da, db = np.abs(a - np.round(a)), np.abs(b - np.round(b))
    groove = np.exp(-(np.minimum(da, db) / 0.075) ** 2) * 0.45
    pit = np.exp(-((da ** 2 + db ** 2) / 0.02))
    m = np.clip((xr - np.abs(q[..., 0])) / 0.2, 0, 1) * np.clip((q[..., 2] - z0) / 0.1, 0, 1)
    return depth * (groove + pit) * m

def armchair(p):
    m = mx(p)
    legs = np.minimum(cap(m, (0.85, 0.42, 0.85), (0.95, 0.02, 0.95), 0.1, 0.05), cap(m, (0.8, 0.42, -0.75), (0.9, 0.02, -0.95), 0.1, 0.05))
    base = box(p, (0, 0.72, 0.05), (1.12, 0.32, 1.0), 0.12)
    cush = box(p, (0, 1.2, 0.18), (0.82, 0.24, 0.92), 0.22) - 0.05 * np.clip(1 - (p[..., 0] / 0.8) ** 2, 0, 1) * np.clip(1 - ((p[..., 2] - 0.18) / 0.9) ** 2, 0, 1)
    q = rot(p, (0, 1.0, -0.75), 'x', -0.16)
    arch = 3.18 - 0.3 * (q[..., 0] / 1.05) ** 2
    back = box(q, (0, 2.0, -0.75), (1.05, 1.22, 0.3), 0.26)
    back = np.maximum(back, (q[..., 1] - arch) * 0.9)
    back = back + tuft(q, -0.72, 0.1, 0.42, 0.42, 0.075, 0.95)
    wing = box(rot(rot(m, (1.02, 2.1, -0.4), 'y', 0.22), (1.02, 2.1, -0.4), 'x', -0.14), (1.02, 2.12, -0.32), (0.15, 0.78, 0.46), 0.14)
    wing = su(0.12, wing, cap(m, (1.04, 1.5, -0.02), (1.03, 2.55, -0.28), 0.13))
    arm = su(0.1, box(m, (1.08, 1.05, 0.05), (0.16, 0.6, 0.95), 0.12), cap(m, (1.1, 1.66, -0.6), (1.1, 1.62, 0.86), 0.24))
    body = su(0.07, base, arm, wing)
    return [(su(0.05, body, back), WHITE), (cush, WHITE), (legs, WOOD)]

def sofa(p):
    m = mx(p)
    legs = np.minimum(cap(m, (2.3, 0.4, 0.95), (2.4, 0.02, 1.05), 0.1, 0.055), cap(m, (2.3, 0.4, -0.75), (2.4, 0.02, -0.9), 0.1, 0.055))
    base = box(p, (0, 0.7, 0.05), (2.45, 0.32, 1.12), 0.14)
    puff = lambda q, cx, cz, hx, hz: np.clip(1 - ((q[..., 0] - cx) / hx) ** 2, 0, 1) * np.clip(1 - ((q[..., 2] - cz) / hz) ** 2, 0, 1)
    seat = box(m, (1.08, 1.17, 0.25), (1.06, 0.26, 1.0), 0.2) - 0.07 * puff(m, 1.08, 0.25, 1.05, 1.0)
    q = rot(m, (1.05, 1.4, -0.6), 'x', -0.2)
    bc = box(q, (1.08, 2.0, -0.55), (1.05, 0.72, 0.32), 0.28) - 0.1 * np.clip(1 - ((q[..., 0] - 1.08) / 1.0) ** 2, 0, 1) * np.clip(1 - ((q[..., 1] - 2.0) / 0.7) ** 2, 0, 1)
    backb = box(rot(p, (0, 1.0, -0.95), 'x', -0.12), (0, 1.6, -0.98), (2.4, 0.95, 0.2), 0.18)
    arm = box(m, (2.5, 1.15, 0.05), (0.34, 0.78, 1.15), 0.3)
    return [(su(0.08, base, arm, backb), WHITE), (seat, WHITE), (bc, WHITE), (legs, WOOD)]

def pouf(p):
    a = np.arctan2(p[..., 2], p[..., 0])
    d = ell(p, (0, 0.5, 0), (0.95, 0.52, 0.95)) + 0.035 * np.abs(np.sin(a * 7)) ** 6 * np.clip(length(p[..., [0, 2]]) * 1.4, 0, 1)
    return [(np.maximum(d * 0.85, -p[..., 1]), WHITE), (ell(p, (0, 1.0, 0), (0.13, 0.05, 0.13)), WHITE)]

def pillow(p):
    x, y = np.abs(p[..., 0]), np.abs(p[..., 1])
    n = np.clip(1 - (x / 0.62) ** 2.6, 0, 1) * np.clip(1 - (y / 0.62) ** 2.6, 0, 1)
    pin = 0.55 + 0.045 * (np.maximum(x, y) < 9) * ((x * y) / 0.3)
    d2 = np.maximum(x, y) - pin
    th = 0.27 * np.sqrt(n) + 0.012
    return [(np.maximum(np.abs(p[..., 2]) - th, d2) * 0.6, WHITE)]

def teddy(p):
    m = mx(p); fur, pad = '#a9713f', '#e2c196'
    body = ell(p, (0, 0.52, 0), (0.43, 0.48, 0.38))
    head = ell(p, (0, 1.22, 0.05), (0.38, 0.35, 0.34))
    ears = ell(m, (0.3, 1.5, 0.0), (0.14, 0.14, 0.09))
    arm = cap(m, (0.34, 0.8, 0.05), (0.52, 0.42, 0.27), 0.13, 0.145)
    leg = cap(m, (0.24, 0.2, 0.1), (0.36, 0.19, 0.55), 0.17, 0.18)
    f = su(0.07, body, head, arm, leg); f = su(0.05, f, ears)
    fz = 0.006 * np.sin(p[..., 0] * 61) * np.sin(p[..., 1] * 57) * np.sin(p[..., 2] * 59)
    muzzle = ell(p, (0, 1.13, 0.33), (0.17, 0.13, 0.13)); belly = ell(p, (0, 0.52, 0.17), (0.28, 0.32, 0.24))
    inner = ell(m, (0.3, 1.5, 0.055), (0.085, 0.085, 0.06)); sole = ell(m, (0.375, 0.19, 0.655), (0.115, 0.115, 0.09))
    nose = ell(p, (0, 1.19, 0.45), (0.06, 0.042, 0.035)); eye = sph(m, (0.145, 1.29, 0.335), 0.04)
    glint = sph(p, (0.16, 1.305, 0.368), 0.012)
    glint = np.minimum(glint, sph(p, (-0.13, 1.305, 0.37), 0.012))
    red = '#b3202c'
    bow = np.minimum(su(0.02, ell(rot(m, (0.14, 0.9, 0.33), 'z', 0.35), (0.15, 0.9, 0.33), (0.15, 0.085, 0.05)), sph(p, (0, 0.9, 0.36), 0.055)), torus(rot(p, (0, 0.91, 0.02), 'x', 0.12), (0, 0.91, 0.02), 0.33, 0.035))
    return [(f + fz, fur), (muzzle, pad), (belly, pad), (inner, pad), (sole, pad), (nose, '#20130f'), (eye, '#120b09'), (glint, '#ffffff'), (bow, red)]

def cat(p):
    """团成一圈睡着的橘猫（躺在垫子上）"""
    a = np.linspace(-2.6, 1.15, 9)                            # 身体沿一段弧
    pts = [(np.cos(t) * 0.42 * 1.12, 0.36 + 0.05 * np.sin(i / 8 * np.pi), np.sin(t) * 0.42) for i, t in enumerate(a)]
    rs = [0.27, 0.34, 0.37, 0.37, 0.36, 0.34, 0.31, 0.27, 0.22]
    body = cap(p, pts[0], pts[1], rs[0], rs[1])
    for i in range(1, 8): body = smin(body, cap(p, pts[i], pts[i + 1], rs[i], rs[i + 1]), 0.12)
    H = V(0.02, 0.42, 0.60)                                   # 头，下巴搭在尾巴上，朝 +z
    q = rot(p, H, 'z', 0.22)
    head = ell(q, H, (0.27, 0.215, 0.23))
    head = su(0.05, head, ell(q, H + V(-0.0, -0.07, 0.17), (0.115, 0.075, 0.09)))
    qm = q.copy(); qm[..., 0] = np.abs(q[..., 0] - H[0]) + H[0]
    ear = cap(qm, H + V(0.15, 0.14, -0.02), H + V(0.2, 0.29, -0.03), 0.09, 0.018)
    ear = np.maximum(ear, -(cap(qm, H + V(0.155, 0.15, 0.06), H + V(0.2, 0.28, 0.035), 0.06, 0.008)))
    neck = cap(p, pts[8], H, 0.24, 0.2)
    tail = None; ta = np.linspace(-2.9, -5.05, 9)             # 尾巴绕到身前
    tp = [(np.cos(t) * 0.80, 0.17 - 0.01 * i, np.sin(t) * 0.76) for i, t in enumerate(ta)]
    for i in range(8):
        d = cap(p, tp[i], tp[i + 1], 0.13 - i * 0.004, 0.13 - (i + 1) * 0.004); tail = d if tail is None else smin(tail, d, 0.03)
    paw = cap(p, (0.34, 0.16, 0.62), (0.12, 0.13, 0.82), 0.1, 0.085)
    f = su(0.06, su(0.08, body, neck), head); f = su(0.03, f, ear); f = su(0.03, f, tail, paw)
    f = np.maximum(f, 0.02 - p[..., 1])
    def fur(v):
        base, dark, cream = hexc('#e39a4c'), hexc('#b86322'), hexc('#fbead0')
        ang = np.arctan2(v[:, 2], v[:, 0]); r = np.hypot(v[:, 0], v[:, 2])
        s = np.clip(np.sin(ang * 11 + np.sin(r * 9) * 0.6) * 2.2 - 0.7, 0, 1) * np.clip((v[:, 1] - 0.3) / 0.15, 0, 1)
        c = base + (dark - base) * s[:, None] * 0.75
        ql = v - H
        hs = np.clip(np.sin(ql[:, 0] * 48) * 2 - 0.6, 0, 1) * (np.abs(ql[:, 0]) < 0.13) * (ql[:, 1] > 0.1) * (length(ql) < 0.34)
        c = c + (dark - c) * hs[:, None] * 0.8
        mz = np.clip(1.6 - length((ql - V(0, -0.09, 0.2)) / V(0.13, 0.085, 0.12)) * 1.2, 0, 1)
        pw = np.clip(1.5 - length((v - V(0.12, 0.13, 0.84)) / V(0.13, 0.11, 0.12)), 0, 1)
        tl = np.clip(1.6 - length((v - V(*tp[-1])) / 0.2), 0, 1)
        w = np.maximum(np.maximum(mz, pw), tl)[:, None]
        return c + (cream - c) * w
    eye = None                                                # 闭着的眼睛：两道弯弧
    for s in (-1, 1):
        for i in range(4):
            t0, t1 = -0.9 + i * 0.45, -0.9 + (i + 1) * 0.45
            P = lambda t: H + V(s * 0.115 + 0.055 * np.sin(t), 0.005 - 0.035 * np.cos(t), 0.0)
            def on(c):
                k = 1 - ((c - H) / V(0.27, 0.215, 1))[:2] @ ((c - H) / V(0.27, 0.215, 1))[:2]
                return c + V(0, 0, 0.23 * np.sqrt(max(k, 0)) + 0.004)
            d = cap(q, on(P(t0)), on(P(t1)), 0.011); eye = d if eye is None else np.minimum(eye, d)
    nose = ell(q, H + V(0, -0.035, 0.262), (0.032, 0.021, 0.018))
    return [(f, fur), (eye, '#5a2c14'), (nose, '#d77f78')]

def bed(p):
    """猫窝：一圈软边"""
    a = np.arctan2(p[..., 2], p[..., 0])
    ring = torus(p, (0, 0.24, 0), 1.0, 0.24) + 0.012 * np.abs(np.sin(a * 13)) ** 8
    return [(su(0.1, ring, ell(p, (0, 0.1, 0), (0.98, 0.14, 0.98))), WHITE)]

def horse(p):
    m = p.copy(); m[..., 2] = np.abs(p[..., 2])
    cream = '#efe2cb'
    body = ell(p, (0, 1.35, 0), (0.72, 0.36, 0.32))
    chest = ell(p, (0.48, 1.45, 0), (0.33, 0.37, 0.28)); rump = ell(p, (-0.48, 1.4, 0), (0.35, 0.37, 0.31))
    neck = cap(p, (0.55, 1.55, 0), (0.92, 2.2, 0), 0.25, 0.16)
    head = cap(p, (0.93, 2.28, 0), (1.3, 2.0, 0), 0.17, 0.105)
    ear = cap(m, (0.86, 2.4, 0.08), (0.86, 2.56, 0.1), 0.05, 0.015)
    legs = su(0.03, cap(m, (0.5, 1.2, 0.17), (0.72, 0.4, 0.24), 0.14, 0.075), cap(m, (-0.5, 1.2, 0.18), (-0.74, 0.4, 0.24), 0.16, 0.075))
    f = su(0.12, body, chest, rump, neck); f = su(0.07, f, head, legs); f = su(0.03, f, ear)
    hoof = np.minimum(cap(m, (0.735, 0.36, 0.245), (0.75, 0.28, 0.25), 0.095), cap(m, (-0.755, 0.36, 0.245), (-0.77, 0.28, 0.25), 0.095))
    r = np.sqrt(p[..., 0] ** 2 + (p[..., 1] - 3.15) ** 2)     # 弧形摇杆
    rock = np.sqrt(np.maximum(np.abs(r - 3.02) - 0.05, 0) ** 2 + np.maximum(np.abs(m[..., 2] - 0.27) - 0.035, 0) ** 2) - 0.03
    rock = np.maximum(rock, np.maximum(np.abs(p[..., 0]) - 1.5, p[..., 1] - 1.0))
    bars = np.minimum(cap(m, (1.05, 0.31, 0), (1.05, 0.31, 0.3), 0.045), cap(m, (-1.05, 0.31, 0), (-1.05, 0.31, 0.3), 0.045))
    mane = None
    for i in range(7):
        t = i / 6; c = (0.36 + 0.5 * t, 1.78 + 0.62 * t, 0.0); d = ell(rot(p, c, 'z', 0.5), c, (0.16, 0.12, 0.085)); mane = d if mane is None else smin(mane, d, 0.04)
    mane = smin(mane, ell(p, (1.0, 2.44, 0), (0.12, 0.07, 0.07)), 0.05)
    tail = su(0.08, cap(p, (-0.78, 1.55, 0), (-1.02, 1.35, 0), 0.08, 0.13), cap(p, (-1.02, 1.35, 0), (-1.1, 0.88, 0), 0.13, 0.04))
    sad = np.maximum(ell(p, (-0.02, 1.38, 0), (0.42, 0.42, 0.385)), np.maximum(1.42 - p[..., 1] - 0.0 * p[..., 0], np.abs(p[..., 0] + 0.02) - 0.34))
    girth = np.maximum(ell(p, (0, 1.35, 0), (0.75, 0.385, 0.345)), np.abs(p[..., 0] + 0.02) - 0.05)
    bridle = np.minimum(torus(rot(p, (1.12, 2.13, 0), 'z', -0.65), (1.12, 2.13, 0), 0.135, 0.02, 0), cap(p, (0.98, 2.22, -0.32), (0.98, 2.22, 0.32), 0.035))
    eye = sph(m, (1.03, 2.25, 0.135), 0.032)
    return [(f, cream), (hoof, '#4a2f20'), (np.minimum(rock, bars), '#a32630'), (mane, '#7a4a28'), (tail, '#7a4a28'), (np.minimum(sad, girth), '#b02a34'), (bridle, '#d2a04a'), (eye, '#160e0b')]

def stocking(p):
    leg = cap(p, (0, -0.1, 0), (0.02, -0.92, 0), 0.25, 0.23); foot = cap(p, (0.0, -1.0, 0), (-0.42, -1.12, 0), 0.25, 0.19)
    q = p * V(1, 1, 1.7)
    leg = cap(q, (0, -0.1, 0), (0.02, -0.92, 0), 0.25, 0.23); foot = cap(q, (0.0, -1.0, 0), (-0.42, -1.12, 0), 0.25, 0.19)
    d = su(0.12, leg, foot) + 0.012 * np.sin(p[..., 1] * 16 + p[..., 0] * 7) * np.exp(-((p[..., 1] + 0.75) / 0.25) ** 2)
    return [(np.maximum(d * 0.7, p[..., 1] + 0.02), WHITE)]
def cuff(p):
    fz = 0.012 * np.sin(p[..., 0] * 47) * np.sin(p[..., 1] * 43) * np.sin(p[..., 2] * 45)
    return [(box(p, (0, 0, 0), (0.32, 0.15, 0.22), 0.13) + fz, WHITE)]

def bow(p):
    m = mx(p); o = []
    q = rot(m, (0, 0.1, 0), 'z', 0.42)                        # 两个环
    u, w = q[..., 0], q[..., 1] - 0.1
    ring = np.sqrt(((u - 0.27) / 1.0) ** 2 + (w * 1.75 / (0.55 + 0.9 * np.clip(u / 0.5, 0, 1))) ** 2)
    loop = np.maximum(np.abs(ring - 0.24) - 0.022, np.abs(p[..., 2]) - (0.05 + 0.14 * np.clip(u / 0.4, 0, 1))) * 0.6
    knot = box(p, (0, 0.1, 0), (0.075, 0.08, 0.085), 0.05)
    t = rot(m, (0, 0.06, 0), 'y', 0.6)
    tail = box(rot(t, (0, 0.05, 0), 'z', -0.12), (0.3, 0.035, 0.0), (0.28, 0.018, 0.075), 0.015)
    return [(np.minimum(np.minimum(loop, knot), tail), WHITE)]

def snowman(p):
    """毛绒雪人"""
    m = mx(p); wh = '#f3efe8'
    fz = 0.008 * np.sin(p[..., 0] * 51) * np.sin(p[..., 1] * 47) * np.sin(p[..., 2] * 49)
    f = su(0.06, ell(p, (0, 0.55, 0), (0.62, 0.56, 0.58)), ell(p, (0, 1.38, 0), (0.42, 0.4, 0.4))); f = su(0.06, f, ell(rot(m, (0.6, 0.72, 0.1), 'z', -0.6), (0.62, 0.72, 0.12), (0.13, 0.24, 0.13)))
    scarf = np.minimum(torus(p, (0, 1.05, 0), 0.38, 0.105), box(rot(p, (0.2, 0.95, 0.45), 'z', 0.18), (0.2, 0.72, 0.53), (0.12, 0.3, 0.045), 0.04))
    hat = np.maximum(ell(p, (0, 1.66, -0.02), (0.41, 0.46, 0.4)), 1.62 - p[..., 1]); brim = torus(p, (0, 1.64, -0.02), 0.37, 0.085)
    pom = sph(p, (0, 2.17, -0.02), 0.14) + fz * 2
    nose = cap(p, (0, 1.38, 0.38), (0.02, 1.36, 0.66), 0.06, 0.015)
    dots = np.minimum(sph(m, (0.14, 1.48, 0.36), 0.04), np.minimum(sph(p, (0, 0.78, 0.55), 0.05), sph(p, (0, 0.55, 0.585), 0.05)))
    return [(f + fz, wh), (scarf, '#b3202c'), (hat, '#2f5a48'), (np.minimum(brim, 9), wh), (pom, wh), (nose, '#e2772c'), (dots, '#1c1614')]


# 名字: (函数, 范围, 格子大小, 目标三角形数)
ITEMS = {
    'armchair': (armchair, [(-1.45, 1.45), (-0.05, 3.4), (-1.55, 1.3)], 0.032, 9000),
    'sofa': (sofa, [(-2.95, 2.95), (-0.05, 2.95), (-1.6, 1.45)], 0.042, 6500),
    'pouf': (pouf, [(-1.1, 1.1), (-0.06, 1.15), (-1.1, 1.1)], 0.035, 1600),
    'pillow': (pillow, [(-0.75, 0.75), (-0.75, 0.75), (-0.35, 0.35)], 0.016, 1100),
    'teddy': (teddy, [(-0.75, 0.75), (-0.05, 1.75), (-0.5, 0.85)], 0.019, 5200),
    'cat': (cat, [(-1.05, 1.05), (-0.03, 0.9), (-1.0, 1.05)], 0.017, 5600),
    'catbed': (bed, [(-1.35, 1.35), (-0.1, 0.6), (-1.35, 1.35)], 0.035, 1500),
    'horse': (horse, [(-1.65, 1.65), (-0.05, 2.7), (-0.42, 0.42)], 0.02, 6200),
    'stocking': (stocking, [(-0.75, 0.4), (-1.5, 0.05), (-0.25, 0.25)], 0.02, 700),
    'cuff': (cuff, [(-0.42, 0.42), (-0.25, 0.25), (-0.32, 0.32)], 0.02, 500),
    'bow': (bow, [(-0.65, 0.65), (-0.1, 0.55), (-0.28, 0.28)], 0.011, 900),
    'snowman': (snowman, [(-0.95, 0.95), (-0.05, 2.4), (-0.75, 0.8)], 0.024, 5000),
}


def mesh_part(fn, i, rng, h):
    """单独给一个部件取网格：小零件（眼睛、鼻子）自动用更细的格子，边界干净"""
    def grid(rng, h):
        ax = [np.arange(a, b + h, h, np.float32) for a, b in rng]
        return ax, np.stack(np.meshgrid(*ax, indexing='ij'), -1)
    ax, P = grid(rng, h)
    k = np.argwhere(fn(P)[i][0] < h)
    if not len(k): return None
    sub = [(ax[j][k[:, j].min()] - 2 * h, ax[j][k[:, j].max()] + 2 * h) for j in range(3)]
    fine = min(h, max(max(q - p for p, q in sub) - 4 * h, h) / 26)
    ax, P = grid(sub, fine)
    d = fn(P)[i][0]
    if d.min() > 0 or d.max() < 0: return None
    v, f, _, _ = marching_cubes(d, 0, spacing=(fine,) * 3)
    return (v + V(*[a[0] for a in ax])).astype(np.float32), f.astype(np.uint32), fine

def build(name):
    fn, rng, h, tris = ITEMS[name]
    n_parts = len(fn(np.zeros((1, 3), np.float32)))
    raw = [mesh_part(fn, i, rng, h) for i in range(n_parts)]
    area = [0 if m is None else np.sqrt(length(np.cross(m[0][m[1][:, 1]] - m[0][m[1][:, 0]], m[0][m[1][:, 2]] - m[0][m[1][:, 0]])).sum()) for m in raw]
    ev = lambda q: np.min([x[0] for x in fn(q)], 0)
    vs, ns, fs, ids, off = [], [], [], [], 0
    for i, m in enumerate(raw):
        if m is None: continue
        v, f, e = m; goal = max(90, tris * area[i] / sum(area))
        if len(f) > goal: v, f = fast_simplification.simplify(v, f, 1 - goal / len(f), agg=3)
        v = v.astype(np.float32); own = lambda q: fn(q)[i][0]
        n = np.stack([own(v + V(*(e * np.eye(3)[j]))) - own(v - V(*(e * np.eye(3)[j]))) for j in range(3)], -1)
        n /= np.maximum(length(n)[:, None], 1e-9)
        if n_parts > 1:                                     # 埋在别的部件里面的三角形不要
            other = np.min([x[0] for j, x in enumerate(fn(v)) if j != i], 0)
            f = f[~(other[f] < -0.012).all(1)]
        if not len(f): continue
        face = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
        if (face * n[f[:, 0]]).sum() < 0: f = f[:, ::-1]
        use, inv = np.unique(f, return_inverse=True); v, n, f = v[use], n[use], inv.reshape(-1, 3)
        vs.append(v); ns.append(n); fs.append(f + off); ids.append(np.full(len(v), i)); off += len(v)
    v, n, f, idx = np.concatenate(vs), np.concatenate(ns), np.concatenate(fs), np.concatenate(ids)
    # 颜色再乘上沿法线采样的遮蔽
    parts = fn(v); col = np.zeros((len(v), 3))
    for i, (_, c) in enumerate(parts):
        k = idx == i
        if k.any(): col[k] = c(v)[k] if callable(c) else hexc(c)
    S = max(b - a for a, b in rng); ao = np.zeros(len(v)); w = 1.0
    for t in (0.015, 0.035, 0.07, 0.13):
        s = t * S; ao += w * np.clip(s - ev(v + n * s), 0, None) / s; w *= 0.75
    ao = np.clip(1 - 0.42 * ao, 0.18, 1)
    col = np.clip(col * ao[:, None], 0, 1)
    print(f'{name:9} 顶点 {len(v):6} 三角 {len(f):6}')
    return v, n.astype(np.float32), col, f.astype(np.uint32)


def write_glb(path, meshes):
    blob, views, accs, ms, nodes = b'', [], [], [], []
    def add(arr, target, ctype, typ, **kw):
        nonlocal blob
        b = arr.tobytes(); b += b'\0' * (-len(b) % 4)
        views.append({'buffer': 0, 'byteOffset': len(blob), 'byteLength': len(b), 'target': target}); blob += b
        accs.append({'bufferView': len(views) - 1, 'componentType': ctype, 'count': len(arr), 'type': typ, **kw}); return len(accs) - 1
    for name, (v, n, c, f) in meshes.items():
        ca = np.concatenate([np.round(c * 255), np.full((len(c), 1), 255)], 1).astype(np.uint8)
        at = {'POSITION': add(v, 34962, 5126, 'VEC3', min=v.min(0).tolist(), max=v.max(0).tolist()), 'NORMAL': add(n, 34962, 5126, 'VEC3'), 'COLOR_0': add(ca, 34962, 5121, 'VEC4', normalized=True)}
        ms.append({'name': name, 'primitives': [{'attributes': at, 'indices': add(f.reshape(-1), 34963, 5125, 'SCALAR')}]}); nodes.append({'mesh': len(ms) - 1, 'name': name})
    js = json.dumps({'asset': {'version': '2.0'}, 'scene': 0, 'scenes': [{'nodes': list(range(len(nodes)))}], 'nodes': nodes, 'meshes': ms, 'accessors': accs, 'bufferViews': views, 'buffers': [{'byteLength': len(blob)}]}).encode()
    js += b' ' * (-len(js) % 4)
    with open(path, 'wb') as o: o.write(struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(blob)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(blob), 0x004E4942) + blob)


if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor
    names = sys.argv[2:] or list(ITEMS)
    with ProcessPoolExecutor(3) as ex: write_glb(sys.argv[1], dict(zip(names, ex.map(build, names))))
