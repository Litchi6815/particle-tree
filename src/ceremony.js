// 节日“拆礼物”仪式：树下一封写着对方名字的信，对方亲手拆开后——
// 画面暗下来 → 树从下到上一盏盏亮起 → 两个人的合照一张张从树里飞出来 → 一封信一个字一个字写出来 → 署名 →
// 光点拼出“名字，节日快乐”，放烟花。全程配八音盒音乐，随时可以跳过。
// 这里只管网页上的这些层和先后顺序；树变暗变亮、粒子字、烟花由 main.js 通过 hooks 提供。

const sleep = (ms, sig) => new Promise((res, rej) => {
  const t = setTimeout(res, ms);
  sig?.addEventListener('abort', () => { clearTimeout(t); rej(new DOMException('skip', 'AbortError')); }, { once: true });
});
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// 等下一次轻触（或者到时间自己继续）
const tapOrWait = (node, ms, sig) => new Promise((res, rej) => {
  const done = () => { clearTimeout(t); node.removeEventListener('click', done); res(); };
  const t = setTimeout(done, ms);
  node.addEventListener('click', done);
  sig?.addEventListener('abort', () => { clearTimeout(t); node.removeEventListener('click', done); rej(new DOMException('skip', 'AbortError')); }, { once: true });
});

// ---------- 八音盒 ----------
// 《平安夜》（1818 年，公有领域）。拍子：3/4，数字是几拍
const SILENT_NIGHT = [
  ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3], ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
  ['D5', 2], ['D5', 1], ['B4', 3], ['C5', 2], ['C5', 1], ['G4', 3],
  ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1], ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
  ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1], ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
  ['D5', 2], ['D5', 1], ['F5', 1.5], ['D5', 0.5], ['B4', 1], ['C5', 3], ['E5', 3],
  ['C5', 1], ['G4', 1], ['E4', 1], ['G4', 1.5], ['F4', 0.5], ['D4', 1], ['C4', 6],
];
// 每小节（3 拍）的低音
const SILENT_BASS = ['C3', 'C3', 'C3', 'C3', 'G2', 'G2', 'C3', 'C3', 'F2', 'F2', 'C3', 'C3', 'F2', 'F2', 'C3', 'C3', 'G2', 'G2', 'C3', 'C3', 'C3', 'G2', 'C3', 'C3'];
// 其它节日：五声音阶的摇篮曲式琶音（自己编的，不是哪首现成的曲子）
const LULLABY = (() => {
  const seq = [], chords = [['C4', 'E4', 'G4', 'C5', 'E5'], ['A3', 'C4', 'E4', 'A4', 'C5'], ['F3', 'A3', 'C4', 'F4', 'A4'], ['G3', 'D4', 'G4', 'B4', 'D5']];
  const tops = [['G5', 'E5'], ['E5', 'C5'], ['C5', 'A4'], ['D5', 'G4']];
  for (let r = 0; r < 2; r++) chords.forEach((c, i) => {
    for (const n of [c[1], c[2], c[3], c[2]]) seq.push([n, 0.5]);
    seq.push([tops[i][0], 1]); seq.push([tops[i][1], 1]);
  });
  return seq;
})();
const FREQ = (n) => { const m = n.match(/^([A-G])(#?)(\d)$/); const k = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] ? 1 : 0); return 440 * 2 ** ((k - 9) / 12 + (Number(m[3]) - 4)); };

export class MusicBox {
  constructor() { this.ac = null; this.out = null; this.timer = 0; this.muted = false; }
  start(kind) {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    this.ac ??= new A();
    if (this.ac.state === 'suspended') this.ac.resume();
    this.stop(0);
    const ac = this.ac, out = ac.createGain();
    out.gain.value = this.muted ? 0 : 0.0001; out.gain.exponentialRampToValueAtTime(this.muted ? 0.0001 : 0.55, ac.currentTime + 2);
    // 一点点回声，让声音像在屋子里
    const dl = ac.createDelay(1); dl.delayTime.value = 0.23; const fb = ac.createGain(); fb.gain.value = 0.28; const wet = ac.createGain(); wet.gain.value = 0.35;
    out.connect(ac.destination); out.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(ac.destination);
    this.out = out;
    const xmas = kind === 'shengdan', mel = xmas ? SILENT_NIGHT : LULLABY, beat = xmas ? 0.5 : 0.42;
    let t = ac.currentTime + 0.3, bar = 0, beatInBar = 0;
    const playOnce = () => {
      for (const [n, len] of mel) {
        this.bell(FREQ(n) * 2, t, Math.max(1.4, len * beat * 2.2), 0.13);
        if (xmas && beatInBar === 0) { const b = SILENT_BASS[bar % SILENT_BASS.length]; this.bell(FREQ(b) * 2, t, beat * 3.2, 0.06, true); }
        beatInBar += len; while (beatInBar >= 3) { beatInBar -= 3; bar++; }
        t += len * beat;
      }
      t += beat * 2;
    };
    playOnce();
    // 快放完了再续一遍
    const loop = () => { if (!this.out) return; if (t - ac.currentTime < 6) { bar = 0; beatInBar = 0; playOnce(); } this.timer = setTimeout(loop, 1500); };
    this.timer = setTimeout(loop, 1500);
  }
  bell(f, t0, dur, vol, soft) {
    const ac = this.ac, g = ac.createGain();
    g.connect(this.out);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.006); g.gain.exponentialRampToValueAtTime(0.0005, t0 + dur);
    for (const [m, v] of soft ? [[1, 1], [2, 0.15]] : [[1, 1], [2.76, 0.22], [5.4, 0.07], [8.9, 0.02]]) {
      const o = ac.createOscillator(), og = ac.createGain();
      o.frequency.value = f * m; og.gain.value = v; o.connect(og); og.connect(g); o.start(t0); o.stop(t0 + dur + 0.05);
    }
  }
  setMuted(m) {
    this.muted = m;
    if (this.out) this.out.gain.setTargetAtTime(m ? 0.0001 : 0.55, this.ac.currentTime, 0.2);
  }
  stop(fade = 2.5) {
    clearTimeout(this.timer);
    const out = this.out; this.out = null;
    if (!out) return;
    const now = this.ac.currentTime;
    out.gain.cancelScheduledValues(now); out.gain.setValueAtTime(Math.max(out.gain.value, 0.0001), now);
    out.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.05, fade));
    setTimeout(() => out.disconnect(), (fade + 0.5) * 1000);
  }
  chime() {   // 树顶星星亮起时的一声
    if (!this.ac || !this.out) return;
    const t = this.ac.currentTime + 0.02;
    [2093, 2637, 3136].forEach((f, i) => this.bell(f, t + i * 0.09, 2.2, 0.06));
  }
}

