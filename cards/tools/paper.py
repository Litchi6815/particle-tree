"""信纸的材质 → cards/img/。棉浆纸的纹理（可以无缝平铺）、烫金的冬青角花、压凸的雪花。
都是先画高低起伏，再按左上方来光算明暗，所以纸有厚度，金有反光。用法：python3 cards/tools/paper.py"""
import pathlib, math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
OUT = pathlib.Path(__file__).resolve().parents[1] / 'img'
rng = np.random.default_rng(7); random.seed(7)

def noise(n, lo, hi, p=1.0):
    """频率落在 lo..hi 之间的无缝噪声，-1..1"""
    f = np.fft.fftfreq(n) * n; r = np.hypot(*np.meshgrid(f, f)); a = np.where((r >= lo) & (r <= hi), 1 / np.maximum(r, 1) ** p, 0)
    x = np.fft.ifft2(a * np.exp(2j * np.pi * rng.random((n, n)))).real; return x / np.abs(x).max()

def paper(n=720):
    h = noise(n, 60, 200, 0.6) * 0.8 + noise(n, 14, 50, 0.8) * 0.9 + noise(n, 2, 7) * 1.6
    fib = Image.new('L', (n * 3, n * 3), 0); d = ImageDraw.Draw(fib)       # 棉纤维：画在九宫格里取中间，边上接得住
    for _ in range(420):
        x, y, a, l = random.random() * n, random.random() * n, random.random() * 6.3, random.uniform(10, 46); c = random.uniform(-.06, .06); pts = []
        for i in range(12): pts.append((x, y)); x += math.cos(a) * l / 11; y += math.sin(a) * l / 11; a += c
        v = random.randint(70, 200)
        for ox in range(3):
            for oy in range(3): d.line([(px + ox * n, py + oy * n) for px, py in pts], fill=v, width=1)
    h += np.asarray(fib.filter(ImageFilter.GaussianBlur(0.8)).crop((n, n, 2 * n, 2 * n)), float) / 255 * 1.1
    gx = np.roll(h, -1, 1) - np.roll(h, 1, 1); gy = np.roll(h, -1, 0) - np.roll(h, 1, 0)
    s = np.clip(-(gx + gy) * 0.085, -0.07, 0.05) + noise(n, 1, 4) * 0.006
    im = np.array([250, 246, 238], float) * (1 + s[..., None] * np.array([0.9, 1.0, 1.15])); Image.fromarray(np.clip(im, 0, 255).astype('uint8')).save(OUT / 'paper.webp', quality=86, method=6)

def relief(mask, soft, k):
    """把一块形状鼓起来，返回左上来光的明暗（-1..1）和法线"""
    h = np.asarray(mask.filter(ImageFilter.GaussianBlur(soft)), float) / 255 + np.asarray(mask.filter(ImageFilter.GaussianBlur(soft * 2.5)), float) / 255 * 0.8
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * k; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * k; return gx, gy

S = 3

def gold(mask, soft=1.6):
    gx, gy = relief(mask, soft * S, 9.0); n = mask.size[0]; yy, xx = np.mgrid[0:mask.size[1], 0:n] / n
    t = 0.5 - (gx + gy) * 0.55 + np.sin((xx * 1.3 + yy) * 9) * 0.16 + (rng.random(xx.shape) - .5) * 0.05
    stops = np.array([0, .3, .55, .78, 1]); cols = np.array([[104, 66, 22], [168, 118, 48], [206, 160, 82], [240, 208, 140], [255, 246, 214]], float)
    rgb = np.stack([np.interp(np.clip(t, 0, 1), stops, cols[:, i]) for i in range(3)], -1)
    return Image.merge('RGBA', [*Image.fromarray(rgb.astype('uint8')).split(), mask])

def curve(x, y, a, l, bend, n=60):
    """从 (x,y) 朝 a 方向长出去、慢慢拐弯的一条线，返回 [(点, 方向)]"""
    out = []
    for i in range(n + 1): out.append((x, y, a)); x += math.cos(a) * l / n; y += math.sin(a) * l / n; a += bend / n
    return out
def blade(d, x, y, a, l, w, vein=True):
    """一片叶子：两头尖、中间鼓，叶脉留空"""
    P = [(t, w * math.sin(math.pi * t ** 0.85)) for t in [i / 14 for i in range(15)]]; R = lambda u, v: (x + math.cos(a) * u * l - math.sin(a) * v, y + math.sin(a) * u * l + math.cos(a) * v)
    d.polygon([R(t, v) for t, v in P] + [R(t, -v) for t, v in P[::-1]], fill=255)
    if vein: d.line([R(0.08, 0), R(0.86, 0)], fill=0, width=max(2, int(0.9 * S)))
