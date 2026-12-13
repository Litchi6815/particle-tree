// 回忆：心情、照片日期、“那年今天”和回忆册用到的小工具。

// 心情：只用颜色和文字，不用表情符号，和整体风格统一
export const MOODS = [
  { id: 'joy', name: '开心', color: '#ffd36b' },
  { id: 'warm', name: '温暖', color: '#ffad7a' },
  { id: 'moved', name: '感动', color: '#ff8fb8' },
  { id: 'calm', name: '平静', color: '#8fd3ff' },
  { id: 'miss', name: '想念', color: '#b9a4ff' },
  { id: 'excited', name: '兴奋', color: '#ff6f61' },
  { id: 'tired', name: '疲惫', color: '#9aa8bd' },
  { id: 'blue', name: '低落', color: '#6f8fd6' },
];
export const moodOf = (id) => MOODS.find((m) => m.id === id) || null;

const WEEK = '日一二三四五六';
const MONTHS = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
export const monthName = (m) => MONTHS[m];
export const fmtDate = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 · 星期${WEEK[d.getDay()]}`;
};
// 给 <input type="date"> 用的 yyyy-mm-dd（本地时间）
export const toInputDate = (ms) => {
  const d = new Date(ms), p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};
export const fromInputDate = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
  return m ? new Date(+m[1], +m[2] - 1, +m[3], 12).getTime() : null;
};

// “一年前”“三个月前”这样的相对说法
const CN = ['零', '一', '两', '三', '四', '五', '六', '七', '八', '九', '十', '十一'];
export function ago(ms, now = Date.now()) {
  const a = new Date(ms), b = new Date(now);
  const days = Math.round((startOfDay(b) - startOfDay(a)) / 864e5);
  if (days < 0) return '';
  if (days === 0) return '今天';
  if (days === 1) return '昨天';
  if (days < 30) return `${days} 天前`;
  let months = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth() - (b.getDate() < a.getDate() ? 1 : 0);
  if (months < 12) return `${CN[Math.max(1, months)]}个月前`;
  const years = Math.floor(months / 12);
  return `${years < CN.length ? CN[years] : years}年前`;
}
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

// 那年今天：月和日相同、年份更早的照片，按年份从近到远
export function onThisDay(items, now = Date.now()) {
  const t = new Date(now);
  return items.filter((it) => {
    const d = new Date(it.taken);
    return d.getMonth() === t.getMonth() && d.getDate() === t.getDate() && d.getFullYear() < t.getFullYear();
  }).sort((a, b) => b.taken - a.taken);
}

// 按 年 → 月 分组，新的在前
export function groupByMonth(items) {
  const years = new Map();
  for (const it of [...items].sort((a, b) => b.taken - a.taken)) {
    const d = new Date(it.taken), y = d.getFullYear(), m = d.getMonth();
    if (!years.has(y)) years.set(y, new Map());
    const months = years.get(y);
    if (!months.has(m)) months.set(m, []);
    months.get(m).push(it);
  }
  return years;
}

// ---------- 读取照片的拍摄日期（JPEG 里的 EXIF DateTimeOriginal） ----------
// 只读文件开头 256KB，找不到就返回 null，由调用方退回到文件修改时间。
export async function exifDate(file) {
  try {
    if (!/jpe?g$/i.test(file.type) && !/\.jpe?g$/i.test(file.name)) return null;
    const v = new DataView(await file.slice(0, 256 * 1024).arrayBuffer());
    if (v.getUint16(0) !== 0xffd8) return null;
    let o = 2;
    while (o + 4 < v.byteLength) {
      const marker = v.getUint16(o), len = v.getUint16(o + 2);
      if (marker === 0xffe1 && v.getUint32(o + 4) === 0x45786966) return parseTiff(v, o + 10);
      if ((marker & 0xff00) !== 0xff00) return null;
      o += 2 + len;
    }
  } catch { /* 读不出来就算了 */ }
  return null;
}
function parseTiff(v, t) {
  const le = v.getUint16(t) === 0x4949;
  const u16 = (p) => v.getUint16(p, le), u32 = (p) => v.getUint32(p, le);
  const ifd = (p, want) => {
    const n = u16(p);
    for (let i = 0; i < n; i++) {
      const e = p + 2 + i * 12;
      if (u16(e) === want) return e;
    }
    return -1;
  };
  const ifd0 = t + u32(t + 4);
  const exifPtr = ifd(ifd0, 0x8769);
  const tryTag = (dir, tag) => {
    const e = ifd(dir, tag);
    if (e < 0) return null;
    const count = u32(e + 4), at = t + u32(e + 8);
    let s = '';
    for (let i = 0; i < Math.min(count, 19); i++) s += String.fromCharCode(v.getUint8(at + i));
    const m = /^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2}):(\d{2})/.exec(s);
    if (!m || m[1] === '0000') return null;
    const ms = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]).getTime();
    return Number.isFinite(ms) && ms < Date.now() + 864e5 ? ms : null;
  };
  return (exifPtr >= 0 && tryTag(t + u32(exifPtr + 8), 0x9003)) || tryTag(ifd0, 0x0132);
}

// ---------- 树上挂哪些照片 ----------
// 照片很多时不全挂：那年今天的全部 + 最近的一批 + 随机挑的老照片，每次打开网页都会换一批老照片。
export function pickForTree(all, max) {
  if (all.length <= max) return [...all].sort((a, b) => a.taken - b.taken);
  const chosen = new Set(onThisDay(all).slice(0, Math.floor(max / 4)));
  const byNew = [...all].sort((a, b) => b.taken - a.taken);
  for (const it of byNew) { if (chosen.size >= Math.ceil(max * 0.45)) break; chosen.add(it); }
  const rest = byNew.filter((it) => !chosen.has(it));
  for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
  for (const it of rest) { if (chosen.size >= max) break; chosen.add(it); }
  return [...chosen].sort((a, b) => a.taken - b.taken);
}
