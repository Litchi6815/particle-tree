import json,struct,base64,os,glob,shutil,re,subprocess
R='/home/user/particle-tree/'; D='/home/user/pub-anime/'
for f in glob.glob(D+'vendor/room/**/*.json',recursive=True): os.remove(f)
for f in glob.glob(R+'vendor/room/*/*.glb'):
    # 预览页不许 fetch data: 地址（会被拦，模型全丢），由 src/models.js 的 toGlb 自己还原
    d=open(f,'rb').read(); n=struct.unpack('<I',d[12:16])[0]; j=json.loads(d[20:20+n]); b=d[20+n+8:]
    j['buffers'][0]['uri']='data:application/octet-stream;base64,'+base64.b64encode(b[:j['buffers'][0]['byteLength']]).decode()
    o=D+os.path.relpath(f,R)[:-4]+'.gltf.json'; os.makedirs(os.path.dirname(o),exist_ok=True); open(o,'w').write(json.dumps(j,separators=(',',':')))
for f in glob.glob(R+'vendor/room/*.jpg')+glob.glob(R+'vendor/room/*.webp'): shutil.copy(f,D+'vendor/room/')
for f in glob.glob(R+'vendor/ui/**/*',recursive=True):
    if os.path.isfile(f): o=D+os.path.relpath(f,R); os.makedirs(os.path.dirname(o),exist_ok=True); shutil.copy(f,o)
for f in glob.glob(R+'vendor/sky/*.jpg')+glob.glob(R+'vendor/sky/*.webp'): o=D+os.path.relpath(f,R); os.makedirs(os.path.dirname(o),exist_ok=True); shutil.copy(f,o)
h=open(R+'index.html').read(); print('glb 处',h.count('.glb')); h=h.replace('.glb','.gltf.json').replace('</title>','</title>',1)
# 清掉用户测试时存在预览浏览器里的圣诞“喜欢你”（只删祝福语，信保留）
fix="<script>try{const k='tree-greetings',g=JSON.parse(localStorage.getItem(k)||'{}'),r=g.shengdan;if(r&&/喜欢你/.test((r.l1||'')+(r.l2||''))){r.l1=r.l2='';if(!r.to&&!r.letter)delete g.shengdan;localStorage.setItem(k,JSON.stringify(g))}}catch{}</script>\n"
i=h.index('<script type="module">'); h=h[:i]+fix+h[i:]
open(D+'index.html','w').write(h)
