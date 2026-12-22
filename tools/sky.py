# 给每个场景画一张动漫感的全景天空：渐变、星河、卷云、一团团小球堆出来的积云，存成 vendor/sky/<场景>.jpg。
# 用法：pip install numpy scipy pillow；python3 tools/sky.py [场景…]（不写就全部重画，一张约 50 秒）
# 图里横向是方位角 -85°～85°（0 是正后方），纵向是仰角 -8°～56°。
import sys, os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G, map_coordinates
W, H, AZ, E0, E1 = 4096, 1540, 85., -8., 56.
ppd = W / (2 * AZ)
az = np.linspace(-AZ, AZ, W, dtype=np.float32)[None]; el = np.linspace(E1, E0, H, dtype=np.float32)[:, None]
X = lambda a: (a + AZ) * ppd
Y = lambda e: (E1 - e) / (E1 - E0) * H
hexc = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
full = lambda v: np.broadcast_to(v, (H, W))
def ramp(v, stops):
    xs = [s[0] for s in stops]; cs = np.array([hexc(s[1]) for s in stops])
    return np.stack([np.interp(v, xs, cs[:, i]) for i in range(3)], -1).astype(np.float32)

# 云的四层颜色：暗部、中间、受光、最亮，每层从云底到云顶渐变；rim 是逆光镶边
PAL = {
    'pink': dict(dark=['#9a78bc', '#6c62b4', '#5560b4'], mid=['#dc8cae', '#b57cc4', '#a487d6'], lit=['#ffa884', '#ffb79a', '#ffc9c0'], hot=['#ffd49a', '#ffe4b8', '#fff0d8'], rim='#ffdca0'),
    'orange': dict(dark=['#b06a86', '#6f5a9a', '#4f5796'], mid=['#f0907a', '#c878a0', '#9a78b8'], lit=['#ff9c58', '#ffb070', '#ffc894'], hot=['#ffd070', '#ffe098', '#fff2cc'], rim='#ffe0a0'),
    'day': dict(dark=['#a8c4e4', '#8fb2de', '#7fa6da'], mid=['#c8dcf0', '#b6d2ee', '#a9caee'], lit=['#f0f4f8', '#f6fafe', '#ffffff'], hot=['#fffaf0', '#ffffff', '#ffffff'], rim='#ffffff'),
    'spring': dict(dark=['#c4c0e4', '#aebce6', '#a0b6e8'], mid=['#e4cfe8', '#cfd2f2', '#c2d2f4'], lit=['#ffeaf0', '#fff4f6', '#ffffff'], hot=['#fff6ee', '#fffdfa', '#ffffff'], rim='#ffffff'),
    'gold': dict(dark=['#c89a9a', '#94a0c8', '#7c98cc'], mid=['#ecc0a4', '#c8c0d0', '#a8bce0'], lit=['#ffe0b0', '#ffeecc', '#fff6e4'], hot=['#fff0c8', '#fff8e4', '#ffffff'], rim='#fff4d0'),
    'night': dict(dark=['#2f4684', '#22356e', '#1b2c62'], mid=['#4562a4', '#34508e', '#2b4684'], lit=['#7090cc', '#6586c6', '#6a8ccc'], hot=['#a8c4ee', '#a6c4f0', '#b8d2f6'], rim='#cfe2ff'),
    'warmnight': dict(dark=['#5a4684', '#34357a', '#262c68'], mid=['#8a5a94', '#54509a', '#3f4690'], lit=['#c87c98', '#8a72b8', '#7078c0'], hot=['#f0a890', '#b898d0', '#a4a8e0'], rim='#ffc8a8'),
    'violet': dict(dark=['#7a5ac0', '#5442a4', '#46389a'], mid=['#b078d8', '#8460c8', '#6c54bc'], lit=['#f0a0dc', '#d49aec', '#c4a4f4'], hot=['#ffd0e8', '#f6d8ff', '#f0e4ff'], rim='#ffe0f4'),
    'mist': dict(dark=['#a4b8bc', '#96aab4', '#8a9fae'], mid=['#bccbcc', '#b0c0c6', '#a6b8c2'], lit=['#d6e0de', '#d2dcde', '#ccd8de'], hot=['#eaf0ea', '#e8eeec', '#e4ecee'], rim='#f4f8f0'),
    'snowdusk': dict(dark=['#a890b8', '#7c84b8', '#6a7cb8'], mid=['#dcaab4', '#ac9cc8', '#96a0d0'], lit=['#ffc8a8', '#f8ccc0', '#ecd0d8'], hot=['#ffe4bc', '#ffecd4', '#fff4ea'], rim='#ffe8c8'),
}
BIG = [(-70, 3, 40, 9, 1, .55), (-30, 2.5, 34, 6, 2, .55), (8, 2.5, 36, 7, 3, .5), (48, 3, 44, 9, 4, .5), (78, 3, 30, 10, 24, .5), (-58, 5, 34, 19, 5, .2), (62, 4, 46, 23, 6, .18), (27, 4, 34, 27, 8, .05), (-34, 3, 24, 12, 9, .22), (4, 2.5, 22, 8.5, 10, .25), (-80, 3, 30, 26, 12, .1), (44, 2.6, 30, 10, 11, .12), (-14, 2, 20, 4, 14, .3)]
# 主云在左边，右边低
LEFT = [(60, 5, 44, 9, 31, .5), (10, 4, 40, 8, 32, .5), (-60, 4, 40, 12, 33, .45), (-30, 5, 36, 27, 34, .05), (-62, 5, 34, 20, 35, .15), (-8, 4, 24, 13, 36, .15), (34, 5, 30, 15, 37, .2), (68, 5, 34, 20, 38, .15), (14, 3, 22, 7, 39, .25)]
LOW = [(-66, 5, 44, 9, 41, .5), (-20, 5, 40, 8, 42, .5), (30, 5, 44, 9, 43, .45), (72, 5, 34, 9, 44, .5), (-46, 6, 30, 13, 45, .2), (12, 6, 26, 11, 46, .2), (52, 6, 30, 14, 47, .2), (-12, 5, 20, 6, 48, .3), (-78, 6, 22, 13, 49, .25)]
FEW = [(-52, 9, 26, 9, 51, .25), (22, 10, 24, 10, 52, .15), (-10, 7, 18, 5, 53, .35), (58, 11, 28, 11, 54, .2), (-76, 12, 20, 7, 55, .3), (0, 24, 12, 3.5, 56, .4), (40, 27, 14, 4, 57, .4), (-34, 25, 16, 4.5, 58, .35)]
SEA = [(a, -6, 34, 9 + (i * 37 % 7), 60 + i, .35) for i, a in enumerate(range(-84, 90, 24))] + [(a, -8, 30, 8 + (i * 23 % 6), 70 + i, .08) for i, a in enumerate(range(-74, 86, 21))]
# base/cool：靠近太阳和远离太阳两套渐变；L：光从哪来（左右、上、向前）；stars、mw 星星和银河的多少
SKIES = {
 'shengdan': dict(seed=7, sun=(-13, 1.5), base=[(-8, '#f7b38f'), (0, '#ffd0a0'), (3, '#ffb58c'), (8, '#f58ea0'), (15, '#b878c8'), (24, '#6a6fd0'), (35, '#3356b4'), (46, '#1b3488'), (56, '#101f60')], cool=[(-8, '#c98fc0'), (0, '#f2a6b4'), (5, '#d98cc0'), (12, '#8d74cc'), (22, '#4b62c2'), (35, '#2648a2'), (46, '#16307e'), (56, '#0d1a56')], glow='#ffcf80', gk=1, stars=1, mw=1, ci=('#ffb0b4', '#a9a8ec', .62), pal='pink', clouds=BIG, hz='#ffc6a4', valley=True),
 'yuandan': dict(seed=11, sun=(10, -1), base=[(-8, '#e08a90'), (0, '#ff9c8c'), (4, '#d878a0'), (10, '#8a5cb4'), (18, '#4a4aa8'), (30, '#253688'), (56, '#0b1550')], cool=[(-8, '#8a6ab0'), (0, '#a86cac'), (6, '#6a56ac'), (14, '#3a429a'), (28, '#1e2f7e'), (56, '#0a134a')], glow='#ff9a80', gk=.5, stars=.8, mw=.4, ci=('#e88ab0', '#6a78cc', .4), pal='warmnight', clouds=[(c[0], c[1] + 1, c[2], c[3] * .85, c[4], c[5]) for c in LOW], hz='#f0a0a0'),
 'chunjie': dict(seed=12, sun=(4, -3), base=[(-8, '#a86a90'), (0, '#d07a88'), (5, '#8a5a9c'), (12, '#46489a'), (24, '#22347e'), (56, '#0a1448')], cool=[(-8, '#6a5a98'), (0, '#7a609e'), (7, '#46509e'), (18, '#26398a'), (56, '#0a1446')], glow='#ff8a60', gk=.4, stars=1.1, mw=.7, ci=('#a878b0', '#5a70c4', .4), pal='warmnight', clouds=[(c[0] + 8, c[1] + 4, c[2], c[3] * .8, c[4] + 100, c[5]) for c in LOW], hz='#c07a90'),
 'yuanxiao': dict(seed=13, sun=(-26, 20), base=[(-8, '#8a7ab4'), (0, '#a884b0'), (6, '#5c68b0'), (14, '#33529c'), (28, '#1c3a80'), (56, '#0a1b50')], cool=[(-8, '#6a70a8'), (0, '#7478b0'), (7, '#3f5aa4'), (18, '#224488'), (56, '#0a1a4c')], glow='#a8c8ff', gk=.35, stars=.8, mw=.3, ci=('#90a0d8', '#7090d4', .4), pal='night', clouds=[(c[0] - 4, c[1] + 3, c[2], c[3] * .8, c[4] + 200, c[5]) for c in LEFT], hz='#9a88b8'),
 'qingming': dict(seed=14, sun=(12, 14), base=[(-8, '#d8e4dc'), (0, '#e2ebe2'), (10, '#cfdedc'), (24, '#a8c0c8'), (56, '#7898a8')], cool=[(-8, '#c8d8d4'), (0, '#d0deda'), (12, '#b4c8cc'), (28, '#90abb8'), (56, '#6c8a9c')], glow='#fffbe0', gk=.45, stars=0, mw=0, ci=('#e4ece8', '#c4d4d8', .7), pal='mist', L=(.3, .8, .4), clouds=[(-60, 9, 50, 13, 81, .55), (0, 13, 54, 10, 82, .6), (56, 9, 50, 14, 83, .5), (-26, 22, 46, 9, 84, .5), (34, 26, 46, 9, 85, .5), (-70, 30, 40, 9, 86, .5)], hz='#e8f0e8', soft=1),
 'duanwu': dict(seed=15, sun=(-50, 45), base=[(-8, '#d8f0ee'), (0, '#d4eef2'), (6, '#a4dcee'), (16, '#5cb4e4'), (30, '#2a86d0'), (56, '#1258a8')], cool=[(-8, '#cceaec'), (0, '#c4e8f0'), (8, '#8ed0ea'), (18, '#48a4de'), (32, '#2076c4'), (56, '#0f4f9e')], glow='#ffffff', gk=.2, stars=0, mw=0, ci=('#f0fafc', '#c0e0f6', .4), pal='day', L=(-.55, .72, .42), clouds=BIG, hz='#e0f4ec'),
 'qixi': dict(seed=16, sun=(8, -2), base=[(-8, '#e08ad0'), (0, '#f09cd0'), (6, '#c078dc'), (14, '#7c5cd0'), (28, '#3c40ac'), (56, '#150f58')], cool=[(-8, '#a070d4'), (0, '#b47cd8'), (8, '#7a5ccc'), (18, '#4844b0'), (32, '#262a88'), (56, '#0e0c4c')], glow='#ffa8d8', gk=.5, stars=1.8, mw=2.2, ci=('#f0a0dc', '#9a8af0', .3), pal='violet', clouds=SEA, hz='#f0a8dc'),
 'zhongqiu': dict(seed=17, sun=(-20, 13), base=[(-8, '#8aa4cc'), (0, '#9ab4d4'), (6, '#5e86bc'), (16, '#335f9e'), (30, '#1a3f7c'), (56, '#08194a')], cool=[(-8, '#5e7fb4'), (0, '#6688ba'), (8, '#3d66a4'), (20, '#214a88'), (56, '#081848')], glow='#ffe8b0', gk=.45, stars=.8, mw=.25, ci=('#b0c4e0', '#88a8dc', .55), pal='night', clouds=[(c[0] + 6, c[1] + 2, c[2], c[3] * .75, c[4] + 300, c[5]) for c in BIG], hz='#90aad0'),
 'guoqing': dict(seed=18, sun=(-50, 45), base=[(-8, '#fbeed0'), (0, '#f4ecd8'), (6, '#c4e0ea'), (16, '#74b8e4'), (30, '#3088d2'), (56, '#1354a4')], cool=[(-8, '#f0e6d0'), (0, '#e4e6de'), (8, '#a8d2e8'), (18, '#5ca6de'), (32, '#2678c4'), (56, '#104c98')], glow='#fff4d8', gk=.25, stars=0, mw=0, ci=('#fffaf0', '#dcecfa', .85), pal='gold', L=(-.5, .75, .42), clouds=FEW, hz='#fff0d4'),
 'chongyang': dict(seed=19, sun=(-15, 5), base=[(-8, '#ffd090'), (0, '#ffe2a0'), (5, '#ffc888'), (12, '#f8a898'), (22, '#a8a0d0'), (34, '#5c90d0'), (56, '#2a5ca8')], cool=[(-8, '#f0b8a0'), (0, '#f8c8a8'), (8, '#d8a8bc'), (18, '#8ca0d4'), (32, '#4a80c4'), (56, '#2450a0')], glow='#fff0b0', gk=1.2, stars=0, mw=0, ci=('#ffd0a8', '#c8c4ec', .7), pal='orange', clouds=SEA + [(26, 7, 20, 9, 91, .3), (-48, 8, 26, 11, 92, .3), (62, 8, 28, 12, 93, .3)], hz='#ffdca4'),
 'dongzhi': dict(seed=20, sun=(14, 1), base=[(-8, '#ffd8b8'), (0, '#ffe0b8'), (4, '#ffc4a4'), (10, '#e0a4bc'), (20, '#9a9ad0'), (34, '#5c7cc0'), (56, '#304f98')], cool=[(-8, '#dcc0d0'), (0, '#ecc8c8'), (7, '#c0a8d0'), (18, '#7e90cc'), (32, '#4a6cb4'), (56, '#2a4890')], glow='#ffe0a0', gk=.8, stars=.25, mw=0, ci=('#ffd0c0', '#b4bce8', .6), pal='snowdusk', clouds=[(-c[0], c[1] + 3, c[2], c[3] * .75, c[4] + 400, c[5]) for c in LEFT], hz='#ffd8c0'),
 'spring': dict(seed=21, sun=(-50, 45), base=[(-8, '#ffe8ec'), (0, '#fdeaf0'), (6, '#dce4f4'), (16, '#a4ccf0'), (30, '#6ca8e4'), (56, '#3c7cc8')], cool=[(-8, '#f8e0ec'), (0, '#f0e2f2'), (8, '#c8dcf4'), (18, '#8cbcec'), (32, '#5898dc'), (56, '#3470c0')], glow='#fff4f0', gk=.3, stars=0, mw=0, ci=('#fff0f4', '#e0e8fa', .6), pal='spring', L=(-.5, .75, .42), clouds=[(c[0], c[1] + 3, c[2], c[3] * .9, c[4] + 500, c[5]) for c in LEFT], hz='#ffeaf0'),
 'summer': dict(seed=22, sun=(-6, .8), base=[(-8, '#ff9a60'), (0, '#ffc468'), (3, '#ff9c58'), (8, '#ff7f70'), (14, '#d8789c'), (22, '#6c84c0'), (33, '#2a78b4'), (46, '#14508e'), (56, '#0c3068')], cool=[(-8, '#d87c88'), (0, '#f49a80'), (5, '#d87c98'), (12, '#8878b8'), (22, '#3f7cba'), (35, '#1d5e9e'), (56, '#0b2c62')], glow='#ffd870', gk=1.25, stars=.7, mw=.35, ci=('#ff9c80', '#8ab0e0', .65), pal='orange', clouds=[(c[0], c[1] - 1.5, c[2], c[3], c[4] + 600, c[5]) for c in BIG], hz='#ffb880'),
 'autumn': dict(seed=23, sun=(16, 7), base=[(-8, '#ffe0a0'), (0, '#ffeab0'), (6, '#ffd890'), (14, '#f8c890'), (24, '#c4c8c0'), (36, '#78aed0'), (56, '#3a78b4')], cool=[(-8, '#f4cc98'), (0, '#f8d8a4'), (8, '#ecc8a4'), (18, '#bcc4c8'), (32, '#6ea6d0'), (56, '#3470ac')], glow='#fff0b0', gk=1, stars=0, mw=0, ci=('#ffe8bc', '#e0e4ec', .8), pal='gold', clouds=[(-c[0], c[1] + 2, c[2], c[3] * .85, c[4] + 700, c[5]) for c in FEW] + [(-30, 6, 34, 14, 801, .25), (44, 6, 34, 13, 802, .25)], hz='#ffe6b0'),
 'winter': dict(seed=24, sun=(24, 18), base=[(-8, '#6a90c4'), (0, '#74a0cc'), (6, '#3f78b0'), (16, '#1f5492'), (30, '#123872'), (56, '#071644')], cool=[(-8, '#4a74b0'), (0, '#5080b8'), (8, '#2c5e9c'), (20, '#174482'), (56, '#071542')], glow='#c0e0ff', gk=.3, stars=1.7, mw=1.5, ci=('#80a8d8', '#6090d0', .25), pal='night', clouds=[(c[0] + 14, c[1], c[2], c[3] * .55, c[4] + 900, c[5]) for c in LOW], hz='#78a4d0'),
}

