// 四季粒子树 — 服务端
// 只用 Node.js 自带模块，不需要 npm install。
// 功能：提供网页；照片的列表、上传、改说明、删除。所有人都能看，上传要邀请码，删除要管理码。
//
// 环境变量：
//   PORT          监听端口，默认 8080
//   DATA_DIR      照片和数据存放目录，默认 ./data
//   INVITE_CODE   上传照片、修改说明需要的邀请码（必填）
//   ADMIN_CODE    删除照片需要的管理码（必填，不要和邀请码一样）
//   MAX_PHOTOS    最多保存多少张照片，默认 0 = 不限（只受硬盘空间限制）
//   MIN_FREE_MB   硬盘剩余空间低于这个值（MB）就不再接收新照片，默认 1024
//   MAX_UPLOAD_MB 单个视频或动图最大多少 MB，默认 500
import http from 'node:http';
import { promises as fs, createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { join, extname, resolve, sep } from 'node:path';
import { randomUUID, timingSafeEqual } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';

const PORT = Number(process.env.PORT || 8080);
const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const WEB = resolve(process.env.WEB_DIR || join(ROOT, 'public'));
const DATA = resolve(process.env.DATA_DIR || join(ROOT, 'data'));
const PHOTOS = join(DATA, 'photos');
const VIEW = join(DATA, 'view');            // 另外存一份手机上看的大小，可以随时删掉重做
const DB = join(DATA, 'photos.json');
const INVITE = process.env.INVITE_CODE || '';
const ADMIN = process.env.ADMIN_CODE || '';
const MAX_PHOTOS = Number(process.env.MAX_PHOTOS || 0);
const MIN_FREE = Number(process.env.MIN_FREE_MB || 1024) * 1024 * 1024;
const MAX_BODY = 8 * 1024 * 1024;
const MAX_UPLOAD = Number(process.env.MAX_UPLOAD_MB || 500) * 1024 * 1024;

if (!INVITE || !ADMIN || INVITE === ADMIN) {
  console.error('请设置 INVITE_CODE 和 ADMIN_CODE 两个环境变量，并且两者不能相同。');
  process.exit(1);
}

await fs.mkdir(PHOTOS, { recursive: true });
await fs.mkdir(VIEW, { recursive: true });
let photos = [];
try { photos = JSON.parse(await fs.readFile(DB, 'utf8')); } catch { photos = []; }
// 节日祝福语：{ 节日id: { l1, l2 } }，管理码才能改，看树的人都能读
const GREET_DB = join(DATA, 'greetings.json');
let greetings = {};
try { greetings = JSON.parse(await fs.readFile(GREET_DB, 'utf8')) || {}; } catch { greetings = {}; }

// 写数据库：先写临时文件再改名，断电也不会写坏
let saving = Promise.resolve();
const save = () => (saving = saving.then(async () => {
  const tmp = DB + '.tmp';
  await fs.writeFile(tmp, JSON.stringify(photos));
  await fs.rename(tmp, DB);
}));
// 列表的版本号：照片有变化就加一，浏览器每分钟检查时没变化只返回 304，不用重新下载整个列表
let version = Date.now();
const touch = () => { version++; listCache = null; };
let listCache = null;
async function freeBytes() {
  try { const st = await fs.statfs(DATA); return st.bavail * st.bsize; } catch { return Infinity; }
}

// ---------- 小工具 ----------
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.webp': 'image/webp', '.glb': 'model/gltf-binary',
  '.mjs': 'text/javascript; charset=utf-8', '.wasm': 'application/wasm', '.task': 'application/octet-stream',
  '.gif': 'image/gif', '.mp4': 'video/mp4', '.mov': 'video/quicktime', '.webm': 'video/webm', '.woff2': 'font/woff2',
};
const SECURITY = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'Permissions-Policy': 'camera=(self), microphone=()',
  // 不允许别的网站把本站套进 iframe（防点击劫持）；禁止插件和改 <base>
  'X-Frame-Options': 'SAMEORIGIN',
  'Content-Security-Policy': "frame-ancestors 'self'; object-src 'none'; base-uri 'self'",
};
function send(res, status, body, headers = {}) {
  const isJson = typeof body === 'object' && !Buffer.isBuffer(body);
  res.writeHead(status, { ...SECURITY, 'Content-Type': isJson ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8', ...headers });
  res.end(isJson ? JSON.stringify(body) : body);
}
const same = (a, b) => {
  const x = Buffer.from(String(a || '')), y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
};
function readBody(req) {
  return new Promise((ok, fail) => {
    let size = 0; const parts = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) { fail(Object.assign(new Error('too large'), { status: 413 })); req.destroy(); return; }
      parts.push(c);
    });
    req.on('end', () => ok(Buffer.concat(parts)));
    req.on('error', fail);
  });
}
const isJpeg = (b) => b.length > 100 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
const publicInfo = ({ id, taken, added, caption, mood, w, h, type, ext, dur, size, fav, album, frame }) =>
  ({ id, taken, added, caption, mood: mood || '', w, h, type: type || 'image', ext: ext || 'jpg', dur: dur || 0, size: size || 0, fav: !!fav, album: album || '', frame: frame || '' });
