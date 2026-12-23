// 圣诞邮局：输入名字收信、写一张挂到树上、摘一张陌生人的。
// 别人写的字一律用 textContent 或 fillText 放到页面上，从不当成网页代码。
import { COVERS, WISHES, LINES, MAX, clean } from './words.js';
import { World, sfx } from './world3d.js';
import { snapshot } from './snapshot.js';
import * as net from './net.js';

const $ = (s) => document.querySelector(s), wait = (ms) => new Promise((r) => setTimeout(r, calm ? Math.min(ms, 60) : ms));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, body = document.body.classList;
const env = $('#env'), card = $('#card'), shade = $('#shade'), acts = $('#acts'), tip = $('#tip'), ask = $('#ask'), bar = $('#bar'), form = $('#write');
const cover = (id) => COVERS.find((c) => c.id === id) || COVERS[0];
const admin = /^#guan=(\w+)$/.exec(location.hash)?.[1];      // 管理链接：打开任何一张卡都多一个“拿掉”
let busy = false, name = '', wish = null, cards = [], now = null;

// ---------- 小工具 ----------
let toastT; function toast(t, ms = 3200) { const e = $('#toast'); e.hidden = true; void e.offsetWidth; e.textContent = t; e.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { e.hidden = true; }, ms); }
const say = (box, t) => { const e = box.querySelector('.err'); e.textContent = t || ''; e.hidden = !t; };
const move = (el, from, to, ms, ease = 'cubic-bezier(.35,.05,.2,1)') => el.animate([from, to].map((transform) => (typeof transform === 'string' ? { transform } : transform)), { duration: calm ? 1 : ms, easing: ease, fill: 'both' });
const at = (el, p, rot = 0) => { const w = el.offsetWidth, r0 = { x: el.offsetLeft + w / 2, y: el.offsetTop + el.offsetHeight / 2 }; return `translate(${(p.x - r0.x).toFixed(1)}px,${(p.y - r0.y).toFixed(1)}px) scale(${Math.max(0.02, p.w / w).toFixed(4)}) rotate(${rot}deg)`; };
const free = (el) => { for (const a of el.getAnimations()) a.cancel(); };
function dim(on) { if (on) { shade.classList.remove('off'); shade.hidden = false; } else { shade.classList.add('off'); setTimeout(() => { if (shade.classList.contains('off')) shade.hidden = true; }, 500); } world.paused = on; }
function buttons(list, quiet = []) {
  acts.replaceChildren(); const mk = ([t, f, main]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.className = main ? 'wax' : 'btn'; b.onclick = f; return b; };
  acts.append(...list.map(mk)); if (quiet.length) { const d = document.createElement('div'); d.className = 'quiet'; d.append(...quiet.map(([t, f]) => { const b = mk([t, f]); b.className = ''; return b; })); acts.append(d); }
  acts.hidden = false;
}
const day = (t) => { const d = new Date(t || Date.now()); return `${d.getMonth() + 1}.${d.getDate()}`; };

// ---------- 贺卡 ----------
// c = { cover, to（内页大字上的名字）, hello（开头）, text, from, at }
function fill(c) {
  now = c; const k = cover(c.cover), q = (s) => card.querySelector(s); card.classList.remove('open');
  q('.front').style.backgroundImage = `url(img/cover-${k.id}.webp)`; q('.inner').style.setProperty('--inkc', k.ink);
  q('.who').textContent = c.to || ''; q('.who').hidden = !c.to; q('h2').textContent = c.hello; q('.text').textContent = c.text; q('.sign').textContent = c.from; q('.mark b').textContent = day(c.at);
  const n = [...c.text].length + (c.text.match(/\n/g) || []).length * 9; q('.page').style.setProperty('--k', n > 100 ? 0.040 : n > 78 ? 0.044 : 0.049); q('.text').scrollTop = 0;
}
const ready = (src) => { const i = new Image(); i.src = src; return Promise.race([i.decode().catch(() => {}), wait(4000)]); };
const strange = (c) => ({ ...c, hello: '你好，陌生人：', from: c.from || '一位没有署名的陌生人' });

