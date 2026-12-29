// 界面上的动效：标题像手写一样浮现、盖邮戳、按火漆印冒光点、照片从缩略图飞出来再飞回去、
// 左右翻照片时滑动、回忆册里的照片依次浮上来。只管外观，不碰数据；系统设置了“减少动态效果”时只保留最基本的切换。
import { loadLetterFont } from './ceremony.js';

const $ = (id) => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const restart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

// 照片说明、相册名是用户写的字，事先不知道是哪些：霞鹜文楷按字切成了小文件，只下载用到的那几片。
// 等首屏画完再去取，不和树抢网速；页面固定文字用的那部分已经内嵌在页面里。
function loadKai() {
  const go = () => loadLetterFont();
  'requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 4000 }) : setTimeout(go, 1500);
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

export function initJournal() {
  loadKai();

  // 标题换字时重新“写”一遍
  const h1 = $('titleMain'), sub = $('titleSub');
  const write = () => { if (reduce) return; restart(h1, 'write'); restart(sub, 'write'); };
  new MutationObserver(write).observe(h1, { childList: true, characterData: true, subtree: true });
  // 加载画面淡出时：便签落下、盖邮戳
  const intro = () => {
    if (reduce) return;
    $('countdown').classList.add('stamp');
    $('bar').classList.add('enter');
    setTimeout(() => $('bar').classList.remove('enter'), 2200);
  };
  const loading = $('loading');
  if (loading.classList.contains('done')) intro();
  else {
    const mo = new MutationObserver(() => { if (loading.classList.contains('done')) { mo.disconnect(); intro(); } });
    mo.observe(loading, { attributes: true, attributeFilter: ['class'] });
  }

  // 光点：工具栏、查看器按钮、主题菜单、回忆册按钮
  addEventListener('pointerdown', (e) => {
    const b = e.target.closest('#btnScatter, #viewerFav');
    if (b) sparks(e.clientX, e.clientY, 12);
  }, true);

  // 回忆册：新画出来的照片依次浮上来（只给前面几十张做动画，后面滚动加载的直接出现）
  const pages = $('bookPages');
  let dropped = 0;
  new MutationObserver((recs) => {
    if (reduce) return;
    if (recs.some((r) => [...r.removedNodes].some((n) => n.nodeName === 'H3'))) dropped = 0;   // 整本重画（筛选）
    for (const r of recs) for (const n of r.addedNodes) for (const b of n.querySelectorAll?.('.ph') || []) {
      if (dropped >= 24) return;
      b.style.setProperty('--k', dropped++);
      b.classList.add('drop');
      b.addEventListener('animationend', () => b.classList.remove('drop'), { once: true });
    }
  }).observe(pages, { childList: true });

}
