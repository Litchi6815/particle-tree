// 远景：成片的林子、一直铺到远处的草和花、田边的树篱。镜头绕一圈也看不到的背坡不种，省下来的都用在看得见的地方。
import * as THREE from 'three';
import { FLOOR, C } from './scenekit.js';
import { sstep, lerp, seeded, noise } from './world.js';
import { PI, V, carpet, windy, pie } from './realm.js';
import { scatter } from './models.js';

// 地平线表：每个方向上，从镜头看过去前面的坡挡到多高。see(x, z, 高) 说这个地方露不露头
export function horizon(G, { r = 24, eye = 12, d1 = 160 } = {}) {
  const A = 160, J = 60, T = new Float32Array(A * (J + 1)), rad = (j) => 7 + (d1 - 7) * Math.pow(j / J, 1.25);
  for (let i = 0; i < A; i++) { const a = i / A * PI * 2, c = Math.cos(a), s = Math.sin(a); let m = -9; for (let j = 0; j <= J; j++) { T[i * (J + 1) + j] = m; const d = rad(j); m = Math.max(m, (G(c * d, s * d) - FLOOR - eye) / (d + r)); } }
  return (x, z, top = 5) => { const d = Math.hypot(x, z); if (d < 9) return true; const i = Math.floor(((Math.atan2(z, x) / PI / 2 + 1) % 1) * A) % A, j = Math.min(J, Math.floor(Math.pow(Math.max(0, (d - 5 - 7) / (d1 - 7)), 1 / 1.25) * J)); return (G(x, z) + top - FLOOR - eye) / (d + r) > T[i * (J + 1) + j] + 0.004; };
}
// 一批同样的东西按方向分成几份；l = [[x, y, z, 转角, 大小 | [宽, 高, 厚], 颜色]…]，颜色可以是 THREE.Color
export const put = (S, pack, name, l, { slices = 8, near = false, mat = null, ...o } = {}) => pie(l.map((e) => [e[0], e[2], e]), slices).map((s) => { const q = s.map((e) => e[2]), g = scatter(pack, name, q.length, (i, M, c) => { const [x, y, z, ry = 0, k = 1, t = '#ffffff'] = q[i]; M.makeRotationY(ry).scale(Array.isArray(k) ? V(...k) : V(k, k, k)).setPosition(x, y, z); t.isColor ? c.copy(t) : c.set(t); }, { mat, ...o }); near ? S.add(g) : S.far(g); return g; });
// 林子。kinds = [[模型, 占多少, [颜色…], 大小]…]，同一种树会聚在一起长
export function forest(S, G, { step = 4.4, d0 = 46, d1 = 128, ok = () => true, kinds, size = [0.66, 1.36], seed = 71, see = horizon(G), slices = 8, sink = 1.55, clump = 0.042, ...o } = {}) {
  const K = {}, T = kinds.reduce((a, k) => a + k[1], 0), st = step * (S.small ? 1.42 : 1);
  for (const [x, z, a, b] of carpet(st, seed, d0, d1, ok)) { const s = lerp(size[0], size[1], b) * (S.small ? 1.18 : 1); if (!see(x, z, 6 * s)) continue; let r = Math.min(0.999, Math.max(0, (noise(x * clump + 3, z * clump + 9) - 0.5) * 1.7 + 0.5 + (a - 0.5) * 0.62)) * T, k = kinds[0]; for (const e of kinds) { k = e; if ((r -= e[1]) < 0) break; } const e = s * (k[3] || 1); (K[k[0]] ??= []).push([x, G(x, z) - sink * e, z, a * 40, [e * (0.92 + 0.2 * a), e * (0.90 + 0.24 * ((a * 7) % 1)), e * (0.92 + 0.2 * a)], k[2][Math.floor(b * 97) % k[2].length]]); }
  return Object.entries(K).flatMap(([n, l]) => put(S, 'plant', n, l, { slices, ...o }));
}
// 草一直铺到远处。tint(x, z) 是那里地面的颜色，草跟着它走，所以看不出从哪儿开始种的；flowers = [[颜色…], 哪里开 (x, z) => 0~1, 疏密]
export function meadow(S, G, { ok = () => true, tint, d0 = 11, d1 = 32, d2 = 82, seed = 5, step = 0.95, tall = 1, wind = 1, flowers = [], hay = 0, see = horizon(G), lift = 1.32, warm = null, grass = ['turf', 'turf2'], cap = 62 } = {}) {
  const f = S.small ? 1.34 : 1, W = windy(S, wind), q = seeded(seed), c = new THREE.Color(), hue = (x, z, a) => { c.copy(tint(x, z)).multiplyScalar(lift * (0.90 + 0.22 * a)); if (warm) c.lerp(C(warm), 0.22 * a); return c.clone(); };
  const e1 = S.small ? Math.min(24, d1) : d1, e2 = S.small ? Math.min(cap, d2) : d2;
  put(S, 'plant', grass[0], carpet(step * f, seed, d0, e1, (x, z, d) => ok(x, z, d) && see(x, z, 0.6)).map(([x, z, a, b]) => [x, G(x, z) - 0.03, z, a * 6.28, [0.85 + b * 0.5, (0.62 + 0.66 * a) * tall, 0.85 + b * 0.5], hue(x, z, b)]), { slices: 8, mat: W });
  put(S, 'plant', grass[1], carpet(step * 1.75 * f, seed + 1, e1 - 1.5, e2, (x, z, d) => ok(x, z, d) && see(x, z, 0.8)).map(([x, z, a, b]) => { const k = 1 + 0.5 * sstep(e1, e2, Math.hypot(x, z)); return [x, G(x, z) - 0.05, z, a * 6.28, [(0.85 + b * 0.5) * k, (0.72 + 0.62 * a) * tall * k, (0.85 + b * 0.5) * k], hue(x, z, b)]; }), { slices: 10, mat: W });
  if (hay) put(S, 'plant', 'hay', carpet(1.7 * f, seed + 2, d0 + 1, e1 + 12, (x, z, d) => ok(x, z, d) && see(x, z, 1) && noise(x * 0.09 + 31, z * 0.09 + 7) > 1 - hay).map(([x, z, a, b]) => [x, G(x, z) - 0.05, z, a * 6.28, [0.9 + b * 0.5, (0.7 + a * 0.5) * tall, 0.9 + b * 0.5], hue(x, z, 1).lerp(C('#fff0c0'), 0.25)]), { slices: 8, mat: W });
  flowers.forEach(([cols, on, sp = 1.5, h = 1], i) => { for (const [n, st, a0, a1, y] of [['dots', sp * f, d0, e1, 0.02], ['dots2', sp * 1.9 * f, e1 - 1, e2, 0.10]]) put(S, 'plant', n, carpet(st, seed + 7 + i * 3, a0, a1, (x, z, d) => ok(x, z, d) && on(x, z, d) > q() && see(x, z, 0.8)).map(([x, z, a, b]) => [x, G(x, z) + y * h, z, a * 6.28, [0.8 + b * 0.55, h, 0.8 + b * 0.55], cols[Math.floor(a * 97) % cols.length]]), { slices: 8, mat: W }); });
}
// 沿着线种树篱、灌木。lines = [[[x, z]…]…]
export function hedges(S, G, lines, { name = 'shrub3', gap = 1.5, cols = ['#ffffff', '#e8f4d0', '#d0ecc0'], size = [0.8, 1.25], seed = 9, see = horizon(G), ok = () => true, skip = 0.12 } = {}) {
  const q = seeded(seed), l = []; for (const ln of lines) for (let i = 0; i + 1 < ln.length; i++) { const [a, b] = ln[i], [c, d] = ln[i + 1], L = Math.hypot(c - a, d - b), n = Math.max(1, Math.round(L / (gap * (S.small ? 1.3 : 1)))); for (let k = 0; k < n; k++) { const t = (k + q() * 0.6) / n, x = lerp(a, c, t) + (q() - 0.5) * 0.7, z = lerp(b, d, t) + (q() - 0.5) * 0.7, s = lerp(size[0], size[1], q()); if (q() < skip || !ok(x, z) || !see(x, z, 1.4)) continue; l.push([x, G(x, z) - 0.12, z, q() * 6.28, [s * 1.15, s, s * 1.15], cols[Math.floor(q() * cols.length)]]); } }
  return l.length ? put(S, 'plant', name, l, { slices: 8 }) : [];
}
// 田块：把远处的坡分成一块块地。返回 (x, z) => { id, edge }，edge 是离田边多远；lines 是田埂的线，拿去种树篱
export function fields(size, turn, seed = 1, jitter = 0.26) {
  const c = Math.cos(turn), s = Math.sin(turn), H = (i, j, k) => { const v = Math.sin(i * 127.1 + j * 311.7 + k * 74.7 + seed * 13.3) * 43758.5453; return v - Math.floor(v); }, P = (i, j) => [(i + (H(i, j, 1) - 0.5) * jitter * 2) * size, (j + (H(i, j, 2) - 0.5) * jitter * 2) * size * 0.72], W = ([u, v]) => [u * c - v * s, u * s + v * c];
  const at = (x, z) => { const u = x * c + z * s, v = -x * s + z * c, i0 = Math.floor(u / size), j0 = Math.floor(v / size / 0.72); for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) { const q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]; let e = 1e9, ok = true; for (let k = 0; k < 4; k++) { const [ax, ay] = q[k], [bx, by] = q[(k + 1) % 4], L = Math.hypot(bx - ax, by - ay), g = ((bx - ax) * (v - ay) - (by - ay) * (u - ax)) / L; if (g < 0) { ok = false; break; } e = Math.min(e, g); } if (ok) return { id: H(i, j, 3), edge: e, dir: turn + (H(i, j, 4) > 0.5 ? PI / 2 : 0) }; } return { id: 0, edge: 0, dir: turn }; };
  const lines = (d0, d1) => { const o = [], n = Math.ceil(d1 / size / 0.72) + 1, k = ([x, z]) => { const d = Math.hypot(x, z); return d > d0 && d < d1; }; for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const a = W(P(i, j)), b = W(P(i + 1, j)), e = W(P(i, j + 1)); if (k(a) && k(b) && H(i, j, 5) > 0.24) o.push([a, b]); if (k(a) && k(e) && H(i, j, 6) > 0.24) o.push([a, e]); } return o; };
  return { at, lines };
}
