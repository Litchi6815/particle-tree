// 圣诞邮局 — 服务端。只用 Node.js 自带模块，和记忆树完全分开：自己的进程、自己的数据目录。
// 环境变量：PORT 端口（默认 8090）；HOST 监听地址；WEB_DIR 网页目录；DATA_DIR 数据目录；ADMIN_CODE 管理码（用来拿掉卡片）
import http from 'node:http';
import { promises as fs } from 'node:fs';
import { join, extname, resolve, sep } from 'node:path';
import { randomBytes, createHash, timingSafeEqual, scrypt, createCipheriv, createDecipheriv } from 'node:crypto';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { COVERS, HOUSE, MAX, clean, plain } from './src/words.js';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const PORT = Number(process.env.PORT || 8090), WEB = resolve(process.env.WEB_DIR || join(HERE, 'public')), DATA = resolve(process.env.DATA_DIR || join(HERE, 'data'));
const ADMIN = process.env.ADMIN_CODE || '';
const KEEP = 5000, HANG = 24, FEW = 12;          // 最多存多少张；一次给网页多少张；陌生人的卡少于这个数时，邮局的卡来凑
const ids = new Set(COVERS.map((c) => c.id));

// 有数据文件却读不出来时直接退出，不能当成空的继续写，否则会把大家的卡片盖掉
await fs.mkdir(DATA, { recursive: true });
const load = async (file) => { try { return JSON.parse(await fs.readFile(file, 'utf8')); } catch (e) { if (e.code === 'ENOENT') return []; console.error('数据读不出来：' + file, e.message); process.exit(1); } };
function store(file, list) {
  let saving = Promise.resolve(), dirty = false;
  const save = () => {      // 先写临时文件再改名，断电也不会写坏
    if (dirty) return saving; dirty = true;
    return (saving = saving.catch(() => {}).then(async () => { dirty = false; await fs.writeFile(file + '.tmp', JSON.stringify(list)); await fs.rename(file + '.tmp', file); }));
  };
  return { save, later: () => save().catch((e) => console.error('保存失败', e.message)), done: () => saving };
}
const DB = join(DATA, 'cards.json'), DB2 = join(DATA, 'letters.json');
const cards = await load(DB), letters = await load(DB2);      // 挂在树上的卡；写给指定的人的专属信
const { save, later, done } = store(DB, cards), post = store(DB2, letters);

// ---------- 自己的照片 ----------
// 网页已经裁好、重新压过。这里再把照片里带的拍摄地点、机型之类全部去掉，只留画面本身
const PHOTOS = join(DATA, 'photos'), BIG = 450 * 1024, ALBUM = 1500; await fs.mkdir(PHOTOS, { recursive: true });
const photoOf = (id, sealed) => join(PHOTOS, id + (sealed ? '.bin' : '.jpg'));
function jpeg(s) {
  if (typeof s !== 'string' || s.length > BIG * 1.4 || !/^[A-Za-z0-9+/]+=*$/.test(s)) return null; const b = Buffer.from(s, 'base64'), out = [Buffer.from([0xff, 0xd8])]; if (b.length > BIG || b[0] !== 0xff || b[1] !== 0xd8) return null;
  for (let i = 2, seen = false; i + 4 <= b.length;) {
    if (b[i] !== 0xff) return null; const m = b[i + 1], n = b.readUInt16BE(i + 2); if (m < 0xc0 || (m >= 0xd0 && m <= 0xd9) || n < 2 || i + 2 + n > b.length) return null;
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) { if (n < 8) return null; const h = b.readUInt16BE(i + 5), w = b.readUInt16BE(i + 7); if (!w || !h || w > 1600 || h > 1600) return null; seen = true; }
    if (!(m >= 0xe1 && m <= 0xef) && m !== 0xfe) out.push(b.subarray(i, i + 2 + n));
    if (m === 0xda) { const end = b.lastIndexOf(Buffer.from([0xff, 0xd9])); if (!seen || end < i) return null; out.push(b.subarray(i + 2 + n, end + 2)); return Buffer.concat(out); }
    i += 2 + n;
  }
  return null;
}
async function roomy() { if ([...cards, ...letters].filter((c) => c.cover === 'photo').length >= ALBUM) return false; try { const s = await fs.statfs(DATA); return s.bavail * s.bsize > 1.5e9; } catch { return true; } }
const drop = (id) => Promise.all([fs.rm(photoOf(id), { force: true }), fs.rm(photoOf(id, true), { force: true })]).catch(() => {});

