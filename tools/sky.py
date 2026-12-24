# 给每个场景画一张动漫感的全景天空：渐变、星河、卷云、一团团小球堆出来的积云，存成 vendor/sky/<场景>.jpg。
# 用法：pip install numpy scipy pillow；python3 tools/sky.py [场景…]（不写就全部重画，一张约 50 秒）
# 图里横向是方位角 -85°～85°（0 是正后方），纵向是仰角 -8°～56°。
import sys, os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G, map_coordinates
W, H, AZ, E0, E1 = 4096, 1540, 85., -8., 56.
if sys.argv[1:] == ['shengdan']: W, AZ = 8648, 190.     # 圣诞能整圈转：画满 360 度，两头各多画 10 度，最后叠在一起接成无缝
# 圣诞现在用的是 tools/sky/xmas.sh 算出来的天空和雪山，这里的 shengdan 只留作参考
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
    'noon': dict(dark=['#8cc4ea', '#74b4e6', '#62a8e2'], mid=['#bce2f6', '#acd8f4', '#9ccef2'], lit=['#eef8fc', '#f8fdff', '#ffffff'], hot=['#ffffff', '#ffffff', '#ffffff'], rim='#ffffff'),
    'star': dict(dark=['#6a78e0', '#4a4cc4', '#3c3cb0'], mid=['#a08af0', '#7c74e4', '#645cd4'], lit=['#f0b0f0', '#c8a8fa', '#b0a4fa'], hot=['#ffe0f4', '#f0e0ff', '#e0e0ff'], rim='#ffe8ff'),
    'moon': dict(dark=['#34598a', '#264a7c', '#1e4070'], mid=['#64809c', '#52749c', '#44688f'], lit=['#c8b890', '#b0b0a4', '#98a8b4'], hot=['#ffeab8', '#f4e4bc', '#e4e0c8'], rim='#fff0c4'),
    'teal': dict(dark=['#1c485c', '#163c54', '#10304a'], mid=['#2c6474', '#24586c', '#1c4c64'], lit=['#5a8c8c', '#4a7c88', '#3c6c80'], hot=['#c8b888', '#a0a890', '#80988c'], rim='#ffe4a8'),
    'amber': dict(dark=['#b48870', '#8c8c84', '#6c8c8c'], mid=['#e0a884', '#c0ac94', '#98aca4'], lit=['#ffc880', '#ffd49c', '#f8dcb0'], hot=['#ffe4a4', '#fff0c4', '#fff8dc'], rim='#fff0b8'),
    'bank': dict(dark=['#ecd2b0', '#dccfbc', '#c8ccc4'], mid=['#f6dcb6', '#ecdcc2', '#dcdccc'], lit=['#ffe8bc', '#fff0cc', '#fff4dc'], hot=['#fff6dc', '#fffbec', '#ffffff'], rim='#fff8dc'),
    'blue': dict(dark=['#5c78c4', '#4466b8', '#3a5aac'], mid=['#849cdc', '#6c8cd8', '#5c80d0'], lit=['#c8c4ec', '#b0bcf0', '#a0b4f0'], hot=['#ffdccc', '#e8dcf0', '#d8dcf8'], rim='#ffe4d4'),
}
BIG = [(-70, 3, 40, 9, 1, .55), (-30, 2.5, 34, 6, 2, .55), (8, 2.5, 36, 7, 3, .5), (48, 3, 44, 9, 4, .5), (78, 3, 30, 10, 24, .5), (-58, 5, 34, 19, 5, .2), (62, 4, 46, 23, 6, .18), (27, 4, 34, 27, 8, .05), (-34, 3, 24, 12, 9, .22), (4, 2.5, 22, 8.5, 10, .25), (-80, 3, 30, 26, 12, .1), (44, 2.6, 30, 10, 11, .12), (-14, 2, 20, 4, 14, .3)]
SEA = [(a, -6, 34, 9 + (i * 37 % 7), 60 + i, .35) for i, a in enumerate(range(-84, 90, 24))] + [(a, -8, 30, 8 + (i * 23 % 6), 70 + i, .08) for i, a in enumerate(range(-74, 86, 21))]
# base/cool：靠近太阳和远离太阳两套渐变；L：光从哪来（左右、上、向前）；stars、mw 星星和银河的多少
SKIES = {
 'shengdan': dict(seed=7, sun=(-13, 1.5), base=[(-8, '#f7b38f'), (0, '#ffd0a0'), (3, '#ffb58c'), (8, '#f58ea0'), (15, '#b878c8'), (24, '#6a6fd0'), (35, '#3356b4'), (46, '#1b3488'), (56, '#101f60')], cool=[(-8, '#c98fc0'), (0, '#f2a6b4'), (5, '#d98cc0'), (12, '#8d74cc'), (22, '#4b62c2'), (35, '#2648a2'), (46, '#16307e'), (56, '#0d1a56')], glow='#ffcf80', gk=1, stars=1, mw=1, ci=('#ffb0b4', '#a9a8ec', .62), pal='pink', clouds=BIG + [(118, 3, 40, 12, 211, .3), (-112, 4, 44, 12, 212, .3), (150, 2.5, 34, 6, 213, .4), (-150, 2.5, 38, 7, 214, .4), (98, 2.5, 26, 7, 215, .4), (-92, 2.5, 24, 6, 216, .4)], hz='#ffc6a4', valley=True),
 # ---- 其余 14 处。ranges：画在云后面的远山 (山脚仰角, 起伏, 种子, 横向尺度, 山顶色, 山脚色)；disc：太阳圆盘 (半径, 颜色)
 'yuandan': dict(seed=11, sun=(12, 5), base=[(-8, '#ffd9a0'), (0, '#ffe3a0'), (4, '#ffc27c'), (9, '#ff9f7c'), (16, '#ef92a0'), (25, '#8d9cc8'), (38, '#3f7fb8'), (56, '#1c4c8c')], cool=[(-8, '#f4bfa0'), (0, '#fbc8a0'), (6, '#e8a0a4'), (13, '#a490bc'), (24, '#5688bc'), (56, '#1a4788')], glow='#ffe08a', gk=.72, disc=(5.4, '#fffdf0'), stars=0, mw=0, ci=('#ffc09a', '#b8b4dc', .75), pal='orange', clouds=[(-58, 9, 40, 5, 11, .3), (-24, 13, 30, 3.5, 12, .35), (40, 11, 36, 5, 13, .3), (70, 16, 30, 6, 14, .25), (-70, 20, 30, 5, 15, .3), (30, 24, 26, 3.5, 16, .35), (-10, 27, 20, 3, 17, .4)], ranges=[(1.6, 3.4, 21, 700, '#c890a4', '#ffd0a4'), (.2, 2.0, 22, 420, '#a87c9c', '#fcc49c')], hz='#ffd8a0'),
 'chunjie': dict(seed=12, sun=(6, -3), base=[(-8, '#5a5a9c'), (0, '#7a6ca4'), (5, '#4a5ca4'), (12, '#2b4694'), (24, '#17307a'), (56, '#081644')], cool=[(-8, '#46589c'), (0, '#5066a8'), (7, '#34529c'), (18, '#1d3a86'), (56, '#081644')], glow='#ff9a60', gk=.3, stars=1.2, mw=.6, ci=('#7a88c8', '#5a78c8', .3), pal='night', clouds=[(-70, 10, 34, 8, 112, .2), (64, 12, 36, 9, 113, .2), (-20, 24, 20, 3, 114, .4)], ranges=[(6.5, 9, 31, 640, '#a9bdf0', '#4c64b0'), (3, 6, 32, 420, '#7c94dc', '#5a6cb4')], hz='#8a78ac'),
 'yuanxiao': dict(seed=13, sun=(-24, 21), base=[(-8, '#1c4a5c'), (0, '#2b6a78'), (4, '#1f5268'), (10, '#133a56'), (22, '#0a2342'), (56, '#040d22')], cool=[(-8, '#143a4e'), (0, '#1c5064'), (6, '#143e58'), (18, '#0a2644'), (56, '#040d22')], glow='#ffe0a0', gk=.35, stars=1.1, mw=.7, ci=('#3a7088', '#2c5a80', .35), pal='teal', clouds=[(-62, 3, 40, 7, 121, .4), (-16, 2.5, 34, 5, 122, .5), (36, 3, 42, 7, 123, .4), (74, 3, 30, 9, 124, .35)], ranges=[(1.2, 2.6, 41, 520, '#17445a', '#2a6476')], hz='#2f7482'),
 'qingming': dict(seed=14, sun=(16, 16), base=[(-8, '#f4f6dc'), (0, '#f6f8de'), (7, '#dcf0de'), (16, '#b0dcd8'), (30, '#7cbccc'), (56, '#4a90b0')], cool=[(-8, '#e0eedc'), (0, '#e6f2e0'), (9, '#c4e4da'), (20, '#94ccd0'), (34, '#66acc4'), (56, '#4488ac')], glow='#fff8d0', gk=.42, stars=0, mw=0, ci=('#ffffff', '#e4f2f0', .6), pal='mist', L=(.3, .8, .4), clouds=[(-64, 13, 44, 10, 81, .4), (58, 15, 44, 10, 83, .4), (-20, 27, 34, 5, 84, .5), (24, 30, 36, 6, 85, .5)], ranges=[(6, 11, 51, 560, '#a4ccc4', '#eef6e2'), (3.6, 9, 52, 430, '#84b8a8', '#e8f3da'), (1.4, 6, 53, 330, '#68a488', '#e0f0cc')], hz='#f2f6dc', soft=1),
 'duanwu': dict(seed=15, sun=(-50, 45), base=[(-8, '#dcf8ec'), (0, '#d8f8f0'), (6, '#9ce6e0'), (16, '#4cc0d8'), (30, '#1c8cc4'), (56, '#0c5498')], cool=[(-8, '#c8f0e8'), (0, '#c4f0ec'), (8, '#80d8dc'), (18, '#38acd0'), (32, '#187cb8'), (56, '#0c4c8c')], glow='#ffffff', gk=.2, stars=0, mw=0, ci=('#f0fffc', '#c0ecf6', .35), pal='day', L=(-.55, .72, .42), clouds=[(-40, 12, 50, 17, 91, .12), (34, 16, 44, 13, 92, .15), (78, 9, 30, 15, 93, .1), (4, 30, 22, 4, 94, .3), (-78, 10, 24, 20, 95, .12)], hz='#dcf8ee'),
 'qixi': dict(seed=16, sun=(-8, -3), base=[(-8, '#8cc8f4'), (0, '#a4dcfa'), (3, '#84aef4'), (8, '#6c7ce8'), (16, '#4a48c4'), (28, '#2a2890'), (42, '#15145c'), (56, '#0a0a3c')], cool=[(-8, '#6c94e4'), (0, '#7ca4ec'), (6, '#5c6cdc'), (14, '#3f40b4'), (28, '#232484'), (56, '#090a38')], glow='#d0f0ff', gk=.45, stars=2.4, mw=2.6, ci=('#a0b0f8', '#8088ec', .15), pal='star', clouds=[(-74, .5, 34, 7, 601, .25), (-44, 0, 30, 4, 602, .45), (-12, 0, 26, 3, 603, .55), (22, 0, 30, 4, 604, .45), (54, 0, 34, 6, 605, .35), (80, .5, 24, 9, 606, .2)], hz='#a8dcf8'),
 'zhongqiu': dict(seed=17, sun=(-2, 14), base=[(-8, '#5f86b0'), (0, '#6f96b8'), (6, '#47719f'), (15, '#28507f'), (28, '#143460'), (56, '#061430')], cool=[(-8, '#2f5686'), (0, '#386090'), (8, '#234a7c'), (20, '#123060'), (56, '#050f2a')], glow='#ffe4a8', gk=.6, stars=.8, mw=.2, ci=('#c8c4b0', '#6a8cbc', .3), pal='moon', clouds=[(-56, 5, 46, 6, 701, .2), (-24, 7, 36, 4, 702, .2), (30, 5, 44, 6, 703, .2), (72, 6, 34, 8, 704, .2), (4, 3, 30, 3, 705, .4)], ranges=[(.6, 3.4, 61, 700, '#2e5684', '#7a9cb8'), (-.6, 2.4, 62, 460, '#1e4270', '#5c82a8')], hz='#88a8bc'),
 'guoqing': dict(seed=18, sun=(-50, 45), base=[(-8, '#fff0cc'), (0, '#fdf0d4'), (6, '#c0e6f2'), (16, '#5cb4ec'), (30, '#1f7fd8'), (56, '#0b48a0')], cool=[(-8, '#f4e8d0'), (0, '#eaeae0'), (8, '#a0d8f0'), (18, '#48a4e4'), (32, '#1a70cc'), (56, '#0a4298')], glow='#fff4d8', gk=.25, stars=0, mw=0, ci=('#ffffff', '#e4f2fc', .7), pal='day', L=(-.5, .75, .42), clouds=[(-60, 11, 34, 9, 51, .2), (52, 9, 36, 10, 54, .2), (-2, 9, 20, 4, 53, .4), (28, 27, 18, 3.5, 57, .35)], ranges=[(4.2, 6, 71, 620, '#7c9cd0', '#d8e0e4'), (2.4, 5, 72, 460, '#7a94b4', '#e8e0cc'), (.6, 4, 73, 340, '#8a9478', '#f4e2ba')], hz='#fdf0d4'),
 'chongyang': dict(seed=19, sun=(-17, 8), base=[(-8, '#ffdc94'), (0, '#ffeaae'), (6, '#ffd68c'), (13, '#f6b886'), (22, '#c0b4a4'), (34, '#5f9ca4'), (56, '#1f5a74')], cool=[(-8, '#e8c49c'), (0, '#f0d0a4'), (8, '#d4bca4'), (18, '#8cb0ac'), (32, '#4a8c98'), (56, '#1b546e')], glow='#fff0a8', gk=.72, disc=(4.2, '#fffef2'), stars=0, mw=0, ci=('#ffdcaa', '#c0d4cc', .55), pal='amber', ranges=[(5.5, 15, 81, 300, '#6f9c98', '#f0cc9c'), (2.5, 12, 82, 240, '#3f7478', '#d8b890')], clouds=[(c[0] + 5, c[1], c[2], c[3] * .8, c[4] + 1000, c[5]) for c in SEA], hz='#ffe2a0'),
 'dongzhi': dict(seed=20, sun=(-16, -3), base=[(-8, '#8aa4e0'), (0, '#a0b4ea'), (4, '#7f9ce2'), (10, '#5278d0'), (20, '#2f55b4'), (34, '#1c3a90'), (56, '#0c1e5c')], cool=[(-8, '#5c7ccc'), (0, '#6a8ad4'), (7, '#466ac4'), (18, '#2a4eac'), (32, '#1a3688'), (56, '#0b1c58')], glow='#ffd0b0', gk=.35, stars=.7, mw=.2, ci=('#a4b8f0', '#7c98e4', .3), pal='blue', clouds=[(-66, 6, 40, 9, 901, .3), (56, 7, 44, 10, 902, .3), (-4, 23, 24, 3.5, 903, .4)], ranges=[(2.4, 5, 91, 520, '#7894dc', '#a0b4ea'), (.8, 3, 92, 360, '#4c6cbc', '#8ca4e2')], hz='#a8b8ec'),
 'spring': dict(seed=21, sun=(-50, 45), base=[(-8, '#fff0f0'), (0, '#fff2f2'), (6, '#d4ecfa'), (16, '#84ccf6'), (30, '#409ce6'), (56, '#1c66bc')], cool=[(-8, '#f8e8f0'), (0, '#f4ecf6'), (8, '#c0e2f8'), (18, '#70bcf0'), (32, '#3890dc'), (56, '#1a5cb0')], glow='#fff4f0', gk=.3, stars=0, mw=0, ci=('#ffffff', '#f0f4fe', .5), pal='spring', L=(-.5, .75, .42), clouds=[(-58, 3, 50, 17, 501, .15), (-20, 2.5, 36, 8, 502, .35), (22, 2.5, 40, 9, 503, .3), (62, 3, 48, 20, 504, .12), (-40, 25, 26, 6, 505, .15), (30, 26, 30, 7, 506, .15)], hz='#fff0f2'),
 'summer': dict(seed=22, sun=(-50, 45), base=[(-8, '#c8f0fa'), (0, '#ccf2fc'), (5, '#86d8f8'), (14, '#36aef2'), (28, '#1280e0'), (56, '#0650ae')], cool=[(-8, '#b8eaf8'), (0, '#bcecfa'), (6, '#74cef6'), (16, '#2ca2ec'), (30, '#0f74d4'), (56, '#064aa4')], glow='#ffffff', gk=.2, stars=0, mw=0, ci=('#ffffff', '#e8f8ff', .3), pal='noon', L=(-.62, .66, .42), clouds=[(-78, 1, 40, 13, 611, .12), (-32, .5, 54, 24, 612, .03), (-46, .8, 34, 13, 613, .02), (40, .5, 46, 15, 614, .06), (25, .5, 26, 8, 615, .05), (74, .5, 34, 22, 616, .06), (4, .4, 26, 4.5, 617, .15), (56, 27, 18, 4, 618, .2)], hz='#d0f2fa'),
 'autumn': dict(seed=23, sun=(12, 15), base=[(-8, '#ffdf98'), (0, '#ffe8a4'), (8, '#ffeeb8'), (18, '#fff0c4'), (30, '#ffdc9c'), (56, '#f4b070')], cool=[(-8, '#f0a868'), (0, '#f4b06c'), (10, '#f8c07c'), (22, '#fccc8c'), (36, '#f4b474'), (56, '#e09458')], glow='#fffadc', gk=1.2, stars=0, mw=0, ci=('#fff8d8', '#ffe4b0', .5), pal='gold', clouds=[], hz='#ffe4a0'),
 'winter': dict(seed=24, sun=(-14, 4), base=[(-8, '#6ac8c4'), (0, '#7cd8cc'), (4, '#4aa8b0'), (10, '#22708c'), (20, '#11426c'), (34, '#0a2450'), (56, '#050f30')], cool=[(-8, '#3a8ca0'), (0, '#4498a8'), (7, '#246c8c'), (18, '#123f6c'), (56, '#050e2e')], glow='#d0fff0', gk=.35, stars=1.9, mw=.8, ci=('#80d0d0', '#6090d0', .1), pal='night', clouds=[], ranges=[(4.5, 10, 111, 420, '#b4e4ee', '#5cb0b8'), (1.8, 6.5, 112, 300, '#7cbcdc', '#6cc4c4')], hz='#84dcd0'),
 'bank': dict(seed=31, bank=1, sun=(-10, 12), base=[(-8, '#ffe8c0'), (56, '#ffe8c0')], cool=[(-8, '#ffe8c0'), (56, '#ffe8c0')], glow='#000000', gk=0, stars=0, mw=0, ci=('#ffffff', '#ffffff', 0), pal='bank', L=(-.5, .74, .3), clouds=[(-78 + i * 12.2, -4.5, 22 + (i * 7 % 5) * 3, 9 + (i * 5 % 7) * 1.25, 3100 + i, .0) for i in range(14)] + [(-74 + i * 13.6, -6.5, 24, 6.5 + (i * 3 % 4), 3200 + i, .0) for i in range(12)], hz='#ffe8c0'),
}

