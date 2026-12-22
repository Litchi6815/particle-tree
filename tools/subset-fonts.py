"""把字体裁剪成只包含页面用到的字，生成 src/fonts/*.woff2。

字体：Noto Serif SC（思源宋体）、Cormorant Garamond、霞鹜文楷、Long Cang（手写体）、Zhi Mang Xing（行草）和 Allura（花体），都是 SIL Open Font License 1.1，可免费商用。
原始字体从 npm 包 @expo-google-fonts/noto-serif-sc、@expo-google-fonts/cormorant-garamond 获取：
    npm pack @expo-google-fonts/noto-serif-sc @expo-google-fonts/cormorant-garamond
    （解压到 FONT_SRC 目录）
    Long Cang：https://raw.githubusercontent.com/google/fonts/main/ofl/longcang/LongCang-Regular.ttf 放到 FONT_SRC 目录
    霞鹜文楷：https://github.com/lxgw/LxgwWenKai/releases 的 LXGWWenKai-Regular.ttf 放到 FONT_SRC 目录
    Zhi Mang Xing、Allura：同一仓库的 ofl/zhimangxing/ZhiMangXing-Regular.ttf、ofl/allura/Allura-Regular.ttf
    照片说明这类用户写的字不在页面里，由 vendor/fonts/wenkai/ 的分片按需加载。
用法：pip install fonttools brotli && FONT_SRC=/path python3 tools/subset-fonts.py
改了页面上的中文后要重新运行，否则新字会用系统字体显示。
"""
import os, re, pathlib
from fontTools import subset

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(os.environ.get('FONT_SRC', '/tmp/fonts'))
OUT = ROOT / 'src' / 'fonts'
OUT.mkdir(parents=True, exist_ok=True)

PAGE = ['page.html', 'themes.js', 'calendar.js', 'main.js', 'photos.js', 'frames.js', 'memories.js', 'scenes.js', 'props.js', 'greeting.js', 'ceremony.js', 'journal.js', 'film.js', 'postcard.js']
def page_chars(files=PAGE):
    text = ''
    for f in files:
        for line in (ROOT / 'src' / f).read_text('utf-8').splitlines():
            if line.strip().startswith('//'):
                continue
            text += re.sub(r'//.*$', '', line) if f.endswith('.js') else line
    cjk = {c for c in text if '　' <= c <= '鿿' or '＀' <= c <= '￯'}
    return ''.join(sorted(cjk)) + '0123456789·…—：，。（）《》“”！？、 ' + ''.join(chr(c) for c in range(0x20, 0x7f))

def make(src, out, text):
    opts = subset.Options()
    opts.flavor = 'woff2'
    opts.layout_features = ['kern', 'liga', 'palt', 'vert', 'lnum']
    opts.name_IDs = ['*']
    font = subset.load_font(str(src), opts)
    s = subset.Subsetter(opts)
    s.populate(text=text)
    s.subset(font)
    subset.save_font(font, str(out), opts)
    print(out.name, round(out.stat().st_size / 1024), 'KB')

chars = page_chars()
print(len(chars), '个字符')
noto = SRC / 'expo-google-fonts-noto-serif-sc-0.4.4/package'
corm = SRC / 'expo-google-fonts-cormorant-garamond-0.4.1/package'
# 页面上的正文和按钮：霞鹜文楷
make(SRC / 'LXGWWenKai-Regular.ttf', OUT / 'kai-400.woff2', chars)
# 思源宋体粗体只用来画粒子字、春联、福字、场景里的牌子这些
make(noto / '700Bold/NotoSerifSC_700Bold.ttf', OUT / 'serif-700.woff2', page_chars(['themes.js', 'calendar.js', 'props.js', 'greeting.js', 'photos.js', 'scenes.js', 'places.js', 'memo.js']))
# 手写体只用在大标题上，只收这些字（手写字笔画多，整页的字都收会大一倍）
def hand_chars():
    themes = (ROOT / 'src' / 'themes.js').read_text('utf-8')
    titles = ''.join(re.findall(r"title: '([^']*)'", themes)) + ''.join(re.findall(r"name: '([^']*)'", themes))
    fixed = '散开聚合换一处风景我们的回忆那年今天未完待续那一天最喜欢的记录这一刻输入邀请管理码准备一份节日礼物开心温暖感动平静想念兴奋疲惫低落'
    return ''.join(sorted(set(titles + fixed))) + '0123456789.·，、：（）…+＋ '
make(SRC / 'LongCang-Regular.ttf', OUT / 'hand-400.woff2', hand_chars())
# 节日祝福和主题标题：中文行草，英文花体。自己写的祝福里别的字由 vendor/fonts/brush/ 按需加载
def brush_chars():
    t = page_chars(['themes.js']) + '甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥鼠牛虎兔龙蛇马羊猴鸡狗猪'
    return ''.join(sorted({c for c in t if '\u4e00' <= c <= '\u9fff'})) + '0123456789·，。！？、 '
make(SRC / 'ZhiMangXing-Regular.ttf', OUT / 'brush-400.woff2', brush_chars())
make(SRC / 'Allura-Regular.ttf', OUT / 'script-400.woff2', ''.join(chr(c) for c in range(0x20, 0x7f)) + '’‘“”')
latin = ''.join(chr(c) for c in range(0x20, 0x7f)) + '·—’‘“”…'
make(corm / '500Medium_Italic/CormorantGaramond_500Medium_Italic.ttf', OUT / 'latin-500i.woff2', latin)
make(corm / '400Regular/CormorantGaramond_400Regular.ttf', OUT / 'latin-400.woff2', latin)