// ---------- 专属信 ----------
// 内容用暗号加密了再存：对不上暗号就解不开，连管理员翻文件也看不到
const stretch = promisify(scrypt), keyOf = (code, salt) => stretch(plain(code), salt, 32, { N: 16384, r: 8, p: 1 });
const shutBox = (key, buf) => { const iv = randomBytes(12), c = createCipheriv('aes-256-gcm', key, iv); return { iv, box: Buffer.concat([c.update(buf), c.final(), c.getAuthTag()]) }; };
const openBox = (key, iv, box) => { const d = createDecipheriv('aes-256-gcm', key, iv); d.setAuthTag(box.subarray(-16)); return Buffer.concat([d.update(box.subarray(0, -16)), d.final()]); };
async function lock(code, data, id, photo) {
  const salt = randomBytes(16), key = await keyOf(code, salt), { iv, box } = shutBox(key, JSON.stringify(data));
  if (photo) { const p = shutBox(key, photo); await fs.writeFile(photoOf(id, true), Buffer.concat([p.iv, p.box])); }      // 照片也用暗号加密，单独存一个文件
  return { salt: salt.toString('base64'), iv: iv.toString('base64'), box: box.toString('base64') };
}
async function unlock(code, l) {
  const key = await keyOf(code, Buffer.from(l.salt, 'base64')); let d; try { d = JSON.parse(openBox(key, Buffer.from(l.iv, 'base64'), Buffer.from(l.box, 'base64')).toString('utf8')); } catch { return null; }
  if (d.cover === 'photo') try { const f = await fs.readFile(photoOf(l.id, true)); d.photo = 'data:image/jpeg;base64,' + openBox(key, f.subarray(0, 12), f.subarray(12)).toString('base64'); } catch { d.cover = 'redball'; }
  return d;
}
const envelope = ({ id, to, hint, at, n }) => ({ id, to, hint, at, opened: n > 0 });      // 没对上暗号之前，只给看信封

// ---------- 防刷 ----------
const salt = randomBytes(16);
const who = (req) => {     // 前面只有本机的 Caddy，它写在最后的那个地址才可信；存的是打乱后的编号，不存 IP
  const f = String(req.headers['x-forwarded-for'] || '').split(',').pop().trim();
  return createHash('sha256').update(salt).update(f || req.socket.remoteAddress || '').digest('base64url').slice(0, 16);
};
const hits = new Map();
function allow(key, n, sec) {
  const now = Date.now(), l = (hits.get(key) || []).filter((t) => now - t < sec * 1000);
  if (l.length >= n) { hits.set(key, l); return false; }
  l.push(now); hits.set(key, l); return true;
}
setInterval(() => { const now = Date.now(); for (const [k, l] of hits) if (now - l[l.length - 1] > 86400e3) hits.delete(k); }, 600e3).unref();

const LINK = /https?:|www\.|[a-z0-9-]{2,}\.(?:com|cn|net|org|top|xyz|vip|cc|io|me|shop|site|club)\b|(?:\d[\s-]?){8,}/i;
const same = (a, b) => { const x = Buffer.from(String(a || '')), y = Buffer.from(b); return y.length > 0 && x.length === y.length && timingSafeEqual(x, y); };
const show = ({ id, cover, text, from, at }) => ({ id, cover, text, from, at, ...(cover === 'photo' && { photo: `photo/${id}.jpg` }) });
const shuffle = (l) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const idList = (l) => new Set((Array.isArray(l) ? l : []).slice(-500).filter((x) => typeof x === 'string' && x.length < 24));

const pace = (me) => allow('w' + me, 6, 600) && allow('d' + me, 40, 86400) && allow('all', 1500, 86400);
function paper(b) {
  const text = clean(b.text, MAX.text, MAX.lines), from = clean(b.from, MAX.from), cover = String(b.cover);
  const photo = cover === 'photo' ? jpeg(b.photo) : null;
  if (cover === 'photo' ? !photo : !ids.has(cover)) return [400, cover === 'photo' ? '这张照片用不了，换一张试试' : '请挑一张封面'];
  if ([...text].length < 2) return [400, '再多写几个字吧'];
  if (LINK.test(text) || LINK.test(from)) return [400, '信里不能留网址、电话这类联系方式'];
  return { text, from, cover, photo };
}

