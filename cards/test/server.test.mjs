// 服务端测试：node --test cards/test/server.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SERVER = fileURLToPath(new URL('../server.mjs', import.meta.url)), PORT = 18490 + Math.floor(Math.random() * 400);
const data = mkdtempSync(join(tmpdir(), 'cards-')), web = mkdtempSync(join(tmpdir(), 'cards-web-'));
writeFileSync(join(web, 'index.html'), '<!doctype html>ok');
let child;
const start = () => new Promise((ok, no) => {
  child = spawn(process.execPath, [SERVER], { env: { ...process.env, PORT, HOST: '127.0.0.1', DATA_DIR: data, WEB_DIR: web, ADMIN_CODE: 'test-code' } });
  child.stdout.on('data', (d) => String(d).includes('已启动') && ok()); child.on('exit', (c) => no(new Error('exit ' + c)));
});
const stop = () => new Promise((ok) => { child.removeAllListeners('exit'); child.on('exit', ok); child.kill('SIGTERM'); });
const post = async (name, body, ip = '1.1.1.1', raw) => { const r = await fetch(`http://127.0.0.1:${PORT}/api/${name}`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip }, body: raw ?? JSON.stringify(body) }); return { status: r.status, ...(await r.json()) }; };
const rawGet = (path) => new Promise((ok) => http.get({ host: '127.0.0.1', port: PORT, path }, (r) => { r.resume(); ok(r); }));
const card = (text, more) => ({ cover: 'redball', text, from: '小雨', ...more });
const onTree = async (id) => { for (let i = 0; i < 5; i++) if ((await post('tree', {}, '9.9.9.9')).cards.some((c) => c.id === id)) return true; return false; };

test.before(start);
test.after(async () => { await stop(); rmSync(data, { recursive: true }); rmSync(web, { recursive: true }); });

test('写卡、上树、不给自己、不外泄内部字段', async () => {
  const { card: c } = await post('write', card('<img src=x onerror=alert(1)> 你好呀'));
  assert.equal(c.text, '<img src=x onerror=alert(1)> 你好呀');
  const t = await post('tree', {}, '2.2.2.2'), got = t.cards.find((x) => x.id === c.id);
  assert.ok(got); assert.deepEqual(Object.keys(got).sort(), ['at', 'cover', 'from', 'id', 'text']);
  assert.ok(!(await post('tree', { mine: [c.id] })).cards.some((x) => x.id === c.id));
});
test('拒收：太短、没有封面、网址、电话、重复；超长会截断', async () => {
  for (const b of [card('嗨'), card('你好呀你好呀', { cover: '../x' }), card('看这里 https://a.b/c'), card('加我 138 0013 8000'), card('你好', { from: 'abc.com' }), card(null), {}]) assert.equal((await post('write', b, '3.3.3.3')).status, 400);
  assert.equal((await post('write', card('重复的话'), '3.3.3.3')).status, 200);
  assert.equal((await post('write', card('重复的话'), '3.3.3.3')).status, 400);
  const l = await post('write', card('长'.repeat(500), { from: '名'.repeat(50) }), '3.3.3.3');
  assert.equal([...l.card.text].length, 300); assert.equal([...l.card.from].length, 20);
});
test('同一个人写太快会被拦，伪造来源地址没用', async () => {
  const out = []; for (let i = 0; i < 8; i++) out.push((await post('write', card('第' + i + '张贺卡'), `8.8.8.${i}, 4.4.4.4`)).status);
  assert.deepEqual(out, [200, 200, 200, 200, 200, 200, 429, 429]);
});
test('请求太密会被拦', async () => { const l = await Promise.all(Array.from({ length: 320 }, () => post('mine', { ids: [] }, '5.5.5.5'))); assert.equal(l.filter((r) => r.status === 429).length, 20); });
test('一个人举报两次不算，两个人举报才收起来', async () => {
  const { card: c } = await post('write', card('会被举报的'), '6.6.6.6');
  await post('report', { id: c.id }, '7.7.7.1'); await post('report', { id: c.id }, '7.7.7.1'); assert.ok(await onTree(c.id));
  await post('report', { id: c.id }, '7.7.7.2'); assert.ok(!(await onTree(c.id)));
});
test('管理码对了才能拿掉', async () => {
  const { card: c } = await post('write', card('会被拿掉的'), '6.6.6.7');
  for (const code of ['', 'wrong', null, 'test-codE']) assert.equal((await post('remove', { id: c.id, code }, '7.7.7.3')).status, 403);
  assert.ok(await onTree(c.id)); assert.equal((await post('remove', { id: c.id, code: 'test-code' }, '7.7.7.3')).status, 200); assert.ok(!(await onTree(c.id)));
});
test('收到人数每人只算一次', async () => {
  const { card: c } = await post('write', card('数人数'), '6.6.6.8');
  for (const ip of ['1.0.0.1', '1.0.0.1', '1.0.0.2']) await post('open', { id: c.id }, ip);
  assert.equal((await post('mine', { ids: [c.id] })).got, 2);
});
test('坏请求和越权路径', async () => {
  for (const raw of ['', '{', '[]', 'null', '1']) assert.equal((await post('write', 0, '1.2.3.4', raw)).status, 400);
  assert.equal((await post('knock', 0, '1.2.3.4', 'x'.repeat(40000)).catch(() => ({ status: 413 }))).status, 413);
  assert.equal((await post('write', 0, '1.2.3.4', 'x'.repeat(800000)).catch(() => ({ status: 413 }))).status, 413);
  for (const n of ['constructor', '__proto__', 'nope']) assert.equal((await post(n, {}, '1.2.3.4')).status, 404);
  for (const p of ['/../server.mjs', '/%2e%2e/server.mjs', '/..%2fserver.mjs', '/%00', '/data/cards.json']) assert.ok([400, 404].includes((await rawGet(p)).statusCode), p);
  const h = await rawGet('/'); assert.equal(h.statusCode, 200); assert.match(h.headers['content-security-policy'], /script-src 'self' 'wasm-unsafe-eval'/);
});
test('重启后卡片还在，坏掉的数据不会被盖掉', async () => {
  const { card: c } = await post('write', card('重启也不丢'), '6.6.6.9'); await stop(); await start(); assert.ok(await onTree(c.id));
  await stop(); const db = join(data, 'cards.json'), good = readFileSync(db); writeFileSync(db, '{坏了');
  await assert.rejects(start()); assert.equal(readFileSync(db, 'utf8'), '{坏了'); writeFileSync(db, good); await start(); assert.ok(await onTree(c.id));
});

