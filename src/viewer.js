// 看照片：上一张、这一张、下一张三个相框并排，跟着手指走。
// 点开立刻就有画面：先放缩略图（它是照片正中间裁下来的方块，放回正中间正好对得上，两边垫它自己的虚影），
// 大图在后台解好码再淡进来；前后几张提前备好，翻过去不用等。
// 动的时候只改 transform 和 opacity，不碰排版，手机上才跟手。
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GAP = 28;                         // 两张之间的空隙
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const make = (cls, tag = 'div') => { const e = document.createElement(tag); e.className = cls; return e; };
const soft = (d) => Math.sign(d) * 60 * Math.log1p(Math.abs(d) / 60);      // 拉不动的地方：越拉越紧

// 备好的大图：只留前后几张，走远了就放掉，正在下的也停掉，不和眼前这张抢网速
class Shelf {
  constructor(opt) { this.opt = opt; this.map = new Map(); }
  get(it, now = false) {
    let e = this.map.get(it.id);
    if (e) { if (now && !e.done) e.img.fetchPriority = 'high'; return e; }
    const img = make('full', 'img');
    img.alt = it.caption || '照片'; img.draggable = false; img.decoding = 'async'; img.fetchPriority = now ? 'high' : 'low';
    e = { it, img, url: '', ok: false, done: false };
    e.ready = (async () => {
      try {
        const take = async (url) => {
          if (this.map.get(it.id) !== e) { if (url?.startsWith('blob:')) URL.revokeObjectURL(url); return; }
          e.url = img.src = url;
          await img.decode().catch(() => { if (!img.naturalWidth) throw new Error('decode'); });
        };
        await take(await this.opt.full(it)).catch((err) => { const raw = this.opt.raw?.(it); if (!raw || this.map.get(it.id) !== e) throw err; return take(raw); });      // 小的那份取不到，退回原图
        e.ok = this.map.get(it.id) === e;
        if (e.ok && (!it.w || !it.h)) { it.w = img.naturalWidth; it.h = img.naturalHeight; }      // 很早以前的记录里没存尺寸
      } catch { if (this.map.get(it.id) === e) this.map.delete(it.id); }                         // 没下来的不留，下次翻到再试
      e.done = true;
      return e.ok;
    })();
    this.map.set(it.id, e);
    return e;
  }
  keep(ids) {
    for (const [id, e] of this.map) if (!ids.has(id)) {
      this.map.delete(id);
      if (!e.done) e.img.removeAttribute('src');
      if (e.url.startsWith('blob:')) URL.revokeObjectURL(e.url);
    }
  }
}

// 把缩略图缩成很小一块再揉匀：放大铺开就是一片柔和的虚影，不用在手机上实时做模糊
// 出两张：light 垫在照片两边，dark 压暗了铺满整个背景
export async function hazeOf(url) { const im = new Image(); im.src = url; try { await im.decode(); return haze(im); } catch { return null; } }
function haze(img) {
  const S = 20, a = document.createElement('canvas');
  a.width = a.height = S;
  const g = a.getContext('2d', { willReadFrequently: true });
  g.imageSmoothingQuality = 'high';
  // 一步缩太多会有杂点，先缩一半一半地来
  let src = img, w = img.naturalWidth || img.width;
  while (w > S * 4) { w = Math.round(w / 2); const c = document.createElement('canvas'); c.width = c.height = w; c.getContext('2d').drawImage(src, 0, 0, w, w); src = c; }
  g.drawImage(src, 0, 0, S, S);
  const d = g.getImageData(0, 0, S, S), p = d.data, t = new Float32Array(S * S * 3);
  const big = () => { g.putImageData(d, 0, 0); const b = document.createElement('canvas'), h = b.getContext('2d'); b.width = b.height = 96; h.imageSmoothingQuality = 'high'; h.drawImage(a, 0, 0, 96, 96); return b; };
  for (let k = 0; k < 2; k++) {                                              // 揉两遍
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) for (let c = 0; c < 3; c++) {
      let s = 0, n = 0;
      for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const X = clamp(x + i, 0, S - 1), Y = clamp(y + j, 0, S - 1), q = 3 - Math.max(Math.abs(i), Math.abs(j)); s += p[(Y * S + X) * 4 + c] * q; n += q; }
      t[(y * S + x) * 3 + c] = s / n;
    }
    for (let i = 0; i < S * S; i++) { p[i * 4] = t[i * 3]; p[i * 4 + 1] = t[i * 3 + 1]; p[i * 4 + 2] = t[i * 3 + 2]; p[i * 4 + 3] = 255; }
  }
  const light = big();
  for (let i = 0; i < S * S * 4; i += 4) {                                   // 暗下来，颜色反而浓一点，不会灰
    const l = p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11;
    for (let c = 0; c < 3; c++) p[i + c] = (l + (p[i + c] - l) * 1.35) * 0.34;
  }
  return { light, dark: big() };
}

