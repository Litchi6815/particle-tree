// 圣诞邮局：输入名字收信、写一张挂到树上、摘一张陌生人的。
// 别人写的字一律用 textContent 或 fillText 放到页面上，从不当成网页代码。
import { COVERS, WISHES, LINES, MAX, art, clean, plain } from './words.js';
import { Shot } from './shot.js';
import { World, sfx } from './world3d.js';
import { snapshot } from './snapshot.js';
import * as net from './net.js';

const $ = (s) => document.querySelector(s), wait = (ms) => new Promise((r) => setTimeout(r, calm ? Math.min(ms, 60) : ms));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, body = document.body.classList;
const env = $('#env'), card = $('#card'), shade = $('#shade'), acts = $('#acts'), tip = $('#tip'), ask = $('#ask'), bar = $('#bar'), form = $('#write'), mail = $('#mail'), lock = $('#lock'), sent = $('#sent'), guide = $('#guide');
const admin = /^#guan=(\w+)$/.exec(location.hash)?.[1], linked = /^#xin=([\w-]{4,40})$/.exec(location.hash)?.[1];      // #guan= 是管理链接，打开任何一张卡都多一个“拿掉”；#xin= 是别人发来的专属信链接
let waiting = [], busy = false, name = '', wish = null, cards = [], now = null;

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
  now = c; const k = art(c), q = (s) => card.querySelector(s); fold();
  q('.front').style.backgroundImage = `url("${k.big}")`; q('.inner').style.setProperty('--inkc', k.ink); q('.inner').style.setProperty('--pic', `url("${k.back}")`); ready(k.back);
  q('.who').textContent = c.to || ''; q('.who').hidden = !c.to; q('h2').textContent = c.hello; q('.text').textContent = c.text; q('.text').classList.remove('ink'); q('.sign').textContent = c.from; q('.mark b').textContent = day(c.at);
  const n = [...c.text].length + (c.text.match(/\n/g) || []).length * 8; q('.page').style.setProperty('--k', n > 80 ? 0.050 : n > 40 ? 0.056 : 0.064);
}
// 信纸按字数长高，写得再长也只占一屏，多出来的往下滑
function sizeUp() {
  const p = card.querySelector('.page'), x = card.querySelector('.text'), w = card.offsetWidth, cs = getComputedStyle(p), ih = parseFloat(getComputedStyle(card).getPropertyValue('--iw')) * w, room = parseFloat(getComputedStyle(card).getPropertyValue('--room')) || 192;
  const need = x.scrollHeight + p.querySelector('h2').offsetHeight + p.querySelector('footer').offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + w * 0.09;
  // 一屏放得下就居中；放不下就顶头放，整张往上滑
  const ph = Math.round(Math.max(w * 0.74, need)), all = ih + ph, tall = all > innerHeight - room, top = 16, from = card.offsetTop + card.offsetHeight / 2 - all / 2, lift = tall ? Math.max(0, top - from) : 0;
  card.style.setProperty('--ph', ph + 'px'); card.style.setProperty('--lift', lift + 'px'); body.toggle('tall', tall); $('#tail').style.height = tall ? from + lift + all + room - 40 + 'px' : 0;
}
addEventListener('resize', () => { if (card.classList.contains('open')) sizeUp(); });
function fold() { card.classList.remove('open'); $('#read').scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); card.style.setProperty('--lift', '0px'); body.remove('tall'); }
// 翻开：字像墨迹一样一个个洇出来（思路来自 React Bits 的 Blur Text，自己写的）
function unfold() {
  const x = card.querySelector('.text'), t = x.textContent; $('#read').scrollTop = 0; sizeUp(); card.classList.add('open'); if (calm) return;
  const l = [...t], step = Math.min(26, 2600 / l.length); x.replaceChildren(...l.map((ch, i) => { const s = document.createElement('span'); s.textContent = ch; s.style.animationDelay = 700 + i * step + 'ms'; return s; })); x.classList.add('ink');
  setTimeout(() => { if (x.classList.contains('ink') && now?.text === t) { x.classList.remove('ink'); x.textContent = t; } }, 1700 + l.length * step);
}
// 贺卡跟着鼠标微微侧身，烫金的反光也跟着走（思路来自 Aceternity 的 3D Card）
if (!calm && matchMedia('(hover: hover)').matches) addEventListener('pointermove', (e) => { if (card.hidden) return; const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5; card.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg'); card.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg'); card.style.setProperty('--gx', ((x + 0.5) * 100).toFixed(1) + '%'); }, { passive: true });
const ready = (src) => { const i = new Image(); i.src = src; return Promise.race([i.decode().catch(() => {}), wait(4000)]); };
const strange = (c) => ({ ...c, hello: '你好，陌生人：', from: c.from || '一位没有署名的陌生人' });

