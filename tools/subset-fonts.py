"""把字体裁剪成只包含页面用到的字，生成 src/fonts/*.woff2。

字体：Noto Serif SC（思源宋体）和 Cormorant Garamond，都是 SIL Open Font License 1.1，可免费商用。
原始字体从 npm 包 @expo-google-fonts/noto-serif-sc、@expo-google-fonts/cormorant-garamond 获取：
    npm pack @expo-google-fonts/noto-serif-sc @expo-google-fonts/cormorant-garamond
    （解压到 FONT_SRC 目录）
用法：pip install fonttools brotli && FONT_SRC=/path python3 tools/subset-fonts.py
改了页面上的中文后要重新运行，否则新字会用系统字体显示。
"""
import os, re, pathlib
from fontTools import subset

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(os.environ.get('FONT_SRC', '/tmp/fonts'))
OUT = ROOT / 'src' / 'fonts'
OUT.mkdir(parents=True, exist_ok=True)

def page_chars():
    text = ''
    for f in ['page.html', 'themes.js', 'main.js', 'photos.js', 'memories.js', 'scenes.js', 'props.js', 'greeting.js', 'ceremony.js']:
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
make(noto / '400Regular/NotoSerifSC_400Regular.ttf', OUT / 'serif-400.woff2', chars)
make(noto / '700Bold/NotoSerifSC_700Bold.ttf', OUT / 'serif-700.woff2', chars)
latin = ''.join(chr(c) for c in range(0x20, 0x7f)) + '·—’‘“”…'
make(corm / '500Medium_Italic/CormorantGaramond_500Medium_Italic.ttf', OUT / 'latin-500i.woff2', latin)
make(corm / '400Regular/CormorantGaramond_400Regular.ttf', OUT / 'latin-400.woff2', latin)
