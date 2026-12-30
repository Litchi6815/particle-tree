"""春联、福字、匾额：用马善政毛笔楷书（OFL，google/fonts）写好，拼成一张图。
用法：python3 tools/ink.py 字体.ttf vendor/room/shan/ink.webp（春节）；python3 tools/ink.py 字体.ttf vendor/room/su/ink.webp su（元宵）"""
import sys, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
F, OUT = sys.argv[1:3]; W = 1024; R = random.Random(5); im = Image.new('RGB', (W, W), '#b01820'); BOX = {}
def paper(w, h, c0=(196, 26, 34), c1=(226, 42, 40), fleck=1):
    p = Image.new('RGB', (w, h)); px = p.load(); n = Image.effect_noise((w, h), 26).filter(ImageFilter.GaussianBlur(1.2)).load()
    for y in range(h):
        for x in range(w): e = min(x, y, w - 1 - x, h - 1 - y) / 9; k = max(0, min(1, .5 + (n[x, y] - 128) / 90 + .15 * min(1, e))); px[x, y] = tuple(round(a + (b - a) * k) for a, b in zip(c0, c1))
    d = ImageDraw.Draw(p)
    for _ in range(int(w * h / 420 * fleck)): x, y = R.randrange(w), R.randrange(h); s = R.choice((1, 1, 2)); d.rectangle((x, y, x + s, y + s), fill=(232, 160, 70))
    return p
def ink(p, ch, cx, cy, size, col=(255, 218, 112)):
    f = ImageFont.truetype(F, size); l, t, r, b = f.getbbox(ch); m = Image.new('L', p.size, 0); ImageDraw.Draw(m).text((cx - (l + r) / 2, cy - (t + b) / 2), ch, font=f, fill=255); sh = m.filter(ImageFilter.GaussianBlur(2.5)).point(lambda v: v * .45); p.paste((90, 8, 14), (1, 3), sh); g = Image.new('RGB', p.size); q = g.load()
    for y in range(p.size[1]):
        k = .5 + .5 * ((cy - y) / size); k = max(0, min(1, k)); c = tuple(round(a * (.86 + .16 * k)) for a in col); c = tuple(min(255, v) for v in c)
        for x in range(p.size[0]): q[x, y] = c
    p.paste(g, (0, 0), m)
def put(name, p, x, y): im.paste(p, (x, y)); BOX[name] = (x, y, p.size[0], p.size[1])
def plaque(name, text, w, h, x, y, size, gap, bg=((36, 30, 58), (50, 42, 78))):
    p = paper(w, h, *bg, fleck=0); d = ImageDraw.Draw(p); d.rectangle((7, 7, w - 8, h - 8), outline=(226, 164, 72), width=4); n = len(text); [ink(p, c, w / 2 + (n - 1) * gap / 2 - k * gap, h / 2, size) for k, c in enumerate(text)]; put(name, p, x, y)
def slip(name, text, x, y, w=84, h=330, size=46, small=None):      # 谜条：米白的纸，墨字竖着写
    p = paper(w, h, (240, 226, 196), (252, 244, 222), fleck=0); d = ImageDraw.Draw(p); d.rectangle((5, 5, w - 6, h - 6), outline=(196, 74, 56), width=2); n = len(text); top = 20
    def word(ch, cy, z, col):
        f = ImageFont.truetype(F, z); l, t, r, b = f.getbbox(ch); d.text((w / 2 - (l + r) / 2, cy - (t + b) / 2), ch, font=f, fill=col)
    if small: [word(c, 34 + i * 27, 26, (196, 74, 56)) for i, c in enumerate(small)]; top = 40 + 27 * len(small)
    g = (h - top - 16) / n; [word(c, top + g * (i + .5), min(size, int(g * 1.02)), (44, 36, 48)) for i, c in enumerate(text)]; put(name, p, x, y)