// ---------- 收信 ----------
function wishFor(n) { let h = 7; for (const ch of n.toLowerCase()) h = (h * 31 + ch.codePointAt(0)) >>> 0; h ^= h >>> 13; const [cover, text] = WISHES[(h >>> 0) % WISHES.length]; return { cover, text, to: n, hello: `给${n}：`, from: '圣诞邮局', at: Date.now(), wish: true }; }
async function deliver() { if (busy) return; wish = wishFor(name); await receive(wish, name + ' 收'); wishActs(); busy = false; }
async function receive(c, label) {      // 信从邮筒里飞出来，拆开，贺卡展开
  busy = true; body.add('flying'); world.go('mailbox'); const pic = ready(art(c).big);
  await wait(1350); world.mailHop(); sfx.chime(); await wait(260);
  env.classList.remove('open', 'idle'); env.querySelector('.to').textContent = label; env.querySelector('.note').style.backgroundImage = `url("${art(c).small}")`; env.hidden = false; free(env);
  dim(true); body.add('reading'); await move(env, at(env, world.mailSpot(), -14), 'none', 1150).finished; free(env);
  env.classList.add('idle'); tip.textContent = '点一下，拆开它'; tip.hidden = false; env.focus({ preventScroll: true }); await pic;
  await new Promise((r) => { env.onclick = r; }); env.onclick = null; tip.hidden = true; env.classList.remove('idle'); env.classList.add('open'); sfx.musicBox();
  await wait(1150); fill(c); card.hidden = false; free(card);
  const e = env.getBoundingClientRect(), a = move(card, at(card, { x: e.left + e.width / 2, y: e.top + e.height * 0.12, w: e.width * 0.9 }), 'none', 800);
  env.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(40vh)' }], { duration: calm ? 1 : 700, easing: 'ease-in', fill: 'both' }).finished.then(() => { env.hidden = true; free(env); env.classList.remove('open'); });
  await a.finished; free(card); await wait(350); unfold(); await wait(1200); world.go('home', true);
}
function wishActs() { buttons([['存成图片', save], ['看看别的信', shut, true]], [['写一封给别人', () => shut(true).then(() => openWrite())], ['换个名字', () => shut(true).then(rename)]]); }
async function showWish() { closeAll(false); if (busy) return; if (!name) return rename(); busy = true; wish ||= wishFor(name); fill(wish); await ready(art(wish).big); card.hidden = false; free(card); body.add('reading'); dim(true); sfx.chime(); const l = $('#bMine').getBoundingClientRect(); await move(card, at(card, { x: l.left + l.width / 2, y: l.top + 30, w: 50 }), 'none', 700).finished; free(card); unfold(); await wait(1000); wishActs(); busy = false; }
// 合上，收走；陌生人的卡会飞回树上
async function shut(only) {      // only 为 true 时收完就停，后面还有别的事要做
  if (busy || card.hidden) return; busy = true; acts.hidden = true; fold(); await wait(850); dim(false);
  const c = now, hung = c.id && world.find(c.id), to = hung ? at(card, world.spot(c.id)) : (c.wish || c.priv) && !bar.hidden ? at(card, { x: innerWidth * 0.3, y: innerHeight - 60, w: 40 }) : 'translateY(60vh) scale(.5)';
  await move(card, { transform: 'none', opacity: 1 }, { transform: to, opacity: hung ? 1 : 0 }, 700, 'cubic-bezier(.5,0,.6,1)').finished; card.hidden = true; free(card);
  if (hung) { world.hide(c.id, false); world.sparkle(c.id); } body.remove('reading', 'flying'); bar.hidden = false; world.go('home'); busy = false; $('#bHelp').hidden = false; if (only !== true && (c.wish || c.priv)) home();
}
function rename() { waiting = []; $('#dot').hidden = true; bar.hidden = true; ask.hidden = false; ask.classList.remove('away'); $('#name').value = ''; $('#name').focus(); }
ask.addEventListener('submit', async (e) => {
  e.preventDefault(); if (busy || !ask.checkValidity()) return; const n = clean($('#name').value, MAX.name); if (!n) { say(ask, '请先写下名字'); return $('#name').focus(); }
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
  if (busy) return; busy = true; body.add('reading'); fill(c.own ? { ...c, hello: '你好，陌生人：', from: c.from || '没有署名的你' } : strange(c)); await ready(art(c).big);
  const p = world.spot(c.id); world.sparkle(c.id); if (world.find(c.id)) world.hide(c.id); card.hidden = false; free(card); dim(true); sfx.tap(0.8, 'swing');
  await move(card, at(card, p, -8), 'none', 950).finished; free(card); await wait(500); unfold(); sfx.chime(); await wait(1150);
  if (!c.own) { net.seen.add(c.id); net.open(c.id); }
  const quiet = [['存成图片', save]]; if (!c.own && !c.id.startsWith('house')) quiet.push(['举报这张', () => { net.report(c.id); gone(c.id); toast('收到，不会再给你看这张了'); }]);
  if (admin && !c.id.startsWith('house')) quiet.push(['拿掉这张', async () => { try { await net.remove(c.id, admin); gone(c.id); toast('已经拿掉，谁都看不到了'); } catch (e) { toast(e.message); } }]);
  buttons(c.own ? [['挂回树上', shut, true]] : [['挂回树上', shut], ['再摘一张', () => shut(true).then(pick), true]], quiet); busy = false;
}
async function gone(id) { const c = world.find(id); await shut(); if (c) { world.hide(id); world.cards = world.cards.filter((x) => x !== c); } }

// ---------- 写一张 ----------
let chosen = COVERS[0].id; const shot = new Shot($('#look'), () => say(form));
const covers = COVERS.map((c) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', c.name); b.title = c.name; b.style.backgroundImage = `url(img/cover-${c.id}-s.webp)`; b.onclick = () => { choose(c.id); sfx.tap(0.7, 'swing'); }; return b; });
$('#covers').append(...covers); $('#many').textContent = `共 ${COVERS.length} 款，左右滑动`;
$('#covers').addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = (COVERS.findIndex((c) => c.id === chosen) + d + COVERS.length) % COVERS.length; choose(COVERS[i].id); covers[i].focus(); });
function choose(id) {
  chosen = id; const own = id === 'photo'; COVERS.forEach((c, i) => { covers[i].setAttribute('aria-checked', c.id === id); covers[i].tabIndex = c.id === id || (own && !i) ? 0 : -1; if (c.id === id && covers[i].parentNode.clientWidth) { const p = covers[i].parentNode; p.scrollTo({ left: covers[i].offsetLeft - p.offsetLeft - (p.clientWidth - covers[i].offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); } });
  if (own) shot.show(); else { shot.hide(); $('#look').style.backgroundImage = `url(img/cover-${id}.webp)`; } $('#lookName').textContent = own ? '自己的照片' : COVERS.find((c) => c.id === id).name; $('#mineT').textContent = own ? '换一张照片' : '用自己的照片'; $('#lookTip').textContent = own ? (shot.loose ? '拖动照片，可以调整露出的部分。' : '') + (who === 'one' ? '只有收信人能看到。' : '挂到树上后，谁都能看到这张照片。') : '也可以从相册里挑一张做封面。'; draft();
}
$('#mine').onclick = () => $('#file').click();
$('#file').onchange = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; $('#mineT').textContent = '正在放照片'; try { await shot.open(f); choose('photo'); sfx.tap(0.7, 'swing'); } catch { choose(chosen); toast('这张照片打不开，换一张试试'); } };
const text = $('#text'), from = $('#from'), to = $('#to'), code = $('#code'), hint = $('#hint'), len = (s) => [...s.trim()].length; let who = 'all';
const draft = () => net.kept.set('draft', { t: text.value, f: from.value, c: chosen, w: who, o: to.value });
// 信纸跟着写的字变长，不在框里另外滚
const spread = () => { const y = $('#roll').scrollTop; text.style.height = 'auto'; text.style.height = text.scrollHeight + 'px'; $('#roll').scrollTop = y; };
function count() { spread(); const n = len(text.value), o = $('#count'); o.textContent = `${n}/${MAX.text}`; o.classList.toggle('over', n > MAX.text); }
text.addEventListener('input', () => { count(); draft(); say(form); }); for (const i of [from, to, code, hint]) i.addEventListener('input', () => { draft(); say(form); greet(); grow(); });
const grow = () => { hint.style.height = 'auto'; hint.style.height = hint.scrollHeight + 'px'; }; hint.addEventListener('keydown', (e) => { if (e.key === 'Enter') e.preventDefault(); });
const greet = () => { $('#hello').textContent = who === 'one' ? `${clean(to.value, MAX.name) || 'ta 的名字'}：` : '你好，陌生人：'; };
function aim(w) {
  who = w; form.querySelector('.tabs').dataset.on = w; form.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-checked', b.dataset.to === w)); form.querySelector('.only').hidden = w !== 'one'; grow();
  form.querySelector('.rule').textContent = w === 'one' ? '不会挂到树上。ta来邮局写下这个名字，对上暗号才拆得开。' : '会挂到树上，来这里的人都有机会摘下来看。'; form.querySelector('[type=submit]').textContent = w === 'one' ? '封好，交给邮局' : '挂到树上'; greet(); say(form); if (chosen === 'photo') choose('photo');
}
form.querySelectorAll('.tabs button').forEach((b) => { b.onclick = () => { aim(b.dataset.to); draft(); sfx.tap(0.9); }; });
let line = Math.floor(Math.random() * LINES.length), lent = '';
$('#lend').onclick = () => { const l = LINES[line++ % LINES.length]; text.value = lent && text.value.endsWith(lent) ? text.value.slice(0, -lent.length) + l : text.value + l; lent = l; count(); draft(); text.focus(); };
async function openWrite(w) {
  if (busy || !form.hidden) return; const d = net.kept.get('draft', null); text.value = d?.t || ''; from.value = d?.f ?? name; to.value = d?.o || ''; code.value = hint.value = ''; shot.clear(); choose(d?.c && COVERS.some((c) => c.id === d.c) ? d.c : COVERS[Math.floor(Math.random() * COVERS.length)].id); count(); aim(w || d?.w || 'all');
  open(form, $('#bWrite')); choose(chosen); grow(); if (matchMedia('(pointer: fine)').matches) text.focus({ preventScroll: true });
  const n = await net.count(); if (n?.got && !form.hidden) toast(`你挂在树上的信，已经有 ${n.got} 个人看过了`);
}
form.addEventListener('submit', async (e) => {
  e.preventDefault(); if (busy) return; const n = len(text.value), b = form.querySelector('[type=submit]'), one = who === 'one', no = (el, t) => { say(form, t); el.focus(); };
  if (one && !plain(to.value)) return no(to, '写下收信人的名字'); if (one && plain(code.value).length < 2) return no(code, '定一个暗号，至少两个字');
  if (n < 2) return no(text, '信里还没有内容，写几句再寄'); if (n > MAX.text) return no(text, `写长了，要留在 ${MAX.text} 个字以内`);
  busy = true; b.disabled = true; const was = b.textContent; b.textContent = '正在封信'; let c; const d = { cover: chosen, text: text.value, from: from.value };
  try { if (chosen === 'photo') d.photo = await shot.jpeg(); c = one ? await net.seal({ ...d, to: to.value, code: code.value, hint: hint.value }) : await net.write(d); } catch (err) { say(form, err.message); busy = false; return; } finally { b.disabled = false; b.textContent = was; }
  if (one) net.sealed.add({ id: c.id, to: c.to, at: c.at }); else net.mine.add(c);
  net.kept.set('draft', { t: '', f: from.value, c: chosen, w: who }); lent = ''; document.activeElement?.blur();
  form.hidden = true; body.remove('writing'); body.add('flying'); world.go('mailbox'); env.className = ''; env.querySelector('.to').textContent = one ? `${c.to} 亲启` : '给一位陌生人'; env.hidden = false; free(env); dim(false);
  await move(env, 'translateY(18vh) scale(.6) rotate(6deg)', 'none', 600, 'cubic-bezier(.3,1.3,.4,1)').finished; await wait(900);
  await move(env, 'none', at(env, world.mailSpot(), 12), 750, 'cubic-bezier(.5,0,.7,1)').finished; env.hidden = true; free(env); sfx.tap(1.6); world.mailHop(); await wait(300); sfx.chime(); await wait(900);
  if (!one) { cards = [...cards, { ...c, own: true }]; world.setCards(mix(cards)); } world.go('home'); await wait(1200); if (!one) world.sparkle(c.id); body.remove('flying'); bar.hidden = false; busy = false;
  if (one) openSent(c); else toast(net.online() ? '寄出去了，挂在树上等人来摘' : '挂到树上了');
});

// ---------- 弹出来的几张纸：从按钮的位置长出来（思路来自 motion-primitives 的 Morphing Dialog） ----------
const dialogs = [form, mail, lock, sent, guide];
function open(el, src) {
  for (const d of dialogs) if (d !== el) d.hidden = true; $('#toast').hidden = true; body.add('writing'); dim(true); el.hidden = false; $('#roll').scrollTop = 0; spread(); if (calm) return;
  const r = src?.getBoundingClientRect(), b = el.getBoundingClientRect(), x = r?.width ? r.left + r.width / 2 - b.left - b.width / 2 : 0, y = r?.width ? r.top + r.height / 2 - b.top - b.height / 2 : 60;
  el.animate([{ opacity: 0, transform: `translate(${x * 0.6}px,${y * 0.6}px) scale(.35)` }, { opacity: 1, offset: 0.45 }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,1.15,.35,1)' });
}
function closeAll(light = true) { for (const d of dialogs) d.hidden = true; body.remove('writing'); if (light) { dim(false); setTimeout(check, 600); } if (light && bar.hidden && ask.hidden) { if (name) { bar.hidden = false; home(); } else ask.hidden = false; } }
for (const d of dialogs) { const x = d.querySelector('.x'); if (x) x.onclick = () => closeAll(); }

// ---------- 怎么玩 ----------
function openGuide() { if (busy) return; open(guide, $('#bHelp')); guide.querySelector('.big').focus({ preventScroll: true }); }
function leaveGuide() { net.kept.set('guide', 2); closeAll(); check(); }
guide.querySelector('.big').onclick = leaveGuide;
// 回到雪坡：第一次来先讲玩法，再看看有没有专属信
function home() { $('#bHelp').hidden = false; if (net.kept.get('guide', 0) < 2) openGuide(); else check(); }

// ---------- 我的信、专属信 ----------
async function check() { if (!name) return; try { waiting = await net.knock({ name }); } catch { return; } const n = waiting.filter((l) => !l.opened).length; $('#dot').hidden = !n; $('#dot').textContent = n || ''; if (n && idle()) toast(`有 ${n} 封写给你的专属信，点“我的信”去拆`, 4600); }
function row(pic, title, sub, act, f) { const d = document.createElement('div'), i = document.createElement('img'), t = document.createElement('div'), h = document.createElement('h3'), p = document.createElement('p'), b = document.createElement('button'); d.className = 'row'; i.src = pic; i.alt = ''; h.textContent = title; p.textContent = sub; t.append(h, p); b.type = 'button'; b.className = 'btn'; b.textContent = act; b.onclick = f; d.append(i, t, b); return d; }
async function openMail() {
  if (busy) return; if (!name) return rename(); const box = mail.querySelector('.rows'); $('#mailH').textContent = `${name}的信`;
  const draw = (done = []) => {
    const l = [row('img/letter.webp', '圣诞邮局写给你的', '一封圣诞祝福，随时能再看', '打开', showWish), ...waiting.map((x) => row('img/waxseal.webp', '写给你的专属信', (x.opened ? '拆过了。' : '') + (x.hint ? `提示：${x.hint}` : '要对暗号才能拆'), '拆开', () => openLock(x)))], me = net.sealed.list().slice().reverse();
    if (me.length) { const h = document.createElement('h4'); h.textContent = '我寄出的专属信'; l.push(h, ...me.map((x) => row('img/quill.webp', `写给${x.to}`, done.includes(x.id) ? 'ta已经拆开看了' : `${day(x.at)} 寄出，还没拆`, '复制链接', () => copy(x)))); }
    const b = document.createElement('button'); b.type = 'button'; b.className = 'swap'; b.textContent = '不是我，换个名字'; b.onclick = () => { closeAll(false); dim(false); rename(); }; box.replaceChildren(...l, b);
  };
  draw(); open(mail, $('#bMine')); await check(); const done = await net.opened(); if (!mail.hidden) draw(done);
}
let sealedNow = null;
function openLock(l) {
  sealedNow = l; $('#lockH').textContent = `给${l.to}的专属信`; lock.querySelector('.hint').textContent = l.hint ? `提示：${l.hint}` : '请输入写信人和你约定的暗号'; $('#key').value = ''; say(lock); open(lock, $('#bMine')); $('#key').focus({ preventScroll: true });
}
$('#key').addEventListener('input', () => say(lock));
lock.addEventListener('submit', async (e) => {
  e.preventDefault(); if (busy) return; const v = $('#key').value, b = lock.querySelector('[type=submit]'); if (plain(v).length < 2) { say(lock, '先写下暗号'); return $('#key').focus(); }
  busy = true; b.disabled = true; let c; try { c = await net.unseal(sealedNow.id, v); } catch (err) { say(lock, err.message); if (!calm) lock.animate([0, -9, 8, -6, 4, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 380 }); busy = false; $('#key').select(); return; } finally { b.disabled = false; }
  $('#key').blur(); if (!name) { name = clean(c.to, MAX.name); net.kept.set('name', name); } history.replaceState(null, '', location.pathname + location.search + (admin ? location.hash : '')); closeAll(false); dim(false); c = { ...c, priv: true, hello: `${c.to}：`, from: c.from || '没有署名' };
  await receive(c, `${c.to} 亲启`); const quiet = [['给ta回一封', () => shut(true).then(() => { net.kept.set('draft', { ...net.kept.get('draft', {}), w: 'one', o: c.from.length <= MAX.from ? c.from : '' }); openWrite('one'); })]];
  if (admin) quiet.push(['拿掉这封', async () => { try { await net.remove(c.id, admin); toast('已经拿掉，谁都拆不开了'); shut(); } catch (err) { toast(err.message); } }]);
  buttons([['存成图片', save], ['收好这封信', shut, true]], quiet); busy = false;
});
async function arrive(id) { let l = []; try { l = await net.knock({ id }); } catch (e) { toast(e.message); } if (l[0]) return openLock(l[0]); toast('这封信不在邮局了', 4200); if (name) { bar.hidden = false; home(); } else ask.hidden = false; }
const linkOf = (l) => location.href.split('#')[0].replace(/\?debug$/, '') + '#xin=' + l.id;
async function copy(l) {
  const t = `我在圣诞邮局给 ${l.to} 留了一封信，对上暗号才能拆：${linkOf(l)}`; let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch { /* 没有 https 时用老办法 */ }
  if (!ok) { const x = document.createElement('textarea'); x.value = t; x.style.cssText = 'position:fixed;top:0;opacity:0'; x.readOnly = true; (dialogs.find((d) => !d.hidden) || document.body).append(x); x.select(); x.setSelectionRange(0, t.length); try { ok = document.execCommand('copy'); } catch { ok = false; } x.remove(); }
  toast(ok ? '复制好了，可以发给ta了' : '没复制成，让ta来邮局写下名字也能收到', 3600);
}
function openSent(l) { $('#sentH').textContent = `给${l.to}的信封好了`; sent.querySelector('.how').textContent = `把链接发给ta，或者让ta来邮局写下“${l.to}”，都能收到。请另外把暗号告诉ta。暗号忘了就打不开了，请记好。`; const b = sent.querySelector('.big'); b.onclick = () => copy(l); open(sent, $('#bWrite')); b.focus({ preventScroll: true }); }

// 底栏像 Dock 一样，鼠标靠近就抬起来一点（思路来自 React Bits 的 Dock）
if (!calm && matchMedia('(hover: hover)').matches) { const l = [...bar.querySelectorAll('button')]; bar.addEventListener('pointermove', (e) => { for (const b of l) { const r = b.getBoundingClientRect(), d = Math.abs(e.clientX - r.left - r.width / 2); b.style.setProperty('--up', Math.max(0, 1 - d / 150).toFixed(3)); } }); bar.addEventListener('pointerleave', () => l.forEach((b) => b.style.setProperty('--up', 0))); }

// ---------- 存图 ----------
let url = null;
async function save() {
  if (busy) return; busy = true; const box = $('#photo'); try {
    const blob = await snapshot({ ...now, ink: art(now).ink, src: art(now).big, pic: art(now).back, day: day(now.at) }); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(blob);
    box.querySelector('img').src = url; const touch = matchMedia('(pointer: coarse)').matches; box.querySelector('p').textContent = touch ? '长按图片，保存或发给朋友' : ''; const a = box.querySelector('a'); a.href = url; a.hidden = touch; box.hidden = false; box.querySelector('button').focus();
  } catch (e) { console.error(e); toast('图片没做出来，再试一次'); } busy = false;
}
$('#photo button').onclick = () => { $('#photo').hidden = true; };

// ---------- 开始 ----------
$('#bMine').onclick = openMail; $('#bPick').onclick = pick; $('#bWrite').onclick = () => openWrite(); $('#bHelp').onclick = openGuide;
const idle = () => !busy && !bar.hidden && !body.contains('reading') && !body.contains('writing');
addEventListener('hashchange', () => { if (/^#(xin|guan)=/.test(location.hash)) location.reload(); });
const back = () => { if (dialogs.some((d) => !d.hidden)) { if (guide.hidden) closeAll(); else leaveGuide(); } else if (!acts.hidden) shut(); };
shade.onclick = back;
addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!$('#photo').hidden) $('#photo').hidden = true; else back(); });

let world;
try {
  world = new World($('#stage'), { card: (c) => idle() && take(cards.find((x) => x.id === c.id) || c), mailbox: () => idle() && openWrite(), gift: () => { if (!idle()) return null; const l = cards.filter((c) => !c.own); return l.find(unread) || l[Math.floor(Math.random() * l.length)] || null; } });
  const L = $('#load'), line = $('#loadLine'), spark = $('#spark'), long = line.getTotalLength(), marks = [...L.querySelectorAll('[data-at]')], t0 = performance.now(), font = (f, s) => document.fonts.load(f, s).catch(() => {}); let shown = 0, real = 0;
  const words = Promise.all([font('60px "Card Brush"', '圣诞邮局'), font('40px "Card Script"', 'Merry Christmas'), font('20px "Card Hand"', '正在加载请稍等写下名字收一封圣诞贺卡')]); words.then(() => L.classList.add('fonts')); Promise.all([ready('img/light-window.webp'), ready('img/light-branch.webp')]).then(() => L.classList.add('lit'));
  // 金线追着真实进度走，不倒退也不跳
  const draw = () => { shown += Math.min(0.022, Math.max(0, (real - shown) * 0.14)); if (real === 1 && shown > 0.985) shown = 1; line.style.strokeDashoffset = 1 - shown; { const q = line.getPointAtLength(long * shown); spark.setAttribute('transform', `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`); L.style.setProperty('--p', shown.toFixed(3)); } for (const m of marks) m.classList.toggle('on', shown >= +m.dataset.at); if (shown < 1) requestAnimationFrame(draw); }; draw();
  const slow = setTimeout(() => { $('#loadText').textContent = '网络有点慢，还在加载'; }, 13000), most = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
  await most(hangUp(), 5000);
  await Promise.all([world.load((k) => { real = Math.max(real, k * 0.98); }), most(words, 9000), ...['paper', 'letter', 'quill', 'bauble', 'shelf', 'waxseal', 'foil-corner', 'emboss-flake'].map((n) => ready(`img/${n}.webp`)), wait(2600 - (performance.now() - t0))]);
  real = 1; clearTimeout(slow); while (shown < 1) await new Promise((r) => setTimeout(r, 40));
  if (calm) L.classList.add('look'); else {
    L.classList.add('done', 'glow'); await wait(620); L.classList.add('post'); await wait(1050); L.classList.add('look'); await wait(850);
    const s = L.querySelector('.stamp'); L.style.setProperty('--zoom', (Math.max(innerWidth / s.offsetWidth, (innerHeight * 1.08) / s.offsetHeight) * 1.12).toFixed(2)); L.classList.add('zoom'); world.go('home'); await wait(1500);
  }
  body.remove('loading'); world.go('home'); await wait(700);
  name = net.kept.get('name', ''); if (linked) await arrive(linked); else if (name) { bar.hidden = false; toast(`${name}，欢迎回来`); home(); } else ask.hidden = false;
} catch (e) { console.error(e); $('#load').classList.add('fonts'); $('#loadText').textContent = '这个浏览器打不开，换一个试试'; }