def paint(name):
    P = SKIES[name]; rng = np.random.default_rng(P['seed']); SUN = P['sun']
    def noise(h, w, sy, sx, octv=5, p=.55):
        out = np.zeros((h, w), np.float32); a = 1; t = 0
        for _ in range(octv):
            g = rng.random((int(h / sy) + 4, int(w / sx) + 4)).astype(np.float32)
            yy = np.arange(h, dtype=np.float32) / sy; xx = np.arange(w, dtype=np.float32) / sx     # 三次平滑，横竖分开算，快很多
            i = yy.astype(int); f = (yy - i)[:, None]; f = f * f * (3 - 2 * f); r = g[i] * (1 - f) + g[i + 1] * f
            j = xx.astype(int); k = (xx - j)[None]; k = k * k * (3 - 2 * k); out += a * (r[:, j] * (1 - k) + r[:, j + 1] * k)
            t += a; a *= p; sy = max(sy / 2, 1.5); sx = max(sx / 2, 1.5)
        return out / t
    k = np.exp(-((az - SUN[0]) / 38) ** 2)[..., None]
    img = ramp(el[:, 0], P['base'])[:, None] * k + ramp(el[:, 0], P['cool'])[:, None] * (1 - k)
    d = np.sqrt(((az - SUN[0]) * .75) ** 2 + ((el - SUN[1]) * 1.15) ** 2)
    img += (np.exp(-d / 9)[..., None] * hexc(P['glow']) * .55 + np.exp(-d / 2.6)[..., None] * hexc('#fff2c8') * .8 * (P['gk'] > .7)) * min(P['gk'], 1.2)
    if P['mw']:
        q = (el - 34) - (az - 4) * .55; band = np.exp(-(q / (9 + 2 * P['mw'])) ** 2) * ss(12, 28, el); mk = min(P['mw'], 2.2)
        mw = noise(H, W, 260, 260, 6, .62); img += (band * ss(.42, .72, mw) * .30 * mk)[..., None] * hexc('#9fb8ff'); img += (band * ss(.52, .8, noise(H, W, 150, 150, 5)) * .17 * mk)[..., None] * hexc('#ffa8d8')
        if P['mw'] > 1.2: core = np.exp(-(q / 4.5) ** 2) * ss(12, 24, el); img += (core * (.25 + .5 * ss(.35, .7, mw)) * .42)[..., None] * hexc('#ffe4f4'); img *= 1 - (core * ss(.56, .66, noise(H, W, 90, 160, 5)) * .35)[..., None]
    if P['stars']:
        st = np.zeros((H, W, 3), np.float32); wide = P['mw'] > 1
        for _ in range(int(5200 * P['stars'])):
            x = rng.random() * W; e = 12 + rng.random() ** .8 * 44; y = Y(e); m = rng.random()
            if m < .5 and rng.random() > .3 + np.exp(-(((e - 34) - (x / ppd - AZ - 4) * .55) / 9) ** 2): continue
            b = (.15 + .85 * rng.random() ** (3.6 if wide else 5)) * ss(11, 26, e) * min(1, .5 + P['stars'] * .5); c = hexc(['#ffffff', '#cfe0ff', '#ffe6cc', '#ffd0e6'][rng.integers(4)])
            x0, y0 = int(x), int(y); r = 1 if b < .6 else 3
            if 4 < x0 < W - 5 and 4 < y0 < H - 5:
                g = np.exp(-(np.arange(-r, r + 1)[:, None] ** 2 + np.arange(-r, r + 1)[None] ** 2) / (.5 if r == 1 else 1.6)); st[y0 - r:y0 + r + 1, x0 - r:x0 + r + 1] += c * (b * (.9 if r == 1 else 1.25)) * g[..., None]
        img += st
    c0, c1, ck = P['ci']; cm = ss(.50, .74, noise(H, W, 70, 620, 6, .6)) * ss(.42, .62, noise(H, W, 300, 900, 3)) * ss(8, 16, el) * (1 - ss(40, 54, el)) * ck
    img = img * (1 - cm[..., None]) + cm[..., None] * ramp(full(el), [(8, c0), (40, c1)])
    pal = PAL[P['pal']]; hz = hexc(P['hz'])
    def cloud(cx, by, w, h, seed, far):
        nonlocal img
        r = np.random.default_rng(seed); S = []
        for _ in range(int(26 + w * 1.1)):
            u = r.uniform(-1, 1); prof = (1 - abs(u) ** 1.7) * (.55 + .45 * np.sin(u * 3.1 + seed) ** 2)
            v = r.random() ** .8 * prof; S.append((u * w / 2, v * h * .86, r.uniform(-.3, .6) * h * .3, h * r.uniform(.13, .24) * (1 - .35 * v)))
        lv = [S]
        for cnt in (7, 6, 4):
            nx = []
            for (x, y, z, R) in lv[-1]:
                for _ in range(cnt):
                    a = r.uniform(0, 2 * np.pi) if r.random() < .35 else r.uniform(-.25, np.pi + .25); b = r.uniform(-.1, 1.25)
                    nx.append((x + R * np.cos(a) * np.cos(b) * .86, y + R * np.sin(a) * np.cos(b) * .86, z + R * np.sin(b) * .86, R * r.uniform(.36, .56)))
            lv.append(nx)
        pad = 6 * h / 20 + 2
        x0 = int(max(0, X(cx - w / 2 - h * .4 - pad))); x1 = int(min(W, X(cx + w / 2 + h * .4 + pad))); y0 = int(max(0, Y(by + h * 1.35 + pad))); y1 = int(min(H, Y(by - h * .35)))
        if x1 - x0 < 10 or y1 - y0 < 10: return
        zb = np.full((y1 - y0, x1 - x0), -1e3, np.float32); hh, ww = zb.shape
        for li, L in enumerate(lv):
            for (x, y, z, R) in L:
                px = X(cx + x) - x0; py = Y(by + y) - y0; pr = R * ppd
                if pr < 1.6: continue
                a, b = int(max(0, px - pr)), int(min(ww, px + pr + 1)); c, dd = int(max(0, py - pr)), int(min(hh, py + pr + 1))
                if a >= b or c >= dd: continue
                yy = np.arange(c, dd, dtype=np.float32)[:, None] - py; xx = np.arange(a, b, dtype=np.float32)[None] - px
                q = pr * pr - xx * xx - yy * yy; zz = np.where(q > 0, np.sqrt(np.maximum(q, 0)) + z * ppd, -1e3); np.maximum(zb[c:dd, a:b], zz, out=zb[c:dd, a:b])
            if li == 1: big = zb.copy()
        s = max(6, h * ppd * .05); nx_ = (noise(hh, ww, s, s, 3) - .5) * s * .8; ny_ = (noise(hh, ww, s, s, 3) - .5) * s * .8     # 手绘感：轮廓和明暗一起轻轻揉一下
        gy, gx = np.mgrid[0:hh, 0:ww].astype(np.float32)
        def shade(z, sig):
            a = (z > -900).astype(np.float32); f = G(np.where(a > 0, z, 0), sig) / (G(a, sig) + 1e-3)
            dy, dx = np.gradient(f); n = np.stack([-dx, dy, np.ones_like(dx)], -1); return n / np.linalg.norm(n, axis=-1, keepdims=True)
        sx = SUN[0] - cx; side = np.sign(sx) * min(1, abs(sx) / 14 + .25)
        Ld = np.array(P.get('L') or [side * .80, .52, .24]); Ld = Ld / np.linalg.norm(Ld)
        if 'L' in P: side = np.sign(Ld[0])
        l = (shade(zb, 1.3 + h * .03) @ Ld) * .43 + (shade(big, h * ppd * .045) @ Ld) * .80
        v = np.clip((Y(by) - y0 - gy) / (h * ppd), 0, 1.1); l = l + .30 * v - .16 + (noise(hh, ww, s * 3, s * 3, 4) - .5) * .35
        l = map_coordinates(l, [gy + ny_, gx + nx_], order=1, mode='nearest'); al = ss(.3, .7, map_coordinates(G((zb > -900).astype(np.float32), .9), [gy + ny_, gx + nx_], order=1, mode='nearest'))
        T = lambda k: ramp(v, list(zip((0, .45, 1), pal[k])))
        dark, soft = T('dark'), P.get('soft', 0) * .16
        c = dark + (T('mid') - dark) * ss(.12 - soft, .30 + soft, l)[..., None]; c += (T('lit') - c) * ss(.40 - soft, .52 + soft, l)[..., None]; c += (T('hot') - c) * (ss(.68 - soft, .80 + soft, l) * .9)[..., None]; c += (ss(-.3, .3, l) - .5)[..., None] * .08
        A = G(al, 2.2 + h * .05); o = np.roll(np.roll(A, int(-side * (3 + h * .12)), 1), int(2 + h * .10), 0); c += (np.clip(al - o, 0, 1) * al * (.45 + (0 if 'L' in P else .8 * np.exp(-abs(sx) / 30))))[..., None] * hexc(pal['rim'])
        al = al * ss(-.10, .22, (Y(by) - y0 - gy) / (h * ppd) + (noise(hh, ww, max(8, h * ppd * .10), max(30, h * ppd * .55), 5) - .5) * .55)
        bg = img[y0:y1, x0:x1]; c = c * (1 - far) + far * (bg * .55 + hz * .45); a = al[..., None] * (1 - .4 * P.get('soft', 0)); img[y0:y1, x0:x1] = bg * (1 - a) + c * a
    for c in P['clouds']: cloud(*c)
    m = ss(.52, .70, noise(H, W, 26, 420, 5, .6)) * np.exp(-((el - 4.2) / 2.6) ** 2) * .6; near = np.exp(-((az - SUN[0]) / 30) ** 2)[..., None]
    img = img * (1 - m[..., None]) + m[..., None] * (hexc(pal['mid'][0]) * (1 - near) + hz * near)
    if P.get('valley'): img = valley(img, SUN, noise)
    else:
        q = (np.exp(-((np.maximum(el, 0)) / 3.2) ** 2) * .55)[..., None]; img = img * (1 - q) + q * hz
    img += (noise(H, W, 3, 5, 2) - .5)[..., None] * .014
    im = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)); os.makedirs(OUT, exist_ok=True); im.save(f'{OUT}/{name}.jpg', quality=84, subsampling=0, optimize=True, progressive=True); print(name, flush=True)