def ridge(b, amp, seed, step):
    r = np.random.default_rng(seed); x = np.arange(W); y = np.zeros(W); f = step; a = 1
    for o in range(8):
        k = r.random(int(W / f) + 3); t = np.interp(x / f, np.arange(len(k)), k); y += a * (1 - abs(2 * t - 1) if o < 3 else t); a *= .5; f = max(2, f / 2.1)
    return b + amp * (y / 2 - .45)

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
        for _ in range(int(5200 * P['stars'] * AZ / 85)):
            x = rng.random() * W; e = 12 + rng.random() ** .8 * 44; y = Y(e); m = rng.random()
            if m < .5 and rng.random() > .3 + np.exp(-(((e - 34) - (x / ppd - AZ - 4) * .55) / 9) ** 2): continue
            b = (.15 + .85 * rng.random() ** (3.6 if wide else 5)) * ss(11, 26, e) * min(1, .5 + P['stars'] * .5); c = hexc(['#ffffff', '#cfe0ff', '#ffe6cc', '#ffd0e6'][rng.integers(4)])
            x0, y0 = int(x), int(y); r = 1 if b < .6 else 3
            if 4 < x0 < W - 5 and 4 < y0 < H - 5:
                g = np.exp(-(np.arange(-r, r + 1)[:, None] ** 2 + np.arange(-r, r + 1)[None] ** 2) / (.5 if r == 1 else 1.6)); st[y0 - r:y0 + r + 1, x0 - r:x0 + r + 1] += c * (b * (.9 if r == 1 else 1.25)) * g[..., None]
        img += st
    cover = np.zeros((H, W), np.float32) if P.get('bank') else None
    if P.get('bank'): img[:] = hexc(P['hz']); P = {**P, 'ranges': []}
    c0, c1, ck = P['ci']; cm = (0 if P.get('bank') else 1) * ss(.50, .74, noise(H, W, 70, 620, 6, .6)) * ss(.42, .62, noise(H, W, 300, 900, 3)) * ss(8, 16, el) * (1 - ss(40, 54, el)) * ck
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
        if cover is not None: cover[y0:y1, x0:x1] = 1 - (1 - cover[y0:y1, x0:x1]) * (1 - a[..., 0])
    if P.get('disc'): R, dc = P['disc']; img = np.minimum(img, .97); img += (hexc(dc) * 1.02 - img) * ss(R + .10, R - .10, np.hypot(az - SUN[0], el - SUN[1]))[..., None]
    for b, amp, sd, step, cA, cB in P.get('ranges', []):
        r = ridge(b, amp, sd, step)[None]; dep = np.clip((r - el) / (abs(amp) * .75), 0, 1); tone = (noise(H, W, 30, 60, 4) - .5) * .5 - np.sign(SUN[0] - az) * G(np.gradient(r[0]), 3)[None] * 1.6
        c = hexc(cA) + (hexc(cB) - hexc(cA)) * (dep ** .8)[..., None]; c = c * (1 + .16 * np.clip(tone * 3, -1, 1) * (1 - dep))[..., None]; m = ss(-.04, .04, r - el)[..., None]; img = img * (1 - m) + c * m
    for c in P['clouds']: cloud(*c)
    if P.get('bank'):     # 只要云，不要天：存成透明的一条云带，给重阳的云海一层层摆
        y0, y1 = int(Y(16)), int(Y(-6)); fill = ss(-3.2, -5.5, el); a = np.maximum(cover, fill); rgb = np.clip(img, 0, 1)
        out = np.concatenate([rgb, a[..., None]], -1)[y0:y1]; im = Image.fromarray((out * 255).astype(np.uint8), 'RGBA').resize((2048, (y1 - y0) // 2), 3); im.save(f'{OUT}/{name}.webp', quality=82); print(name, flush=True); return
    m = ss(.52, .70, noise(H, W, 26, 420, 5, .6)) * np.exp(-((el - 4.2) / 2.6) ** 2) * .6; near = np.exp(-((az - SUN[0]) / 30) ** 2)[..., None]
    img = img * (1 - m[..., None]) + m[..., None] * (hexc(pal['mid'][0]) * (1 - near) + hz * near)
    if P.get('valley'): img = valley(img, SUN, noise)
    else:
        q = (np.exp(-((np.maximum(el, 0)) / 3.2) ** 2) * .55)[..., None]; img = img * (1 - q) + q * hz
    img += (noise(H, W, 3, 5, 2) - .5)[..., None] * .014
    if AZ > 180:
        e = int(round((AZ - 180) * ppd)); w = np.linspace(0, 1, 2 * e, dtype=np.float32)[None, :, None]; seam = img[:, W - 2 * e:] * (1 - w) + img[:, :2 * e] * w; img = np.concatenate([seam[:, e:], img[:, 2 * e:W - 2 * e], seam[:, :e]], 1)
        Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).resize((4096, H // 2), 3).save(f'{OUT}/{name}-s.jpg', quality=88, subsampling=0, optimize=True, progressive=True)
    im = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)); os.makedirs(OUT, exist_ok=True); im.save(f'{OUT}/{name}.jpg', quality=84, subsampling=0, optimize=True, progressive=True); print(name, flush=True)

# 圣诞雪坡下的山谷：远山、湖、小城的灯火
def valley(img, SUN, noise):
    rng = np.random.default_rng(5); sunk = np.exp(-((az - SUN[0]) / 26) ** 2)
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
    L = np.zeros((H, W, 3), np.float32); cent = [(rng.uniform(-AZ + 3, AZ - 3), rng.uniform(1.2, 5)) for _ in range(20 if AZ < 100 else 46)] + [(-30, 4), (10, 3.5), (3, 2.5), (17, 2), (26, 4), (38, 5)]
    for _ in range(6500 if AZ < 100 else 14000):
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