// ---------- 信用的字体：霞鹜文楷（OFL），按字切成小文件，只在拆礼物时加载用到的字 ----------
export const LETTER_FONT = '"LXGW WenKai","Kaiti SC","STKaiti","KaiTi","Noto Serif SC","Songti SC",serif';
let fontLink = null;
export function loadLetterFont(text = '') {
  if (!fontLink) {
    fontLink = document.createElement('link'); fontLink.rel = 'stylesheet'; fontLink.href = 'vendor/fonts/wenkai/wenkai.css';
    document.head.append(fontLink);
  }
  const css = new Promise((r) => { if (fontLink.sheet) r(); else { fontLink.addEventListener('load', r, { once: true }); fontLink.addEventListener('error', r, { once: true }); } });
  return Promise.race([
    css.then(() => document.fonts?.load(`400 20px "LXGW WenKai"`, text || '你')).catch(() => {}),
    new Promise((r) => setTimeout(r, 4000)),
  ]);
}

const CN_NUM = '〇一二三四五六七八九';
const cnYear = (y) => String(y).split('').map((d) => CN_NUM[d]).join('');
// 信纸角落的小插画（线稿，写完信后一笔笔画出来）
const DOODLES = {
  shengdan: '<path d="M30 70 C 40 50, 60 40, 78 38"/><path d="M46 56 c -14 -2 -22 -12 -20 -22 c 6 4 10 2 12 -3 c 4 6 9 6 12 1 c 2 9 -1 18 -4 24z"/><path d="M62 46 c 4 -13 15 -20 25 -17 c -5 5 -3 9 2 12 c -6 4 -6 9 -1 12 c -9 3 -19 0 -26 -7z"/><circle cx="74" cy="50" r="4.5" class="dot"/><circle cx="82" cy="55" r="4" class="dot"/><circle cx="72" cy="59" r="3.6" class="dot"/>',
  chunjie: '<path d="M20 78 C 40 60, 52 44, 70 30 M50 52 C 58 56, 66 56, 74 52"/><g class="dot"><circle cx="70" cy="30" r="5"/><circle cx="62" cy="24" r="4.5"/><circle cx="78" cy="24" r="4.5"/><circle cx="66" cy="36" r="4.5"/><circle cx="76" cy="36" r="4.5"/></g><circle cx="80" cy="52" r="3.4" class="dot"/>',
  zhongqiu: '<path d="M70 18 a 22 22 0 1 0 22 30 a 18 18 0 1 1 -22 -30z"/><path d="M18 70 q 10 -10 22 -4 q 8 -10 20 -2 q 12 -2 14 8 z"/>',
  default: '<path d="M60 64 C 40 50, 34 34, 46 28 C 54 24, 60 30, 60 36 C 60 30, 66 24, 74 28 C 86 34, 80 50, 60 64z"/><path d="M96 26 l 3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" class="dot"/><path d="M22 34 l 2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" class="dot"/>',
};
// 毛边：信纸四边轻轻抖一下，像手撕的纸
function deckle(el) {
  const w = el.offsetWidth, h = el.offsetHeight, pts = [], j = () => (Math.random() * 1.8).toFixed(1);
  for (let x = 0; x <= w; x += 9) pts.push(`${x}px ${j()}px`);
  for (let y = 0; y <= h; y += 9) pts.push(`calc(100% - ${j()}px) ${y}px`);
  for (let x = w; x >= 0; x -= 9) pts.push(`${x}px calc(100% - ${j()}px)`);
  for (let y = h; y >= 0; y -= 9) pts.push(`${j()}px ${y}px`);
  el.style.clipPath = `polygon(${pts.join(',')})`;
}

