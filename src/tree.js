// 按主题生成树上每个粒子的位置、颜色、大小。粒子总数固定，换主题时只换属性，不重建几何体。
import * as THREE from 'three';

export const H = 7.2;
export const BASE = -3.6;
export const R = 3.1;
const TIERS = 7;
const rand = Math.random;
const C = (hex) => new THREE.Color(hex);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];

// 建模枝叶最外沿的半径（和 boughs.js 的 layout 对应）：照片、光球挂在这外面，不会被叶子盖住
export const rim = (t) => 3.15 * Math.max(0, ((7.236 - 7.2 * t) / 6.936 - 0.045) / 0.9) + 0.1;
export function envelope(t) {
  // t: 0 底部 → 1 顶部。分层让树像一层层的枝叶
  const tier = Math.min(TIERS - 1, Math.floor(t * TIERS));
  const s = 1 - (t * TIERS - tier);
  return R * (1 - t) * (0.58 + 0.42 * s) + 0.05;
}

export function scatterPoint() {
  const u = rand() * 2 - 1, a = rand() * Math.PI * 2;
  const r = 3.5 + Math.pow(rand(), 0.8) * 6.5;
  const k = Math.sqrt(1 - u * u);
  return [Math.cos(a) * k * r, u * r * 0.7, Math.sin(a) * k * r];
}

// ---------- 树顶装饰：返回 n 个二维点 [x, y, 颜色] ----------
function sampleCanvas(draw, n, size = 1.3) {
  const S = 128, cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const g = cv.getContext('2d');
  draw(g, S);
  const px = g.getImageData(0, 0, S, S).data, hits = [];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (px[(y * S + x) * 4 + 3] > 128) hits.push([x, y]);
  if (hits.length < 40) return null;
  return Array.from({ length: n }, () => {
    const [x, y] = pick(hits);
    return [((x + rand()) / S - 0.5) * size, (0.5 - (y + rand()) / S) * size];
  });
}

const text = (str, n, width) => sampleCanvas((g, S) => {
  g.fillStyle = '#fff';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `700 ${str.length > 1 ? S * 0.42 : S * 0.86}px "Tree Serif","Noto Serif SC","Songti SC","SimSun",serif`;
  g.fillText(str, S / 2, S / 2 + S * 0.04, S * 0.96);
}, n, width);

const TOPPERS = {
  star(n) {
    const SR = 0.55;
    const corner = (k) => { const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? SR * 0.42 : SR; return [Math.cos(a) * r, Math.sin(a) * r]; };
    return Array.from({ length: n }, () => {
      const k = Math.floor(rand() * 10), [x1, y1] = corner(k), [x2, y2] = corner(k + 1), f = rand();
      const fill = rand() < 0.45 ? rand() : 1;
      return [(x1 + (x2 - x1) * f) * fill, (y1 + (y2 - y1) * f) * fill, fill];
    });
  },
  heart(n) {
    return Array.from({ length: n }, () => {
      const t = rand() * Math.PI * 2, fill = rand() < 0.5 ? Math.sqrt(rand()) : 1;
      const x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      return [x * 0.036 * fill, y * 0.036 * fill + 0.05, fill];
    });
  },
  flower(n) {
    return Array.from({ length: n }, () => {
      if (rand() < 0.15) { const a = rand() * 6.283, r = rand() * 0.12; return [Math.cos(a) * r, Math.sin(a) * r, -1]; }
      const t = rand() * Math.PI * 2, r = 0.6 * Math.abs(Math.cos(2.5 * t)) * (rand() < 0.5 ? Math.sqrt(rand()) : 1);
      return [Math.cos(t) * r, Math.sin(t) * r, r / 0.6];
    });
  },
  moon(n) {
    return Array.from({ length: n }, () => {
      const a = rand() * 6.283, r = 0.55 * (rand() < 0.35 ? 1 : Math.sqrt(rand()));
      return [Math.cos(a) * r, Math.sin(a) * r, r / 0.55];
    });
  },
  lantern(n) {
    return Array.from({ length: n }, () => {
      const q = rand();
      if (q < 0.12) return [(rand() - 0.5) * 0.4, (rand() < 0.5 ? 0.38 : -0.38), -1];          // 金色上下盖
      if (q < 0.2) return [(rand() - 0.5) * 0.04, -0.42 - rand() * 0.35, -1];                  // 流苏
      const a = rand() * 6.283, r = rand() < 0.4 ? 1 : Math.sqrt(rand());
      return [Math.cos(a) * 0.48 * r, Math.sin(a) * 0.36 * r, r];
    });
  },
};

function topperPoints(theme, n) {
  const t = theme.topper || { kind: 'star' };
  if (t.kind === 'none') return [];
  let pts = null;
  if (t.kind === 'text') pts = text(t.text, n, 1.25);
  else if (t.kind === 'year') pts = text(String(theme.year || new Date().getFullYear()), n, 1.9);
  else if (TOPPERS[t.kind]) pts = TOPPERS[t.kind](n);
  return (pts || TOPPERS.star(n)).map(([x, y, f = 1]) => [x, y, f]);
}

