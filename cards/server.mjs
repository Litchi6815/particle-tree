// 圣诞邮局 — 服务端。只用 Node.js 自带模块，和记忆树完全分开：自己的进程、自己的数据目录。
// 环境变量：PORT 端口（默认 8090）；HOST 监听地址；WEB_DIR 网页目录；DATA_DIR 数据目录；ADMIN_CODE 管理码（用来拿掉卡片）
import http from 'node:http';
import { promises as fs } from 'node:fs';
import { join, extname, resolve, sep } from 'node:path';
import { randomBytes, createHash, timingSafeEqual } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { COVERS, HOUSE, MAX, clean } from './src/words.js';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const PORT = Number(process.env.PORT || 8090), WEB = resolve(process.env.WEB_DIR || join(HERE, 'public')), DATA = resolve(process.env.DATA_DIR || join(HERE, 'data'));
const ADMIN = process.env.ADMIN_CODE || '', DB = join(DATA, 'cards.json');
const KEEP = 5000, HANG = 24, FEW = 12;          // 最多存多少张；一次给网页多少张；陌生人的卡少于这个数时，邮局的卡来凑
const ids = new Set(COVERS.map((c) => c.id));

// 有数据文件却读不出来时直接退出，不能当成空的继续写，否则会把大家的卡片盖掉
await fs.mkdir(DATA, { recursive: true });
let cards = [];
try { cards = JSON.parse(await fs.readFile(DB, 'utf8')); } catch (e) { if (e.code !== 'ENOENT') { console.error('卡片数据读不出来：' + DB, e.message); process.exit(1); } }
let saving = Promise.resolve(), dirty = false;
const save = () => {      // 先写临时文件再改名，断电也不会写坏
  if (dirty) return saving; dirty = true;
  return (saving = saving.catch(() => {}).then(async () => { dirty = false; await fs.writeFile(DB + '.tmp', JSON.stringify(cards)); await fs.rename(DB + '.tmp', DB); }));
};
const later = () => save().catch((e) => console.error('保存失败', e.message));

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
const show = ({ id, cover, text, from, at }) => ({ id, cover, text, from, at });
const shuffle = (l) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const idList = (l) => new Set((Array.isArray(l) ? l : []).slice(-500).filter((x) => typeof x === 'string' && x.length < 24));

const api = {
  // 挂在树上的一批卡片：不给自己写的；没看过的优先，新卡和旧卡都有机会
  tree(b) {
    const seen = idList(b.seen), mine = idList(b.mine), all = cards.filter((c) => !c.off && !mine.has(c.id));
    const fresh = all.filter((c) => !seen.has(c.id)), old = all.filter((c) => seen.has(c.id));
    const newest = shuffle(fresh.slice(-HANG * 2)).slice(0, HANG / 2), rest = shuffle(fresh.filter((c) => !newest.includes(c)));
    let l = [...newest, ...rest].slice(0, HANG);
    if (all.length < FEW) l.push(...shuffle(HOUSE.filter((h) => !seen.has(h.id))));
    const left = l.length;
    if (l.length < 10) l.push(...shuffle(old).slice(0, 10 - l.length));
    return { cards: l.slice(0, HANG).map((c, i) => ({ ...show(c), seen: i >= left || undefined })), total: cards.filter((c) => !c.off).length };
  },
  async write(b, req) {
    const me = who(req), text = clean(b.text, MAX.text, 6), from = clean(b.from, MAX.from), cover = String(b.cover);
    if (!ids.has(cover)) return [400, '请挑一张封面'];
    if ([...text].length < 2) return [400, '再多写几个字吧'];
    if (LINK.test(text) || LINK.test(from)) return [400, '卡片里不能留网址、电话这类联系方式'];
    if (cards.slice(-300).some((c) => c.by === me && c.text === text)) return [400, '这句话你刚刚寄过了，换一句吧'];
    if (!allow('w' + me, 6, 600) || !allow('d' + me, 40, 86400) || !allow('all', 1500, 86400)) return [429, '寄得太快了，歇一会儿再来'];
    const c = { id: randomBytes(8).toString('base64url'), cover, text, from, at: Date.now(), by: me, n: 0, bad: [] };
    cards.push(c); if (cards.length > KEEP) cards.splice(0, cards.length - KEEP);
    await save();
    return { card: show(c) };
  },
  // 摘下来看了：记一次，写的人能看到有几个人收到
  open(b, req) { const c = cards.find((x) => x.id === b.id); if (c && allow('o' + who(req) + c.id, 1, 86400)) { c.n++; later(); } return { ok: 1 }; },
  mine(b) { const m = idList(b.ids), l = cards.filter((c) => m.has(c.id)); return { sent: l.length, got: l.reduce((a, c) => a + c.n, 0) }; },
  // 两个不同的人举报就先收起来
  report(b, req) { const c = cards.find((x) => x.id === b.id), me = who(req); if (c && allow('r' + me, 20, 3600) && !c.bad.includes(me)) { c.bad.push(me); if (c.bad.length >= 2) c.off = true; later(); } return { ok: 1 }; },
  async remove(b, req) {
    if (!allow('a' + who(req), 30, 600)) return [429, '试得太多次了，过一会儿再来'];
    if (!same(b.code, ADMIN)) return [403, '管理码不对'];
    const c = cards.find((x) => x.id === b.id); if (c) { c.off = true; await save(); } return { ok: 1 };
  },
};

// ---------- 网页 ----------
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.txt': 'text/plain; charset=utf-8' };
const SAFE = {
  'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  // 只许运行本站自己的脚本文件：就算有人在卡片里写了代码也跑不起来（wasm 是解压模型用的）
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' data: blob:; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
};
const send = (res, status, body, head = {}) => { const j = typeof body !== 'string' && !Buffer.isBuffer(body); res.writeHead(status, { ...SAFE, 'Content-Type': j ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', ...head }); res.end(j ? JSON.stringify(body) : body); };
const readBody = (req) => new Promise((ok, no) => { let n = 0; const l = []; req.on('data', (c) => { n += c.length; if (n > 32768) { no(Object.assign(new Error('too large'), { status: 413 })); req.pause(); } else l.push(c); }); req.on('end', () => ok(Buffer.concat(l).toString())); req.on('error', no); });

const server = http.createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, 'http://x');
    if (pathname.startsWith('/api/')) {
      const name = pathname.slice(5);
      if (name === 'health') return send(res, 200, { ok: 1 });
      if (!Object.hasOwn(api, name)) return send(res, 404, { error: '没有这个地址' });
      if (req.method !== 'POST' || !/^application\/json/.test(req.headers['content-type'] || '')) return send(res, 405, { error: '请求方式不对' });
      if (!allow('q' + who(req), 300, 60)) return send(res, 429, { error: '太快了，歇一会儿再来' });
      let b; try { b = JSON.parse(await readBody(req)); } catch (e) { return send(res, e.status || 400, { error: '内容看不懂' }, { Connection: 'close' }); }
      if (!b || typeof b !== 'object' || Array.isArray(b)) return send(res, 400, { error: '内容看不懂' });
      const r = await api[name](b, req);
      return Array.isArray(r) ? send(res, r[0], { error: r[1] }) : send(res, 200, r);
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, '');
    let p; try { p = decodeURIComponent(pathname); } catch { return send(res, 400, ''); }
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
server.requestTimeout = 30e3;
server.listen(PORT, process.env.HOST || undefined, () => console.log(`圣诞邮局已启动：http://localhost:${PORT}（卡片存在 ${DB}，现有 ${cards.length} 张）`));
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => saving.finally(() => process.exit(0)));