// ---------- 收信 ----------
function wishFor(n) { let h = 7; for (const ch of n.toLowerCase()) h = (h * 31 + ch.codePointAt(0)) >>> 0; h ^= h >>> 13; const [cover, text] = WISHES[(h >>> 0) % WISHES.length]; return { cover, text, to: n, hello: `给 ${n}：`, from: '圣诞邮局', at: Date.now(), wish: true }; }
async function deliver() {
  if (busy) return; busy = true; body.add('flying'); world.go('mailbox'); wish = wishFor(name); const pic = ready(`img/cover-${wish.cover}.webp`);
  await wait(1350); world.mailHop(); sfx.chime(); await wait(260);
  env.classList.remove('open', 'idle'); env.querySelector('.to').textContent = name + ' 收'; env.querySelector('.note').style.backgroundImage = `url(img/cover-${wish.cover}-s.webp)`; env.hidden = false; free(env);
  dim(true); body.add('reading'); await move(env, at(env, world.mailSpot(), -14), 'none', 1150).finished; free(env);
  env.classList.add('idle'); tip.textContent = '点一下，拆开它'; tip.hidden = false; env.focus({ preventScroll: true }); await pic;
  await new Promise((r) => { env.onclick = r; }); env.onclick = null; tip.hidden = true; env.classList.remove('idle'); env.classList.add('open'); sfx.musicBox();
  await wait(1150); fill(wish); card.hidden = false; free(card);
  const e = env.getBoundingClientRect(), a = move(card, at(card, { x: e.left + e.width / 2, y: e.top + e.height * 0.12, w: e.width * 0.9 }), 'none', 800);
  env.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(40vh)' }], { duration: calm ? 1 : 700, easing: 'ease-in', fill: 'both' }).finished.then(() => { env.hidden = true; free(env); env.classList.remove('open'); });
  await a.finished; free(card); await wait(350); card.classList.add('open'); await wait(1200); world.go('home', true); wishActs(); busy = false;
}
function wishActs() { buttons([['存成图片', save], ['写一张给陌生人', () => { shut().then(openWrite); }, true]], [['到雪坡上走走', shut], ['换个名字', () => shut().then(rename)]]); }
async function showWish() { if (busy) return; if (!name) return rename(); busy = true; wish ||= wishFor(name); fill(wish); await ready(`img/cover-${wish.cover}.webp`); card.hidden = false; free(card); body.add('reading'); dim(true); sfx.chime(); const l = $('#bMine').getBoundingClientRect(); await move(card, at(card, { x: l.left + l.width / 2, y: l.top + 30, w: 50 }), 'none', 700).finished; free(card); card.classList.add('open'); await wait(1000); wishActs(); busy = false; }
// 合上，收走；陌生人的卡会飞回树上
async function shut() {
  if (busy || card.hidden) return; busy = true; acts.hidden = true; card.classList.remove('open'); await wait(850); dim(false);
  const c = now, hung = c.id && world.find(c.id), to = hung ? at(card, world.spot(c.id)) : c.wish && !bar.hidden ? at(card, { x: innerWidth * 0.3, y: innerHeight - 60, w: 40 }) : 'translateY(60vh) scale(.5)';
  await move(card, { transform: 'none', opacity: 1 }, { transform: to, opacity: hung ? 1 : 0 }, 700, 'cubic-bezier(.5,0,.6,1)').finished; card.hidden = true; free(card);
  if (hung) { world.hide(c.id, false); world.sparkle(c.id); } body.remove('reading', 'flying'); bar.hidden = false; world.go('home'); busy = false;
}
function rename() { bar.hidden = true; ask.hidden = false; ask.classList.remove('away'); $('#name').value = ''; $('#name').focus(); }
ask.addEventListener('submit', async (e) => {
  e.preventDefault(); if (busy || !ask.checkValidity()) return; const n = clean($('#name').value, MAX.name); if (!n) { say(ask, '写下名字，信才知道寄给谁'); return $('#name').focus(); }
  say(ask); name = n; net.kept.set('name', n); $('#name').blur(); sfx.tap(1); ask.classList.add('away'); await wait(450); ask.hidden = true; deliver();
});

