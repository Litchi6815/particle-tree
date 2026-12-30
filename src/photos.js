// 照片：存储（浏览器本地 IndexedDB，以后可换成服务器）、压缩、挂到树上、点开查看。
import * as THREE from 'three';
import { rim, BASE, H } from './tree.js';
import { exifDate, MOODS } from './memories.js';

const rand = Math.random;
// 散开时最多铺几张（多了会挤）。其余照片都在“回忆”里。
export const MAX_ON_TREE = 100;          // 一张 10×10 的贴图集
export const treeMax = (small) => (small ? 60 : 80);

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
  // layer：相片墙 Wall（用它的贴图集）
  set(layer) {
    for (const c of this.cards) { this.group.remove(c.g); c.photoMat.map.dispose(); c.photoMat.dispose(); }
    this.cards = []; layer.home.clear();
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
      const t = 0.22 + 0.5 * (j + 0.5) / k, a = j * 2.39996 * 1.7 + 0.6, r = rim(t) + 0.10;
      g.position.set(Math.cos(a) * r, BASE + t * H + 0.1, Math.sin(a) * r);
      g.rotation.y = Math.PI / 2 - a;
      card.rotation.x = 0.12;                                   // 稍微往外倾，像挂在枝头
      card.scale.setScalar(this.small ? 0.95 : 0.85);
      this.group.add(g); layer.home.set(i, g.position.toArray());      // 散开时这一张就从这里飞出去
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