# 圣诞雪坡下的山谷：远山、湖、小城的灯火
def valley(img, SUN, noise):
    rng = np.random.default_rng(5); sunk = np.exp(-((az - SUN[0]) / 26) ** 2)
    def ridge(b, amp, seed, step):
        r = np.random.default_rng(seed); x = np.arange(W); y = np.zeros(W); f = step; a = 1
        for o in range(8):
            k = r.random(int(W / f) + 3); t = np.interp(x / f, np.arange(len(k)), k); y += a * (1 - abs(2 * t - 1) if o < 3 else t); a *= .5; f = max(2, f / 2.1)
        return b + amp * (y / 2 - .45)
    for b, amp, sd, step, cA, cB, snow in [(2.0, 4.6, 3, 520, '#c98fbe', '#a47cc4', .55), (.6, 3.0, 8, 380, '#8d6cb0', '#6f62b0', .3), (-.7, 2.0, 5, 260, '#5b4f96', '#454a92', .0)]:
        r = ridge(b, amp, sd, step)[None]; m = ss(-.04, .04, r - el); depth = np.clip((r - el) / 5, 0, 1); c = (hexc(cA) * sunk[..., None] + hexc(cB) * (1 - sunk[..., None])) * np.ones((H, 1, 1), np.float32)
        slope = G(np.gradient(r[0]), 2)[None]; sf = ss(.47, .55, noise(H, W, 34, 16, 5, .6) + np.sign(SUN[0] - az) * -slope * 3 - depth * .5) * snow * ss(b - .4, b + amp * .5, el)
        c = c + sf[..., None] * (hexc('#ffc4b8') - c); c += (hexc('#ffb09a') - c) * (np.clip(depth * 1.1, 0, 1) * .38)[..., None]; img = img * (1 - m[..., None]) + c * m[..., None]
    wl = ss(-1.55, -1.62, el); yh = int(Y(-1.6)); sh = np.zeros_like(img)
    for y in range(yh, H): t = y - yh; sh[y] = np.roll(img[int(max(0, yh - 8 - t * 3.2))], int(6 * np.sin(t * .9) + 3 * np.sin(t * 2.3)), 0)
    sh[:yh] = sh[yh + 1]; rip = noise(H, W, 3, 60, 3); lake = sh * (.80 + .25 * rip[..., None]) * np.array([.86, .84, .98], np.float32)
    lake += (np.exp(-((az - SUN[0]) / (2.2 + (-1.6 - el).clip(0) * 1.2)) ** 2) * ss(.45, .62, rip))[..., None] * hexc('#ffd48a') * .8; img = img * (1 - wl[..., None]) + lake * wl[..., None]
    land = ss(-.03, .03, -2.0 + .55 * ridge(0, 1., 33, 240)[None] - 1.44 * np.exp(-((az + 16) / 18) ** 2) + .10 * noise(H, W, 900, 9, 3) - el)
    img = img * (1 - land[..., None]) + ramp(el[:, 0], [(-8, '#20265e'), (-2, '#5a5098')])[:, None] * (.85 + .3 * noise(H, W, 5, 9, 3))[..., None] * land[..., None]
    L = np.zeros((H, W, 3), np.float32); cent = [(rng.uniform(-82, 82), rng.uniform(1.2, 5)) for _ in range(20)] + [(-30, 4), (10, 3.5), (3, 2.5), (17, 2), (26, 4), (38, 5)]
    for _ in range(6500):
        c, s = cent[rng.integers(len(cent))]; a = c + rng.normal() * s; dep = rng.random() ** 1.8 * 5; e = -2.05 - dep
        if rng.random() < .6: e = round(e / .28) * .28 + .05 * np.sin(a * .8); a += rng.normal() * 2
        x, y = int(X(a)), int(Y(e))
        if not (5 < x < W - 6 and 5 < y < H - 6) or land[y, x] < .9: continue
        b = rng.uniform(.25, 1) ** 1.6 * (1 + .12 * dep); R = 2 if b > .6 else 1; g = np.exp(-(np.arange(-R, R + 1)[:, None] ** 2 + np.arange(-R, R + 1)[None] ** 2) / (.55 * R))
        L[y - R:y + R + 1, x - R:x + R + 1] += hexc(['#ffb050', '#ffc880', '#ff9848', '#ffe2b0', '#ffb050', '#ffa050'][rng.integers(6)]) * .62 * b * g[..., None]
    img = img + L * 2 + np.stack([G(L[..., i], 9) for i in range(3)], -1) * 1.5
    q = (np.exp(-((el + 1.2) / 1.5) ** 2) * (.18 + .34 * sunk))[..., None]; return img * (1 - q) + q * hexc('#ffc6a4')

OUT = os.environ.get('SKY_OUT') or os.path.join(os.path.dirname(__file__), '..', 'vendor', 'sky')
for n in sys.argv[1:] or SKIES: paint(n)
