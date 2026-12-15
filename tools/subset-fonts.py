"""把字体裁剪成只包含页面用到的字，生成 src/fonts/*.woff2。

字体：Noto Serif SC（思源宋体）、Cormorant Garamond 和 Long Cang（手写体），都是 SIL Open Font License 1.1，可免费商用。
原始字体从 npm 包 @expo-google-fonts/noto-serif-sc、@expo-google-fonts/cormorant-garamond 获取：
    npm pack @expo-google-fonts/noto-serif-sc @expo-google-fonts/cormorant-garamond
    （解压到 FONT_SRC 目录）
    Long Cang：https://raw.githubusercontent.com/google/fonts/main/ofl/longcang/LongCang-Regular.ttf 放到 FONT_SRC 目录
    照片说明这类用户写的字不在页面里，手写体整套按 unicode-range 切片放在 vendor/fonts/longcang/，按需加载。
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
    for f in ['page.html', 'themes.js', 'main.js', 'photos.js', 'memories.js', 'scenes.js', 'props.js', 'journal.js']:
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
# 手写体只用在标题、按钮、月份这些地方，只收这些字（手写字笔画多，整页的字都收会大一倍）；
# 照片说明等其它字由 vendor/fonts/longcang/ 的分片按需补上
def hand_chars():
    themes = (ROOT / 'src' / 'themes.js').read_text('utf-8')
    titles = ''.join(re.findall(r"title: '([^']*)'", themes)) + ''.join(re.findall(r"name: '([^']*)'", themes))
    fixed = ('散开聚合照片回忆主题场景四季节日星空小屋跟随日期自动变化今天距天年前的今过去一二两三四五六七八九十'
             '月张随手翻一张那年今天收藏已相框幻灯片暂停全屏下载删除再点确认关闭换一批拖动旋转轻点散开后查看'
             '记录这一刻输入邀请码写一句话这一刻想说的话可以不写比如旅行家人毕业正在点亮这棵树没有符合条件的')
    return ''.join(sorted(set(titles + fixed))) + '0123456789.·，、：（）…+＋ '
make(SRC / 'LongCang-Regular.ttf', OUT / 'hand-400.woff2', hand_chars())
latin = ''.join(chr(c) for c in range(0x20, 0x7f)) + '·—’‘“”…'
make(corm / '500Medium_Italic/CormorantGaramond_500Medium_Italic.ttf', OUT / 'latin-500i.woff2', latin)
make(corm / '400Regular/CormorantGaramond_400Regular.ttf', OUT / 'latin-400.woff2', latin)