// ---------- 摘一张 ----------
let fetching = null;
const hangUp = () => (fetching ||= net.tree().then((l) => { const me = net.mine.list().slice(-3).map((c) => ({ ...c, own: true })); cards = [...me, ...l.filter((c) => !net.mine.has(c.id))]; world.setCards(mix(cards)); }).finally(() => { fetching = null; }));
const mix = (l) => { const own = l.filter((c) => c.own), rest = l.filter((c) => !c.own), out = rest.slice(); own.forEach((c, i) => out.splice(Math.min(out.length, 3 + i * 4), 0, c)); return out; };
const unread = (c) => !c.own && !c.seen && !net.seen.has(c.id);
async function pick() {
  if (busy) return; let c = world.nearest(unread);
  if (!c) { busy = true; await hangUp(); busy = false; c = world.nearest(unread); if (!c) { toast(cards.some((x) => !x.own) ? '树上的卡你都看过了，这张再读一遍吧' : '树上还没有别人的卡，写一张挂上去吧'); const l = world.cards.filter((x) => !x.data.own); c = l[Math.floor(Math.random() * l.length)]; if (!c) return; } }
  busy = true; body.add('flying'); world.go('tree'); sfx.chime(); await wait(1000); busy = false; take(c.data);
}
async function take(c) {
  if (busy) return; busy = true; body.add('reading'); fill(c.own ? { ...c, hello: '你好，陌生人：', from: c.from || '没有署名的你' } : strange(c)); await ready(`img/cover-${cover(c.cover).id}.webp`);
  const p = world.spot(c.id); world.sparkle(c.id); if (world.find(c.id)) world.hide(c.id); card.hidden = false; free(card); dim(true); sfx.tap(0.8, 'swing');
  await move(card, at(card, p, -8), 'none', 950).finished; free(card); await wait(500); card.classList.add('open'); sfx.chime(); await wait(1150);
  if (!c.own) { net.seen.add(c.id); net.open(c.id); }
  const quiet = [['存成图片', save]]; if (!c.own && !c.id.startsWith('house')) quiet.push(['举报这张', () => { net.report(c.id); gone(c.id); toast('收到，不会再给你看这张了'); }]);
  if (admin && !c.id.startsWith('house')) quiet.push(['拿掉这张', async () => { try { await net.remove(c.id, admin); gone(c.id); toast('已经拿掉，谁都看不到了'); } catch (e) { toast(e.message); } }]);
  buttons(c.own ? [['挂回树上', shut, true]] : [['挂回树上', shut], ['再摘一张', () => shut().then(pick), true]], quiet); busy = false;
}
async function gone(id) { const c = world.find(id); await shut(); if (c) { world.hide(id); world.cards = world.cards.filter((x) => x !== c); } }

