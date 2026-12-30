// 回忆放映：把一组照片按时间放成一段小短片。
// 片头是年份和张数，跨年时插一张年份字幕，照片慢慢推近、交叠着换，说明一个字一个字浮现，配八音盒，最后“未完待续”。
// 点左边三分之一回到上一张，点右边三分之一跳到下一张，点中间暂停。
import { MusicBox } from './ceremony.js';
import { fmtDate } from './memories.js';
import { hazeOf } from './viewer.js';

const $ = (id) => document.getElementById(id);
const CN = '〇一二三四五六七八九';
const cnCount = (n) => (n < 10 ? (n === 2 ? '两' : CN[n]) : n < 20 ? '十' + (n % 10 ? CN[n % 10] : '') : n < 100 ? CN[Math.floor(n / 10)] + '十' + (n % 10 ? CN[n % 10] : '') : String(n));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 从很多照片里挑一组：那年今天和收藏的优先，其次是写过说明的，剩下的按时间均匀地补，最后按时间排好
export function pickForFilm(all, today = [], max = 16) {
  const byTime = [...all].sort((a, b) => a.taken - b.taken);
  if (byTime.length <= max) return byTime;
  const chosen = new Set(today.slice(0, 3));
  const take = (list, upTo) => {
    const rest = list.filter((x) => !chosen.has(x)), need = Math.min(rest.length, upTo - chosen.size);
    for (let i = 0; i < need; i++) chosen.add(rest[Math.floor((i + Math.random()) * rest.length / need)]);
  };
  take(byTime.filter((x) => x.fav), Math.round(max * 0.5));
  take(byTime.filter((x) => x.caption), Math.round(max * 0.8));
  take(byTime, max);
  return [...chosen].sort((a, b) => a.taken - b.taken);
}

