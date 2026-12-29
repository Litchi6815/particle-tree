// 照片：存储（浏览器本地 IndexedDB，以后可换成服务器）、压缩、挂到树上、点开查看。
import * as THREE from 'three';
import { envelope, BASE, H } from './tree.js';
import { exifDate, MOODS } from './memories.js';
import { frameOf, frameIndex } from './frames.js';

const rand = Math.random;
// 树上最多挂几张（多了会挤），散开时每批铺几张。其余照片都在“回忆”里。
export const MAX_ON_TREE = 100;          // 一张 10×10 的贴图集
export const treeMax = (small) => (small ? 60 : 80);
export const batchSize = (small) => (small ? 12 : 24);

// ---------- 存储 ----------
// 所有存储都实现同样的接口：list / add / update / remove / full
// 以后接服务器时，新写一个 RemoteStore（调用上传接口），其余代码不用改。
function idb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('particle-tree', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('photos', { keyPath: 'id' });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
const tx = (db, mode, fn) => new Promise((resolve, reject) => {
  const t = db.transaction('photos', mode), s = t.objectStore('photos');
  const r = fn(s);
  t.oncomplete = () => resolve(r && r.result);
  t.onerror = () => reject(t.error);
});

// 服务器存储：网页从服务器打开时自动使用。上传需要邀请码，删除需要管理码。
// askCode(kind) 由页面提供，弹出输入框，返回用户输入的码（取消时返回 null）。
const blobToBase64 = (blob) => new Promise((ok, fail) => {
  const r = new FileReader();
  r.onload = () => ok(String(r.result).split(',')[1]);
  r.onerror = () => fail(r.error);
  r.readAsDataURL(blob);
});

async function remoteStore(askCode) {
  const res = await fetch('api/photos', { cache: 'no-cache' });
  if (!res.ok || !(res.headers.get('content-type') || '').includes('json')) throw new Error('no server');
  await res.json();
  const codes = {};
  try { codes.invite = localStorage.getItem('tree-invite') || ''; } catch {}
  async function call(method, path, body, kind = 'invite', raw = null) {
    for (let attempt = 0; attempt < 3; attempt++) {
      if (!codes[kind]) {
        codes[kind] = await askCode(kind);
        if (!codes[kind]) throw Object.assign(new Error('已取消'), { cancelled: true });
      }
      const r = raw ? await putFile(path, raw.blob, codes[kind], raw.onProgress) : await fetch(path, {
        method, body: body && JSON.stringify(body),
        headers: { 'Content-Type': 'application/json', 'X-Invite-Code': codes[kind] },
      });
      if (r.status === 401) { codes[kind] = ''; if (kind === 'invite') try { localStorage.removeItem('tree-invite'); } catch {} continue; }
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || '服务器出错了');
      if (kind === 'invite') try { localStorage.setItem('tree-invite', codes[kind]); } catch {}
      return r.status === 204 ? null : r.json();
    }
    throw new Error(kind === 'admin' ? '管理码不对' : '邀请码不对');
  }
  return {
    kind: 'remote',
    async ensureCode() {
      if (!codes.invite) codes.invite = await askCode('invite');
      if (!codes.invite) throw Object.assign(new Error('已取消'), { cancelled: true });
    },
    async list() {
      const { photos } = await (await fetch('api/photos', { cache: 'no-cache' })).json();
      return photos.map((p) => ({ ...p, thumbUrl: `photos/${p.id}-thumb.jpg`, fullUrl: `photos/${p.id}-full.${p.ext || 'jpg'}`, viewUrl: !p.type || p.type === 'image' ? `photos/${p.id}-view.jpg` : '' }));
    },
    // 普通照片：说明、缩略图、压缩后的大图一次传完；视频和动图：先建记录，再把原文件直接传上去（能显示进度）
    async add(rec, onProgress) {
      const small = rec.type === 'image';
      const meta = {
        thumb: await blobToBase64(rec.thumb), full: small ? await blobToBase64(rec.full) : undefined,
        type: rec.type, taken: rec.taken, w: rec.w, h: rec.h, dur: rec.dur, caption: rec.caption, mood: rec.mood, album: rec.album, frame: rec.frame,
      };
      const made = await call('POST', 'api/photos', meta);
      if (!small) await call('PUT', `api/photos/${made.id}/file`, null, 'invite', { blob: rec.full, onProgress });
      return made;
    },
    async update(id, patch) { await call('PATCH', `api/photos/${id}`, patch); },
    async greetings() { try { return (await (await fetch('api/greetings', { cache: 'no-cache' })).json()).greetings || {}; } catch { return {}; } },
    async setGreeting(id, rec) { return (await call('PUT', 'api/greetings', { id, ...rec }, 'admin')).greetings; },
    async remove(id) { await call('DELETE', `api/photos/${id}`, null, 'admin'); },
    async full(it) { return (await fetch(it.fullUrl)).blob(); },
    async url(it) { return it.fullUrl; },
  };
}

// 用 XMLHttpRequest 传大文件，这样能拿到上传进度
function putFile(path, blob, code, onProgress) {
  return new Promise((resolve, reject) => {
    const x = new XMLHttpRequest();
    x.open('PUT', path);
    x.setRequestHeader('X-Invite-Code', code);
    x.setRequestHeader('Content-Type', 'application/octet-stream');
    x.upload.onprogress = (e) => { if (e.lengthComputable && onProgress) onProgress(e.loaded / e.total); };
    x.onload = () => resolve(new Response(x.status === 204 ? null : x.responseText, { status: x.status, headers: { 'Content-Type': 'application/json' } }));
    x.onerror = () => reject(new Error('网络断了，上传没有完成'));
    x.send(blob);
  });
}