// ---------- 写一张 ----------
let chosen = COVERS[0].id;
const covers = COVERS.map((c) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', c.name); b.title = c.name; b.style.backgroundImage = `url(img/cover-${c.id}-s.webp)`; b.onclick = () => { choose(c.id); sfx.tap(0.7, 'swing'); }; return b; });
$('#covers').setAttribute('role', 'radiogroup'); $('#covers').append(...covers);
$('#covers').addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = (COVERS.findIndex((c) => c.id === chosen) + d + COVERS.length) % COVERS.length; choose(COVERS[i].id); covers[i].focus(); });
function choose(id) { chosen = id; COVERS.forEach((c, i) => { covers[i].setAttribute('aria-checked', c.id === id); covers[i].tabIndex = c.id === id ? 0 : -1; if (c.id === id && covers[i].parentNode.clientWidth) { const p = covers[i].parentNode; p.scrollTo({ left: covers[i].offsetLeft - p.offsetLeft - (p.clientWidth - covers[i].offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); } }); draft(); }
const text = $('#text'), from = $('#from'), len = (s) => [...s.trim()].length;
const draft = () => net.kept.set('draft', { t: text.value, f: from.value, c: chosen });
function count() { const n = len(text.value), o = $('#count'); o.textContent = `${n}/${MAX.text}`; o.classList.toggle('over', n > MAX.text); }
text.addEventListener('input', () => { count(); draft(); say(form); }); from.addEventListener('input', draft);
let line = Math.floor(Math.random() * LINES.length), lent = '';
$('#lend').onclick = () => { const l = LINES[line++ % LINES.length]; text.value = lent && text.value.endsWith(lent) ? text.value.slice(0, -lent.length) + l : text.value + l; lent = l; count(); draft(); text.focus(); };
async function openWrite() {
  if (busy || !form.hidden) return; const d = net.kept.get('draft', null); text.value = d?.t || ''; from.value = d?.f ?? name; choose(d?.c && COVERS.some((c) => c.id === d.c) ? d.c : COVERS[Math.floor(Math.random() * COVERS.length)].id); count(); say(form);
  body.add('writing'); dim(true); form.hidden = false; form.scrollTop = 0; choose(chosen); if (matchMedia('(pointer: fine)').matches) text.focus();
  const n = await net.count(); if (n?.got && !form.hidden) toast(`你寄出的卡片，已经有 ${n.got} 个人收到了`);
}
function closeWrite() { form.hidden = true; body.remove('writing'); dim(false); }
form.querySelector('.x').onclick = closeWrite;
form.addEventListener('submit', async (e) => {
  e.preventDefault(); if (busy) return; const n = len(text.value), b = form.querySelector('[type=submit]');
  if (n < 2) { say(form, '还没写话呢，写两句再寄'); return text.focus(); } if (n > MAX.text) { say(form, `写长了，要留在 ${MAX.text} 个字以内`); return text.focus(); }
  busy = true; b.disabled = true; b.textContent = '正在封信';
  let c; try { c = await net.write({ cover: chosen, text: text.value, from: from.value }); } catch (err) { say(form, err.message); busy = false; return; } finally { b.disabled = false; b.textContent = '投进邮筒'; }
  net.mine.add(c); net.kept.set('draft', { t: '', f: from.value, c: chosen }); lent = ''; document.activeElement?.blur();
  form.hidden = true; body.remove('writing'); body.add('flying'); world.go('mailbox'); env.className = ''; env.querySelector('.to').textContent = '给一位陌生人'; env.hidden = false; free(env); dim(false);
  await move(env, 'translateY(18vh) scale(.6) rotate(6deg)', 'none', 600, 'cubic-bezier(.3,1.3,.4,1)').finished; await wait(900); world.mailSpot();
  await move(env, 'none', at(env, world.mailSpot(), 12), 750, 'cubic-bezier(.5,0,.7,1)').finished; env.hidden = true; free(env); sfx.tap(1.6); world.mailHop(); await wait(300); sfx.chime(); await wait(900);
  cards = [...cards, { ...c, own: true }]; world.setCards(mix(cards)); world.go('home'); await wait(1200); world.sparkle(c.id); body.remove('flying'); bar.hidden = false; busy = false;
  toast(net.online() ? '寄出去了，挂在树上等人来摘' : '挂到树上了');
});

// ---------- 存图 ----------
let url = null;
async function save() {
  if (busy) return; busy = true; const box = $('#photo'); try {
    const blob = await snapshot({ ...now, ink: cover(now.cover).ink, src: `img/cover-${cover(now.cover).id}.webp`, day: day(now.at) }); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(blob);
    box.querySelector('img').src = url; const touch = matchMedia('(pointer: coarse)').matches; box.querySelector('p').textContent = touch ? '长按图片，保存或发给朋友' : ''; const a = box.querySelector('a'); a.href = url; a.hidden = touch; box.hidden = false; box.querySelector('button').focus();
  } catch (e) { console.error(e); toast('图片没做出来，再试一次'); } busy = false;
}
$('#photo button').onclick = () => { $('#photo').hidden = true; };

// ---------- 开始 ----------
$('#bMine').onclick = showWish; $('#bPick').onclick = pick; $('#bWrite').onclick = openWrite;
const idle = () => !busy && !bar.hidden && !body.contains('reading') && !body.contains('writing');
shade.onclick = () => { if (!form.hidden) closeWrite(); else if (!acts.hidden) shut(); };
addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!$('#photo').hidden) $('#photo').hidden = true; else if (!form.hidden) closeWrite(); else if (!acts.hidden) shut(); });

let world;
try {
  world = new World($('#stage'), { card: (c) => idle() && take(cards.find((x) => x.id === c.id) || c), mailbox: () => idle() && openWrite(), gift: () => { if (!idle()) return null; const l = cards.filter((c) => !c.own); return l.find(unread) || l[Math.floor(Math.random() * l.length)] || null; } });
  hangUp(); await Promise.all([world.load((k) => { $('#loadBar').style.transform = `scaleX(${k})`; }), Promise.race([document.fonts.load('60px "Card Brush"', '圣诞邮局').catch(() => {}), wait(2500)])]);
  body.remove('loading'); world.go('home'); await wait(1500);
  name = net.kept.get('name', ''); if (name) { bar.hidden = false; toast(`${name}，你回来啦`); } else ask.hidden = false;
} catch (e) { console.error(e); $('#loadText').textContent = '这个浏览器打不开雪坡，换一个浏览器再试试'; $('#load i').hidden = true; }
