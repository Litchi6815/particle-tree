#!/usr/bin/env python3
"""画小屋的材质贴图：松木墙板、石砌壁炉、绒布纹理、波斯地毯。全部由代码生成，没有第三方素材。

需要：pip install numpy scipy pillow
用法：python3 tools/textures.py vendor/room
"""
import sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
from scipy.spatial import cKDTree

out = sys.argv[1]
R = np.random.default_rng(12)

def noise(h, w, fy, fx, oct=4, rng=R):
    """上下左右都能无缝拼接的噪声；fy/fx 是每个方向的起伏次数"""
    o, a, t = np.zeros((h, w)), 1.0, 0.0
    for i in range(oct):
        ny, nx = max(1, int(fy * 2 ** i)), max(1, int(fx * 2 ** i)); g = rng.random((ny, nx))
        y, x = np.mgrid[0:h, 0:w]
        o += a * map_coordinates(g, [y * ny / h, x * nx / w], order=3, mode='grid-wrap'); t += a; a *= 0.5
    return o / t
def hexc(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float) / 255
def ramp(t, *cs):
    xs = np.linspace(0, 1, len(cs)); c = np.array([hexc(x) for x in cs]); t = np.clip(t, 0, 1)
    return np.stack([np.interp(t, xs, c[:, i]) for i in range(3)], -1)