// 没有服务器时，节日祝福语存在这台设备的浏览器里
const localGreetings = {
  async greetings() { try { return JSON.parse(localStorage.getItem('tree-greetings') || '{}'); } catch { return {}; } },
  async setGreeting(id, rec) {
    const g = await this.greetings();
    if (rec.to || rec.letter || rec.l1) g[id] = rec; else delete g[id];
    try { localStorage.setItem('tree-greetings', JSON.stringify(g)); } catch {}
    return g;
  },
};

export async function openStore(askCode) {
  if (location.protocol.startsWith('http')) {
    try { return await remoteStore(askCode); } catch { /* 没有服务器（比如用启动文件在本地打开），用浏览器本地存储 */ }
  }
  try {
    const db = await idb();
    return {
      kind: 'local',
      async list() {
        const all = await tx(db, 'readonly', (s) => s.getAll());
        return all.sort((a, b) => a.taken - b.taken);
      },
      async add(rec) { await tx(db, 'readwrite', (s) => s.put(rec)); return rec; },
      async update(id, patch) {
        const rec = await tx(db, 'readonly', (s) => s.get(id));
        if (rec) await tx(db, 'readwrite', (s) => s.put({ ...rec, ...patch }));
      },
      async remove(id) { await tx(db, 'readwrite', (s) => s.delete(id)); },
      ...localGreetings,
      async full(it) { const r = await tx(db, 'readonly', (s) => s.get(it.id)); return r && r.full; },
      async url(it) { const b = await this.full(it); return b && URL.createObjectURL(b); },
    };
  } catch {
    // 预览环境或隐私模式下可能用不了 IndexedDB：退回到只存在内存里
    const mem = new Map();
    return {
      kind: 'memory',
      async list() { return [...mem.values()].sort((a, b) => a.taken - b.taken); },
      async add(rec) { mem.set(rec.id, rec); return rec; },
      async update(id, patch) { if (mem.has(id)) mem.set(id, { ...mem.get(id), ...patch }); },
      async remove(id) { mem.delete(id); },
      ...localGreetings,
      async full(it) { return mem.get(it.id)?.full; },
      async url(it) { const b = mem.get(it.id)?.full; return b && URL.createObjectURL(b); },
    };
  }
}

// ---------- 压缩 ----------
const toBlob = (cv, q) => new Promise((r) => cv.toBlob(r, 'image/jpeg', q));

export const isVideoFile = (f) => /^video\//.test(f.type) || /\.(mp4|m4v|mov|webm)$/i.test(f.name);
export const isGifFile = (f) => f.type === 'image/gif' || /\.gif$/i.test(f.name);
export const MAX_VIDEO_MB = 500;
async function isSupportedVideo(file) {
  const b = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  if (b.length < 12) return false;
  if (b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return true;      // WebM
  return String.fromCharCode(b[4], b[5], b[6], b[7]) === 'ftyp';                           // MP4 / MOV
}
const newId = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + rand()));

// 方形缩略图：从图片或视频画面中间裁一块
async function squareThumb(src, w, h, T = 480) {
  const th = document.createElement('canvas'), s = Math.min(w, h);
  th.width = th.height = T;
  th.getContext('2d').drawImage(src, (w - s) / 2, (h - s) / 2, s, s, 0, 0, T, T);
  return toBlob(th, 0.8);
}

// 视频：截第 1 秒（或 10% 处）的画面做封面
function videoFrame(file) {
  return new Promise((resolve, reject) => {
    const v = document.createElement('video'), url = URL.createObjectURL(file);
    v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = url;
    const fail = () => { URL.revokeObjectURL(url); reject(new Error('这个视频格式浏览器播放不了')); };
    const timer = setTimeout(fail, 15000);
    v.onerror = () => { clearTimeout(timer); fail(); };
    v.onloadedmetadata = () => { v.currentTime = Math.min(1, (v.duration || 0) * 0.1); };
    v.onseeked = async () => {
      clearTimeout(timer);
      try {
        const thumb = await squareThumb(v, v.videoWidth, v.videoHeight);
        resolve({ thumb, w: v.videoWidth, h: v.videoHeight, dur: v.duration || 0 });
      } catch (e) { reject(e); } finally { URL.revokeObjectURL(url); }
    };
  });
}
// 浏览器解不开的视频（比如某些 HEVC）也允许上传，用一张深色封面
async function placeholderThumb() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 256, 256);
  gr.addColorStop(0, '#1d2340'); gr.addColorStop(1, '#0b0e1c');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.moveTo(108, 92); g.lineTo(108, 164); g.lineTo(168, 128); g.fill();
  return toBlob(c, 0.8);
}

export async function processFile(file) {
  const base = { id: newId(), taken: file.lastModified || Date.now(), added: Date.now(), caption: '', mood: '', album: '', frame: '' };
  if (isVideoFile(file)) {
    if (file.size > MAX_VIDEO_MB * 1048576) throw new Error(`视频太大了（超过 ${MAX_VIDEO_MB} MB）`);
    // 先看文件头：服务器只收 MP4、MOV、WebM，别的格式（AVI 等）传完几百 MB 才被拒就太浪费了
    if (!(await isSupportedVideo(file))) throw new Error(`“${file.name}”的视频格式不支持，只支持 MP4、MOV、WebM`);
    let meta;
    try { meta = await videoFrame(file); } catch { meta = { thumb: await placeholderThumb(), w: 0, h: 0, dur: 0 }; }
    return { ...base, type: 'video', full: file, ...meta };
  }
  if (isGifFile(file)) {
    if (file.size > 60 * 1048576) throw new Error('动图太大了（超过 60 MB）');
    const bmp = await createImageBitmap(file);
    const thumb = await squareThumb(bmp, bmp.width, bmp.height);
    const r = { ...base, type: 'gif', full: file, thumb, w: bmp.width, h: bmp.height };
    bmp.close?.();
    return r;
  }
  const shot = await exifDate(file);
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const k = Math.min(1, 2048 / Math.max(bmp.width, bmp.height));
  const full = document.createElement('canvas');
  full.width = Math.round(bmp.width * k); full.height = Math.round(bmp.height * k);
  full.getContext('2d').drawImage(bmp, 0, 0, full.width, full.height);

  const thumb = await squareThumb(bmp, bmp.width, bmp.height);
  bmp.close?.();
  return {
    ...base, type: 'image', taken: shot || base.taken,
    full: await toBlob(full, 0.85), thumb, w: full.width, h: full.height,
  };
}