if sys.argv[3:] == ['cun']:      # 清明杏花村的酒旗
    im.paste((236, 226, 204), (0, 0, W, W))
    def flag(name, text, w, h, x, y, size, bg0, bg1, ink_, edge):
        p = paper(w, h, bg0, bg1, fleck=0); d = ImageDraw.Draw(p); d.rectangle((10, 10, w - 11, h - 11), outline=edge, width=7); g = (h - 50) / len(text)
        for i, c in enumerate(text): f = ImageFont.truetype(F, min(size, int(g * 1.02))); l, t, r, b = f.getbbox(c); d.text((w / 2 - (l + r) / 2, 25 + g * (i + .5) - (t + b) / 2), c, font=f, fill=ink_)
        put(name, p, x, y)
    flag('jiu', '酒', 400, 520, 0, 0, 380, (238, 226, 200), (252, 244, 224), (38, 34, 50), (206, 62, 48)); flag('xing', '杏花村', 260, 700, 420, 0, 230, (44, 92, 128), (58, 112, 148), (250, 244, 226), (250, 232, 190))
elif sys.argv[3:] == ['xing']:     # 七夕：鹊桥站的站牌
    im.paste((240, 240, 252), (0, 0, W, W)); w, h = 940, 400; p = paper(w, h, (238, 238, 252), (255, 255, 255), fleck=0); d = ImageDraw.Draw(p); BL = (40, 52, 140); d.rectangle((0, 268, w, h), fill=(52, 72, 176)); d.rectangle((0, 262, w, 268), fill=(240, 198, 96))
    f = ImageFont.truetype(F, 210)
    for c, x in (('鹊', 340), ('桥', 600)): l, t, r, b = f.getbbox(c); d.text((x - (l + r) / 2, 134 - (t + b) / 2), c, font=f, fill=BL)
    f = ImageFont.truetype(F, 84)
    for text, x in (('牵牛', 200), ('织女', 740)):
        for i, c in enumerate(text): l, t, r, b = f.getbbox(c); d.text((x + (i - .5) * 92 - (l + r) / 2, 334 - (t + b) / 2), c, font=f, fill=(255, 248, 226))
    d.line((330, 334, 610, 334), fill=(255, 226, 150), width=6); d.polygon([(312, 334), (344, 318), (344, 350)], fill=(255, 226, 150)); d.polygon([(628, 334), (596, 318), (596, 350)], fill=(255, 226, 150)); import math; d.polygon([(470 + math.cos(math.pi / 2 + i * math.pi / 5) * (26 if i % 2 == 0 else 11), 334 - math.sin(math.pi / 2 + i * math.pi / 5) * (26 if i % 2 == 0 else 11)) for i in range(10)], fill=(255, 240, 190)); put('pai', p, 0, 0)
elif sys.argv[3:] == ['hai']:      # 夏天海边的站牌、冰铺招牌、冰字旗
    im.paste((244, 248, 250), (0, 0, W, W))
    def board(name, text, w, h, x, y, size, gap, bg0, bg1, col, edge, strip=None):
        p = paper(w, h, bg0, bg1, fleck=0); d = ImageDraw.Draw(p)
        if strip: d.rectangle((0, h - strip[0], w, h), fill=strip[1])
        if edge: d.rectangle((8, 8, w - 9, h - 9), outline=edge, width=6)
        n = len(text); f = ImageFont.truetype(F, size); m = (h - (strip[0] if strip else 0)) / 2
        for i, c in enumerate(text): l, t, r, b = f.getbbox(c); d.text((w / 2 - (n - 1) * gap / 2 + i * gap - (l + r) / 2, m - (t + b) / 2), c, font=f, fill=col)
        put(name, p, x, y)
    board('zhan', '海风', 640, 286, 0, 0, 200, 230, (242, 246, 248), (255, 255, 255), (30, 66, 110), None, (52, (47, 134, 186))); board('pu', '汽水铺', 720, 182, 0, 300, 150, 200, (246, 250, 252), (255, 255, 255), (216, 62, 50), (60, 156, 212))
    board('bing', '冰', 300, 380, 660, 0, 250, 0, (244, 250, 252), (255, 255, 255), (222, 56, 48), None); q = im.crop((660, 0, 960, 380)); d = ImageDraw.Draw(q)
    import math
    for k, (c, y0, a) in enumerate((((60, 156, 212), 300, 16), ((112, 196, 236), 326, 14), ((36, 108, 176), 350, 12))): d.polygon([(x, y0 + a * math.sin(x / 300 * 2 * math.pi * 3 + k * 1.4)) for x in range(0, 301, 4)] + [(300, 380), (0, 380)], fill=c)
    im.paste(q, (660, 0))
