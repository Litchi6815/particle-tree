"""裁字体 → cards/fonts/。汉字用清松手写体 9（清秀的原子笔字），标点和生僻字用悠哉体，英文用花体 Great Vibes，大标题用浪浪手写体。都是 SIL OFL 1.1，来源见 fonts/OFL.txt。"""
import math, os, pathlib, re, shutil
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates
H = pathlib.Path(__file__).resolve().parent; S = pathlib.Path(os.environ.get('FONT_SRC', '/tmp/fonts')); F = H / 'fonts'; F.mkdir(exist_ok=True); HAND, RARE = 'JasonHandwriting9.ttf', 'Yozai.ttf'
page = ''.join((H / 'src' / f).read_text('utf-8') for f in ('page.html', 'app.js', 'words.js', 'net.js')); cjk = ''.join(sorted({c for c in page if '\u4e00' <= c <= '\u9fff'})); PUNCT = '，。！？：；、“”‘’…—《》（）·～'
def make(src, out, text):
    o = subset.Options(); o.flavor = 'woff2'; o.drop_tables += ['feat', 'morx']; f = subset.load_font(str(S / src), o); s = subset.Subsetter(o); s.populate(text=text); s.subset(f); subset.save_font(f, str(F / out), o); '/' in out or print(out, (F / out).stat().st_size // 1024, 'KB')
make(HAND, 'hand.woff2', cjk + ''.join(map(chr, range(32, 127)))); make(RARE, 'punct.woff2', PUNCT)
make('GreatVibes-Regular.ttf', 'script.woff2', ''.join(map(chr, [*range(65, 91), *range(97, 123), *range(0xc0, 0x180)])) + ' ')
# 浪浪手写体的笔画边缘有上千个点，标题用不着这么细，先简化再裁
def slim(src, out, text, eps):
    f = TTFont(S / src); gl, cm = f['glyf'], f.getBestCmap()
    for c in text:
        g = gl[cm[ord(c)]]; co, en, _ = g.getCoordinates(gl); s = 0; pts = []
        for e in en: p = thin([tuple(q) for q in co[s:e + 1]], eps); s = e + 1; len(p) > 2 and pts.append(p)
        g.coordinates = GlyphCoordinates([q for p in pts for q in p]); g.flags = bytearray([1] * len(g.coordinates)); n = -1; g.endPtsOfContours = []
        for p in pts: n += len(p); g.endPtsOfContours.append(n)
        g.numberOfContours = len(pts); g.recalcBounds(gl)
    f.save('/tmp/title.ttf'); make('/tmp/title.ttf', out, text)
def thin(p, eps):      # 道格拉斯-普克：去掉离连线不到 eps 的点
    if len(p) < 4: return p
    far = max(range(len(p)), key=lambda i: math.dist(p[0], p[i])); keep = {0, far}; todo = [(0, far), (far, len(p))]
    while todo:
        a, b = todo.pop(); (x0, y0), (x1, y1) = p[a], p[b % len(p)]; L = math.hypot(x1 - x0, y1 - y0) or 1; m, k = 0, None
        for i in range(a + 1, b):
            d = abs((x1 - x0) * (y0 - p[i][1]) - (x0 - p[i][0]) * (y1 - y0)) / L
            if d > m: m, k = d, i
        if m > eps: keep.add(k); todo += [(a, k), (k, b)]
    return [p[i] for i in sorted(keep)]
slim('LangLang.ttf', 'brush.woff2', '圣诞邮局快乐摘一张写封信', 7)
# 大家自己写的字：整套切成小片，浏览器用到哪片下哪片。分法沿用 vendor/fonts/wenkai 的（按常用程度排的）；清松手写体没有的字用悠哉体
hand, rare = (set(TTFont(S / f).getBestCmap()) for f in (HAND, RARE)); css = ''; done = set()
for d in ('hand', 'rare'): shutil.rmtree(F / d, ignore_errors=True); (F / d).mkdir()
def shard(d, src, i, u):
    global css
    if u: make(src, f'{d}/{i}.woff2', ''.join(map(chr, sorted(u)))); css += '@font-face{font-family:"%s";font-display:swap;src:url(fonts/%s/%d.woff2) format("woff2");unicode-range:%s}\n' % ({'hand': 'Hand Full', 'rare': 'Hand Rare'}[d], d, i, ','.join('U+%x' % c for c in sorted(u)))
cj = lambda c: 0x3000 <= c <= 0x9fff or 0xff00 <= c <= 0xffef
for i, r in enumerate(re.findall(r'unicode-range: ([^;}]+)', (H / '../vendor/fonts/wenkai/wenkai.css').read_text())):
    u = set()
    for q in r.replace('U+', '').split(','): a, _, b = q.strip().partition('-'); u |= set(range(int(a, 16), int(b or a, 16) + 1))
    u = {c for c in u if cj(c)} - done; done |= u; shard('hand', HAND, i, u & hand); shard('rare', RARE, i, (u & rare) - hand)
left = sorted(c for c in rare - hand - done if 0x4e00 <= c <= 0x9fff)       # 上面没分到的生僻字，每 300 个一片
for i in range(0, len(left), 300): shard('rare', RARE, 500 + i // 300, set(left[i:i + 300]))
(H / 'src/shards.css').write_text(css)