const SAMPLE_CAPTIONS = ['这里会挂上你们的照片', '那天的晚霞', '第一次一起看海', '雨停了', '翻过这座山', '夜里也很亮'];
// 没有照片时显示的示例：用画布现画的几张小风景（不涉及任何外部图片）
// 每行：天空上、天空下、太阳或月亮、远山、近山、是不是夜里
const SAMPLE_ART = [
  ['#1c2b52', '#6f86b8', '#fff4d8', '#41588a', '#dfe9f5', 1], ['#e8795a', '#ffd9a0', '#fff1c8', '#a3506a', '#4a2b4a', 0],
  ['#7fc4d8', '#f6ead2', '#ffffff', '#4f9ab5', '#2f6f8c', 0], ['#8fa9a0', '#e6ead8', '#fffbe8', '#7a9a80', '#3f6550', 0],
  ['#f0b27a', '#fbe6c4', '#fff6dc', '#c98a5a', '#7a4a34', 0], ['#141a3a', '#4a3f78', '#ffe9b0', '#2c2c5c', '#15183a', 1],
];
export function samplePhotos(n = 12) {
  return Array.from({ length: n }, (_, i) => {
    const draw = (S) => {
      const cv = document.createElement('canvas'); cv.width = cv.height = S;
      const g = cv.getContext('2d'), [top, low, orb, far, near, night] = SAMPLE_ART[i % SAMPLE_ART.length];
      let q = i * 97 + 13;
      const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647;      // 固定的随机数：同一张每次画出来都一样
      for (let k = 0; k < 5; k++) rnd();
      const sky = g.createLinearGradient(0, 0, 0, S * 0.75);
      sky.addColorStop(0, top); sky.addColorStop(1, low);
      g.fillStyle = sky; g.fillRect(0, 0, S, S);
      if (night) { g.fillStyle = '#fff'; for (let k = 0; k < 60; k++) { g.globalAlpha = 0.3 + rnd() * 0.7; g.fillRect(rnd() * S, rnd() * S * 0.6, S / 260, S / 260); } g.globalAlpha = 1; }
      const ox = S * (0.25 + rnd() * 0.5), oy = S * (0.24 + rnd() * 0.16), r = S * 0.075;
      const halo = g.createRadialGradient(ox, oy, r * 0.5, ox, oy, r * 5);
      halo.addColorStop(0, orb); halo.addColorStop(1, orb + '00');
      g.globalAlpha = 0.45; g.fillStyle = halo; g.fillRect(0, 0, S, S); g.globalAlpha = 1;
      g.fillStyle = orb; g.beginPath(); g.arc(ox, oy, r, 0, 7); g.fill();
      const ridge = (y, amp, color) => {
        const a = rnd() * 6, b = rnd() * 6, f = (x) => y + (Math.sin(x * 4.2 + a) * 0.6 + Math.sin(x * 9.7 + b) * 0.25) * amp;
        g.fillStyle = color; g.beginPath(); g.moveTo(0, S);
        for (let x = 0; x <= 1.001; x += 0.01) g.lineTo(x * S, f(x) * S);
        g.lineTo(S, S); g.fill();
        return f;
      };
      ridge(0.6, 0.09, far);
      g.globalAlpha = 0.6; ridge(0.7, 0.06, far); g.globalAlpha = 1;
      const f = ridge(0.8, 0.05, near);
      g.fillStyle = i % 6 === 0 ? '#2d4668' : near;
      for (let k = 0; k < 9; k++) {                                         // 近山上几棵小松树
        const x = rnd(), h = 0.07 + rnd() * 0.09, y = f(x) + 0.012;
        for (let t = 0; t < 3; t++) { const w = h * (0.17 + t * 0.09), yy = y - h * (1 - t * 0.27); g.beginPath(); g.moveTo(x * S, yy * S); g.lineTo((x + w) * S, (yy + h * 0.46) * S); g.lineTo((x - w) * S, (yy + h * 0.46) * S); g.fill(); }
      }
      return cv;
    };
    // 示例照片也带日期和心情，好让“回忆”功能有东西可看：第 1、2 张正好是一年前、两年前的今天
    const now = new Date();
    const taken = i < 2 ? new Date(now.getFullYear() - 1 - i, now.getMonth(), now.getDate(), 19).getTime()
      : now.getTime() - (i * 19 + 3) * 864e5;
    return { id: 'sample-' + i, sample: true, taken, mood: MOODS[(i * 3) % MOODS.length].id, caption: SAMPLE_CAPTIONS[i % SAMPLE_CAPTIONS.length], draw };
  });
}

// ---------- 3D 照片层 ----------
// 聚合时：每张照片拆成一团像素粒子，在树上是一颗由照片颜色组成的光球，看不出具体画面。
// 散开时：粒子飞出去，在空中拼成这张照片；拼好后清晰的照片淡入，粒子淡出。
const INNER = 0.92;                     // 照片在卡片里占的比例（四周留一圈细边）

