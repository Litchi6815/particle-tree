// 手账拍立得风格的动画：标题像手写一样浮现、倒计时盖邮戳、便签按钮落下、点按钮冒光点、
// 回忆册里的拍立得一张张落下、照片从缩略图飞出来再飞回去、左右翻照片时滑动。
// 只操作页面元素的外观，不碰数据和功能；系统设置了“减少动态效果”时只保留最基本的切换。
const $ = (id) => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const restart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

// 照片说明是用户写的字，事先不知道是哪些，手写字体按需从服务器加载（只下载用到的那几片）；
// 页面固定文字用的那部分已经内嵌在页面里。双击打开的本地文件读不了这些分片，就退回宋体。
function loadFullHand() {
  if (!/^https?:$/.test(location.protocol)) return;
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = 'vendor/fonts/longcang/longcang.css';
  document.head.append(l);
}

// 回忆册顶上的三排筛选（类型、相册、心情）合成一行，左右滑
function groupFilters() {
  const box = document.createElement('div');
  box.id = 'bookFilters';
  const ids = ['bookKinds', 'bookAlbums', 'bookMoods'];
  $(ids[0]).before(box);
  ids.forEach((id, k) => {
    if (k) { const sep = document.createElement('i'); sep.dataset.before = id; box.append(sep); }
    box.append($(id));
  });
  // 没有相册时隐藏它前面的分隔线
  const sync = () => { for (const sep of box.querySelectorAll('i')) sep.hidden = $(sep.dataset.before).hidden; };
  new MutationObserver(sync).observe($('bookAlbums'), { attributes: true, attributeFilter: ['hidden'] });
  sync();
}

// 点按钮时冒一圈小光点
const SPARK = ['#ffe3a0', '#ffc6b8', '#fff4d6', '#ffd47a'];
function sparks(x, y, n = 9) {
  if (reduce) return;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i');
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.5, r0 = 6, r1 = 26 + Math.random() * 22;
    s.className = 'spark';
    s.style.cssText = `left:${x}px;top:${y}px;--c:${SPARK[i % SPARK.length]};--x0:${Math.cos(a) * r0}px;--y0:${Math.sin(a) * r0}px;--x1:${Math.cos(a) * r1}px;--y1:${Math.sin(a) * r1 - 10}px`;
    document.body.append(s);
    setTimeout(() => s.remove(), 700);
  }
}

// ---------- 照片飞出、飞回 ----------
const viewer = $('viewer'), vImg = $('viewerImg'), vFrame = $('viewerFrame');
const figure = viewer.querySelector('figure');
let origin = null;          // { el, at }：刚点的缩略图（回忆册、那年今天）
let point = null;           // { x, y, at }：刚在树上点的位置
let pendingDir = 0;

const recent = (o) => o && performance.now() - o.at < 1500;
// 等查看器里换上新照片（openViewer 先显示再异步换图），超时就算了
function nextLoad(ms) {
  return new Promise((res) => {
    let done = false;
    const fin = (ok) => { if (done) return; done = true; vImg.removeEventListener('load', on); res(ok); };
    const on = () => fin(true);
    vImg.addEventListener('load', on);
    setTimeout(() => fin(false), ms);
  });
}
function flyImage(src, from, to, { duration = 520, fade = false, radius = 2 } = {}) {
  const img = new Image();
  img.className = 'fly';
  img.src = src;
  img.style.width = `${to.width}px`; img.style.height = `${to.height}px`; img.style.borderRadius = `${radius}px`;
  document.body.append(img);
  const t = (r) => `translate(${r.left}px,${r.top}px) scale(${r.width / to.width},${r.height / to.height})`;
  const anim = img.animate([
    { transform: t(from), opacity: 1 },
    { transform: t(to), opacity: fade ? 0 : 1 },
  ], { duration, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
  return anim.finished.then(() => img).catch(() => img);
}

async function onViewerOpen() {
  if (reduce) return;
  const o = recent(origin) ? origin : null;
  origin = null;
  const thumb = o && o.el.querySelector('img');
  viewer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
  if (!thumb || !thumb.src || vImg.hidden) { restart(figure, 'land'); return; }
  viewer.classList.add('flying');
  const from = thumb.getBoundingClientRect();
  const loaded = await nextLoad(900);
  if (viewer.hidden) { viewer.classList.remove('flying'); return; }
  if (!loaded) { viewer.classList.remove('flying'); restart(figure, 'land'); return; }
  const target = vImg.getBoundingClientRect();
  const fly = await flyImage(thumb.src, from, target);
  viewer.classList.remove('flying');
  figure.querySelector('figcaption')?.animate([{ opacity: 0, transform: 'translateY(14px) rotate(-1deg)' }, { opacity: 1, transform: 'rotate(-1deg)' }], { duration: 380, easing: 'ease-out' });
  fly.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160 }).finished.then(() => fly.remove());
}

