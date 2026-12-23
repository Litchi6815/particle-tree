// 和服务器说话。没有服务器时（预览页、断网）用本机：树上挂邮局的卡，自己写的存在这台设备上。
import { HOUSE, MAX, clean } from './words.js';

const mem = {};
export const kept = {
  get(k, d) { try { const v = localStorage.getItem('xmas-post-' + k); return v === null ? (mem[k] ?? d) : JSON.parse(v); } catch { return mem[k] ?? d; } },
  set(k, v) { mem[k] = v; try { localStorage.setItem('xmas-post-' + k, JSON.stringify(v)); } catch { /* 无痕模式：只记在内存里 */ } },
};
export const seen = { has: (id) => kept.get('seen', []).includes(id), add(id) { const l = kept.get('seen', []); if (!l.includes(id)) kept.set('seen', [...l, id].slice(-400)); } };
export const mine = { list: () => kept.get('sent', []), has: (id) => kept.get('sent', []).some((c) => c.id === id), add: (c) => kept.set('sent', [...kept.get('sent', []), c].slice(-60)) };

let server = null;       // true 有服务器，false 是预览
async function call(name, body = {}) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 12000);
  try {
    const r = await fetch('./api/' + name, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctl.signal });
    const j = (r.headers.get('content-type') || '').includes('json') ? await r.json() : null;
    if (!r.ok) throw Object.assign(new Error(j?.error || '邮局暂时没人应门，等一下再试'), { told: !!j?.error });
    if (!j) throw new Error('no server'); server = true; return j;
  } finally { clearTimeout(t); }
}
export const online = () => server;
export async function tree() {
  try { return (await call('tree', { seen: kept.get('seen', []), mine: mine.list().map((c) => c.id) })).cards; }
  catch { if (server === null) server = !!window.__CARD_SERVER__; const l = HOUSE.map((c) => ({ ...c, seen: seen.has(c.id) || undefined })); return l.sort((a, b) => (a.seen ? 1 : 0) - (b.seen ? 1 : 0)); }
}
export async function write(d) {
  if (server === false) { const c = { id: 'me' + Date.now(), cover: d.cover, text: clean(d.text, MAX.text, 6), from: clean(d.from, MAX.from), at: Date.now() }; return c; }
  try { return (await call('write', d)).card; } catch (e) { throw e.told ? e : new Error('没寄出去，看看网络再试一次'); }
}
const quiet = (p) => p.catch(() => null);
export const open = (id) => (server && !id.startsWith('house') ? quiet(call('open', { id })) : null);
export const report = (id) => (server ? quiet(call('report', { id })) : null);
export const remove = (id, code) => call('remove', { id, code });
export const count = () => { const ids = mine.list().map((c) => c.id); return server && ids.length ? quiet(call('mine', { ids })) : Promise.resolve(null); };
