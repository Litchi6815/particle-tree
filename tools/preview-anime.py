import json,struct,base64,os,glob,shutil,re,subprocess
R='/home/user/particle-tree/'; D='/home/user/pub-anime/'
for f in glob.glob(D+'vendor/room/**/*.json',recursive=True): os.remove(f)
for f in glob.glob(R+'vendor/room/*/*.glb'):
    # 预览页不许 fetch data: 地址（会被拦，模型全丢），由 src/models.js 的 toGlb 自己还原
    d=open(f,'rb').read(); n=struct.unpack('<I',d[12:16])[0]; j=json.loads(d[20:20+n]); b=d[20+n+8:]
    j['buffers'][0]['uri']='data:application/octet-stream;base64,'+base64.b64encode(b[:j['buffers'][0]['byteLength']]).decode()
    o=D+os.path.relpath(f,R)[:-4]+'.gltf.json'; os.makedirs(os.path.dirname(o),exist_ok=True); open(o,'w').write(json.dumps(j,separators=(',',':')))
for f in glob.glob(R+'vendor/room/*.jpg')+glob.glob(R+'vendor/room/*.webp'): shutil.copy(f,D+'vendor/room/')
for f in glob.glob(R+'vendor/room/*/*.webp'): o=D+os.path.relpath(f,R); os.makedirs(os.path.dirname(o),exist_ok=True); shutil.copy(f,o)
for f in glob.glob(R+'vendor/ui/**/*',recursive=True):
    if os.path.isfile(f): o=D+os.path.relpath(f,R); os.makedirs(os.path.dirname(o),exist_ok=True); shutil.copy(f,o)
for f in glob.glob(R+'vendor/sky/*.jpg')+glob.glob(R+'vendor/sky/*.webp'): o=D+os.path.relpath(f,R); os.makedirs(os.path.dirname(o),exist_ok=True); shutil.copy(f,o)
# 一处场景专用的模型包并成一个文件：预览一份最多放 512 个文件、一次最多发 256 个。网页里的 fetch 遇到这些包就从大文件里取
BUNDLE=['su','feng','cun','hai','jiang','xing','qiu','yue','guo','yun','dong']
for k in BUNDLE:
    d={os.path.basename(f)[:-10]:json.load(open(f)) for f in sorted(glob.glob(D+f'vendor/room/{k}/*.gltf.json'))}
    if d: open(D+f'vendor/room/{k}.all.json','w').write(json.dumps(d,separators=(',',':')))
    for f in glob.glob(D+f'vendor/room/{k}/*.gltf.json'): os.remove(f)
h=open(R+'index.html').read(); print('glb 处',h.count('.glb')); h=h.replace('.glb','.gltf.json').replace('</title>','</title>',1)
# 清掉用户测试时存在预览浏览器里的圣诞“喜欢你”（只删祝福语，信保留）
fix="<script>try{const k='tree-greetings',g=JSON.parse(localStorage.getItem(k)||'{}'),r=g.shengdan;if(r&&/喜欢你/.test((r.l1||'')+(r.l2||''))){r.l1=r.l2='';if(!r.to&&!r.letter)delete g.shengdan;localStorage.setItem(k,JSON.stringify(g))}}catch{}</script>\n"
fix+="<script>(()=>{const P=new Set("+json.dumps(BUNDLE)+"),C={},f=window.fetch.bind(window);window.fetch=(u,o)=>{const m=/vendor\\/room\\/(\\w+)\\/([\\w-]+)\\.gltf\\.json/.exec(typeof u==='string'?u:(u&&u.url)||String(u));if(!m||!P.has(m[1]))return f(u,o);const k=m[1];C[k]=C[k]||f('vendor/room/'+k+'.all.json').then(r=>{if(!r.ok)throw Error(k+' '+r.status);return r.json()}).catch(e=>{delete C[k];throw e});return C[k].then(d=>({ok:!!d[m[2]],status:d[m[2]]?200:404,json:async()=>d[m[2]]}))}})()</script>\n"
i=h.index('<script type="module">'); h=h[:i]+fix+h[i:]
open(D+'index.html','w').write(h)