const seal = (more) => ({ cover: 'redball', text: '这是只给你看的话', from: '阿树', to: '小 雨', code: 'Snow 2026', hint: '第一次见面', ...more });
test('专属信：对暗号之前只看得到信封，磁盘上也没有原文', async () => {
  const w = await post('seal', seal(), '20.0.0.1'); assert.equal(w.status, 200); const { id } = w.letter; assert.deepEqual(Object.keys(w.letter).sort(), ['at', 'hint', 'id', 'opened', 'to']);
  for (const q of [{ name: '小雨' }, { id }]) { const k = await post('knock', q, '20.0.0.2'); assert.equal(k.letters.length, 1); assert.ok(!JSON.stringify(k).includes('只给你看') && !JSON.stringify(k).includes('阿树') && !JSON.stringify(k).toLowerCase().includes('snow')); }
  assert.equal((await post('knock', { name: '小雪' }, '20.0.0.2')).letters.length, 0); assert.equal((await post('knock', {}, '20.0.0.2')).letters.length, 0);
  const raw = readFileSync(join(data, 'letters.json'), 'utf8'); assert.ok(!raw.includes('只给你看') && !raw.includes('阿树') && !/snow/i.test(raw));
  assert.ok(!(await onTree(id)));
  const bad = await post('unseal', { id, code: 'snow2025' }, '20.0.0.2'); assert.equal(bad.status, 403); assert.ok(!bad.card);
  const ok = await post('unseal', { id, code: 'ｓｎｏｗ2026 ' }, '20.0.0.2'); assert.equal(ok.card.text, '这是只给你看的话'); assert.equal(ok.card.from, '阿树');
  assert.deepEqual((await post('mine', { ids: [id] }, '20.0.0.1')).opened, [id]);
  await stop(); await start(); assert.equal((await post('unseal', { id, code: 'Snow2026' }, '20.0.0.3')).status, 200);
});
test('专属信：反复猜会被拦，换地址猜也有总数', async () => {
  const { letter: { id } } = await post('seal', seal({ to: '阿北', code: '7391', hint: '' }), '20.0.1.1'), out = [];
  for (let i = 0; i < 8; i++) out.push((await post('unseal', { id, code: String(1000 + i) }, '20.0.1.2')).status); assert.deepEqual(out, [403, 403, 403, 403, 403, 403, 429, 429]);
  assert.equal((await post('unseal', { id, code: '7391' }, '20.0.1.2')).status, 429);
  const all = await Promise.all(Array.from({ length: 80 }, (_, i) => post('unseal', { id, code: String(2000 + i) }, '20.0.2.' + i))); assert.equal(all.filter((r) => r.status === 403).length, 54);
});
test('专属信：填得不对会退回，管理码能拿掉', async () => {
  for (const b of [{ to: ' ' }, { code: 'a' }, { code: ' a ' }, { code: null }, { hint: '暗号是snow2026' }, { hint: 'http://a.cn/x' }, { cover: 'x' }, { text: '嗨' }]) assert.equal((await post('seal', seal(b), '20.0.3.1')).status, 400, JSON.stringify(b));
  const { letter: { id } } = await post('seal', seal({ to: '删掉' }), '20.0.3.2'); await post('remove', { id, code: 'test-code' }, '20.0.3.3');
  assert.equal((await post('knock', { name: '删掉' }, '20.0.3.4')).letters.length, 0); assert.equal((await post('unseal', { id, code: 'snow2026' }, '20.0.3.4')).status, 404); assert.equal((await post('unseal', { id: 'nope', code: 'xx' }, '20.0.3.4')).status, 404);
});