const cleanAlbum = (a) => String(a || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 20);
const cleanCaption = (c) => String(c || '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').slice(0, 80);
const isObj = (b) => b && typeof b === 'object' && !Array.isArray(b);
const cleanFrame = (f) => (/^[a-z]{1,12}$/.test(String(f || '')) ? String(f) : '');
// 根据文件开头的字节判断真实类型，不信任浏览器给的扩展名
function sniff(b) {
  if (b.length < 12) return null;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (b.toString('latin1', 0, 4) === 'GIF8') return 'gif';
  if (b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return 'webm';
  if (b.toString('latin1', 4, 8) === 'ftyp') return b.toString('latin1', 8, 10) === 'qt' ? 'mov' : 'mp4';
  return null;
}
const KIND = { jpg: 'image', gif: 'gif', mp4: 'video', mov: 'video', webm: 'video' };
const cleanMood = (m) => (/^[a-z]{1,12}$/.test(String(m || '')) ? String(m) : '');
const cleanTaken = (t, fallback) => (Number.isFinite(t) && t > 0 ? Math.min(t, Date.now() + 864e5) : fallback);

// 简单限流：每个 IP 每小时最多 1000 次写操作（一次批量传几百张照片也够）；邀请码一小时内输错 10 次锁 1 小时
const hits = new Map();
function recent(ip, key) {
  const now = Date.now(), k = ip + key, h = (hits.get(k) || []).filter((t) => now - t < 3600e3);
  hits.set(k, h);
  return h;
}
function limited(ip, key, max) {
  const h = recent(ip, key);
  h.push(Date.now());
  return h.length > max;
}
// 访问者的真实 IP：只有请求来自本机的 Caddy 时才相信 X-Forwarded-For，并且取 Caddy 加上的最后一个
// （不然别人自己填一个假的 X-Forwarded-For 就能绕过限流和输错锁定）
function clientIp(req) {
  const peer = req.socket.remoteAddress || '';
  const local = peer === '127.0.0.1' || peer === '::1' || peer === '::ffff:127.0.0.1';
  const xff = String(req.headers['x-forwarded-for'] || '').split(',').map((s) => s.trim()).filter(Boolean);
  return local && xff.length ? xff[xff.length - 1] : peer;
}
// 正在上传的大文件：预留硬盘空间，防止同时传好几个把硬盘撑满；同一条记录不能同时传两次
let reserved = 0;
const uploading = new Set();
const MAX_PENDING = 300;
setInterval(() => { const now = Date.now(); for (const [k, h] of hits) if (h.every((t) => now - t > 3600e3)) hits.delete(k); }, 600e3).unref();

// ---------- 节日祝福语 ----------
const cleanLine = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, max);
async function greetingsApi(req, res, ip, code) {
  if (req.method === 'GET') return send(res, 200, { greetings });
  if (req.method !== 'PUT') return send(res, 405, { error: 'method not allowed' });
  if (limited(ip, 'write', 1000)) return send(res, 429, { error: '操作太频繁，请稍后再试' });
  if (recent(ip, 'badcode').length >= 10) return send(res, 429, { error: '错误次数太多，请一小时后再试' });
  if (!same(code, ADMIN)) { limited(ip, 'badcode', 10); return send(res, 401, { error: '写祝福需要管理码' }); }
  let body;
  try { body = JSON.parse((await readBody(req)).toString()); } catch (e) { return send(res, e.status || 400, { error: '内容格式不对' }); }
  const id = String(body?.id || '');
  if (!/^[a-z]{2,16}$/.test(id)) return send(res, 400, { error: '节日不对' });
  const rec = {
    to: cleanLine(body.to, 12), from: cleanLine(body.from, 12),
    letter: String(body.letter ?? '').replace(/[\u0000-\u0009\u000b-\u001f\u007f<>]/g, '').trim().slice(0, 800),
    photos: (Array.isArray(body.photos) ? body.photos : []).filter((x) => typeof x === 'string' && /^[\w-]{8,64}$/.test(x)).slice(0, 6),
    l1: cleanLine(body.l1, 12), l2: cleanLine(body.l2, 40),
  };
  const next = { ...greetings };
  if (rec.to || rec.letter || rec.l1) next[id] = rec; else delete next[id];
  if (Object.keys(next).length > 40) return send(res, 400, { error: '太多了' });
  greetings = next;
  const tmp = GREET_DB + '.tmp';
  await fs.writeFile(tmp, JSON.stringify(greetings));
  await fs.rename(tmp, GREET_DB);
  return send(res, 200, { greetings });
}