// ---------- 主函数 ----------
export function buildTreeData(theme, N) {
  const tree = new Float32Array(N * 3), color = new Float32Array(N * 3);
  const size = new Float32Array(N), twinkle = new Float32Array(N), seed = new Float32Array(N);
  let i = 0;
  const tmp = new THREE.Color();
  const put = (x, y, z, c, s, tw, sd = rand()) => {
    if (i >= N) return;
    tree.set([x, y, z], i * 3); color.set([c.r, c.g, c.b], i * 3);
    size[i] = s; twinkle[i] = tw; seed[i] = sd; i++;
  };
  const [cBase, cTop, cHi] = theme.leaf.map(C);
  const accents = (theme.accent || []).map(C);
  const lights = (theme.lights || ['#ffffff']).map(C);

  // 1) 树顶装饰
  const nTop = theme.topper?.kind === 'none' ? 0 : Math.floor(N * 0.025);
  const top = BASE + H + 0.5;
  const tc = C(theme.topper?.color || '#ffd98a'), gold = C('#ffd27a'), warm = C('#fff6dc');
  for (const [x, y, f] of topperPoints(theme, nTop)) {
    if (f < 0) tmp.copy(gold);
    else tmp.copy(warm).lerp(tc, 0.35 + 0.65 * Math.min(1, f));
    put(x, top + y, (rand() - 0.5) * 0.08, tmp.clone(), 0.08 + rand() * 0.06, 0.25, 0.95 + rand() * 0.05);
  }
  // 树顶装饰是平面图案（星、心、福字、年份…），标记出来让它始终正对镜头，转到侧面不会变成一条线、转到背面不会左右反
  const face = new Float32Array(N);
  face.fill(1, 0, i);

  // 2) 灯笼（春节、元宵）：每个灯笼是一小团红色粒子加金色顶
  if (theme.lantern) {
    const red = C('#ff2a36');
    for (let k = 0; k < 26; k++) {
      const t = 0.08 + (k / 26) * 0.78, a = k * 2.4 + rand() * 0.4, r = envelope(t) * 1.03;
      const cx = Math.cos(a) * r, cz = Math.sin(a) * r, cy = BASE + t * H - 0.12;
      for (let j = 0; j < 34; j++) {
        const q = rand();
        if (q < 0.15) put(cx + (rand() - 0.5) * 0.12, cy + 0.14, cz, gold, 0.07, 0.3);
        else { const u = rand() * 6.283, v = Math.sqrt(rand()); put(cx + Math.cos(u) * 0.13 * v, cy + Math.sin(u) * 0.1 * v, cz + (rand() - 0.5) * 0.08, red, 0.1 + rand() * 0.05, 0.5); }
      }
    }
  }

  // 3) 螺旋灯带
  const g = theme.garland || { colors: ['#ffffff'], turns: 0, rate: 0 };
  const gColors = g.colors.map(C);
  const nG = g.turns ? Math.floor(N * g.rate) : 0;
  for (let k = 0; k < nG; k++) {
    const f = k / nG, t = 0.03 + f * 0.9, a = f * Math.PI * 2 * g.turns;
    const r = envelope(t) * 1.02 + 0.06, j = () => (rand() - 0.5) * 0.08;
    // 五彩丝线：几股颜色并排；普通灯带：颜色随机混合
    const c = g.multi ? gColors[k % gColors.length] : tmp.copy(gColors[0]).lerp(pick(gColors), rand()).clone();
    put(Math.cos(a) * r + j(), BASE + t * H + j() + (g.multi ? (k % gColors.length) * 0.03 : 0), Math.sin(a) * r + j(), c, 0.07 + rand() * 0.05, 0.5, t * 0.5 + rand() * 0.5);
  }

  // 4) 彩灯
  const nL = Math.floor(N * 0.025);
  for (let k = 0; k < nL; k++) {
    const t = rand() * 0.92, a = rand() * Math.PI * 2, r = envelope(t) * (0.92 + rand() * 0.1);
    put(Math.cos(a) * r, BASE + t * H, Math.sin(a) * r, lights[k % lights.length], 0.2 + rand() * 0.14, theme.calm ? 0.4 : 1);
  }

  // 5) 地面光环
  const nGround = Math.floor(N * 0.07);
  const gc = accents[0] || cHi;
  for (let k = 0; k < nGround; k++) {
    const a = rand() * Math.PI * 2, r = 0.4 + Math.pow(rand(), 0.6) * 4.4;
    tmp.copy(gc).multiplyScalar(0.18 + 0.3 * (1 - r / 4.8));
    put(Math.cos(a) * r, BASE - 0.05 + (rand() - 0.5) * 0.06, Math.sin(a) * r, tmp.clone(), 0.04 + rand() * 0.04, 0.6);
  }

  // 6) 剩下的全部是枝叶
  const sprout = theme.sprout ? C(theme.sprout) : null;
  while (i < N) {
    const t = Math.pow(rand(), 1.25);
    const env = envelope(t), r = env * Math.pow(rand(), 0.33), a = rand() * Math.PI * 2;
    const surface = r / env;
    if (accents.length && rand() < theme.accentRate * surface) tmp.copy(pick(accents));
    else if (sprout && rand() < theme.sproutRate) tmp.copy(sprout);
    else tmp.copy(cBase).lerp(cTop, t * 0.7 + rand() * 0.3).lerp(cHi, surface > 0.92 ? rand() * 0.5 : 0);
    put(Math.cos(a) * r, BASE + t * H, Math.sin(a) * r, tmp.clone(), 0.06 + rand() * 0.06, 0.25, t * 0.6 + rand() * 0.4);
  }
  return { tree, color, size, twinkle, seed, face };
}