const api = {
  // 挂在树上的一批卡片：不给自己写的；没看过的优先，新卡和旧卡都有机会
  tree(b) {
    const seen = idList(b.seen), mine = idList(b.mine), all = cards.filter((c) => !c.off && !mine.has(c.id));
    const fresh = all.filter((c) => !seen.has(c.id)), old = all.filter((c) => seen.has(c.id));
    const newest = shuffle(fresh.slice(-HANG * 2)).slice(0, HANG / 2), rest = shuffle(fresh.filter((c) => !newest.includes(c)));
    let l = [...newest, ...rest].slice(0, HANG);
    if (all.length < FEW) l.push(...shuffle(HOUSE.filter((h) => !seen.has(h.id))));
    const left = l.length;
    if (l.length < 10) l.push(...shuffle(all.length < FEW ? [...old, ...HOUSE.filter((h) => seen.has(h.id))] : old).slice(0, 10 - l.length));      // 都看过了就挂看过的，树上不会空着
    return { cards: l.slice(0, HANG).map((c, i) => ({ ...show(c), seen: i >= left || undefined })), total: cards.filter((c) => !c.off).length };
  },
  async write(b, req) {
    const me = who(req), d = paper(b); if (Array.isArray(d)) return d; const { text, from, cover, photo } = d;
    if (cards.slice(-300).some((c) => c.by === me && c.text === text)) return [400, '这句话你刚刚寄过了，换一句吧'];
    if (!pace(me)) return [429, '寄得太快了，请稍后再试'];
    if (photo && !await roomy()) return [429, '邮局放照片的地方满了，先挑一张现成的封面吧'];
    const c = { id: randomBytes(8).toString('base64url'), cover, text, from, at: Date.now(), by: me, n: 0, bad: [] };
    if (photo) await fs.writeFile(photoOf(c.id), photo);
    cards.push(c); if (cards.length > KEEP) for (const x of cards.splice(0, cards.length - KEEP)) if (x.cover === 'photo') drop(x.id);
    await save();
    return { card: show(c) };
  },
  // 摘下来看了：记一次，写的人能看到有几个人收到
  open(b, req) { const c = cards.find((x) => x.id === b.id); if (c && allow('o' + who(req) + c.id, 1, 86400)) { c.n++; later(); } return { ok: 1 }; },
  mine(b) { const m = idList(b.ids), l = cards.filter((c) => m.has(c.id)); return { sent: l.length, got: l.reduce((a, c) => a + c.n, 0), opened: letters.filter((x) => m.has(x.id) && x.n > 0).map((x) => x.id) }; },

  // 写给指定的人：收信人的名字、暗号，还可以留一句提示
  async seal(b, req) {
    const me = who(req), d = paper(b); if (Array.isArray(d)) return d; const to = clean(b.to, MAX.name), hint = clean(b.hint, MAX.hint), code = plain(clean(b.code, MAX.code));
    if (!plain(to)) return [400, '写下收信人的名字'];
    if ([...code].length < 2) return [400, '暗号至少要两个字'];
    if (LINK.test(to) || LINK.test(hint)) return [400, '信封上不能留网址、电话这类联系方式'];
    if (plain(hint).includes(code)) return [400, '提示里别直接写出暗号'];
    if (letters.length >= KEEP) return [429, '邮局的信柜满了，过几天再来'];
    if (!pace(me)) return [429, '寄得太快了，请稍后再试'];
    const { photo, ...rest } = d; if (photo && !await roomy()) return [429, '邮局放照片的地方满了，先挑一张现成的封面吧'];
    const id = randomBytes(12).toString('base64url'), l = { id, to, hint, at: Date.now(), by: me, n: 0, ...(photo && { cover: 'photo' }), ...await lock(code, rest, id, photo) };
    letters.push(l); await post.save(); return { letter: envelope(l) };
  },
  // 有没有写给我的信：按名字找，或者拿着链接里的编号找
  knock(b, req) {
    if (!allow('k' + who(req), 60, 600)) return [429, '查得太频繁了，请稍后再试'];
    const name = plain(clean(b.name, MAX.name)), id = String(b.id || ''); return { letters: letters.filter((l) => !l.off && (id ? l.id === id : name && plain(l.to) === name)).slice(-12).reverse().map(envelope) };
  },
  // 对暗号。一个人对同一封信 10 分钟最多试 6 次，一封信一天最多被试 60 次
  async unseal(b, req) {
    const l = letters.find((x) => x.id === b.id && !x.off); if (!l) return [404, '这封信不在邮局了'];
    if (!allow('u' + who(req) + l.id, 6, 600)) return [429, '试得太多次了，十分钟以后再来'];
    if (!allow('v' + l.id, 60, 86400)) return [429, '这封信今天被试了太多次，明天再来'];
    const d = await unlock(clean(b.code, MAX.code), l); if (!d) return [403, '暗号不对，请再试一次'];
    l.n++; post.later(); return { card: { id: l.id, to: l.to, at: l.at, ...d } };
  },
  // 两个不同的人举报就先收起来
  report(b, req) { const c = cards.find((x) => x.id === b.id), me = who(req); if (c && allow('r' + me, 20, 3600) && !c.bad.includes(me)) { c.bad.push(me); if (c.bad.length >= 2) c.off = true; later(); } return { ok: 1 }; },
  async remove(b, req) {
    if (!allow('a' + who(req), 30, 600)) return [429, '试得太多次了，过一会儿再来'];
    if (!same(b.code, ADMIN)) return [403, '管理码不对'];
    const c = cards.find((x) => x.id === b.id), l = letters.find((x) => x.id === b.id); if (c) { c.off = true; await save(); } if (l) { l.off = true; await post.save(); } if (c?.cover === 'photo' || l?.cover === 'photo') await drop(b.id); return { ok: 1 };
  },
};

