"""预览用的字体：把 vendor/fonts 里的近两百个分片各合成一个文件（只留常用字），预览页一次就能发完。
用法：python3 tools/preview-fonts.py 输出目录    → 输出目录/brush/{brush.css,all.woff2}、输出目录/wenkai/{wenkai.css,all.woff2}
"""
import glob, os, sys, io
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.merge import Merger
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O = sys.argv[1]
KEEP = set(range(0x20, 0x7f)) | set(range(0x3000, 0x3040)) | set(range(0xff00, 0xffef)) | {0xb7, 0xd7, 0x2014, 0x2018, 0x2019, 0x201c, 0x201d, 0x2026, 0x2103}
for a in range(0xb0, 0xf8):
    for b in range(0xa1, 0xff):
        try: KEEP.add(ord(bytes([a, b]).decode('gb2312')))
        except Exception: pass
for name, fam, tag in (('brush', 'Zhi Mang Xing', '[0-9]*'), ('wenkai', 'LXGW WenKai', '')):
    tmp, have = [], set(); d = f'/tmp/pf-{name}'; os.makedirs(d, exist_ok=True)
    for i, f in enumerate(sorted(glob.glob(f'{R}/vendor/fonts/{name}/files/*.woff2'))):
        t = TTFont(f); u = (set(t.getBestCmap()) & KEEP) - have
        if not u: continue
        have |= u; o = subset.Options(); o.layout_features = []; o.drop_tables += ['FFTM', 'GDEF', 'GPOS', 'GSUB', 'bsln', 'feat', 'morx', 'prop', 'vhea', 'vmtx', 'gasp', 'DSIG', 'kern', 'BASE', 'STAT']; o.hinting = False; o.notdef_outline = True
        s = subset.Subsetter(o); s.populate(unicodes=u); s.subset(t); t.flavor = None; p = f'{d}/{i}.ttf'; t.save(p); tmp.append(p)
    m = Merger().merge(tmp); m.flavor = 'woff2'; os.makedirs(f'{O}/{name}/files', exist_ok=True); m.save(f'{O}/{name}/files/all.woff2')
    open(f'{O}/{name}/{name}.css', 'w').write(f"@font-face{{font-family:'{fam}';font-style:normal;font-display:swap;font-weight:400;src:url(files/all.woff2) format('woff2')}}\n")
    print(name, len(tmp), '片', len(have), '字', os.path.getsize(f'{O}/{name}/files/all.woff2') // 1024, 'KB')
