// 相框：3D 散开时由着色器画，查看大图时用 CSS 画，两边样式对应。
export const FRAMES = [
  { id: 'classic', name: '素白' },
  { id: 'polaroid', name: '拍立得' },
  { id: 'walnut', name: '胡桃木' },
  { id: 'gold', name: '鎏金' },
  { id: 'gallery', name: '画廊' },
  { id: 'film', name: '胶片' },
  { id: 'none', name: '无框' },
];
const AUTO = FRAMES.filter((f) => f.id !== 'none');

// 全部照片的默认相框：random = 每张随机搭配（同一张照片每次都一样），或者统一用某一款
export function defaultFrame() {
  try { return localStorage.getItem('tree-frame') || 'random'; } catch { return 'random'; }
}
export function setDefaultFrame(id) {
  try { localStorage.setItem('tree-frame', id); } catch {}
}
function hash(s) { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }

// 这张照片用哪款相框：自己选过的优先，其次全局设置，最后按照片 id 随机
export function frameOf(it) {
  if (it.frame && FRAMES.some((f) => f.id === it.frame)) return it.frame;
  const d = defaultFrame();
  if (d !== 'random' && FRAMES.some((f) => f.id === d)) return d;
  return AUTO[hash(it.id) % AUTO.length].id;
}
export const frameIndex = (id) => Math.max(0, FRAMES.findIndex((f) => f.id === id));