export class Film {
  // urlOf(it)：大图或视频的地址；thumbOf(it)：缩略图地址（做模糊背景）
  constructor({ urlOf, thumbOf }) {
    this.urlOf = urlOf; this.thumbOf = thumbOf;
    this.music = new MusicBox();
    this.root = $('film');
    this.run = 0;                       // 每次开始、退出都加一，旧的那段流程看到号码变了就自己停下
    $('filmClose').addEventListener('click', () => this.close());
    $('filmBack').addEventListener('click', () => this.close());
    $('filmAgain').addEventListener('click', () => this.play(this.list, this.opts));
    $('filmMute').addEventListener('click', () => {
      const m = !this.music.muted;
      this.music.setMuted(m);
      $('filmMute').classList.toggle('off', m);
      $('filmMute').setAttribute('aria-label', m ? '打开音乐' : '关掉音乐');
      const v = this.root.querySelector('.shot.on video'); if (v) v.muted = true;
    });
    this.root.addEventListener('click', (e) => {
      if (e.target.closest('button') || !$('filmEnd').hidden) return;
      const x = e.clientX / innerWidth;
      if (x < 0.33) this.jump(-1); else if (x > 0.67) this.jump(1); else this.setPaused(!this.paused);
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden && !this.root.hidden && $('filmEnd').hidden) this.setPaused(true); });
  }
  get open() { return !this.root.hidden; }
  key(e) {
    if (e.key === 'Escape') this.close();
    else if (e.target.tagName === 'BUTTON' && (e.key === ' ' || e.key === 'Enter')) return;
    else if (e.key === 'ArrowLeft') this.jump(-1);
    else if (e.key === 'ArrowRight') this.jump(1);
    else if (e.key === ' ') { e.preventDefault(); this.setPaused(!this.paused); }
  }
  jump(d) { this.step = d; this.setPaused(false); }
  setPaused(p) {
    this.paused = p;
    this.root.classList.toggle('paused', p);
    for (const a of this.anims || []) p ? a.pause() : a.play();
    const v = this.root.querySelector('.shot.on video');
    if (v) p ? v.pause() : v.play().catch(() => {});
    if (this.music.ac) p ? this.music.ac.suspend() : this.music.ac.resume();
  }
  close() {
    if (this.root.hidden) return;
    this.run++;
    this.music.ac?.resume();
    this.music.stop(1.2);
    this.root.hidden = true;
    this.anims = [];
    $('filmShots').innerHTML = '';
    this.opts?.onClose?.();
  }
  // 等 ms 毫秒：暂停时不走，点了上一张/下一张就提前结束；p 给进度条用
  async wait(ms, id, onP) {
    let left = ms, t = performance.now();
    while (left > 0) {
      await new Promise((r) => setTimeout(r, 50));
      if (this.run !== id) throw STOP;
      const now = performance.now();
      if (!this.paused) left -= now - t;
      t = now;
      if (this.step) return;
      onP?.(1 - Math.max(0, left) / ms);
    }
  }
  async play(list, opts = {}) {
    if (!list.length) return;
    this.list = list; this.opts = opts;
    const id = ++this.run, bar = $('filmBar');
    this.paused = false; this.step = 0; this.anims = [];
    this.root.classList.remove('paused');
    this.root.hidden = false;
    $('filmEnd').hidden = true;
    $('filmShots').innerHTML = '';
    this.caption('');
    bar.innerHTML = list.map(() => '<i></i>').join('');
    this.music.start(opts.tune);         // 要在点按的这一下里启动，手机才允许出声
    const progress = (i, p) => [...bar.children].forEach((b, k) => b.style.setProperty('--p', k < i ? 1 : k === i ? p : 0));
    try {
      const years = list.map((x) => new Date(x.taken).getFullYear());
      const ready = list.map(() => null);
      const load = (i) => (i < list.length ? (ready[i] ??= this.make(list[i], i)) : null);
      load(0);
      if (opts.title) await this.card(opts.title, `${cnCount(list.length)}个瞬间`, true, 2600, id);
      let year = opts.title === String(years[0]) ? years[0] : null, i = 0;
      while (i < list.length) {
        this.step = 0;
        const shot = await load(i);
        if (this.run !== id) throw STOP;
        load(i + 1);
        this.show(shot);
        this.caption('');
        progress(i, 0);
        if (years[i] !== year && new Set(years).size > 1) { year = years[i]; await this.card(String(year), '', false, 1700, id); }
        const it = list[i];
        if (!this.step) this.caption(it.caption, fmtDate(it.taken).split(' · ')[0]);
        const hold = it.type === 'video' && it.dur ? Math.min(12, Math.max(4, it.dur)) * 1000 : 4600 + Math.min(40, (it.caption || '').length) * 90;
        if (!this.step) await this.wait(hold, id, (p) => progress(i, p));
        ready[i] = null;                  // 放过的不留着，照片多时省内存；往回翻时再做一张
        i = Math.max(0, i + (this.step || 1));
      }
      progress(list.length, 1);
      this.caption('');
      $('filmEnd').hidden = false;
      this.music.stop(6);
    } catch (e) { if (e !== STOP) { console.error(e); this.close(); } }
  }
  async card(big, small, first, ms, id) {
    const t = $('filmTitle');
    t.innerHTML = '';
    const b = document.createElement('b'), s = document.createElement('span');
    b.textContent = big; b.className = /[^\d\s–]/.test(big) ? 'zh' : ''; s.textContent = small;
    t.append(b, s);
    void t.offsetWidth;
    t.classList.add('on');
    try { await this.wait(ms, id); } finally { t.classList.remove('on'); }
    if (first) await this.wait(500, id);
  }
  async make(it, i) {
    const shot = document.createElement('div');
    shot.className = 'shot';
    shot.innerHTML = '<div class="bg"></div><div class="im"></div>';
    hazeOf(this.thumbOf(it)).then((h) => h && shot.firstChild.append(h.dark));
    let url = null;
    try { url = await this.urlOf(it); } catch { /* 取不到大图就用缩略图 */ }
    let m;
    if (it.type === 'video' && url) {
      m = document.createElement('video');
      m.muted = true; m.playsInline = true; m.loop = true; m.poster = this.thumbOf(it); m.src = url;
    } else {
      m = new Image(); m.alt = it.caption || '';
      m.src = url || this.thumbOf(it);
      await Promise.race([m.decode().catch(() => {}), new Promise((r) => setTimeout(r, 6000))]);
    }
    // 照片和屏幕形状差不多就铺满，差得多就完整显示，不裁掉人
    const a = (it.w || m.naturalWidth || 1) / (it.h || m.naturalHeight || 1), s = innerWidth / innerHeight, k = a / s;
    shot.classList.toggle('fill', k > 0.72 && k < 1.4);
    shot.lastChild.append(m);
    shot._m = m; shot._i = i;
    return shot;
  }
  show(shot) {
    const box = $('filmShots');
    for (const old of box.children) { if (old === shot) continue; old.classList.remove('on'); setTimeout(() => old.remove(), 1600); }
    box.append(shot);
    void shot.offsetWidth;
    shot.classList.add('on');
    shot._m.play?.().catch(() => {});
    if (reduce) return;
    const z = shot._i % 2, x = shot._i % 3 - 1;
    this.anims = [shot._m.animate([{ transform: `scale(${z ? 1.08 : 1})` }, { transform: `scale(${z ? 1 : 1.08}) translateX(${x * 0.8}%)` }], { duration: 12000, easing: 'ease-out', fill: 'forwards' })];
  }
  caption(text, date = '') {
    const [s, d] = $('filmCap').children;
    s.innerHTML = '';
    [...(text || '')].forEach((c, i) => { const e = document.createElement('i'); e.textContent = c; e.style.animationDelay = `${i * 75}ms`; s.append(e); });
    d.textContent = date;
  }
}
const STOP = Symbol('stop');
