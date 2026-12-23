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
const card = (text, more) => ({ cover: 'tree', text, from: '小雨', ...more });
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
  const l = await post('write', card('长'.repeat(300), { from: '名'.repeat(50) }), '3.3.3.3');
  assert.equal([...l.card.text].length, 100); assert.equal([...l.card.from].length, 12);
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
  assert.equal((await post('write', 0, '1.2.3.4', 'x'.repeat(40000)).catch(() => ({ status: 413 }))).status, 413);
  for (const n of ['constructor', '__proto__', 'nope']) assert.equal((await post(n, {}, '1.2.3.4')).status, 404);
  for (const p of ['/../server.mjs', '/%2e%2e/server.mjs', '/..%2fserver.mjs', '/%00', '/data/cards.json']) assert.ok([400, 404].includes((await rawGet(p)).statusCode), p);
  const h = await rawGet('/'); assert.equal(h.statusCode, 200); assert.match(h.headers['content-security-policy'], /script-src 'self' 'wasm-unsafe-eval'/);
});
test('重启后卡片还在，坏掉的数据不会被盖掉', async () => {
  const { card: c } = await post('write', card('重启也不丢'), '6.6.6.9'); await stop(); await start(); assert.ok(await onTree(c.id));
  await stop(); const db = join(data, 'cards.json'), good = readFileSync(db); writeFileSync(db, '{坏了');
  await assert.rejects(start()); assert.equal(readFileSync(db, 'utf8'), '{坏了'); writeFileSync(db, good); await start(); assert.ok(await onTree(c.id));
});