// ---------- 网页 ----------
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.txt': 'text/plain; charset=utf-8' };
const SAFE = {
  'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  // 只许运行本站自己的脚本文件：就算有人在卡片里写了代码也跑不起来（wasm 是解压模型用的）
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' data: blob:; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
};
const send = (res, status, body, head = {}) => { const j = typeof body !== 'string' && !Buffer.isBuffer(body); res.writeHead(status, { ...SAFE, 'Content-Type': j ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', ...head }); res.end(j ? JSON.stringify(body) : body); };
const readBody = (req, max) => new Promise((ok, no) => { let n = 0; const l = []; req.on('data', (c) => { n += c.length; if (n > max) { no(Object.assign(new Error('too large'), { status: 413 })); req.pause(); } else l.push(c); }); req.on('end', () => ok(Buffer.concat(l).toString())); req.on('error', no); });

const server = http.createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, 'http://x');
    if (pathname.startsWith('/api/')) {
      const name = pathname.slice(5);
      if (name === 'health') return send(res, 200, { ok: 1 });
      if (!Object.hasOwn(api, name)) return send(res, 404, { error: '没有这个地址' });
      if (req.method !== 'POST' || !/^application\/json/.test(req.headers['content-type'] || '')) return send(res, 405, { error: '请求方式不对' });
      if (!allow('q' + who(req), 300, 60)) return send(res, 429, { error: '太快了，请稍后再试' });
      let b; try { b = JSON.parse(await readBody(req, name === 'write' || name === 'seal' ? 700e3 : 32768)); } catch (e) { return send(res, e.status || 400, { error: '内容看不懂' }, { Connection: 'close' }); }
      if (!b || typeof b !== 'object' || Array.isArray(b)) return send(res, 400, { error: '内容看不懂' });
      const r = await api[name](b, req);
      return Array.isArray(r) ? send(res, r[0], { error: r[1] }) : send(res, 200, r);
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, '');
    let p; try { p = decodeURIComponent(pathname); } catch { return send(res, 400, ''); }
    const pic = /^\/photo\/([\w-]{6,40})\.jpg$/.exec(p)?.[1];
    if (pic) { const c = cards.find((x) => x.id === pic && x.cover === 'photo' && !x.off), f = c && await fs.readFile(photoOf(pic)).catch(() => null); return f ? send(res, 200, req.method === 'HEAD' ? '' : f, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, max-age=86400' }) : send(res, 404, '没有这张照片'); }
    if (p.endsWith('/')) p += 'index.html';
    const file = resolve(WEB, '.' + p);
    if (p.includes('\0') || !file.startsWith(WEB + sep)) return send(res, 404, '');
    const st = await fs.stat(file).catch(() => null);
    if (!st?.isFile()) return send(res, 404, '没有这个页面');
    const etag = `"${st.size.toString(36)}-${Math.round(st.mtimeMs).toString(36)}"`, head = { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', ETag: etag, 'Cache-Control': /\.(html|js|css)$/.test(file) ? 'no-cache' : 'public, max-age=604800' };
    if (req.headers['if-none-match']?.includes(etag)) return send(res, 304, '', head);
    send(res, 200, req.method === 'HEAD' ? '' : await fs.readFile(file), head);
  } catch (e) { console.error(e); if (!res.headersSent) send(res, 500, { error: '邮局出了点问题，等一下再试' }); }
});
server.requestTimeout = 90e3;
server.listen(PORT, process.env.HOST || undefined, () => console.log(`圣诞邮局已启动：http://localhost:${PORT}（卡片存在 ${DB}，现有 ${cards.length} 张，专属信 ${letters.length} 封）`));
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => Promise.allSettled([done(), post.done()]).then(() => process.exit(0)));