const cardVert = /* glsl */`
  attribute vec3 aScatter;
  attribute vec3 aScatPrev;
  attribute float aShow;
  attribute float aShowPrev;
  attribute vec2 aCell;
  attribute float aSeed;
  attribute float aFrame;
  attribute float aKind;
  uniform float uProg, uSize, uMix;
  uniform vec2 uHide;
  varying vec2 vUv;
  varying vec2 vCell;
  varying float vA;
  varying float vFrame;
  varying float vKind;
  varying float vSeed;
  void main(){
    float p = clamp(uProg * 1.5 - aSeed * 0.5, 0.0, 1.0);
    float e = p * p * (3.0 - 2.0 * p);
    float m = smoothstep(0.0, 1.0, uMix);
    float show = mix(aShowPrev, aShow, m);
    vec4 mv = modelViewMatrix * vec4(mix(aScatPrev, aScatter, m), 1.0);
    mv.xy += position.xy * uSize;
    gl_Position = projectionMatrix * mv;
    vUv = uv; vCell = aCell; vFrame = aFrame; vKind = aKind; vSeed = aSeed;
    vA = smoothstep(0.86, 1.0, e) * smoothstep(0.85, 1.0, show) * step(0.1, distance(aCell, uHide));
  }
`;
// 相框（顺序和 frames.js 的 FRAMES 一致）：0 素白 1 拍立得 2 胡桃木 3 鎏金 4 画廊 5 胶片 6 无框
const cardFrag = /* glsl */`
  uniform sampler2D uAtlas;
  uniform float uCells;
  varying vec2 vUv;
  varying vec2 vCell;
  varying float vA;
  varying float vFrame;
  varying float vKind;
  varying float vSeed;
  float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n1(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }
  // 到矩形边的距离（里面为负）
  float box(vec2 p, vec4 r){ vec2 c = (r.xy + r.zw) * 0.5, hs = (r.zw - r.xy) * 0.5; vec2 d = abs(p - c) - hs; return max(d.x, d.y); }
  void main(){
    if (vA <= 0.003) discard;
    float f = floor(vFrame + 0.5);
    vec2 p = vUv;
    vec4 r;              // 照片区域
    vec3 fc;             // 相框颜色
    float edge = min(min(p.x, 1.0 - p.x), min(p.y, 1.0 - p.y));
    if (f < 0.5) {                       // 素白
      r = vec4(0.045, 0.045, 0.955, 0.955);
      fc = vec3(0.95, 0.92, 0.85) * (0.94 + 0.06 * n1(p * 40.0));
    } else if (f < 1.5) {                // 拍立得：下边宽
      r = vec4(0.06, 0.2, 0.94, 0.94);
      fc = vec3(0.97, 0.96, 0.93) * (0.95 + 0.05 * n1(p * 90.0));
    } else if (f < 2.5) {                // 胡桃木：木纹 + 内侧斜面
      r = vec4(0.1, 0.1, 0.9, 0.9);
      vec2 q = abs(p.x - 0.5) > abs(p.y - 0.5) ? p.yx : p;    // 四条边木纹方向不同
      float grain = n1(vec2(q.x * 3.0, q.y * 60.0 + vSeed * 9.0)) * 0.6 + n1(vec2(q.x * 12.0, q.y * 220.0)) * 0.4;
      fc = mix(vec3(0.22, 0.12, 0.06), vec3(0.45, 0.27, 0.13), grain);
      float bev = smoothstep(0.0, 0.03, -box(p, vec4(0.07, 0.07, 0.93, 0.93)));
      fc *= mix(1.0, 0.65, bev) * (0.8 + 0.4 * smoothstep(0.0, 0.05, edge));
    } else if (f < 3.5) {                // 鎏金：金属渐变 + 两道亮线
      r = vec4(0.09, 0.09, 0.91, 0.91);
      float t = edge / 0.09;
      float shine = 0.5 + 0.5 * sin(t * 9.0 + (p.x + p.y) * 3.0);
      fc = mix(vec3(0.55, 0.38, 0.12), vec3(1.0, 0.86, 0.5), shine);
      fc += vec3(1.0, 0.9, 0.6) * (smoothstep(0.012, 0.0, abs(edge - 0.025)) + smoothstep(0.008, 0.0, abs(edge - 0.075))) * 0.5;
      fc *= 0.85 + 0.15 * n1(p * 70.0);
    } else if (f < 4.5) {                // 画廊：黑色细框 + 白卡纸
      r = vec4(0.15, 0.15, 0.85, 0.85);
      fc = edge < 0.035 ? vec3(0.06) : vec3(0.96, 0.95, 0.92);
      fc *= edge > 0.035 && edge < 0.042 ? 0.8 : 1.0;
      float matEdge = -box(p, r);
      fc *= 1.0 - 0.25 * smoothstep(0.012, 0.0, -matEdge);           // 卡纸内侧的阴影
    } else if (f < 5.5) {                // 胶片：黑底 + 上下片孔
      r = vec4(0.03, 0.15, 0.97, 0.85);
      fc = vec3(0.05, 0.045, 0.04);
      if (p.y < 0.15 || p.y > 0.85) {
        vec2 g = vec2(fract(p.x * 8.0) - 0.5, (p.y < 0.5 ? p.y - 0.075 : p.y - 0.925) / 0.125 * 0.8);
        float hole = box(g, vec4(-0.22, -0.3, 0.22, 0.3));
        fc = mix(fc, vec3(0.85, 0.8, 0.7), smoothstep(0.02, 0.0, hole));
      }
    } else {                             // 无框
      r = vec4(0.0, 0.0, 1.0, 1.0);
      fc = vec3(1.0);
    }
    vec3 col;
    if (box(p, r) < 0.0) {
      vec2 inner = (p - r.xy) / (r.zw - r.xy);
      // 照片区域不是正方形时（拍立得、胶片），从缩略图中间裁一块，保持比例
      float a = (r.z - r.x) / (r.w - r.y);
      if (a > 1.0) inner.y = 0.5 + (inner.y - 0.5) / a; else inner.x = 0.5 + (inner.x - 0.5) * a;
      col = texture2D(uAtlas, (vCell + inner) / uCells).rgb;
      float inEdge = -box(p, r);
      col *= 1.0 - 0.3 * smoothstep(0.015, 0.0, inEdge) * step(0.5, f) * step(f, 5.5);   // 照片边缘一圈淡淡的内阴影
      // 视频：中间一个播放按钮
      if (vKind > 1.5) {
        vec2 c = (inner - 0.5) * vec2(1.0, 1.0);
        float d = length(c);
        float ring = smoothstep(0.16, 0.15, d);
        vec2 t = c * 7.0;
        float tri = step(-0.35, t.x) * step(abs(t.y) * 1.4 + t.x, 0.55);
        col = mix(col, col * 0.45, ring * 0.8);
        col = mix(col, vec3(1.0), tri * ring + smoothstep(0.012, 0.0, abs(d - 0.155)) * 0.8);
      }
    } else col = fc;
    gl_FragColor = vec4(col, vA);
  }
`;