// ---------- 仪式 ----------
export class Ceremony {
  constructor() {
    this.music = new MusicBox();
    this.root = el('div', 'cer'); this.root.id = 'ceremony'; this.root.hidden = true;
    this.root.innerHTML = `
      <div class="cer-bar top"></div><div class="cer-bar bottom"></div>
      <button type="button" class="cer-env" aria-label="拆开这封信">
        <span class="env-glow"></span>
        <span class="env-paper"><span class="env-peek"></span></span>
        <span class="env-body"><span class="env-to"></span><span class="env-from"></span></span>
        <span class="env-flap"></span>
        <span class="env-seal"><b></b></span>
      </button>
      <p class="cer-hint">轻触，拆开这封信</p>
      <div class="cer-reel"></div>
      <div class="cer-letter"><div class="paper">
        <i class="sheet"></i>
        <i class="crease c1"></i><i class="crease c2"></i>
        <i class="tape tl"></i><i class="tape tr"></i>
        <div class="stamp"><div class="stamp-pic"></div><span class="stamp-t"></span></div>
        <div class="postmark"><svg viewBox="0 0 120 60" aria-hidden="true"><path d="M2 14 q 9 -6 18 0 t 18 0 t 18 0 t 18 0 M2 26 q 9 -6 18 0 t 18 0 t 18 0 t 18 0 M2 38 q 9 -6 18 0 t 18 0 t 18 0 t 18 0"/></svg><div class="pm-ring"><span class="pm-d"></span><span class="pm-n"></span></div></div>
        <p class="l-to"></p><div class="l-body"></div>
        <div class="l-end"><p class="l-sign"></p><p class="l-date"></p></div>
        <svg class="doodle" viewBox="0 0 140 90" aria-hidden="true"></svg>
      </div><p class="cer-next">轻触继续</p></div>
      <div class="cer-tools"><button type="button" class="cer-mute" aria-label="关掉音乐">♪</button><button type="button" class="cer-skip">跳过</button></div>`;
    document.body.append(this.root);
    const q = (s) => this.root.querySelector(s);
    this.env = q('.cer-env'); this.hint = q('.cer-hint'); this.reel = q('.cer-reel'); this.letter = q('.cer-letter');
    q('.cer-skip').addEventListener('click', () => this.abort?.abort());
    q('.cer-mute').addEventListener('click', (e) => { const m = !this.music.muted; this.music.setMuted(m); e.currentTarget.classList.toggle('off', m); e.currentTarget.setAttribute('aria-label', m ? '打开音乐' : '关掉音乐'); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.running) this.abort?.abort(); });
    this.running = false;
  }

  // 树下浮着一封信。data：{ to, from }；theme 用来定火漆颜色和印章上的字
  showEnvelope(data, theme, onOpen) {
    if (this.running) return;
    this.data = data;
    this.root.hidden = false; this.root.className = 'cer waiting';
    this.root.querySelector('.env-to').innerHTML = `给 <b>${esc(data.to || '你')}</b>`;
    this.root.querySelector('.env-from').textContent = data.from ? `—— ${data.from}` : '';
    this.root.querySelector('.env-seal b').textContent = SEAL[theme.id] || '♥';
    this.root.style.setProperty('--seal', theme.lights?.[0] || '#b3262e');
    this.env.onclick = () => onOpen();
    loadLetterFont((data.to || '') + (data.from || '') + (data.letter || ''));   // 提前把信要用的字下载好
  }
  hideEnvelope() { if (!this.running) { this.root.hidden = true; this.root.className = 'cer'; } }
  get waiting() { return !this.root.hidden && this.root.classList.contains('waiting'); }

  // hooks：{ dim(v, ms), reveal(ms), restoreTree(), treePoint() -> {x,y}, particles(l1,l2) -> Promise, fireworks(), end() }
  async run(data, theme, photos, hooks) {
    if (this.running) return;
    this.running = true;
    const ab = this.abort = new AbortController(), sig = ab.signal, R = this.root;
    R.hidden = false;
    document.body.classList.add('ceremony');
    this.music.start(theme.id);
    try {
      // 1 拆信：封口打开，信纸露出一角，整封信淡出
      R.className = 'cer opening';
      await sleep(1500, sig);
      R.className = 'cer dark';
      hooks.dim(0.84, 1800);
      await sleep(1600, sig);
      // 2 树从下到上一盏盏亮起，最后星星一闪
      await hooks.reveal(4200, sig);
      this.music.chime();
      await sleep(1200, sig);
      // 3 回忆放映
      if (photos.length) {
        R.className = 'cer dark reel-on';
        for (let i = 0; i < photos.length; i++) await this.showPhoto(photos[i], i, photos.length, hooks.treePoint(), sig);
        await sleep(400, sig);
      }
      // 4 信
      if (data.letter || data.to) {
        R.className = 'cer dark letter-on';
        await this.writeLetter(data, theme, sig, photos[0]?.url || '');
        R.className = 'cer dark letter-on letter-done';
        await tapOrWait(this.letter, 9000, sig);
        R.className = 'cer dark letter-away';
        await sleep(1100, sig);
      }
      // 5 收尾：光点拼出祝福，烟花
      R.className = 'cer dark finale';
      hooks.dim(0.7, 1500);
      hooks.fireworks();
      await hooks.particles(sig);
    } catch (e) {
      if (e.name !== 'AbortError') console.error(e);
    } finally {
      this.music.stop();
      hooks.end();
      document.body.classList.remove('ceremony');
      R.className = 'cer'; R.hidden = true;
      this.reel.innerHTML = '';
      this.running = false;
    }
  }

  // 一张照片：从树里飞出来，停在中间慢慢推近，下面写着说明和日期，再飞回树里
  async showPhoto(p, i, n, from, sig) {
    const card = el('figure', 'cer-photo');
    const tilt = (i % 2 ? 1 : -1) * (1.5 + (i * 37 % 20) / 10);
    card.style.setProperty('--fx', `${from.x - innerWidth / 2}px`); card.style.setProperty('--fy', `${from.y - innerHeight / 2}px`);
    card.style.setProperty('--tilt', `${tilt}deg`);
    card.innerHTML = `<div class="ph"><img alt="" src="${esc(p.url)}"></div><figcaption><span class="cap"></span><span class="dt">${esc(p.date || '')}</span></figcaption><span class="cnt">${i + 1} / ${n}</span>`;
    const img = card.querySelector('img');
    await Promise.race([new Promise((r) => { img.onload = img.onerror = r; }), sleep(2500)]);
    this.reel.append(card);
    requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('in')));
    await sleep(900, sig);
    await this.type(card.querySelector('.cap'), p.caption || '', 70, sig);
    await sleep(Math.max(1600, 3800 - (p.caption || '').length * 70), sig);
    card.classList.add('out');
    await sleep(1000, sig);
    card.remove();
  }

  async writeLetter(data, theme, sig, stampUrl = '') {
    const L = this.letter, paper = L.querySelector('.paper');
    paper.dataset.theme = theme.id;
    paper.style.setProperty('--tape', theme.lights?.[0] || '#c94b4b');
    paper.style.setProperty('--tape2', theme.lights?.[1] || '#f3e3c3');
    L.querySelector('.l-to').textContent = data.to ? `亲爱的${data.to}：` : '';
    const body = L.querySelector('.l-body'); body.innerHTML = '';
    L.querySelector('.l-sign').textContent = data.from ? `${data.from}` : '';
    const d = new Date();
    L.querySelector('.l-date').textContent = `${cnYear(d.getFullYear())}年 · ${theme.name || ''}`;
    L.querySelector('.pm-d').textContent = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
    L.querySelector('.pm-n').textContent = theme.name || '';
    L.querySelector('.stamp-t').textContent = `${theme.name || ''} · ${d.getFullYear()}`;
    const pic = L.querySelector('.stamp-pic');
    pic.style.backgroundImage = stampUrl ? `url("${stampUrl}")` : '';
    pic.classList.toggle('emblem', !stampUrl);
    const doodle = L.querySelector('.doodle');
    doodle.innerHTML = DOODLES[theme.id] || DOODLES.default;
    for (const p of doodle.querySelectorAll('path,circle')) { const len = Math.ceil(p.getTotalLength?.() || 60); p.style.setProperty('--len', len); }
    for (const c of paper.querySelectorAll('.shown,.stamped,.drawn')) c.classList.remove('shown', 'stamped', 'drawn');
    await loadLetterFont((data.to || '') + (data.from || '') + (data.letter || '') + theme.title + '亲爱的年');
    requestAnimationFrame(() => deckle(paper.querySelector('.sheet')));
    await sleep(1100, sig);
    L.querySelector('.postmark').classList.add('stamped');
    await sleep(500, sig);
    L.querySelector('.l-to').classList.add('shown');
    await sleep(700, sig);
    const text = (data.letter || `${theme.title}。`).trim();
    for (const para of text.split(/\n+/)) {
      const p = el('p'); body.append(p);
      await this.type(p, para, 95, sig, () => { body.scrollTop = body.scrollHeight; });
      await sleep(450, sig);
    }
    await sleep(500, sig);
    L.querySelector('.l-sign').classList.add('shown');
    await sleep(900, sig);
    L.querySelector('.l-date').classList.add('shown');
    doodle.classList.add('drawn');
    await sleep(1600, sig);
  }

  // 一个字一个字写出来；标点后停顿久一点
  async type(node, text, ms, sig, onChar) {
    for (const ch of text) {
      const s = el('span', 'ch'); s.textContent = ch; node.append(s);
      onChar?.();
      await sleep(/[，。！？、；：,.!?…]/.test(ch) ? ms * 4.5 : ms, sig);
    }
  }
}

// 火漆印章上的字
const SEAL = { shengdan: '★', chunjie: '福', yuandan: '新', yuanxiao: '圆', zhongqiu: '月', qixi: '♥', duanwu: '安', guoqing: '庆', chongyang: '寿', dongzhi: '暖' };
