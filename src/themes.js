// 主题：四季 + 节日。每个主题只是一份配置，树、飘落粒子和背景元素都按它生成。
import { CALENDAR } from './calendar.js';

// 颜色都写成 #hex；leaf = [树底色, 树顶色, 表面高光]
const SEASONS = {
  spring: {
    name: '春', title: '春日', sub: 'Spring',
    bg: '#0b0f24', leaf: ['#c95a8a', '#f59ac0', '#ffe6f0'], sprout: '#8fe39a', sproutRate: 0.12,
    accent: ['#fff4fa', '#ffc2d8'], accentRate: 0.08,
    garland: { colors: ['#fff6e8', '#ffd7e6'], turns: 4, rate: 0.05 },
    lights: ['#ffe9f2', '#fff2c4', '#c7f0ff'],
    topper: { kind: 'flower', color: '#ffd1e2' },
    fall: { kind: 'petal', colors: ['#ffc3d6', '#fff0f5'], count: 900, speed: 0.35 },
    extras: [],
  },
  summer: {
    name: '夏', title: '盛夏', sub: 'Summer',
    bg: '#04121c', leaf: ['#0a6b3a', '#3fd17a', '#b5ff9e'],
    accent: ['#d8ff7a'], accentRate: 0.05,
    garland: { colors: ['#e9ffb0', '#fff6c2'], turns: 3, rate: 0.04 },
    lights: ['#d8ff7a', '#fff3a8', '#9effe0'],
    topper: { kind: 'star', color: '#fff2b0' },
    fall: { kind: 'firefly', colors: ['#d8ff6a', '#fff59a'], count: 260, speed: 0.15 },
    extras: [],
  },
  autumn: {
    name: '秋', title: '秋意', sub: 'Autumn',
    bg: '#120a16', leaf: ['#9c2a12', '#ffb43c', '#ffe08a'],
    accent: ['#ffd36b', '#ff7a3c'], accentRate: 0.1,
    garland: { colors: ['#ffe7b0', '#ffc46b'], turns: 4, rate: 0.05 },
    lights: ['#ffcf6b', '#ff8a4c', '#fff0c8'],
    topper: { kind: 'star', color: '#ffd27a' },
    fall: { kind: 'leaf', colors: ['#ff8a3c', '#ffc14a', '#d9462a'], count: 520, speed: 0.45 },
    extras: [],
  },
  winter: {
    name: '冬', title: '冬雪', sub: 'Winter',
    bg: '#050a1c', leaf: ['#16456e', '#7fb8e6', '#dff2ff'],
    accent: ['#e8f6ff', '#9fd8ff'], accentRate: 0.12,
    garland: { colors: ['#f4fbff', '#c9ecff'], turns: 5, rate: 0.07 },
    lights: ['#e8f6ff', '#9fd8ff', '#fff4d6'],
    topper: { kind: 'star', color: '#eaf7ff' },
    fall: { kind: 'snow', colors: ['#e6f3ff'], count: 1800, speed: 0.6 },
    extras: [],
  },
};