class Slide {
  constructor() {
    this.el = make('slide'); this.frame = make('vframe'); this.box = make('vshot');
    this.low = make('low', 'img'); this.low.alt = ''; this.low.draggable = false;
    this.box.append(this.low); this.frame.append(this.box); this.el.append(this.frame);
    this.it = null; this.sharp = false; this.raw = null;
  }
}

// opt：thumb(it) 缩略图地址；full(it) 平常看的大图地址（Promise）；raw(it) 更大的原图地址，没有就空着；frameOf(it) 相框；onShow(it, i) 换到哪一张；
//      onClose() 手势要求关掉；onTap(e) 点了一下照片
export class Pager {
  constructor(root, stage, bg, video, opt) {
    Object.assign(this, { root, stage, bg, video, opt });
    this.shelf = new Shelf(opt);
    this.slides = [new Slide(), new Slide(), new Slide()];                  // 左、中、右
    stage.append(...this.slides.map((s) => s.el));
    this.list = []; this.i = -1; this.x = 0; this.opened = false; this.pads = new Map(); this.hazes = new Map();
    this.zoom = { s: 1, x: 0, y: 0 }; this.stop = null; this.moving = false; this.tok = 0;
    this.gestures();
    new ResizeObserver(() => { if (this.opened) { this.pads.clear(); this.measure(); this.relay(); } }).observe(stage);
  }
  get cur() { return this.slides[1]; }
  get it() { return this.list[this.i] || null; }
  // 眼前这张最清楚的图（做明信片用）
  async best() { const it = this.it, e = this.shelf.get(it, true); return (await e.ready) ? e.img : this.cur.low; }

  // ---------- 大小 ----------
  measure() {
    const r = this.stage.getBoundingClientRect();
    this.st = { x: r.left, y: r.top, w: r.width, h: r.height };
    this.W = this.root.clientWidth + GAP;
  }
  pad(id) {                               // 每款相框四边多宽，量一次就记住
    if (!this.pads.has(id)) {
      const t = make(`vframe frame-${id}`); t.style.cssText = 'position:absolute;visibility:hidden'; t.append(make('vshot')); this.stage.append(t);
      const cs = getComputedStyle(t), n = (k) => parseFloat(cs[k]) || 0;
      this.pads.set(id, { l: n('paddingLeft') + n('borderLeftWidth'), r: n('paddingRight') + n('borderRightWidth'), t: n('paddingTop') + n('borderTopWidth'), b: n('paddingBottom') + n('borderBottomWidth') });
      t.remove();
    }
    return this.pads.get(id);
  }
  fit(s) {
    const it = s.it, id = this.opt.frameOf(it), p = this.pad(id), nw = it.w || 900, nh = it.h || 900;
    const maxW = this.st.w - (innerWidth < 600 ? 28 : 40) - p.l - p.r, maxH = this.st.h - 8 - p.t - p.b;
    const k = Math.min(maxW / nw, maxH / nh, nw < 600 && nh < 600 ? 3 : 1.6), w = Math.round(nw * k), h = Math.round(nh * k), q = Math.min(w, h);
    s.w = w; s.h = h; s.pad = p;
    s.frame.className = `vframe frame-${id}`;
    s.box.style.width = `${w}px`; s.box.style.height = `${h}px`;
    s.low.style.width = s.low.style.height = `${q}px`;
    s.low.className = `low${w > h * 1.02 ? ' wide' : h > w * 1.02 ? ' tall' : ''}`;
  }
  relay() { for (const s of this.slides) if (s.it) this.fit(s); this.place(); }
  place() { this.slides.forEach((s, k) => { s.el.style.transform = `translate3d(${(this.x + (k - 1) * this.W).toFixed(1)}px,0,0)`; }); }