elif len(sys.argv) > 3:      # 第三个参数写 su：元宵姑苏的匾和谜条
    im.paste((36, 30, 58), (0, 0, W, W)); plaque('tea', '听雨茶馆', 640, 160, 0, 0, 118, 138); plaque('tang', '汤圆', 367, 120, 650, 0, 96, 130, ((120, 30, 34), (156, 44, 40))); plaque('deng', '猜灯谜', 372, 123, 650, 130, 92, 104, ((128, 28, 32), (164, 42, 38)))
    plaque('rack', '姑苏来信', 371, 100, 0, 170, 72, 82, ((30, 72, 64), (44, 96, 84))); plaque('moon', '入画', 365, 100, 0, 280, 76, 120)
    for i, (q, k, a) in enumerate((('一口咬掉牛尾巴', '打一字', '告'), ('千条线万条线', '打天气', '雨'), ('麻屋子红帐子', '打零食', '花生'), ('画时圆写时方', '打一字', '日'))): slip(f'q{i}', q, i * 180, 400); slip(f'a{i}', a, i * 180 + 90, 400, size=66, small=k)
else:
    PAIRS = [('天增岁月人增寿', '春满乾坤福满门', '万象更新'), ('春风入喜财入户', '岁月更新福满门', '五福临门'), ('爆竹声中一岁除', '春风送暖入屠苏', '辞旧迎新')]
    for i, (a, b, h) in enumerate(PAIRS):
        for j, t in enumerate((a, b)):
            p = paper(96, 690); [ink(p, c, 48, 52 + k * 97.5, 88) for k, c in enumerate(t)]; put(f'{i}{"ab"[j]}', p, (i * 2 + j) * 100, 0)
        p = paper(396, 108); [ink(p, c, 396 - 54 - k * 96, 54, 92) for k, c in enumerate(h)]; put(f'{i}h', p, 620, 212 + i * 116)
    for i, c in enumerate('福春'):      # 斜放的方块，字正着
        p = paper(196, 196); d = ImageDraw.Draw(p); d.rectangle((9, 9, 186, 186), outline=(240, 180, 84), width=3); q = Image.new('RGB', (196, 196)); t = paper(196, 196); m = Image.new('L', (196, 196), 0); f = ImageFont.truetype(F, 124); l, tt, r, b = f.getbbox(c); ImageDraw.Draw(m).text((98 - (l + r) / 2, 98 - (tt + b) / 2), c, font=f, fill=255); m = m.rotate(45, resample=Image.BICUBIC); p.paste((255, 218, 112), (0, 0), m); put('fu' if i == 0 else 'chun', p, 620 + i * 202, 6)
    plaque('gate', '万家灯火', 396, 150, 620, 566, 104, 90); plaque('inn', '迎春客栈', 460, 112, 0, 700, 92, 104); plaque('shop', '年货', 240, 112, 470, 722, 96, 100, ((120, 30, 34), (150, 40, 40))); plaque('tower', '观雪楼', 300, 112, 716, 722, 92, 92)
im.save(OUT, 'WEBP', quality=86, method=6); print({k: v for k, v in BOX.items()})