// 一张 1x1 的 JPEG，里面塞了拍摄信息（APP1）和注释
const seg = (m, s) => { const b = Buffer.from(s, 'latin1'), h = Buffer.from([0xff, m, 0, 0]); h.writeUInt16BE(b.length + 2, 2); return Buffer.concat([h, b]); };
const shot = (extra = '') => Buffer.concat([Buffer.from([0xff, 0xd8]), seg(0xe0, 'JFIF\0\x01\x01\0\0\x01\0\x01\0\0'), seg(0xe1, 'Exif\0\0GPS-secret'), seg(0xfe, 'note-secret'), seg(0xdb, '\0' + '\x01'.repeat(64)), seg(0xc0, '\x08\0\x01\0\x01\x01\x01\x11\0'), seg(0xda, '\x01\x01\0\0\x3f\0'), Buffer.from('ab'), Buffer.from([0xff, 0xd9]), Buffer.from(extra)]).toString('base64');
test('自己的照片：能寄能看，拍摄信息和尾巴都去掉，拿掉后打不开', async () => {
  const { card: c } = await post('write', card('这是我拍的照片', { cover: 'photo', photo: shot('tail-secret') }), '20.0.0.1');
  assert.equal(c.photo, `photo/${c.id}.jpg`);
  const r = await fetch(`http://127.0.0.1:${PORT}/${c.photo}`), b = Buffer.from(await r.arrayBuffer());
  assert.equal(r.headers.get('content-type'), 'image/jpeg'); assert.ok(!b.includes('secret')); assert.deepEqual([...b.subarray(-2)], [0xff, 0xd9]);
  await post('remove', { id: c.id, code: 'test-code' }, '20.0.0.1'); assert.equal((await rawGet('/' + c.photo)).statusCode, 404);
});
test('不是照片的不收', async () => {
  for (const photo of [undefined, '', 'data:image/png;base64,AAAA', Buffer.from('<svg onload=alert(1)>').toString('base64'), 'A'.repeat(680e3), { a: 1 }]) assert.equal((await post('write', card('照片不对', { cover: 'photo', photo }), '20.0.0.2')).status, 400);
  assert.equal((await post('write', card('旧封面不能再选', { cover: 'cabin' }), '20.0.0.2')).status, 400);
});
test('专属信里的照片：加密存，对上暗号才给', async () => {
  const { letter } = await post('seal', card('只给你看的照片', { cover: 'photo', photo: shot(), to: '小雪', code: '老地方' }), '20.0.0.3');
  assert.ok(!('cover' in letter)); assert.equal((await rawGet(`/photo/${letter.id}.jpg`)).statusCode, 404); assert.ok(!readFileSync(join(data, 'photos', letter.id + '.bin')).includes('JFIF'));
  const { card: c } = await post('unseal', { id: letter.id, code: '老地方' }, '20.0.0.4'); assert.match(c.photo, /^data:image\/jpeg;base64,\/9j/);
});