  // ---------- 往相框里放照片 ----------
  at(d) { const n = this.list.length; return n > 1 || !d ? this.list[(this.i + d + n) % n] : null; }
  put(s, it) {
    if (s.it === it) return;
    s.box.querySelectorAll('.full,canvas').forEach((e) => e.remove());
    s.it = it; s.sharp = false; s.raw = null; s.el.style.visibility = it ? '' : 'hidden';
    if (!it) { s.low.removeAttribute('src'); return; }
    s.low.src = this.opt.thumb(it);
    this.fit(s);
    const e = this.shelf.map.get(it.id);
    if (e?.ok) this.sharpen(s, e, false);
    // 虚影：眼前这张马上要用；旁边的等停稳了再备，不占动画的时间
    (s === this.cur ? Promise.resolve() : this.rest()).then(() => s.it === it && this.hazeOf(it)).then((h) => { if (h && s.it === it && !s.sharp && s.w !== s.h) s.box.prepend(h.light); });
  }
  // 大图放上去：已经备好的直接放，后来才到的淡进来
  sharpen(s, e, fade) {
    if (s.sharp || s.it !== e.it || e.it.type === 'video') return;
    s.sharp = true;
    if (e.img.naturalWidth && Math.abs(e.img.naturalWidth / e.img.naturalHeight - s.w / s.h) > 0.02) { e.it.w = e.img.naturalWidth; e.it.h = e.img.naturalHeight; this.fit(s); }
    // 只有两张照片时，左右两边是同一张，各放一份
    const im = this.slides.some((o) => o !== s && o.it === s.it && e.img.parentNode === o.box) ? e.img.cloneNode() : e.img;
    s.box.append(im);
    if (fade && !reduce) im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
  }
  // 放大了细看，或者屏幕很大：换成原图
  async finest() {
    const s = this.cur, it = s.it, url = s.sharp && !s.raw && (this.zoom.s > 1.25 || Math.max(s.w, s.h) * devicePixelRatio > 1750) && this.opt.raw?.(it);
    if (!url) return;
    const im = s.raw = make('full', 'img'); im.alt = it.caption || '照片'; im.draggable = false; im.src = url;
    try { await im.decode(); } catch { if (s.raw === im) s.raw = null; return; }
    await this.rest();
    if (s.raw === im) s.box.append(im); else im.removeAttribute('src');
  }
  hazeOf(it) {
    if (!this.hazes.has(it.id)) {
      if (this.hazes.size > 40) this.hazes.delete(this.hazes.keys().next().value);
      this.hazes.set(it.id, hazeOf(this.opt.thumb(it)));
    }
    return this.hazes.get(it.id);
  }
  // 背后铺开的虚影：新的铺在上面淡进来，旧的等它盖住了再拿走，中间不会暗一下
  async backdrop() {
    const it = this.it, c = (await this.hazeOf(it))?.dark;
    if (!c || this.it !== it || this.bg.lastElementChild === c) return;
    const old = [...this.bg.children].filter((o) => o !== c);
    c.classList.remove('on'); this.bg.append(c); void c.offsetWidth; c.classList.add('on');
    setTimeout(() => old.forEach((o) => { if (o !== this.bg.lastElementChild) o.remove(); }), 560);
  }
  // 眼前这张先下，好了再备后面一张、前面一张、再后面一张
  async feed(dir = 1) {
    const tok = ++this.tok, n = this.list.length, near = [0, dir, -dir, dir * 2].slice(0, n < 2 ? 1 : 4).map((d) => this.list[((this.i + d) % n + n) % n]);
    this.shelf.keep(new Set(near.map((x) => x.id)));
    for (const [k, it] of near.entries()) {
      if (k && (it.type === 'video' || (it.type === 'gif' && it.size > 4e6))) continue;            // 视频和大动图翻到了才下
      if (it.type === 'video') continue;
      const e = this.shelf.get(it, !k), ok = await e.ready;
      if (tok !== this.tok || !this.opened) return;
      if (ok) { await this.rest(); for (const s of this.slides) if (s.it === it) this.sharpen(s, e, s === this.cur); }
      else if (!k) setTimeout(() => { if (tok === this.tok && this.opened) this.feed(dir); }, 2500);              // 网络断了一下：过会儿再试
      if (tok !== this.tok || !this.opened) return;
    }
    this.finest();
  }
  rest() { return this.moving ? new Promise((r) => { (this.waits ||= []).push(r); }) : Promise.resolve(); }      // 正在滑动时先不换图，停稳再换
  settle() { this.moving = false; const w = this.waits; this.waits = null; w?.forEach((r) => r()); }