def holly(d, x, y, a, l, w):
    """冬青叶：边上带尖"""
    R = lambda u, v: (x + math.cos(a) * u * l - math.sin(a) * v * w, y + math.sin(a) * u * l + math.cos(a) * v * w); E = [(0, 0)]
    for i in range(4):
        u0, u1 = i / 4, (i + 1) / 4; pk = math.sin(math.pi * (0.16 + 0.74 * u1)) if i < 3 else 0
        for k in range(1, 9): q = k / 8; base = math.sin(math.pi * (0.10 + 0.78 * (u0 + (u1 - u0) * q))) * 0.62; E.append((u0 + (u1 - u0) * q, base + (pk - base) * q ** 5 if i < 3 else base * (1 - q ** 3)))
    d.polygon([R(*e) for e in E] + [R(u, -v) for u, v in E[::-1]], fill=255); d.line([R(0.06, 0), R(0.9, 0)], fill=0, width=int(1.1 * S))
    for u in (0.25, 0.48, 0.7):
        for s in (-1, 1): d.line([R(u, 0), R(u + 0.13, s * 0.5 * math.sin(math.pi * u))], fill=0, width=int(0.8 * S))

def corner():
    n = 300 * S; m = Image.new('L', (n, n), 0); d = ImageDraw.Draw(m); half = Image.new('L', (n, n), 0); h = ImageDraw.Draw(half)
    c = curve(40 * S, 30 * S, 0.02, 250 * S, 0.0); c = [(x, y + math.sin(i / 60 * 7.2) * 6 * S, a) for i, (x, y, a) in enumerate(c)]        # 一条藤沿着纸边走，两边对称
    h.line([(x, y) for x, y, _ in c], fill=255, width=int(1.7 * S), joint='curve')
    for i in range(13, 60, 5):
        x, y, a = c[i]; t = i / 60; l = (30 - 17 * t) * S; s = 1 if (i // 5) % 2 else -1; blade(h, x, y, a + s * 0.75, l, l * 0.17)
        if i % 15 == 8 and i < 55: h.ellipse([x + 5 * S, y - s * 9 * S - 3 * S, x + 11 * S, y - s * 9 * S + 3 * S], fill=255)
    blade(h, *c[-1], 15 * S, 2.6 * S)
    m.paste(255, (0, 0), half); m.paste(255, (0, 0), half.transpose(Image.TRANSPOSE))
    for a, l, w in ((0.20, 78, 21), (1.37, 78, 21), (0.785, 66, 19)): g = Image.new('L', (n, n), 0); holly(ImageDraw.Draw(g), 34 * S, 34 * S, a, l * S, w * S); m.paste(0, (0, 0), g.filter(ImageFilter.MaxFilter(7))); m.paste(g, (0, 0), g)
    for x, y, r in ((42, 24, 8), (24, 42, 8), (43, 43, 9)): d.ellipse([(x - r - 2) * S, (y - r - 2) * S, (x + r + 2) * S, (y + r + 2) * S], fill=0); d.ellipse([(x - r) * S, (y - r) * S, (x + r) * S, (y + r) * S], fill=255)
    gold(m).resize((300, 300), Image.LANCZOS).save(OUT / 'foil-corner.webp', quality=90, method=6)

def flake():
    """压凸的雪花：不上色，只有光影"""
    n = 420 * S; m = Image.new('L', (n, n), 0); d = ImageDraw.Draw(m); c = n / 2
    for k in range(6):
        a = k * math.pi / 3 - math.pi / 2; P = lambda r, b=0.0, q=0: (c + math.cos(a) * r * S + math.cos(a + b) * q * S, c + math.sin(a) * r * S + math.sin(a + b) * q * S)
        d.line([(c, c), P(186)], fill=255, width=6 * S)
        for r, l in ((52, 34), (88, 58), (124, 44), (156, 24)):
            for s in (-1, 1): d.line([P(r), P(r, s * 1.05, l)], fill=255, width=int(5 * S)); x, y = P(r, s * 1.05, l); d.ellipse([x - 4.5 * S, y - 4.5 * S, x + 4.5 * S, y + 4.5 * S], fill=255)
        x, y = P(194); d.ellipse([x - 7 * S, y - 7 * S, x + 7 * S, y + 7 * S], fill=255)
    d.regular_polygon((c, c, 26 * S), 6, rotation=30, fill=255); d.regular_polygon((c, c, 13 * S), 6, rotation=30, fill=0)
    gx, gy = relief(m, 1.7 * S, 5.5); v = -(gx + gy); a = np.clip(np.abs(v) * 0.24, 0, .3); rgb = np.where((v > 0)[..., None], [255, 255, 255], [112, 84, 52]).astype('uint8')
    Image.merge('RGBA', [*Image.fromarray(rgb).split(), Image.fromarray((a * 255).astype('uint8'))]).resize((420, 420), Image.LANCZOS).save(OUT / 'emboss-flake.webp', quality=88, method=6)

paper(); corner(); flake()