// 每款相框里照片占的那一块（左、下、右、上），和上面着色器里的一致
const INSET = [[0.045, 0.045, 0.955, 0.955], [0.06, 0.2, 0.94, 0.94], [0.1, 0.1, 0.9, 0.9], [0.09, 0.09, 0.91, 0.91], [0.15, 0.15, 0.85, 0.85], [0.03, 0.15, 0.97, 0.85], [0, 0, 1, 1]];

const dotVert = /* glsl */`
  attribute vec3 aTree;
  attribute vec3 aScatter;
  attribute vec3 aScatPrev;
  attribute float aShow;
  attribute float aShowPrev;
  attribute vec3 aJit;
  attribute vec2 aGrid;
  attribute vec2 aCell;
  attribute float aSeed;
  uniform float uProg, uTime, uSize, uFocal, uGrid, uCells, uOrb, uMix, uGlow;
  uniform sampler2D uAtlas;
  varying vec3 vColor;
  varying float vA;
  varying float vSquare;
  void main(){
    float p = clamp(uProg * 1.5 - aSeed * 0.5, 0.0, 1.0);
    float e = p * p * (3.0 - 2.0 * p);

    // 树上：一颗缓慢转动的光球
    float ang = uTime * 0.6 + aSeed * 20.0;
    vec3 j = aJit;
    j.xz = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * j.xz;
    vec4 a = modelViewMatrix * vec4(aTree + j * uOrb, 1.0);

    // 散开：这一批的照片排成网格拼出画面；不在这一批的，退到远处做一颗小光球
    float m = smoothstep(0.0, 1.0, uMix);
    float show = mix(aShowPrev, aShow, m);
    vec3 sc = mix(aScatPrev, aScatter, m);
    vec4 grid = modelViewMatrix * vec4(sc, 1.0);
    grid.xy += (aGrid - 0.5) * uSize * ${INNER.toFixed(3)};
    vec4 orb = modelViewMatrix * vec4(sc + j * uOrb * 1.2, 1.0);
    vec4 b = mix(orb, grid, show);

    vec4 mv = mix(a, b, e);
    mv.xyz += aJit * (sin(e * 3.14159) * 1.6 + sin(m * 3.14159) * 0.9 * e);   // 飞行途中向外散一点，像炸开再收拢
    gl_Position = projectionMatrix * mv;

    float es = e * show;
    float cellPx = uSize * ${INNER.toFixed(3)} / uGrid * uFocal / -mv.z;
    float dotPx = 0.07 * uOrb / 0.17 * uFocal / -mv.z;
    gl_PointSize = mix(dotPx, cellPx * 1.15, es);

    vColor = texture2D(uAtlas, (aCell + aGrid) / uCells).rgb;
    // 在树上像一颗彩色玻璃球：颜色加浓、压住亮度，浅色照片也不会亮成一团白
    float lum = dot(vColor, vec3(0.3, 0.59, 0.11));
    vec3 glass = max(mix(vec3(lum), vColor, 1.7), 0.0) + vec3(0.07, 0.045, 0.02);
    float sat = (max(vColor.r, max(vColor.g, vColor.b)) - min(vColor.r, min(vColor.g, vColor.b))) / (max(vColor.r, max(vColor.g, vColor.b)) + 0.05);
    glass = mix(lum * vec3(1.0, 0.62, 0.26), glass, smoothstep(0.05, 0.4, sat));   // 灰白的照片染成暖金色
    glass += vec3(0.05, 0.028, 0.008);                                             // 几乎全黑的照片也透出一点暖金，不会变成一颗黑球
    float mg = max(glass.r, max(glass.g, glass.b));
    glass *= uGlow * max(0.36, 0.62 * mg / (0.35 + mg)) / mg;
    vec3 bn = normalize(mat3(modelViewMatrix) * j + vec3(0.0, 0.0, 1e-4));         // 玻璃球的明暗：左上受光、边缘透亮、一点高光
    float hl = max(dot(bn, normalize(vec3(-0.45, 0.62, 0.64))), 0.0);
    glass = glass * (0.5 + 0.75 * hl + 0.35 * (1.0 - abs(bn.z)) * (1.0 - abs(bn.z))) + vec3(1.0, 0.93, 0.8) * pow(hl, 26.0) * 0.75;
    vColor = mix(glass, vColor, es);
    vA = (1.0 - smoothstep(0.9, 1.0, es)) * mix(0.85, 1.0, es) * mix(0.75, 1.0, show + (1.0 - e));
    vSquare = es;
  }
`;
const dotFrag = /* glsl */`
  varying vec3 vColor;
  varying float vA;
  varying float vSquare;
  void main(){
    vec2 q = abs(gl_PointCoord - 0.5);
    float rd = length(q), sq = max(q.x, q.y);
    float d = mix(rd, sq, vSquare * vSquare);
    if (d > 0.5 || vA <= 0.0) discard;
    gl_FragColor = vec4(vColor, vA * mix(smoothstep(0.5, 0.15, d), 1.0, vSquare));
  }
`;

