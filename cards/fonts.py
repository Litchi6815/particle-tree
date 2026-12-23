"""把字体裁成只含页面上的字 → cards/fonts/。朱雀仿宋（https://github.com/TrionesType/zhuque/releases）、Zhi Mang Xing、Allura 都是 SIL OFL 1.1。"""
import os, pathlib
from fontTools import subset
H = pathlib.Path(__file__).resolve().parent; S = pathlib.Path(os.environ.get('FONT_SRC', '/tmp/fonts')); (H / 'fonts').mkdir(exist_ok=True); ZQ = 'zq/ZhuqueFangsong-Regular.ttf'
page = ''.join((H / 'src' / f).read_text('utf-8') for f in ('page.html', 'app.js', 'words.js', 'net.js')); cjk = ''.join(sorted({c for c in page if '\u3000' <= c <= '\u9fff' or '\uff00' <= c <= '\uffef'})); asc = ''.join(map(chr, range(32, 127))) + '·…—“”‘’'
def make(src, out, text):
    o = subset.Options(); o.flavor = 'woff2'; f = subset.load_font(str(S / src), o); s = subset.Subsetter(o); s.populate(text=text); s.subset(f); subset.save_font(f, str(H / 'fonts' / out), o); '/' in out or print(out, (H / 'fonts' / out).stat().st_size // 1024, 'KB')
make(ZQ, 'song.woff2', cjk + asc)
# 大家自己写的字：整套仿宋切成小片，浏览器用到哪片下哪片。分法沿用 vendor/fonts/wenkai 的（按常用程度排的）
import re; from fontTools.ttLib import TTFont
have = set(TTFont(S / ZQ).getBestCmap()); css = ''; (H / 'fonts/song').mkdir(exist_ok=True)
for i, r in enumerate(re.findall(r'unicode-range: ([^;}]+)', (H / '../vendor/fonts/wenkai/wenkai.css').read_text())):
    u = set()
    for q in r.replace('U+', '').split(','): a, _, b = q.strip().partition('-'); u |= set(range(int(a, 16), int(b or a, 16) + 1))
    u = sorted(u & have)
    if not u: continue
    make(ZQ, f'song/{i}.woff2', ''.join(map(chr, u))); css += '@font-face{font-family:"Song Full";font-display:swap;src:url(fonts/song/%d.woff2) format("woff2");unicode-range:%s}\n' % (i, ','.join('U+%x' % c for c in u))
(H / 'src/song.css').write_text(css)
make('ZhiMangXing-Regular.ttf', 'brush.woff2', '圣诞邮局快乐写给一位陌生人收摘张的信，' + '0123456789')
make('Allura-Regular.ttf', 'script.woff2', asc[:95])