const FESTIVALS = {
  yuandan: {
    name: '元旦', title: '新年快乐', sub: 'Happy New Year',
    bg: '#060818', leaf: ['#3a3f8f', '#c9b8ff', '#ffffff'], accent: ['#ffd76b', '#ffffff'], accentRate: 0.12,
    garland: { colors: ['#ffe9a8', '#ffffff'], turns: 5, rate: 0.07 },
    lights: ['#ffd76b', '#c9b8ff', '#ffffff', '#9fd8ff'],
    topper: { kind: 'year', color: '#ffe08a' },
    fall: { kind: 'confetti', colors: ['#ffd76b', '#ffffff', '#c9b8ff'], count: 700, speed: 0.5 },
    extras: ['fireworks'],
  },
  chunjie: {
    name: '春节', title: '新春快乐', sub: '{ganzhi}{zodiac}年 · 万事如意',
    bg: '#14040a', leaf: ['#8a0f1a', '#ff3b3b', '#ffd27a'], accent: ['#ffd27a', '#fff0b8'], accentRate: 0.14,
    garland: { colors: ['#ffd27a', '#fff3c4'], turns: 5, rate: 0.08 },
    lights: ['#ff3040', '#ffcf5a'], lantern: true,
    topper: { kind: 'text', text: '福', color: '#ffd27a' },
    fall: { kind: 'confetti', colors: ['#ff3b3b', '#ffd27a'], count: 650, speed: 0.45 },
    extras: ['fireworks'],
  },
  yuanxiao: {
    name: '元宵', title: '元宵快乐', sub: '花好月圆 · 灯火团圆',
    bg: '#0d0714', leaf: ['#a3121f', '#ff8a3c', '#ffe3a0'], accent: ['#ffe3a0'], accentRate: 0.1,
    garland: { colors: ['#ffe3a0'], turns: 4, rate: 0.05 },
    lights: ['#ff3040', '#ff9a3c', '#ffd27a'], lantern: true,
    topper: { kind: 'lantern', color: '#ff3a3a' },
    fall: { kind: 'lantern', colors: ['#ff9a3c', '#ffcf6b'], count: 90, speed: 0.25 },
    extras: ['moon'],
  },
  qingming: {
    name: '清明', title: '清明', sub: '春雨润物 · 慎终追远',
    bg: '#0a1216', leaf: ['#3d6b4a', '#b9e0a0', '#eaffdc'], accent: ['#eaffdc'], accentRate: 0.05,
    garland: { colors: ['#dff2d0'], turns: 0, rate: 0 },
    lights: ['#e6f5dc', '#c9e8ff'],
    topper: { kind: 'none' },
    fall: { kind: 'rain', colors: ['#a8c8e0'], count: 1300, speed: 2.4 },
    extras: [], calm: true,
  },
  duanwu: {
    name: '端午', title: '端午安康', sub: 'Dragon Boat Festival',
    bg: '#04140f', leaf: ['#0f5a2a', '#5fd36a', '#d9ff9e'], accent: ['#ffd76b'], accentRate: 0.06,
    garland: { colors: ['#ff3b3b', '#ffd23c', '#3cff7a', '#3cb4ff', '#ffffff'], turns: 5, rate: 0.09, multi: true },
    lights: ['#ff3b3b', '#ffd23c', '#3cb4ff'],
    topper: { kind: 'text', text: '粽', color: '#c8f57a' },
    fall: { kind: 'firefly', colors: ['#d8ff6a'], count: 200, speed: 0.15 },
    extras: [],
  },
  qixi: {
    name: '七夕', title: '七夕', sub: '金风玉露一相逢',
    bg: '#07061a', leaf: ['#5a2a8a', '#ff8ad0', '#ffe0f4'], accent: ['#ffe0f4', '#a8c8ff'], accentRate: 0.12,
    garland: { colors: ['#ffd0ec', '#d8e4ff'], turns: 4, rate: 0.06 },
    lights: ['#ff8ad0', '#a8c8ff', '#ffffff'],
    topper: { kind: 'heart', color: '#ff9ad6' },
    fall: { kind: 'firefly', colors: ['#ffd0ec', '#d8e4ff'], count: 220, speed: 0.12 },
    extras: ['milkyway'],
  },
  zhongqiu: {
    name: '中秋', title: '中秋快乐', sub: '但愿人长久 · 千里共婵娟',
    bg: '#060a1a', leaf: ['#7a5a14', '#ffd36b', '#fff2c4'], accent: ['#fff2c4'], accentRate: 0.12,
    garland: { colors: ['#fff2c4', '#ffe08a'], turns: 4, rate: 0.06 },
    lights: ['#ffcf5a', '#ff9a3c', '#fff4d6'],
    topper: { kind: 'star', color: '#fff1c4' },
    fall: { kind: 'osmanthus', colors: ['#ffcf4a', '#fff0a0'], count: 700, speed: 0.3 },
    extras: ['moon', 'skylanterns'],
  },
  guoqing: {
    name: '国庆', title: '国庆快乐', sub: 'National Day',
    bg: '#12040a', leaf: ['#a3121f', '#ff4040', '#ffd76b'], accent: ['#ffd76b'], accentRate: 0.14,
    garland: { colors: ['#ffd76b'], turns: 5, rate: 0.08 },
    lights: ['#ffd76b', '#ff3040'],
    topper: { kind: 'star', color: '#ffd76b' },
    fall: { kind: 'confetti', colors: ['#ffd76b', '#ff4040'], count: 500, speed: 0.45 },
    extras: ['fireworks'],
  },
  chongyang: {
    name: '重阳', title: '重阳安康', sub: '遍插茱萸 · 登高望远',
    bg: '#0f0a10', leaf: ['#8a5a0a', '#ffc83c', '#fff0a0'], accent: ['#ff4a3a'], accentRate: 0.07,
    garland: { colors: ['#fff0b0'], turns: 3, rate: 0.04 },
    lights: ['#ff4a3a', '#ffc83c'],
    topper: { kind: 'flower', color: '#ffd23c' },
    fall: { kind: 'petal', colors: ['#ffd23c', '#fff0a0'], count: 500, speed: 0.35 },
    extras: [],
  },
  dongzhi: {
    name: '冬至', title: '冬至', sub: '冬至大如年 · 人间小团圆',
    bg: '#070a1a', leaf: ['#1b4f7a', '#dff2ff', '#ffffff'], accent: ['#ffcf8a'], accentRate: 0.1,
    garland: { colors: ['#ffe2b0'], turns: 5, rate: 0.07 },
    lights: ['#ffcf8a', '#fff4d6'],
    topper: { kind: 'star', color: '#ffe2b0' },
    fall: { kind: 'snow', colors: ['#eef7ff'], count: 2600, speed: 0.8 },
    extras: [],
  },
  shengdan: {
    name: '圣诞', title: '圣诞快乐', sub: 'Merry Christmas',
    bg: '#050a1c', leaf: ['#0b7a4b', '#22c97a', '#8af5c6'], accent: ['#ffc964', '#fff1c9'], accentRate: 0.06,
    garland: { colors: ['#fff1c9', '#ffc964'], turns: 5, rate: 0.07 },
    lights: ['#ff4d5e', '#ffc964', '#9fd8ff', '#fff1c9'],
    topper: { kind: 'star', color: '#ffd98a' },
    fall: { kind: 'snow', colors: ['#dfeeff'], count: 1800, speed: 0.6 },
    extras: [],
  },
};

