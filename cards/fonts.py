"""裁字体 → cards/fonts/。汉字用龙藏体（手写），标点和生僻字用悠哉体，英文用花体 Great Vibes，大标题用 Zhi Mang Xing。都是 SIL OFL 1.1，来源见 fonts/OFL.txt。"""
import os, pathlib, re, shutil
from fontTools import subset
from fontTools.ttLib import TTFont
H = pathlib.Path(__file__).resolve().parent; S = pathlib.Path(os.environ.get('FONT_SRC', '/tmp/fonts')); F = H / 'fonts'; F.mkdir(exist_ok=True); HAND, RARE = 'LongCang-Regular.ttf', 'Yozai.ttf'
# 龙藏体里两个字不好认：“时”写成了繁体，用“村”的寸字旁拼一个简体的；“以”太草，换成悠哉体的
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates
ft = TTFont(S / HAND); cm, gl = ft.getBestCmap(), ft['glyf']
def parts(c, keep):
    g = gl[cm[ord(c)]]; co, en, fl = g.getCoordinates(gl); s = 0; o = []
    for i, e in enumerate(en): (i in keep) and o.append((list(co[s:e + 1]), list(fl[s:e + 1]))); s = e + 1
    return o
g = gl[cm[ord('时')]]; ps = parts('时', [1]) + parts('村', [0, 2]); g.coordinates = GlyphCoordinates([q for p, _ in ps for q in p]); g.flags = bytearray(f for _, p in ps for f in p); g.endPtsOfContours = []; n = -1
for p, _ in ps: n += len(p); g.endPtsOfContours.append(n)
g.numberOfContours = len(ps); g.recalcBounds(gl); HAND = '/tmp/hand-fixed.ttf'; ft.save(HAND)
page = ''.join((H / 'src' / f).read_text('utf-8') for f in ('page.html', 'app.js', 'words.js', 'net.js')); cjk = ''.join(sorted({c for c in page if '\u4e00' <= c <= '\u9fff'} - {'以'})); PUNCT = '，。！？：；、“”‘’…—《》（）·～以'
def make(src, out, text):
    o = subset.Options(); o.flavor = 'woff2'; o.drop_tables += ['feat', 'morx']; f = subset.load_font(str(S / src), o); s = subset.Subsetter(o); s.populate(text=text); s.subset(f); subset.save_font(f, str(F / out), o); '/' in out or print(out, (F / out).stat().st_size // 1024, 'KB')
make(HAND, 'hand.woff2', cjk + ''.join(map(chr, range(32, 127)))); make(RARE, 'punct.woff2', PUNCT)
make('GreatVibes-Regular.ttf', 'script.woff2', ''.join(map(chr, [*range(65, 91), *range(97, 123), *range(0xc0, 0x180)])) + ' ')
make('ZhiMangXing-Regular.ttf', 'brush.woff2', '圣诞邮局快乐摘一张')
# 大家自己写的字：整套切成小片，浏览器用到哪片下哪片。分法沿用 vendor/fonts/wenkai 的（按常用程度排的）；龙藏体没有的字用悠哉体
hand, rare = (set(TTFont(S / f).getBestCmap()) for f in (HAND, RARE)); css = ''; done = set()
for d in ('hand', 'rare'): shutil.rmtree(F / d, ignore_errors=True); (F / d).mkdir()
def shard(d, src, i, u):
    global css
    if u: make(src, f'{d}/{i}.woff2', ''.join(map(chr, sorted(u)))); css += '@font-face{font-family:"%s";font-display:swap;src:url(fonts/%s/%d.woff2) format("woff2");unicode-range:%s}\n' % ({'hand': 'Hand Full', 'rare': 'Hand Rare'}[d], d, i, ','.join('U+%x' % c for c in sorted(u)))
cj = lambda c: 0x3000 <= c <= 0x9fff or 0xff00 <= c <= 0xffef
for i, r in enumerate(re.findall(r'unicode-range: ([^;}]+)', (H / '../vendor/fonts/wenkai/wenkai.css').read_text())):
    u = set()
    for q in r.replace('U+', '').split(','): a, _, b = q.strip().partition('-'); u |= set(range(int(a, 16), int(b or a, 16) + 1))
    u = {c for c in u if cj(c)} - done - {ord('以')}; done |= u; shard('hand', HAND, i, u & hand); shard('rare', RARE, i, (u & rare) - hand)
left = sorted(c for c in rare - hand - done if 0x4e00 <= c <= 0x9fff)       # 上面没分到的生僻字，每 300 个一片
for i in range(0, len(left), 300): shard('rare', RARE, 500 + i // 300, set(left[i:i + 300]))
(H / 'src/shards.css').write_text(css)