// 关掉查看器之前调用（这时大图还在屏幕上，能量到位置）：飞回回忆册里对应的那张，找不到就轻轻缩小淡出
export function viewerClosing(thumbUrl) {
  if (reduce || viewer.hidden || vImg.hidden || !vImg.src) return;
  const from = vImg.getBoundingClientRect();
  if (!from.width) return;
  let to = null;
  const book = $('book');
  if (!book.hidden && thumbUrl) {
    const href = new URL(thumbUrl, location.href).href;
    const card = [...book.querySelectorAll('.grid img')].find((i) => i.src === href);
    const r = card?.getBoundingClientRect();
    if (r && r.bottom > 0 && r.top < innerHeight) to = r;
  }
  const src = vImg.src;
  if (to) flyImage(src, from, to, { duration: 420 }).then((img) => img.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140 }).finished.then(() => img.remove()));
  else {
    const p = recent(point) ? point : { x: from.left + from.width / 2, y: from.top + from.height / 2 };
    const w = from.width * 0.12, h = from.height * 0.12;
    flyImage(src, from, { left: p.x - w / 2, top: p.y - h / 2, width: w, height: h }, { duration: 420, fade: true }).then((img) => img.remove());
  }
}

// 左右翻照片：新照片从翻的方向滑进来
export function viewerStep(d) {
  if (reduce) return;
  pendingDir = d;
  nextLoad(500).then(() => {
    if (!pendingDir) return;
    figure.classList.remove('land');
    restart(figure, pendingDir > 0 ? 'next' : 'prev');
    pendingDir = 0;
  });
}

export function initJournal() {
  loadFullHand();
  groupFilters();

  // 标题换字时重新“写”一遍
  const h1 = $('titleMain'), sub = $('titleSub');
  const write = () => { if (reduce) return; restart(h1, 'write'); restart(sub, 'write'); };
  new MutationObserver(write).observe(h1, { childList: true, characterData: true, subtree: true });
  // 加载画面淡出时：便签落下、盖邮戳
  const intro = () => {
    if (reduce) return;
    $('countdown').classList.add('stamp');
    $('bar').classList.add('enter');
    setTimeout(() => $('bar').classList.remove('enter'), 1400);
  };
  const loading = $('loading');
  if (loading.classList.contains('done')) intro();
  else {
    const mo = new MutationObserver(() => { if (loading.classList.contains('done')) { mo.disconnect(); intro(); } });
    mo.observe(loading, { attributes: true, attributeFilter: ['class'] });
  }

  // 光点：工具栏、查看器按钮、主题菜单、回忆册按钮
  addEventListener('pointerdown', (e) => {
    const b = e.target.closest('#bar button, #viewerTools button, #themeMenu button, #bookRandom, #batchNav button, #otdOpen');
    if (b) sparks(e.clientX, e.clientY);
    const g = e.target.closest('.grid button, #otdOpen');
    if (g) origin = { el: g, at: performance.now() };
    if (e.target.closest('#stage')) point = { x: e.clientX, y: e.clientY, at: performance.now() };
  }, true);

  // 主题菜单打开时，小标签依次浮现
  const menu = $('themeMenu');
  new MutationObserver(() => {
    if (menu.hidden || reduce) return;
    menu.querySelectorAll('.chips button').forEach((b, k) => b.style.setProperty('--k', k));
    restart(menu, 'enter');
    setTimeout(() => menu.classList.remove('enter'), 1200);
  }).observe(menu, { attributes: true, attributeFilter: ['hidden'] });

  // 回忆册：新画出来的拍立得一张张落下（只给前面几十张做动画，后面滚动加载的直接出现）
  const body = $('bookBody');
  let dropped = 0;
  new MutationObserver((recs) => {
    if (reduce) return;
    if (recs.some((r) => r.target === body && r.removedNodes.length)) dropped = 0;   // 整本重画（打开、筛选）
    for (const r of recs) for (const n of r.addedNodes) {
      if (n.nodeType !== 1) continue;
      if (!body.contains(n)) continue;
      for (const b of n.matches('.grid') ? n.children : n.querySelectorAll('.grid button')) {
        if (dropped >= 36) return;
        b.style.setProperty('--k', dropped++);
        b.classList.add('drop');
        b.addEventListener('animationend', () => b.classList.remove('drop'), { once: true });
      }
    }
  }).observe(body, { childList: true, subtree: true });
  // 往下滚动接着加载的那些直接出现
  body.addEventListener('scroll', () => { dropped = 36; }, { passive: true });

  // 查看器打开
  let wasHidden = viewer.hidden;
  new MutationObserver(() => {
    if (wasHidden && !viewer.hidden) onViewerOpen();
    wasHidden = viewer.hidden;
  }).observe(viewer, { attributes: true, attributeFilter: ['hidden'] });
}