export class PhotoLayer {
  constructor(uniforms, small) {
    this.small = small;
    this.cells = 10;
    this.batch = batchSize(small);
    this.page = 0;
    this.pages = 1;
    this.cellPx = small ? 128 : 256;
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.canvas.height = this.cells * this.cellPx;
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.generateMipmaps = true;
    this.tex.minFilter = THREE.LinearMipmapLinearFilter;
    this.u = {
      uProg: uniforms.uProg, uTime: uniforms.uTime, uFocal: uniforms.uFocal,
      uSize: { value: small ? 1.62 : 1.25 }, uGrid: { value: 16 }, uOrb: { value: 0.17 }, uMix: { value: 1 }, uGlow: { value: 1.25 },
      uAtlas: { value: this.tex }, uCells: { value: this.cells }, uHide: { value: new THREE.Vector2(-9, -9) },
    };
    // 卡片写深度：近处的照片一定挡住远处的，不会被后画的远处照片盖住
    this.cardMat = new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: cardVert, fragmentShader: cardFrag, transparent: true, depthWrite: true, depthTest: true });
    this.dotMat = new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: dotVert, fragmentShader: dotFrag, transparent: true, depthWrite: false });
    this.mesh = null; this.dots = null;
    this.items = [];
  }

  // items: [{ id, thumb(Blob) | draw(fn) }]；cardParent 不受辉光影响，dotParent 和树一起发光
  async setPhotos(items, cardParent, dotParent) {
    items = items.slice(-this.cells * this.cells);
    const g = this.canvas.getContext('2d'), P = this.cellPx;
    g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    // 缩略图并行下载（每次 12 张），比一张张等快得多
    const drawOne = async (i) => {
      const x = (i % this.cells) * P, y = Math.floor(i / this.cells) * P;
      try {
        const blob = items[i].thumbUrl ? await (await fetch(items[i].thumbUrl)).blob() : items[i].thumb;
        const src = items[i].draw ? items[i].draw(P) : await createImageBitmap(blob);
        g.drawImage(src, x, y, P, P);
        src.close?.();
      } catch { g.fillStyle = '#334'; g.fillRect(x, y, P, P); }
    };
    for (let i = 0; i < items.length; i += 12) {
      await Promise.all(Array.from({ length: Math.min(12, items.length - i) }, (_, k) => drawOne(i + k)));
    }
    this.tex.needsUpdate = true;

    if (this.mesh) { this.mesh.parent.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh = null; }
    if (this.dots) { this.dots.parent.remove(this.dots); this.dots.geometry.dispose(); this.dots = null; }
    const n = items.length;
    this.items = items;
    if (!n) return;

    // 每张照片在树上的位置。照片多时光球变小，挂得更均匀，不显得挤
    this.u.uOrb.value = Math.max(0.095, Math.min(0.17, 0.17 * Math.sqrt(24 / n)));
    this.u.uGlow.value = n > 40 ? 0.85 : n > 20 ? 1.05 : 1.25;   // 光球多时每颗暗一点，整体不刺眼
    const tree = new Float32Array(n * 3), cell = new Float32Array(n * 2), seed = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = 0.08 + 0.76 * (i + 0.5) / n, a = i * 2.39996, r = envelope(t) * 0.98;
      tree.set([Math.cos(a) * r, BASE + t * H, Math.sin(a) * r], i * 3);
      cell.set([i % this.cells, this.cells - 1 - Math.floor(i / this.cells)], i * 2);
      seed[i] = t * 0.6 + rand() * 0.4;
    }
    this.n = n;
    this.pages = Math.ceil(n / this.batch);
    this.page = Math.min(this.page, this.pages - 1);
    const scat = new Float32Array(n * 3), show = new Float32Array(n);
    this.layout(this.page, scat, show);
    this.data = { tree, scat, show, seed };

    // 清晰的照片卡片
    const base = new THREE.PlaneGeometry(1, 1);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute('position', base.attributes.position);
    geo.setAttribute('uv', base.attributes.uv);
    geo.setAttribute('aScatter', new THREE.InstancedBufferAttribute(scat.slice(), 3));
    geo.setAttribute('aScatPrev', new THREE.InstancedBufferAttribute(scat.slice(), 3));
    geo.setAttribute('aShow', new THREE.InstancedBufferAttribute(show.slice(), 1));
    geo.setAttribute('aShowPrev', new THREE.InstancedBufferAttribute(show.slice(), 1));
    geo.setAttribute('aCell', new THREE.InstancedBufferAttribute(cell, 2));
    geo.setAttribute('aFrame', new THREE.InstancedBufferAttribute(new Float32Array(items.map((it) => frameIndex(frameOf(it)))), 1));
    geo.setAttribute('aKind', new THREE.InstancedBufferAttribute(new Float32Array(items.map((it) => (it.type === 'video' ? 2 : it.type === 'gif' ? 1 : 0))), 1));
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 1));
    geo.instanceCount = n;
    this.mesh = new THREE.Mesh(geo, this.cardMat);
    this.mesh.frustumCulled = false;
    cardParent.add(this.mesh);

    // 像素粒子：照片越多，每张拆得越粗
    const budget = this.small ? 22000 : 52000;
    const G = Math.max(6, Math.min(22, Math.floor(Math.sqrt(budget / n))));
    this.u.uGrid.value = G;
    const m = G * G;
    this.G = G;
    const aJit = new Float32Array(m * 3), aGrid = new Float32Array(m * 2);
    let o = 0;
    for (let gy = 0; gy < G; gy++) for (let gx = 0; gx < G; gx++, o++) {
      const u = rand() * 2 - 1, ang = rand() * 6.283, sq = Math.sqrt(1 - u * u), rr = Math.cbrt(rand());
      aJit.set([Math.cos(ang) * sq * rr, u * rr, Math.sin(ang) * sq * rr], o * 3);
      aGrid.set([(gx + 0.5) / G, (gy + 0.5) / G], o * 2);
    }
    // 位置、显不显示这些和照片卡片共用同一份数据，翻一批只要改这一份
    const dg = new THREE.InstancedBufferGeometry(), cg = geo.attributes;
    dg.setAttribute('position', new THREE.BufferAttribute(aJit, 3));
    dg.setAttribute('aJit', new THREE.BufferAttribute(aJit, 3));
    dg.setAttribute('aGrid', new THREE.BufferAttribute(aGrid, 2));
    dg.setAttribute('aTree', new THREE.InstancedBufferAttribute(tree, 3));
    for (const k of ['aScatter', 'aScatPrev', 'aShow', 'aShowPrev', 'aCell', 'aSeed']) dg.setAttribute(k, cg[k]);
    dg.instanceCount = n;
    dg.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 30);
    this.dots = new THREE.Points(dg, this.dotMat);
    dotParent.add(this.dots);
  }

  // 第 page 批照片在散开时的位置：这一批在前面排成一个椭球，其余退到后面远处
  layout(page, scat, show) {
    const n = this.n, from = page * this.batch, c = Math.min(this.batch, n - from);
    const tall = innerWidth / innerHeight < 0.8;   // 竖屏手机：收窄、拉高
    const R = 4.4 + c / 40;
    for (let i = 0; i < n; i++) {
      const inBatch = i >= from && i < from + c;
      show[i] = inBatch ? 1 : 0;
      if (inBatch) {
        const j = i - from, k = (j + 0.5) / c, phi = Math.acos(1 - 2 * k), th = j * 2.39996;
        scat.set([Math.sin(phi) * Math.cos(th) * R * (tall ? 0.84 : 1.25), Math.cos(phi) * R * (tall ? 1.12 : 0.72) - 0.2, Math.sin(phi) * Math.sin(th) * R * 0.55 + 1.5], i * 3);
      } else {
        const k = (i + 0.5) / n, phi = Math.acos(1 - 2 * k), th = i * 2.39996, RR = 11;
        scat.set([Math.sin(phi) * Math.cos(th) * RR * (tall ? 0.8 : 1.35), Math.cos(phi) * RR * (tall ? 1.25 : 0.7), -Math.abs(Math.sin(phi) * Math.sin(th)) * RR * 0.5 - 3], i * 3);
      }
    }
  }

  // 换一批：d = +1 下一批，-1 上一批
  turnPage(d) {
    if (!this.mesh || this.pages < 2) return false;
    this.page = (this.page + d + this.pages) % this.pages;
    const { scat, show } = this.data;
    // 把当前（可能还在过渡中）的状态记成“上一个”，再过渡到新的排布
    const cg = this.mesh.geometry.attributes;
    const m = this.u.uMix.value, k = m * m * (3 - 2 * m);
    for (let i = 0; i < this.n; i++) {
      for (let a = 0; a < 3; a++) cg.aScatPrev.array[i * 3 + a] += (cg.aScatter.array[i * 3 + a] - cg.aScatPrev.array[i * 3 + a]) * k;
      cg.aShowPrev.array[i] += (cg.aShow.array[i] - cg.aShowPrev.array[i]) * k;
    }
    this.layout(this.page, scat, show);
    cg.aScatter.array.set(scat); cg.aShow.array.set(show);
    for (const name of ['aScatter', 'aScatPrev', 'aShow', 'aShowPrev']) cg[name].needsUpdate = true;
    this.u.uMix.value = 0;
    return true;
  }
  // 直接翻到有第 i 张的那一批（查看器翻远了，合上之前先把它那一批摆出来）
  goto(i) {
    const d = Math.floor(i / this.batch) - this.page;
    if (!d || !this.mesh) return;
    this.turnPage(d); this.u.uMix.value = 1;
  }
  // 正在查看器里看的那张，这里先空着；i = -1 都显示
  hide(i) { this.u.uHide.value.set(...(i >= 0 ? [i % this.cells, this.cells - 1 - Math.floor(i / this.cells)] : [-9, -9])); }
  // 第 i 张照片的画面在屏幕上占哪一块（散开时）：查看器从这里展开，也收回到这里
  rect(i, camera) {
    if (!this.mesh || i < 0 || i >= this.n || this.u.uProg.value < 0.9 || !this.data.show[i]) return null;
    const v = new THREE.Vector3().fromArray(this.data.scat, i * 3).applyMatrix4(this.mesh.matrixWorld).applyMatrix4(camera.matrixWorldInverse), h = innerHeight;
    const S = this.u.uSize.value * h / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / -v.z;
    v.applyMatrix4(camera.projectionMatrix);
    const [x0, y0, x1, y1] = INSET[frameIndex(frameOf(this.items[i]))], left = (v.x + 1) / 2 * innerWidth + (x0 - 0.5) * S, top = (1 - v.y) / 2 * h + (0.5 - y1) * S, width = (x1 - x0) * S, height = (y1 - y0) * S;
    return v.z > 1 ? null : { left, top, width, height, right: left + width, bottom: top + height };
  }
  // 相框改了以后刷新
  refreshFrames() {
    if (!this.mesh) return;
    const a = this.mesh.geometry.attributes.aFrame;
    this.items.forEach((it, i) => { a.array[i] = frameIndex(frameOf(it)); });
    a.needsUpdate = true;
  }
  update(dt) { if (this.u.uMix.value < 1) this.u.uMix.value = Math.min(1, this.u.uMix.value + dt / 1.4); }
  // 当前这一批的照片
  get batchItems() { const f = this.page * this.batch; return this.items.slice(f, f + this.batch); }

  // 返回屏幕坐标 (x, y) 处的照片下标，只在照片已经散开时生效；loose = true 时返回最近的一张（给手势用）
  pick(x, y, camera, loose = false) {
    if (!this.mesh || this.u.uProg.value < 0.9 || this.u.uMix.value < 0.9) return -1;
    const { scat, show } = this.data;
    const m = this.mesh.matrixWorld, v = new THREE.Vector3(), w = innerWidth, h = innerHeight;
    const focal = h / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    let best = -1, bestScore = Infinity;
    for (let i = 0; i < this.items.length; i++) {
      if (!show[i]) continue;
      v.set(scat[i * 3], scat[i * 3 + 1], scat[i * 3 + 2]).applyMatrix4(m);
      const depth = v.distanceTo(camera.position);
      v.project(camera);
      if (v.z > 1) continue;
      const sx = (v.x + 1) / 2 * w, sy = (1 - v.y) / 2 * h;
      const half = this.u.uSize.value * focal / depth / 2;
      const dx = Math.abs(x - sx), dy = Math.abs(y - sy);
      if (loose) { const d = Math.hypot(dx, dy); if (d < bestScore && d < w * 0.25) { bestScore = d; best = i; } }
      else if (dx < half && dy < half && depth < bestScore) { bestScore = depth; best = i; }
    }
    return best;
  }
}