def normal(hgt, k):
    dx = (np.roll(hgt, -1, 1) - np.roll(hgt, 1, 1)) * k; dy = (np.roll(hgt, -1, 0) - np.roll(hgt, 1, 0)) * k
    n = np.stack([-dx, dy, np.ones_like(dx)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    return n * 0.5 + 0.5
def save(name, img, q=80): Image.fromarray((np.clip(img, 0, 1) * 255).round().astype(np.uint8)).save(f'{out}/{name}', quality=q, subsampling=0 if '_n' in name else 2, progressive=True)

def planks(S=1024, n=6):
    """蜂蜜色松木板，竖向木纹、年轮、木节，板缝有倒角"""
    col, hgt = np.zeros((S, S, 3)), np.zeros((S, S)); W = S // n
    for i in range(n):
        x0 = i * S // n; x1 = (i + 1) * S // n; w = x1 - x0; r = np.random.default_rng(40 + i)
        y, x = np.mgrid[0:S, 0:w]; u = x / w - 0.5
        bend = (noise(S, w, 3, 1, 3, r) - 0.5) * 0.9
        warp = np.zeros((S, w)); knot = np.zeros((S, w)); 
        for _ in range(r.integers(1, 4)):                    # 木节：周围的木纹绕着走
            ky, kx, kr = r.random() * S, r.uniform(-0.28, 0.28), r.uniform(0.035, 0.075)
            dy = (y - ky + S / 2) % S - S / 2; d = np.sqrt((dy / w * 0.55) ** 2 + (u - kx) ** 2)
            warp += np.sign(u - kx) * kr * 1.5 * np.exp(-(d / (kr * 2.6)) ** 2); knot = np.maximum(knot, np.exp(-(d / kr) ** 4))
        c0 = r.uniform(-0.5, 0.5); rings = (u - warp + bend * 0.35 + c0) * r.uniform(7, 11)
        cath = np.abs((rings + 1.2 * noise(S, w, 2, 2, 3, r)) % 1 - 0.5) * 2
        fine = noise(S, w, 5, 60, 3, r); pore = noise(S, w, 14, 150, 2, r)
        t = 0.5 + 0.30 * (cath ** 1.6 - 0.4) + 0.32 * (fine - 0.5) + 0.22 * (pore - 0.5) + r.uniform(-0.12, 0.12)
        c = ramp(t, '#8a5428', '#b67a42', '#d19a5c', '#e2b57a')
        c = c * (1 - knot[..., None]) + ramp(0.5 + 0.5 * np.sin(knot * 14), '#4a2611', '#7a4520') * knot[..., None]
        e = np.minimum(x, w - 1 - x) / 7.0; bev = np.clip(e, 0, 1)
        c *= (0.28 + 0.72 * bev ** 0.7)[..., None]
        col[:, x0:x1] = c; hgt[:, x0:x1] = bev * 1.0 + 0.10 * (cath - 0.5) + 0.12 * (pore - 0.5) - 0.25 * knot
    save('planks.jpg', col, 74); nn = normal(gaussian_filter(hgt, 0.7, mode='wrap'), 1.6)
    Image.fromarray((nn * 255).astype(np.uint8)).resize((512, 512), Image.LANCZOS).save(f'{out}/planks_n.jpg', quality=72, progressive=True)

def stones(S=1024):
    """不规则的毛石墙：每块石头鼓起来、颜色不同，灰浆凹进去"""
    r = np.random.default_rng(5); pts = []
    rows = 9                                                  # 大致成行，石头横着更长
    for j in range(rows):
        x = r.random() * 0.1; 
        while x < 1: pts.append((x, (j + 0.5 + r.uniform(-0.22, 0.22)) / rows)); x += r.uniform(0.09, 0.21)
    pts = np.array(pts); pts = pts[(pts[:, 0] < 0.97) | (pts[:, 0] < 1)]
    asp = V = np.array([1.0, 1.75]); tile = np.array([(a, b) for a in (-1, 0, 1) for b in (-1, 0, 1)])
    P = (pts[None] + tile[:, None]).reshape(-1, 2); ids = np.tile(np.arange(len(pts)), 9)
    y, x = np.mgrid[0:S, 0:S] / S
    x2 = x + (noise(S, S, 7, 7, 4) - 0.5) * 0.045; y2 = y + (noise(S, S, 7, 7, 4) - 0.5) * 0.045
    d, k = cKDTree(P * asp).query(np.stack([x2, y2], -1).reshape(-1, 2) * asp, k=2)
    a, b = P[k[:, 0]] * asp, P[k[:, 1]] * asp; q = np.stack([x2, y2], -1).reshape(-1, 2) * asp
    ed = (((a + b) / 2 - q) * (b - a) / np.linalg.norm(b - a, axis=1, keepdims=True)).sum(1).reshape(S, S)
    sid = ids[k[:, 0]].reshape(S, S)
    m = np.clip((ed - 0.007) / 0.012, 0, 1); m = m * m * (3 - 2 * m); dome = np.clip(ed / 0.055, 0, 1) ** 0.55
    rough = noise(S, S, 10, 10, 6); grit = noise(S, S, 90, 90, 3); vein = noise(S, S, 5, 16, 5)
    tint = np.array([hexc(c) for c in ['#8d8379', '#a3968a', '#776f69', '#b0a08c', '#8a7a6a', '#6f6b6a', '#9c8a78', '#847a74']])[r.integers(0, 8, len(pts))]
    c = tint[sid] * (0.62 + 0.5 * rough + 0.25 * (grit - 0.5) + 0.3 * (vein - 0.5))[..., None] * (0.72 + 0.28 * dome)[..., None]
    mort = hexc('#5b5048') * (0.7 + 0.5 * grit)[..., None]
    c = mort * (1 - m[..., None]) + c * m[..., None]
    lift = r.uniform(0.75, 1.1, len(pts))[sid]
    h = m * (0.55 + 0.6 * dome) * lift * 5 + 2.2 * rough * m + 0.6 * grit
    save('stone.jpg', c, 76); nn = normal(gaussian_filter(h, 1.0, mode='wrap'), 1.0)
    Image.fromarray((nn * 255).astype(np.uint8)).resize((512, 512), Image.LANCZOS).save(f'{out}/stone_n.jpg', quality=78, progressive=True)

def boucle(S=256):
    """绒布/圈圈绒的凹凸"""
    r = np.random.default_rng(9); p = r.random((900, 2)); P = (p[None] + np.array([(a, b) for a in (-1, 0, 1) for b in (-1, 0, 1)])[:, None]).reshape(-1, 2)
    y, x = np.mgrid[0:S, 0:S] / S; d, _ = cKDTree(P).query(np.stack([x, y], -1)); 
    h = np.clip(1 - d / 0.03, 0, 1) ** 0.6 * 2 + noise(S, S, 60, 60, 2)
    save('boucle_n.jpg', normal(gaussian_filter(h, 0.8, mode='wrap'), 1.0), 80)

def rug(W=1024, H=768):
    """褪色的波斯地毯：中央奖章、四角、层层花边，左右上下对称"""
    S = 2; w, h = W // 2, H // 2; y, x = np.mgrid[0:h, 0:w].astype(float); X = (w - x) ; Y = (h - y)    # X,Y：离中心
    ex, ey = x, y; e = np.minimum(ex, ey)                     # 离边的距离
    red, navy, cream, teal, gold, rose = [hexc(c) for c in ('#8e2b2c', '#22334f', '#e5d3ae', '#3f665f', '#b98d4a', '#c07a62')]
    c = np.ones((h, w, 3)) * red
    def put(mask, col): c[mask] = col
    r8 = np.abs(X) / 250 + np.abs(Y) / 190; ang = np.arctan2(Y, X); rr = np.hypot(X / 1.25, Y)
    # 底纹：缠枝花（小花按错开的格子排，外加弯曲的藤）
    vine = np.abs(np.sin(X * 0.045 + 1.6 * np.sin(Y * 0.05)) + np.cos(Y * 0.052 + 1.4 * np.sin(X * 0.043))); put(vine < 0.075, gold)
    def flowers(sx, sy, R0, cols, mask, ox=0, oy=0):
        gx, gy = np.round((X - ox) / sx), np.round((Y - oy) / sy); od = (gy % 2) * sx / 2; gx = np.round((X - ox - od) / sx)
        dx, dy = X - ox - od - gx * sx, Y - oy - gy * sy; d = np.hypot(dx, dy); a = np.arctan2(dy, dx); pet = R0 * (0.72 + 0.28 * np.cos(6 * a))
        k = ((gx + gy) % len(cols)).astype(int)
        for i, cc in enumerate(cols): put(mask & (d < pet) & (k == i), cc)
        put(mask & (d < R0 * 0.36), gold); put(mask & (d < R0 * 0.16), navy)
    fld = e > 104; flowers(58, 50, 15, [cream, teal, rose], fld)
    # 奖章：曲边
    lob = lambda s: rr / s * (1 + 0.075 * np.cos(ang * 16)) + 0.0
    for s, cc in ((205, gold), (199, navy)): put(lob(s) < 1, cc)
    flowers(40, 36, 10, [rose, cream], lob(190) < 1)
    for s, cc in ((128, gold), (123, cream)): put(lob(s) < 1, cc)
    flowers(34, 30, 9, [red, teal], lob(116) < 1)
    for s, cc in ((66, gold), (62, red), (34, cream), (28, navy), (12, gold)): put(lob(s) < 1, cc)
    # 四角
    q = np.hypot((x - 104) / 1.25, y - 104) * (1 + 0.06 * np.cos(np.arctan2(y - 104, x - 104) * 20)); co = fld & (q < 128); put(co, gold); co = fld & (q < 123); put(co, teal); flowers(38, 34, 10, [cream, rose], fld & (q < 116))
    # 花边
    for a, b, cc in ((0, 104, navy), (0, 10, red), (10, 14, cream), (14, 28, teal), (28, 32, gold), (86, 90, gold), (90, 100, red), (100, 104, cream)): put((e >= a) & (e < b), cc)
    along = np.where(ex < ey, Y, X); ac = np.abs(e - 59); mid = (e > 34) & (e < 84)
    t = (along % 64) - 32; put(mid & (np.abs(e - 59 - 13 * np.sin(along * np.pi / 32)) < 2.2), gold)
    d = np.hypot(t, e - 59); a = np.arctan2(e - 59, t); put(mid & (d < 19 * (0.75 + 0.25 * np.cos(8 * a))), rose); put(mid & (d < 11 * (0.8 + 0.2 * np.cos(8 * a))), cream); put(mid & (d < 4.5), red)
    for a0, b0, p in ((16, 26, 18), (91, 99, 14)): z = (e >= a0) & (e < b0) & (np.abs((along % p) - p / 2) + np.abs(e - (a0 + b0) / 2) < 5); put(z, cream)
    full = np.concatenate([np.concatenate([c, c[:, ::-1]], 1), np.concatenate([c, c[:, ::-1]], 1)[::-1]], 0)
    full = gaussian_filter(full, (0.6, 0.6, 0))
    wear = noise(H, W, 5, 6, 4)[..., None]; weave = (0.9 + 0.1 * np.sin(np.arange(H) * np.pi / 1.5))[:, None, None] * (0.93 + 0.14 * R.random((H, W, 1)))
    abr = (0.94 + 0.12 * noise(H, W, 90, 3, 2))[..., None]    # 手织毯的横向色差
    g = full.mean(-1, keepdims=True); full = full + (g * 0.75 + 0.18 - full) * np.clip((wear - 0.45) * 0.9, 0, 0.35)
    save('rug.jpg', full * weave * abr * 1.05, 78)

planks(); stones(); boucle(); rug()