  // ---------- 打开、翻页、关上 ----------
  open(list, i, from = null) {
    const fresh = !this.opened;
    this.list = list; this.i = (i + list.length) % list.length;
    this.halt(); this.closing?.();
    this.opened = true; this.root.hidden = false;
    if (fresh) { this.measure(); this.pads.clear(); this.born = performance.now(); this.root.classList.add('entering'); setTimeout(() => this.root.classList.remove('entering'), 420); }
    this.x = 0; this.setZoom(1, 0, 0); this.moving = fresh && !reduce;
    this.slides.forEach((s, k) => this.put(s, this.at(k - 1)));
    this.place();
    this.opt.onShow(this.it, this.i); this.measure(); this.relay();           // 说明有几行会影响照片能占多高，所以放好说明再量一次
    this.play(); this.backdrop();
    if (fresh && !reduce) this.enter(from);
    this.feed();
  }
  // 起点或终点那张小图在屏幕上的位置 → 相框要怎么摆才正好和它重合
  match(r) {
    const s = this.cur, p = s.pad, fw = s.w + p.l + p.r, fh = s.h + p.t + p.b, k = Math.max(r.width / s.w, r.height / s.h), vw = r.width / k, vh = r.height / k;
    const l = p.l + (s.w - vw) / 2, t = p.t + (s.h - vh) / 2, ox = p.l + s.w / 2 - fw / 2, oy = p.t + s.h / 2 - fh / 2;
    return { transform: `translate(${r.left + r.width / 2 - (this.st.x + this.st.w / 2) - k * ox}px,${r.top + r.height / 2 - (this.st.y + this.st.h / 2) - k * oy}px) scale(${k})`,
      clipPath: `inset(${t}px ${fw - l - vw}px ${fh - t - vh}px ${l}px)` };
  }
  enter(from) {
    const r = from && this.rectOf(from), f = this.cur.frame;
    const o = { duration: r ? 400 : 300, easing: 'cubic-bezier(.2,.85,.25,1)' }, m = r && this.match(r);
    const a = f.animate(r ? [{ transform: m.transform }, { transform: 'none' }] : [{ transform: 'scale(.93)', opacity: 0 }, { transform: 'none', opacity: 1 }], o);
    if (r) f.animate([{ clipPath: m.clipPath }, { clipPath: 'inset(-90px)' }], o);
    this.bg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
    this.chrome().forEach((e) => e.animate([{ opacity: 0 }, { opacity: 0, offset: r ? 0.4 : 0 }, { opacity: 1 }], { duration: 460, easing: 'ease-out' }));
    this.anim = a;
    a.finished.catch(() => {}).then(() => { if (this.anim === a) { this.anim = null; this.settle(); } });
  }
  rectOf(o) { const r = o instanceof Element ? o.getBoundingClientRect() : o; return r && r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth ? r : null; }
  chrome() { return [...this.root.children].filter((e) => e !== this.bg && e.tagName !== 'FIGURE').concat(this.root.querySelector('figcaption')); }
  // to：照片飞回去的位置；没有就轻轻缩小、淡出
  close(to = null) {
    if (!this.opened) return;
    this.opened = false; this.tok++; this.halt(); this.video.pause();
    const r = to && this.rectOf(to), f = this.cur.frame, now = `${this.x ? `translateX(${this.x.toFixed(1)}px) ` : ''}${f.style.transform}` || 'none', fade = this.bg.style.opacity || 1;
    if (this.x) { this.x = 0; this.place(); }                               // 正滑到一半就关：从现在的位置飞回去
    this.root.classList.add('closing');
    let done = false;
    const end = this.closing = () => {
      if (done) return; done = true; this.closing = null;
      for (const e of [f, this.bg, ...this.chrome()]) e.getAnimations().forEach((x) => x.cancel());
      this.root.classList.remove('closing', 'zoomed', 'bare');
      this.zoom = { s: 1, x: 0, y: 0 }; f.style.transform = ''; this.bg.style.opacity = ''; this.lift(1); this.slides.forEach((s) => this.put(s, null)); this.shelf.keep(new Set());
      this.bg.querySelectorAll('canvas').forEach((c) => c.remove());
      this.dropVideo();
      if (!this.opened) this.root.hidden = true;
      this.opt.onGone?.();
    };
    if (reduce) return end();
    for (const k of [0, 2]) this.slides[k].el.style.visibility = 'hidden';
    const o = { duration: r ? 340 : 220, easing: 'cubic-bezier(.3,.75,.25,1)', fill: 'forwards' };
    const m = r && this.match(r);
    if (r) f.animate([{ clipPath: 'inset(-90px)' }, { clipPath: m.clipPath }], o);
    const a = f.animate(r ? [{ transform: now }, { transform: m.transform }] : [{ transform: now, opacity: 1 }, { transform: now === 'none' ? 'scale(.9)' : `${now} scale(.9)`, opacity: 0 }], o);
    this.bg.animate([{ opacity: fade }, { opacity: 0 }], { ...o, easing: 'ease-out' });
    this.chrome().forEach((e) => e.animate([{ opacity: getComputedStyle(e).opacity }, { opacity: 0 }], { duration: 130, fill: 'forwards' }));
    a.finished.catch(() => {}).then(end);
    setTimeout(end, 700);
  }
  // 往后（1）或往前（-1）一张。v：松手时的速度
  step(d, v = 0, w) {
    if (!this.opened) return;
    if (this.list.length < 2) return this.glideTo(v);
    this.halt(); if (this.zoom.s !== 1) this.setZoom(1, 0, 0);
    this.i = (this.i + d + this.list.length) % this.list.length;
    const S = this.slides;
    if (d > 0) S.push(S.shift()); else S.unshift(S.pop());
    this.x = clamp(this.x + d * this.W, -this.W, this.W);
    this.put(S[1], this.it);                                               // 一般早就在旁边备好了；连翻太快时这里补上
    const out = d > 0 ? S[2] : S[0]; out.el.style.visibility = 'hidden';
    this.place();
    this.opt.onShow(this.it, this.i, d);
    this.measureLater = true;
    this.play(); this.backdrop(); this.feed(d);
    if (reduce) { this.x = 0; this.place(); this.after(); } else this.glideTo(v, w);
  }
  after() {                                // 停稳以后：两边换上新的邻居
    this.slides.forEach((s, k) => this.put(s, this.at(k - 1)));
    if (this.measureLater) { this.measureLater = false; const o = this.st; this.measure(); if (Math.abs(o.h - this.st.h) > 1 || Math.abs(o.w - this.st.w) > 1) this.relay(); }
    this.place(); this.settle();
  }
  // 从现在的位置、带着现在的速度稳稳停到正中（不回弹）；手指再按下来随时能接住
  glideTo(v = 0, w = 0.0155) {
    this.moving = true;
    if (this.x * v < 0) v = Math.sign(v) * Math.min(Math.abs(v), w * Math.abs(this.x));      // 甩得再快也不冲过头
    const x0 = this.x, B = v + w * x0, t0 = performance.now();
    let raf = 0;
    const tick = (now) => {
      const t = Math.max(0, now - t0); this.x = (x0 + B * t) * Math.exp(-w * t);
      if (t > 60 && Math.abs(this.x) < 0.5) { this.x = 0; this.place(); this.stop = null; this.after(); return; }
      this.place(); raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    this.stop = () => { cancelAnimationFrame(raf); this.stop = null; };
  }
  halt() { this.stop?.(); if (this.anim) { this.anim.finish(); this.anim = null; } this.zstop?.(); }
  relook() { if (!this.opened) return; this.pads.clear(); this.relay(); }       // 换了相框

  // ---------- 视频：只有眼前这张才放上播放器 ----------
  play() {
    const it = this.it; this.dropVideo();
    if (it?.type !== 'video') return;
    const s = this.cur, v = this.video; v.hidden = false; s.box.append(v);
    this.opt.full(it).then((url) => { if (this.it === it && this.opened) { v.src = url; this.opt.onVideo?.(v); } }).catch(() => {});
  }
  dropVideo() { const v = this.video; if (!v.hidden || v.src) { v.pause(); if (v.src.startsWith('blob:')) URL.revokeObjectURL(v.src); v.removeAttribute('src'); v.load(); v.hidden = true; } v.remove(); }

  // ---------- 放大 ----------
  setZoom(s, x, y) {
    const z = this.zoom; z.s = s; z.x = x; z.y = y;
    this.cur.frame.style.transform = s === 1 && !x && !y ? '' : `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(4)})`;
    this.root.classList.toggle('zoomed', s > 1.001);
  }
  limit(s) { const c = this.cur, w = (c.w + c.pad.l + c.pad.r) * s, h = (c.h + c.pad.t + c.pad.b) * s; return { x: Math.max(0, (w - this.root.clientWidth) / 2 + 16), y: Math.max(0, (h - this.st.h) / 2 + 16) }; }
  // 以屏幕上 (cx, cy) 为中心缩放
  zoomAt(s1, cx, cy) {
    const z = this.zoom, ox = this.st.x + this.st.w / 2, oy = this.st.y + this.st.h / 2, k = s1 / z.s;
    return { s: s1, x: (cx - ox) - (cx - ox - z.x) * k, y: (cy - oy) - (cy - oy - z.y) * k };
  }
  zoomTo(t, ms = 260) {
    this.zstop?.();
    if (t.s <= 1.001) t = { s: 1, x: 0, y: 0 }; else { const L = this.limit(t.s); t = { s: t.s, x: clamp(t.x, -L.x, L.x), y: clamp(t.y, -L.y, L.y) }; }
    const a = { ...this.zoom }, t0 = performance.now(); let raf = 0;
    if (reduce || (Math.abs(a.s - t.s) < 0.002 && Math.abs(a.x - t.x) < 0.5 && Math.abs(a.y - t.y) < 0.5)) return this.setZoom(t.s, t.x, t.y);
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, now - t0) / ms), e = 1 - (1 - p) ** 3;
      this.setZoom(p === 1 ? t.s : a.s + (t.s - a.s) * e, a.x + (t.x - a.x) * e, a.y + (t.y - a.y) * e);
      if (p < 1) raf = requestAnimationFrame(tick); else { this.zstop = null; this.finest(); }
    };
    raf = requestAnimationFrame(tick);
    this.zstop = () => { cancelAnimationFrame(raf); this.zstop = null; };
  }
  // 往下拉时，背后的树慢慢透出来
  lift(k) { this.bg.style.opacity = k >= 1 ? '' : k.toFixed(3); this.root.style.setProperty('--lift', k.toFixed(3)); this.root.classList.toggle('pulling', k < 1); }

  // ---------- 手势 ----------
  gestures() {
    const st = this.stage, pts = new Map();
    let g = null, lastTap = 0, tapT = 0, trail = [];
    const speed = (k) => { const n = performance.now(), l = trail.filter((p) => n - p.t < 90); if (l.length < 2) return 0; const a = l[0], b = l[l.length - 1]; return b.t > a.t ? (b[k] - a[k]) / (b.t - a.t) : 0; };
    const two = () => { const [a, b] = [...pts.values()]; return { d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
    st.addEventListener('pointerdown', (e) => {
      if (!this.opened || (e.pointerType === 'mouse' && e.button) || e.target.closest('button,input,textarea')) return;
      const v = e.target.closest('video'), r = v?.getBoundingClientRect();
      if (r && e.clientY > r.bottom - 48) return;                            // 视频下面的进度条留给它自己
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (!v) st.setPointerCapture(e.pointerId);
      if (pts.size === 1) {
        const early = !!this.anim || performance.now() - this.born < 380;       // 照片还在飞过来，或刚打开
        const gliding = !!this.stop; this.stop?.(); if (this.anim) this.halt(); this.zstop?.();
        g = { x: e.clientX, y: e.clientY, t: performance.now(), early, caught: gliding, x0: this.x, z: { ...this.zoom }, mode: gliding ? 'x' : '', v: !!v, on: !!e.target.closest('.vframe') }; trail = [{ x: e.clientX, y: e.clientY, t: g.t }];
        if (gliding) this.moving = true;
      } else if (pts.size === 2 && g && !this.cur.it?.type?.startsWith('video')) {
        if (g.mode === 'x') { this.x = 0; this.after(); } if (g.mode === 'y') this.lift(1);
        this.zstop?.(); g.mode = 'pinch'; g.p = two(); g.z = { ...this.zoom };
      }
    });
    st.addEventListener('pointermove', (e) => {
      const p = pts.get(e.pointerId); if (!p || !g) return;
      p.x = e.clientX; p.y = e.clientY;
      if (g.mode === 'pinch') {
        if (pts.size < 2) return;
        const q = two(), s = clamp(g.z.s * q.d / g.p.d, 0.55, 8), z = this.zoom, o = { ...z };
        Object.assign(z, g.z); const t = this.zoomAt(s < 1 ? 1 - (1 - s) * 0.7 : s, g.p.x, g.p.y); Object.assign(z, o);
        this.setZoom(t.s, t.x + q.x - g.p.x, t.y + q.y - g.p.y); this.lift(t.s < 1 ? 1 - (1 - t.s) * 1.6 : 1);
        return;
      }
      if (pts.size > 1) return;
      trail.push({ x: p.x, y: p.y, t: performance.now() }); if (trail.length > 12) trail.shift();
      const dx = p.x - g.x, dy = p.y - g.y;
      if (!g.mode) {
        if (Math.hypot(dx, dy) < (e.pointerType === 'mouse' ? 6 : 9)) return;
        g.mode = this.zoom.s > 1.001 ? 'pan' : Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'; g.dx = dx; g.dy = dy;
        if (g.v) st.setPointerCapture(e.pointerId);
        this.moving = true;
      }
      const mx = dx - (g.dx || 0), my = dy - (g.dy || 0);                    // 刚开始那几个像素不算，画面不会跳一下
      if (g.mode === 'x') { this.x = g.x0 + (this.list.length > 1 ? mx : soft(mx)); this.x = clamp(this.x, -this.W, this.W); this.place(); }
      else if (g.mode === 'y') { const y = my > 0 ? my : soft(my) * 0.5, k = clamp(y / this.st.h, 0, 1); this.setZoom(1, 0, 0); this.cur.frame.style.transform = `translate3d(${(my > 0 ? mx : mx * 0.2).toFixed(1)}px,${y.toFixed(1)}px,0) scale(${(1 - k * 0.42).toFixed(4)})`; this.lift(1 - clamp(k * 1.7, 0, 0.92)); }
      else if (g.mode === 'pan') { const L = this.limit(this.zoom.s), f = (v, m) => (Math.abs(v) > m ? Math.sign(v) * m + soft(v - Math.sign(v) * m) : v); this.setZoom(this.zoom.s, f(g.z.x + mx, L.x), f(g.z.y + my, L.y)); }
    });
    const end = (e) => {
      if (!pts.delete(e.pointerId) || !g) return;
      if (!this.opened) { g = null; return; }                                  // 手还按着，照片已经收起来了
      const up = e.type === 'pointerup';
      if (g.mode === 'pinch') {
        if (pts.size === 1) { const [p] = [...pts.values()]; if (this.zoom.s > 1.001) { g.mode = 'pan'; g.x = p.x; g.y = p.y; g.dx = g.dy = 0; g.z = { ...this.zoom }; trail = []; } else g.mode = 'rest'; if (this.zoom.s > 1.001) return; }
        const s = this.zoom.s, z0 = g.z.s; g = pts.size ? g : null;
        // 没放大时往里捏：收起来；从放大捏回来只是还原
        if (s < 0.8 && z0 <= 1.001 && up) { this.opt.onClose(); return; }
        this.lift(1); this.zoomTo({ ...this.zoom, s: clamp(s, 1, 6) }); this.settle(); return;
      }
      if (pts.size) return;
      const h = g; g = null;
      const dx = e.clientX - h.x, dy = e.clientY - h.y, vx = speed('x'), vy = speed('y');
      if (h.mode === 'x') {
        const go = this.x + vx * 160, d = up && this.list.length > 1 && (Math.abs(go) > this.W * (h.caught ? 0.56 : 0.36) || (Math.abs(vx) > 0.35 && Math.abs(this.x) > 12)) ? -Math.sign(Math.abs(vx) > 0.35 ? vx : this.x) : 0;
        if (d) this.step(d, vx); else this.glideTo(vx);
      } else if (h.mode === 'y') {
        if (up && dy + vy * 140 > Math.min(150, this.st.h * 0.2) && vy > -0.15) { this.opt.onClose(); return; }
        const f = this.cur.frame, was = f.style.transform; f.style.transform = ''; this.lift(1);
        if (!reduce) { const a = this.anim = f.animate([{ transform: was }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.85,.25,1)' }); a.finished.catch(() => {}).then(() => { if (this.anim === a) { this.anim = null; this.settle(); } }); } else this.settle();
      } else if (h.mode === 'pan') {
        this.zoomTo({ s: this.zoom.s, x: this.zoom.x + vx * 170, y: this.zoom.y + vy * 170 }, 420); this.settle();
      } else if (!h.mode && up && performance.now() - h.t < 500 && Math.hypot(dx, dy) < 12) {
        const now = performance.now(), it = this.it;
        clearTimeout(tapT); this.settle();
        if (h.early) return;                                                   // 习惯双击的人，第二下会落在这里：不收起照片，也不藏文字
        if (!h.on) { this.opt.onClose(); return; }                            // 点照片外面：收起来
        if (h.v) return;
        if (now - lastTap < 320) { lastTap = 0; this.zoom.s > 1.001 ? this.zoomTo({ s: 1, x: 0, y: 0 }) : this.zoomTo(this.zoomAt(2.6, e.clientX, e.clientY)); }
        else if (e.pointerType === 'mouse') lastTap = now; else { lastTap = now; tapT = setTimeout(() => { if (this.opened && this.it === it && this.zoom.s <= 1.001) this.opt.onTap?.(); }, 330); }
      } else this.settle();
    };
    st.addEventListener('pointerup', end);
    st.addEventListener('pointercancel', end);
    // 鼠标滚轮缩放；触控板左右划翻页
    let wx = 0, wt = 0, lock = 0;
    st.addEventListener('wheel', (e) => {
      if (!this.opened) return; e.preventDefault();
      const now = performance.now();
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.2 && this.zoom.s <= 1.001) {
        if (now - wt > 180) { wx = 0; lock = 0; } wt = now; if (lock) return;
        wx += e.deltaX; if (Math.abs(wx) > 50) { lock = 1; this.step(Math.sign(wx)); }
        return;
      }
      if (this.it?.type === 'video') return;
      this.zstop?.(); const t = this.zoomAt(clamp(this.zoom.s * Math.exp(-e.deltaY * 0.0022), 1, 6), e.clientX, e.clientY), L = this.limit(t.s);
      if (t.s <= 1.001) this.setZoom(1, 0, 0); else { this.setZoom(t.s, clamp(t.x, -L.x, L.x), clamp(t.y, -L.y, L.y)); this.finest(); }
    }, { passive: false });
  }
}