// ---------- 接口 ----------
async function api(req, res, url) {
  const ip = clientIp(req);
  const code = req.headers['x-invite-code'];
  if (url.pathname === '/api/greetings') return greetingsApi(req, res, ip, code);
  const m = url.pathname.match(/^\/api\/photos(?:\/([\w-]{8,64})(\/file)?)?$/);
  if (!m) return send(res, 404, { error: 'not found' });
  const id = m[1], fileRoute = !!m[2];

  if (req.method === 'GET' && !id) {
    const etag = `"${version}"`;
    if (req.headers['if-none-match'] === etag) { res.writeHead(304, { ...SECURITY, ETag: etag, 'Cache-Control': 'no-cache' }); return res.end(); }
    listCache ??= JSON.stringify({ photos: photos.filter((p) => !p.pending).map(publicInfo) });
    res.writeHead(200, { ...SECURITY, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-cache', ETag: etag });
    return res.end(listCache);
  }

  // 以下都是写操作
  if (limited(ip, 'write', 1000)) return send(res, 429, { error: '操作太频繁，请稍后再试' });
  // 先看是否已被锁定，锁定期间不再比对（否则锁了也能继续试，只要看返回的是不是成功）
  if (recent(ip, 'badcode').length >= 10) return send(res, 429, { error: '错误次数太多，请一小时后再试' });
  const needAdmin = req.method === 'DELETE';
  const ok = needAdmin ? same(code, ADMIN) : same(code, INVITE) || same(code, ADMIN);
  if (!ok) {
    limited(ip, 'badcode', 10);
    return send(res, 401, { error: needAdmin ? '删除照片需要管理码' : '邀请码不对' });
  }

  // 新建：先传说明和缩略图（小照片可以把原图一起放进来）；视频、动图等大文件再用 PUT /api/photos/:id/file 直接传
  if (req.method === 'POST' && !id) {
    if (MAX_PHOTOS && photos.length >= MAX_PHOTOS) return send(res, 507, { error: '照片数量已达上限' });
    if (photos.filter((p) => p.pending).length >= MAX_PENDING) return send(res, 429, { error: '正在上传的文件太多，请稍后再试' });
    if (await freeBytes() - reserved < MIN_FREE) return send(res, 507, { error: '服务器硬盘快满了，请联系管理员扩容' });
    let body;
    try { body = JSON.parse((await readBody(req)).toString()); } catch (e) { return send(res, e.status || 400, { error: '上传内容格式不对' }); }
    if (!isObj(body)) return send(res, 400, { error: '上传内容格式不对' });
    const thumb = Buffer.from(String(body.thumb || ''), 'base64');
    if (sniff(thumb) !== 'jpg') return send(res, 400, { error: '缩略图格式不对' });
    const full = body.full ? Buffer.from(String(body.full), 'base64') : null;
    if (full && sniff(full) !== 'jpg') return send(res, 400, { error: '只接受 JPEG 图片' });
    const type = ['image', 'gif', 'video'].includes(body.type) ? body.type : 'image';
    if (!full && type === 'image') return send(res, 400, { error: '缺少照片' });
    const rec = {
      id: randomUUID(), added: Date.now(), type, ext: 'jpg',
      taken: cleanTaken(body.taken, Date.now()),
      caption: cleanCaption(body.caption),
      mood: cleanMood(body.mood), album: cleanAlbum(body.album), frame: cleanFrame(body.frame),
      w: Math.min(8192, Number(body.w) || 0), h: Math.min(8192, Number(body.h) || 0),
      dur: Math.min(86400, Number(body.dur) || 0), size: full ? full.length : 0,
    };
    await fs.writeFile(join(PHOTOS, rec.id + '-thumb.jpg'), thumb);
    if (full) await fs.writeFile(join(PHOTOS, rec.id + '-full.jpg'), full);
    else rec.pending = Date.now();
    photos.push(rec);
    photos.sort((a, b) => a.taken - b.taken);
    touch();
    await save();
    if (full && slim(rec)) makeView(rec.id);
    return send(res, 201, publicInfo(rec));
  }

  const rec = id && photos.find((p) => p.id === id);
  if (!rec) return send(res, 404, { error: '找不到这张照片' });

  // 传大文件：原样写到磁盘（边收边写，不占内存），收完检查文件头
  if (req.method === 'PUT' && fileRoute) {
    if (!rec.pending) return send(res, 409, { error: '这张照片已经上传过了' });
    if (uploading.has(rec.id)) return send(res, 409, { error: '这个文件正在上传' });
    // 必须先说清楚有多大（浏览器传文件都会带），这样才能事先判断硬盘够不够
    if (!/^\d+$/.test(req.headers['content-length'] || '')) return send(res, 411, { error: '缺少文件大小' });
    const len = Number(req.headers['content-length']);
    if (len > MAX_UPLOAD) return send(res, 413, { error: `文件太大，单个最大 ${Math.round(MAX_UPLOAD / 1048576)} MB` });
    if (await freeBytes() - reserved - len < MIN_FREE) return send(res, 507, { error: '服务器硬盘快满了，请联系管理员扩容' });
    const tmp = join(PHOTOS, rec.id + '.upload');
    let size = 0;
    uploading.add(rec.id); reserved += len;
    try {
      req.on('data', (c) => { size += c.length; if (size > len) req.destroy(Object.assign(new Error('too large'), { status: 413 })); });
      try { await pipeline(req, createWriteStream(tmp)); } catch (e) {
        await fs.rm(tmp, { force: true });
        return send(res, e.status || 400, { error: e.status === 413 ? '文件太大' : '上传中断了，请重试' });
      }
      // 上传过程中这条记录被删了（或因超时被清理了）：文件也不要了
      if (!photos.includes(rec)) { await fs.rm(tmp, { force: true }); return send(res, 404, { error: '找不到这张照片' }); }
      const fh = await fs.open(tmp, 'r'), head = Buffer.alloc(16);
      await fh.read(head, 0, 16, 0); await fh.close();
      const ext = sniff(head);
      if (!ext || KIND[ext] !== rec.type) { await fs.rm(tmp, { force: true }); return send(res, 400, { error: '只支持 JPG、GIF、MP4、MOV、WebM' }); }
      if (!photos.includes(rec)) { await fs.rm(tmp, { force: true }); return send(res, 404, { error: '找不到这张照片' }); }
      await fs.rename(tmp, join(PHOTOS, `${rec.id}-full.${ext}`));
      rec.ext = ext; rec.size = size;
    } finally { uploading.delete(rec.id); reserved -= len; }
    delete rec.pending;
    touch();
    await save();
    return send(res, 200, publicInfo(rec));
  }

  if (req.method === 'PATCH') {
    let body;
    try { body = JSON.parse((await readBody(req)).toString()); } catch (e) { return send(res, e.status || 400, { error: '格式不对' }); }
    if (!isObj(body)) return send(res, 400, { error: '格式不对' });
    // 只改传了的字段
    if ('caption' in body) rec.caption = cleanCaption(body.caption);
    if ('mood' in body) rec.mood = cleanMood(body.mood);
    if ('fav' in body) rec.fav = !!body.fav;
    if ('album' in body) rec.album = cleanAlbum(body.album);
    if ('frame' in body) rec.frame = cleanFrame(body.frame);
    if ('taken' in body) {
      rec.taken = cleanTaken(body.taken, rec.taken);
      photos.sort((a, b) => a.taken - b.taken);
    }
    touch();
    await save();
    return send(res, 200, publicInfo(rec));
  }
  if (req.method === 'DELETE') {
    photos = photos.filter((p) => p !== rec);
    touch();
    await save();
    await removeFiles(rec.id);
    return send(res, 204, '');
  }
  return send(res, 405, { error: 'method not allowed' });
}

async function removeFiles(id) {
  const names = ['thumb.jpg', 'full.jpg', 'full.gif', 'full.mp4', 'full.mov', 'full.webm'].map((n) => `${id}-${n}`).concat(`${id}.upload`);
  await Promise.all([...names.map((n) => join(PHOTOS, n)), join(VIEW, `${id}.jpg`)].map((p) => fs.rm(p, { force: true })));
}
// 上传到一半就放弃的记录，一小时后清掉
setInterval(async () => {
  // 正在传的不算（大视频网速慢时可能传一个多小时）
  const dead = photos.filter((p) => p.pending && !uploading.has(p.id) && Date.now() - p.pending > 3600e3);
  if (!dead.length) return;
  photos = photos.filter((p) => !dead.includes(p));
  touch();
  await save();
  for (const p of dead) await removeFiles(p.id);
}, 600e3).unref();

// ---------- 手机上看的大小 ----------
// 原图一张近 1 MB，手机上翻照片要干等。这里另外做一份长边 1600 的，只有原图的几分之一；原图一点不动，放大和下载时还用原图。
// 一次只做一张，正有人等着看的排在最前面；闲一分钟就把线程关掉，把内存还回去。
const line = [], waiting = new Map(), bad = new Set();
let hand = null, busyId = null, restT = 0;
const viewOf = (id) => join(VIEW, `${id}.jpg`);
const slim = (rec) => rec.type === 'image' && (rec.ext || 'jpg') === 'jpg' && !(Math.max(rec.w, rec.h) <= 1600 && rec.w && rec.size && rec.size < 300e3);      // 本来就小的不用做
function makeView(id, now = false) {
  if (bad.has(id)) return Promise.resolve(false);
  let w = waiting.get(id);
  if (!w) { w = {}; w.done = new Promise((r) => { w.ok = r; }); waiting.set(id, w); now ? line.unshift(id) : line.push(id); }
  else if (now && line.includes(id)) { line.splice(line.indexOf(id), 1); line.unshift(id); }
  nextView();
  return w.done;
}
function viewDone(id, ok, why) {
  if (!ok) { bad.add(id); console.error('照片缩不了，改用原图：', id, why || ''); }
  waiting.get(id)?.ok(ok); waiting.delete(id); if (busyId === id) busyId = null;
  nextView();
}
function nextView() {
  if (busyId || !line.length) { if (!busyId && hand) { clearTimeout(restT); restT = setTimeout(() => { if (!busyId && !line.length) { hand?.terminate(); hand = null; } }, 60e3); restT.unref(); } return; }
  const id = busyId = line.shift();
  if (!hand) {
    const w = hand = new Worker(new URL('./shrink.mjs', import.meta.url));
    w.unref();
    w.on('message', (m) => viewDone(m.id, m.ok, m.why));
    const gone = (e) => { if (hand !== w) return; hand = null; if (busyId) viewDone(busyId, false, e?.message || '线程停了'); };
    w.on('error', gone); w.on('exit', () => gone());
  }
  hand.postMessage({ id, src: join(PHOTOS, `${id}-full.jpg`), out: viewOf(id) });
}
// 以前传的照片：开机后慢慢补，一张做完歇一下再做下一张，不和看网页的人抢
setTimeout(async () => {
  for (const { id } of [...photos].reverse()) {
    const rec = photos.find((p) => p.id === id);
    if (!rec || rec.pending || !slim(rec) || await freeBytes() < MIN_FREE) continue;
    if (await fs.access(viewOf(id)).then(() => true, () => false)) continue;
    await makeView(id);
    await new Promise((r) => setTimeout(r, 400).unref());
  }
}, 20e3).unref();

// ---------- 静态文件（支持 Range，视频可以拖进度条） ----------
async function file(req, res, path, cache) {
  try {
    const st = await fs.stat(path);
    if (!st.isFile()) throw new Error();
    // ETag/Last-Modified：缓存过期后浏览器来问一声，文件没变就回 304，不用重新下载
    const etag = `W/"${st.size.toString(36)}-${Math.floor(st.mtimeMs).toString(36)}"`;
    const headers = { ...SECURITY, 'Content-Type': TYPES[extname(path)] || 'application/octet-stream', 'Cache-Control': cache, 'Accept-Ranges': 'bytes',
      ETag: etag, 'Last-Modified': st.mtime.toUTCString() };
    const inm = req.headers['if-none-match'];
    if (inm ? inm.split(/\s*,\s*/).includes(etag) : req.headers['if-modified-since'] && Math.floor(st.mtimeMs / 1000) <= Date.parse(req.headers['if-modified-since']) / 1000) {
      res.writeHead(304, { ...SECURITY, ETag: etag, 'Cache-Control': cache, 'Last-Modified': headers['Last-Modified'] });
      return res.end();
    }
    const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (r && (r[1] || r[2])) {
      let start = r[1] ? Number(r[1]) : Math.max(0, st.size - Number(r[2]));
      let end = r[1] && r[2] ? Math.min(Number(r[2]), st.size - 1) : st.size - 1;
      if (start >= st.size || start > end) { res.writeHead(416, { ...SECURITY, 'Content-Range': `bytes */${st.size}` }); return res.end(); }
      res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Content-Length': end - start + 1 });
      if (req.method === 'HEAD') return res.end();
      return createReadStream(path, { start, end }).pipe(res);
    }
    res.writeHead(200, { ...headers, 'Content-Length': st.size });
    if (req.method === 'HEAD') return res.end();
    createReadStream(path).pipe(res);
  } catch { send(res, 404, 'not found'); }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    const pm = url.pathname.match(/^\/photos\/([\w-]{8,64})-(full|thumb|view)\.(jpg|gif|mp4|mov|webm)$/);
    if (pm) {
      const rec = photos.find((p) => p.id === pm[1]);
      const ext = pm[2] === 'thumb' ? 'jpg' : rec && (rec.ext || 'jpg');
      if (!rec || rec.pending || pm[3] !== ext) return send(res, 404, 'not found');
      if (pm[2] === 'view') {
        const has = () => fs.access(viewOf(rec.id)).then(() => true, () => false);
        // 还没有就现做，最多等 5 秒；做不出来就给原图（不让浏览器长期记住，下次还能换成小的）
        if (slim(rec) && !await has()) await Promise.race([makeView(rec.id, true), new Promise((r) => setTimeout(r, 5000))]);
        if (slim(rec) && await has()) return file(req, res, viewOf(rec.id), 'public, max-age=31536000, immutable');
        return file(req, res, join(PHOTOS, `${rec.id}-full.jpg`), slim(rec) ? 'public, max-age=600' : 'public, max-age=31536000, immutable');
      }
      return file(req, res, join(PHOTOS, `${pm[1]}-${pm[2]}.${ext}`), 'public, max-age=31536000, immutable');
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'method not allowed');
    let rel;
    try { rel = decodeURIComponent(url.pathname); } catch { return send(res, 400, 'bad request'); }
    if (rel.includes('\0')) return send(res, 400, 'bad request');
    if (rel.endsWith('/')) rel += 'index.html';
    const path = resolve(WEB, '.' + rel);
    if (!path.startsWith(WEB + sep)) return send(res, 403, 'forbidden');
    return file(req, res, path, rel.endsWith('.html') ? 'no-cache' : 'public, max-age=3600');
  } catch (e) {
    console.error(e);
    if (!res.headersSent) send(res, e.status || 500, { error: '服务器出错了' });
  }
});
// Node 默认一个请求最多 5 分钟，大视频网速慢时会被掐断；放宽到 2 小时（慢速攻击由前面的 Caddy 挡）
server.requestTimeout = 2 * 3600e3;
// HOST：放在 Caddy 后面时只听本机（127.0.0.1），外网只能通过 Caddy 访问
server.listen(PORT, process.env.HOST || undefined, () => console.log(`四季粒子树已启动：http://localhost:${PORT}  （照片保存在 ${DATA}）`));