export const THEMES = {};
for (const [id, t] of Object.entries({ ...SEASONS, ...FESTIVALS })) THEMES[id] = { id, ...t };
export const SEASON_IDS = Object.keys(SEASONS);
export const FESTIVAL_IDS = Object.keys(FESTIVALS);

// ---------- 按日期选主题 ----------
const pad = (n) => String(n).padStart(2, '0');
const key = (d) => `${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const shift = (y, md, days) => {
  const [m, d] = md.split('-').map(Number);
  const t = new Date(y, m - 1, d + days);
  return t;
};
const inRange = (date, a, b) => date >= a && date <= b;
const day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

// 返回 [id, 开始, 结束, 节日当天]，都是当天 0 点。
// 开始/结束是换主题的时间段（比如圣诞从 20 日就开始装饰），倒计时数到「节日当天」。
function windowsFor(y) {
  const c = CALENDAR[y];
  if (!c) return [];
  const fixed = (md, before = 0, after = 0) => [shift(y, md, -before), shift(y, md, after), shift(y, md, 0)];
  return [
    ['yuandan', ...fixed('01-01', 0, 0)],
    ['yuandan', shift(y, '12-31', 0), shift(y, '12-31', 0), shift(y + 1, '01-01', 0)],   // 12 月 31 日提前进元旦主题，节日当天是下一年 1 月 1 日
    ['chunjie', shift(y, c.chuxi, 0), shift(y, c.chunjie, 6), shift(y, c.chunjie, 0)],    // 除夕到初七，倒计时数到正月初一
    ['yuanxiao', ...fixed(c.yuanxiao)],
    ['qingming', ...fixed(c.qingming)],
    ['duanwu', ...fixed(c.duanwu)],
    ['qixi', ...fixed(c.qixi)],
    ['zhongqiu', ...fixed(c.zhongqiu, 1, 1)],
    ['guoqing', ...fixed('10-01', 0, 6)],
    ['chongyang', ...fixed(c.chongyang)],
    ['dongzhi', ...fixed(c.dongzhi)],
    ['shengdan', ...fixed('12-25', 5, 1)],
  ];
}

function seasonFor(d) {
  const y = d.getFullYear(), c = CALENDAR[y];
  const k = key(d);
  if (!c) { const m = d.getMonth() + 1; return m <= 1 || m === 12 ? 'winter' : m <= 4 ? 'spring' : m <= 7 ? 'summer' : m <= 10 ? 'autumn' : 'winter'; }
  if (k < c.lichun) return 'winter';
  if (k < c.lixia) return 'spring';
  if (k < c.liqiu) return 'summer';
  if (k < c.lidong) return 'autumn';
  return 'winter';
}

export function pickTheme(date = new Date(), custom = []) {
  const d = day(date), y = d.getFullYear();
  for (const c of custom) {                                   // 自定义纪念日优先：{ md: '05-20', theme: 'qixi', title }
    if (c.md === key(d)) return { ...THEMES[c.theme || 'qixi'], title: c.title || THEMES[c.theme || 'qixi'].title, auto: true };
  }
  // 时间短的节日优先，比如重阳落在国庆假期里时显示重阳
  const wins = windowsFor(y).sort((p, q) => (p[2] - p[1]) - (q[2] - q[1]));
  for (const [id, a, b] of wins) if (inRange(d, a, b)) return withYear(THEMES[id], y, d);
  return withYear(THEMES[seasonFor(d)], y, d);
}

// 手动预览某个节日时，显示“下一次”的那个节日（比如 12 月预览春节，显示明年的生肖）
export function themeById(id, date = new Date()) {
  const t = THEMES[id];
  if (!t) return null;
  const d = day(date);
  let y = d.getFullYear();
  const ends = windowsFor(y).filter(([w]) => w === id).map(([, , b]) => b);
  if (ends.length && ends.every((b) => b < d) && id !== 'yuandan') y += 1;
  return withYear(t, y, y === d.getFullYear() ? d : new Date(y, 0, 1));
}

// 填入年份、生肖等变量
function withYear(t, y, d) {
  let yy = y;
  if (t.id === 'yuandan' && d.getMonth() === 11) yy = y + 1;  // 12 月 31 日显示下一年
  const c = CALENDAR[yy] || {};
  const fill = (s) => s.replace('{ganzhi}', c.ganzhi || '').replace('{zodiac}', c.zodiac || '').replace('{year}', yy);
  return { ...t, title: fill(t.title), sub: fill(t.sub), year: yy };
}

// 下一个节日（用于倒计时）。冬至、清明是节气，不做倒计时：12 月上旬要数的是圣诞，不是冬至
const NO_COUNTDOWN = new Set(['dongzhi', 'qingming']);
export function nextFestival(date = new Date()) {
  const d = day(date);
  let best = null;
  for (const y of [d.getFullYear(), d.getFullYear() + 1]) {
    for (const [id, , , at] of windowsFor(y)) {             // 数到节日当天，不是主题开始换的那天
      if (NO_COUNTDOWN.has(id)) continue;
      if (at > d && (!best || at < best.date)) best = { id, name: THEMES[id].name, date: at };
    }
  }
  if (best) best.days = Math.round((best.date - d) / 86400000);
  return best;
}

// 某个节日接下来（含今天）是哪一天，换景面板里用来排顺序、写日期
export function festivalDate(id, date = new Date()) {
  const d = day(date), y = d.getFullYear();
  return [y, y + 1].flatMap((k) => windowsFor(k)).filter(([w, , , at]) => w === id && at >= d).map((w) => w[3]).sort((a, b) => a - b)[0] || new Date(y + 9, 0, 1);
}