// ---------- 树上挂的拍立得 ----------
// 从树上的照片里挑几张，做成白边小相片，用细线挂在树枝上，跟着树一起转、轻轻晃；散开时收起来（散开后本来就能看大图）
export class Polaroids {
  constructor(small) {
    this.small = small;
    this.max = small ? 5 : 8;
    this.group = new THREE.Group();
    this.cards = [];
    this.lit = 0.7;
    // 不受灯光影响（树里面有一盏点光源，离得太近会把相纸照成一片白），亮度按场景手调
    this.paper = new THREE.MeshBasicMaterial({ color: C3('#f2ede2'), transparent: true });
    this.string = new THREE.LineBasicMaterial({ color: C3('#d8b870'), transparent: true, opacity: 0.8 });
  }
  // layer：PhotoLayer（用它的贴图集），items 和 layer.items 一致
  set(layer) {
    for (const c of this.cards) { this.group.remove(c.g); c.photoMat.map.dispose(); c.photoMat.dispose(); }
    this.cards = [];
    const n = layer.items.length, k = Math.min(this.max, n);
    if (!k) return;
    const cells = layer.cells, step = 1 / cells;
    for (let j = 0; j < k; j++) {
      const i = Math.floor((j + 0.5) * n / k);                  // 均匀地挑
      const map = layer.tex.clone(); map.needsUpdate = true;
      map.repeat.set(step * 0.92, step * 0.92);
      map.offset.set((i % cells) * step + step * 0.04, (cells - 1 - Math.floor(i / cells)) * step + step * 0.04);
      const photoMat = new THREE.MeshBasicMaterial({ map, transparent: true });
      const g = new THREE.Group(), card = new THREE.Group();
      const paper = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.74, 0.012), this.paper); paper.position.y = -0.37;
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.52), photoMat); pic.position.set(0, -0.32, 0.008);
      const back = pic.clone(); back.rotation.y = Math.PI; back.position.z = -0.008;   // 背面也贴一张，转到背面时不是白板
      card.add(paper, pic, back);
      const sl = 0.3, line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, sl, -0.04)]), this.string);
      card.add(line);
      g.add(card);
      // 挂在树的外沿：从下到上螺旋分布，避开最顶上和最底下
      const t = 0.22 + 0.5 * (j + 0.5) / k, a = j * 2.39996 * 1.7 + 0.6, r = envelope(t) * 0.97 + 0.12;
      g.position.set(Math.cos(a) * r, BASE + t * H + 0.1, Math.sin(a) * r);
      g.rotation.y = Math.PI / 2 - a;
      card.rotation.x = 0.12;                                   // 稍微往外倾，像挂在枝头
      card.scale.setScalar(this.small ? 0.95 : 0.85);
      this.group.add(g);
      this.cards.push({ g, card, photoMat, ph: Math.random() * 6.28 });
    }
  }
  // lit：场景有没有真实灯光（小屋里靠灯照亮，星空里自己微微发亮）
  setLit(real) { this.lit = real ? 0.62 : 0.4; }
  update(prog, time) {
    const a = Math.max(0, 1 - prog * 2.5);
    this.group.visible = a > 0.01 && !this.hold;   // hold：拆礼物时先藏起来，树亮完再出现
    this.paper.opacity = a; this.string.opacity = a * 0.8;
    this.paper.color.set('#f2ede2').multiplyScalar(this.lit);
    for (const c of this.cards) {
      c.photoMat.opacity = a; c.photoMat.color.setScalar(this.lit + 0.1);
      c.card.rotation.z = Math.sin(time * 1.1 + c.ph) * 0.06;
      c.card.rotation.x = 0.12 + Math.sin(time * 0.8 + c.ph * 2) * 0.04;
    }
  }
}
const C3 = (c) => new THREE.Color(c);
