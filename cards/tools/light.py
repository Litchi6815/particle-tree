"""加载页的光影 → cards/img/light-window.webp（窗格漏进来的光，窗外是影子）和 light-branch.webp（松枝的影子）。
都是提前糊好的小图，放大用也是软的，手机上不用实时算模糊。用法：python3 cards/tools/light.py"""
import math, pathlib, random
from PIL import Image, ImageDraw, ImageFilter
OUT = pathlib.Path(__file__).resolve().parent.parent / 'img'; S = 720; K = 2


def save(mask, col, name):      # 透明度必须存满 256 级，不然放大后一圈一圈的
    im = Image.new('RGBA', mask.size, col + (0,)); im.putalpha(mask); im.resize((480, 480), Image.LANCZOS).save(OUT / name, quality=50, alpha_quality=100, method=6); print(name, (OUT / name).stat().st_size // 1024, 'KB')


def window():      # 斜斜的一扇四格窗，越往下越散
    n = S * K; m = Image.new('L', (n, n), 255); d = ImageDraw.Draw(m); p = lambda u, v: ((0.16 + u * 0.60 + v * 0.20) * n, (-0.06 + v * 1.04 + u * 0.13) * n)
    for i in range(2):
        for j in range(3):
            a, b, c, e = i * 0.5 + 0.022, i * 0.5 + 0.478, j / 3 + 0.014, (j + 1) / 3 - 0.014; d.polygon([p(a, c), p(b, c), p(b, e), p(a, e)], fill=0)
    near, far = m.filter(ImageFilter.GaussianBlur(11 * K)), m.filter(ImageFilter.GaussianBlur(26 * K)); g = Image.linear_gradient('L').resize((n, n)); save(Image.composite(far, near, g), (66, 40, 72), 'light-window.webp')


def branch():      # 从右上角伸进来的两枝松枝
    n = S * K; m = Image.new('L', (n, n), 0); d = ImageDraw.Draw(m); R = random.Random(7)
    def twig(x, y, a, L, w, deep):
        steps = int(L / 7); px, py = x, y
        for i in range(steps):
            t = i / steps; a += R.uniform(-0.035, 0.035) + 0.004; qx, qy = px + math.cos(a) * 7, py + math.sin(a) * 7; d.line([px, py, qx, qy], fill=235, width=max(2, int(w * (1 - t * 0.7))))
            for s in (-1, 1):
                for _ in range(2): b = a + s * R.uniform(0.55, 0.95); l = (34 + 26 * math.sin(math.pi * min(1, t + 0.15))) * K * 0.62 * (1.1 - 0.5 * t) * R.uniform(0.8, 1.15); d.line([px, py, px + math.cos(b) * l, py + math.sin(b) * l], fill=R.randint(150, 225), width=3)
            if deep and i % 17 == 9 and t < 0.86: twig(px, py, a + (1 if (i // 17) % 2 else -1) * R.uniform(0.5, 0.72), L * (0.42 - 0.2 * t), w * 0.6, deep - 1)
            px, py = qx, qy
    twig(n * 1.02, n * 0.06, 2.75, n * 0.80, 9, 1); twig(n * 1.04, n * 0.34, 2.95, n * 0.52, 7, 1); twig(-n * 0.03, n * 0.80, -0.35, n * 0.42, 7, 1)
    save(m.filter(ImageFilter.GaussianBlur(5.5 * K)), (58, 36, 66), 'light-branch.webp')


window(); branch()
