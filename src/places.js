// 圣诞的雪坡：树立在坡上，左边一条结冰的小溪和拱桥，右边是木屋和松林，坡下是亮着灯的小镇。能整圈转着看，每一面都有东西。其余 14 处在 vistas.js。
import * as THREE from 'three';
import { FLOOR, C } from './scenekit.js';
import { asset, scatter } from './models.js';
import { terrain, sstep, lerp, noise, fbm, ridged, level, mixC, seeded, drift, glows, river } from './world.js';
import { Stage, lit } from './stage.js';
import { firs, snowMat } from './boughs.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);

export function shengdan(u, small, portrait) {
  const S = new Stage(u, small, portrait); S.sky({}, { fog: 0.0052 });
  const CB = S.p([5.4, -9.0, -0.50, 0.84], [9.6, -7.2, -0.48, 0.98]), LP = S.p([-3.2, -3.4], [-5.5, -1.9]), BN = S.p([-3.5, -1.3, 0.55], [-7.3, -0.4, 0.5]), BR = S.p([-6.6, -7.6, 0.30], [-10.6, -6.4, 0.34]), r0 = seeded(21);
  // 小溪：从背后的雪山下来，绕过树的左边，穿过拱桥，流进山谷，经过小镇，一直往晚霞底下去
  const bed = new THREE.CatmullRomCurve3([[-74, 96], [-52, 76], [-55, 56], [-38, 42], [-35, 27], [-23, 16.5], [-17.5, 7], [BR[0] - 1.2, BR[1] + 7], [BR[0], BR[1]], [BR[0] + 1.0, BR[1] - 7], [-8.5, -24], [-13, -36], [-12, -49], [-9, -63], [-17, -80], [-23, -102], [-22, -134]].map(([x, z]) => V(x, 0, z))), NB = 420, P = bed.getSpacedPoints(NB), T = P.map((p, i) => P[Math.min(NB, i + 1)].clone().sub(P[Math.max(0, i - 1)]).normalize());
  const mid0 = P.reduce((m, p, i) => (Math.hypot(p.x - BR[0], p.z - BR[1]) < Math.hypot(P[m].x - BR[0], P[m].z - BR[1]) ? i : m), 0);
  // 离小溪中线多远（c），在哪一段（s）。同一个点会连着问好几次，记住上一次的
  const cr = { x: NaN, z: NaN, c: 0, s: 0 }, creekAt = (x, z) => { if (cr.x === x && cr.z === z) return cr; let m = 1e9, s = 0; for (let i = 0; i < NB; i++) { const a = P[i], ex = x - a.x, ez = z - a.z; if (ex * ex + ez * ez > 4 && i % 4) continue; const b = P[i + 1], dx = b.x - a.x, dz = b.z - a.z, t = Math.min(1, Math.max(0, (ex * dx + ez * dz) / (dx * dx + dz * dz))), qx = ex - dx * t, qz = ez - dz * t, q = qx * qx + qz * qz; if (q < m) { m = q; s = i + t; } } cr.x = x; cr.z = z; cr.c = Math.sqrt(m); cr.s = s; return cr; };
  const creek = (x, z) => creekAt(x, z).c, wide = (s) => { const k = s - mid0, near = sstep(14, 40, Math.abs(k)); return 1.5 + near * ((noise(s * 0.11, 3) - 0.45) * 0.9 + (k > 0 ? 2.6 * sstep(50, 230, k) : -0.3)); };
  // 地形：树下平坦；正前方落进山谷，谷对面再升起来；右边和背后是长满松树的山坡，最远一圈是雪山
  const slope = (x, z) => {
    const d = Math.hypot(x, z), a = Math.atan2(x, -z), va = sstep(1.35, 0.75, Math.abs(a + 0.16)), soft = sstep(4, 13, d);
    const hill = 7.5 * sstep(13, 52, d) + 5 * sstep(45, 95, d), open = sstep(2, 26, creek(x, z)), vale = -7.4 * sstep(11.5, 40, d) + (5.2 * sstep(46, 84, d) - 2.5 * sstep(88, 118, d)) * open - 1.6 * sstep(50, 120, d) * (1 - open);
    const roll = (Math.sin(x * 0.23 + 1.3) * Math.cos(z * 0.19) * 0.45 + Math.sin(x * 0.5 + z * 0.37) * 0.14) * soft + (fbm(x * 0.07 + 9, z * 0.07, 3) - 0.5) * 3.2 * sstep(16, 40, d);
    return lerp(hill, vale, va) + roll;
  };
  const kx = CB[0] - Math.sin(CB[2]) * 2.4 * CB[3], kz = CB[1] - Math.cos(CB[2]) * 2.4 * CB[3], flat = level(slope, [[kx, kz, 5.6 * CB[3]], [LP[0], LP[1], 1.2], [BN[0], BN[1], 1.8], [BR[0], BR[1], 3.4]]);
  // 水面高度：从桥下往上游只升、往下游只降
  const lv = P.map((p) => flat(p.x, p.z) - 0.55); for (let i = mid0 - 1; i >= 0; i--) lv[i] = Math.max(lv[i], lv[i + 1]); for (let i = mid0 + 1; i <= NB; i++) lv[i] = Math.min(lv[i], lv[i - 1]);
  for (let k = 0; k < 3; k++) for (let i = 1; i < NB; i++) if (Math.abs(i - mid0) > 8) lv[i] = (lv[i - 1] + lv[i] * 2 + lv[i + 1]) / 4;
  const lvAt = (s) => { const i = Math.min(NB - 1, Math.floor(s)); return lerp(lv[i], lv[i + 1], s - i); }, far0 = (x, z) => 1 + sstep(24, 90, Math.hypot(x, z)) * 1.8;
  // 岸：水边一道圆圆的雪唇，再慢慢接上坡。f 越远越宽，地面的格子在远处粗
  const bank = (x, z) => { const { c, s } = creekAt(x, z), w = wide(s), y = lvAt(s), f = far0(x, z), g = flat(x, z), e = c - w, lip = 0.10 * noise(x * 0.8, z * 0.8) * sstep(1.6, 0.4, Math.abs(e - 0.5)); return lerp(y - 0.22, g, Math.pow(sstep(-0.22, 1.5 * f, e), 0.72)) + lip * sstep(-0.1, 0.3, e); };
  const dig = (x, z) => { const { c, s } = creekAt(x, z), w = wide(s), f = far0(x, z); return Math.min(flat(x, z), lerp(flat(x, z), Math.min(lvAt(s), flat(x, z)) - 0.9, sstep(w + 1.7 * f, w + 0.5 * f, c))); };
  const h = dig;
  // 松树的位置先定好，树脚下的雪跟着暗一点
  const near = S.p([[-8.6, -13.5, 5.0], [1.6, -14.4, 3.4], [11.2, -14.6, 7.2], [10.8, -4.2, 7.0], [-10.2, -3.4, 5.4], [-2.6, -15.2, 2.8], [10.2, 1.2, 6.2], [-10.4, 5.0, 5.6], [3.5, 14.5, 6.8], [-4.5, 15.5, 7.4]], [[-14.6, -10.6, 5.6], [-17.4, -6.4, 7.2], [-5.8, -14.2, 3.4], [2.8, -13.8, 3.2], [4.6, -15.2, 4.4], [16.8, -10.6, 7.8], [18.8, -5.4, 8.8], [14.4, -15.4, 6.2], [16.2, 1.4, 6.6], [13.4, 7.6, 7.4], [-14.2, 5.0, 6.4], [-9.4, 11.6, 7.2], [6.2, 15.4, 7.8], [-2.8, 17.2, 6.4], [20.5, 3.6, 8.2]]);
  // 小镇围着教堂前的广场，一圈一圈往外盖，门都朝着广场；让开小溪
  const TC = [-28, -60], homes = [[TC[0], TC[1] - 4, 0.10, 4, 1.15]], lamps = [];
  { const q = seeded(5); [[12.5, 7, 0.5], [21.5, 12, 0.1], [31, 17, 0.35], [40, 20, 0.0]].forEach(([r, n, o], k) => { for (let i = 0; i < n; i++) { const a = (i + o + (q() - 0.5) * 0.30) / n * 2 * PI, R = r + (q() - 0.5) * 3.4, x = TC[0] + Math.sin(a) * R, z = TC[1] + Math.cos(a) * R * 0.86, d = Math.hypot(x, z), b = Math.atan2(x, -z); if (d < 42 || d > 92 || Math.abs(b + 0.16) > 0.90 || creek(x, z) < wide(creekAt(x, z).s) + 5.2 || homes.some((m) => Math.hypot(x - m[0], z - m[1]) < 7.2) || homes.length >= (small ? 24 : 40)) continue; const ry = Math.atan2(TC[0] - x, TC[1] - z); homes.push([x, z, (z < TC[1] ? ry : Math.abs(ry) > 2.2 ? ry + PI : ry) * 1 + (q() - 0.5) * 0.35, (i * 3 + k) % 4, 0.92 + q() * 0.26]); } });
    for (let i = 0, k = small ? 5 : 9; i < k; i++) { const a = i / k * 2 * PI + 0.2; lamps.push([TC[0] + Math.sin(a) * 7.6, TC[1] + 3 + Math.cos(a) * 6.4]); } for (let i = 0; i < 60 && lamps.length < (small ? 10 : 30); i++) { const a = q() * 2 * PI, r = 16 + q() * 20, x = TC[0] + Math.sin(a) * r, z = TC[1] + Math.cos(a) * r * 0.86; if (Math.hypot(x, z) > 42 && creek(x, z) > 5 && homes.every((m) => Math.hypot(x - m[0], z - m[1]) > 4.4) && lamps.every((m) => Math.hypot(x - m[0], z - m[1]) > 6)) lamps.push([x, z]); } }
  const mid = [], far = []; { const q = seeded(77); const ok = (x, z, d, a) => { const v = Math.abs(a + 0.16) < 0.95; return noise(x * 0.12 + 7, z * 0.12 + 3) > (v ? 0.66 : 0.34) && creek(x, z) > wide(creekAt(x, z).s) + 2.0 && homes.every((n) => Math.hypot(x - n[0], z - n[1]) > (d > 40 ? 4.6 : 0)) && Math.hypot(x - kx, z - kz) > 7.5 && near.every((n) => Math.hypot(x - n[0], z - n[1]) > 2.2); };
    for (let i = 0; i < 4000 && mid.length < (small ? 64 : 120); i++) { const a = (q() * 2 - 1) * PI, d = 17 + Math.pow(q(), 1.2) * 26, x = Math.sin(a) * d, z = -Math.cos(a) * d; if (ok(x, z, d, a) && mid.every((n) => Math.hypot(x - n[0], z - n[1]) > 1.9)) mid.push([x, z, 4.2 + q() * 4.6]); }
    for (let i = 0; i < 9000 && far.length < (small ? 420 : 900); i++) { const a = (q() * 2 - 1) * PI, d = 43 + Math.pow(q(), 1.1) * 62, x = Math.sin(a) * d, z = -Math.cos(a) * d; if (ok(x, z, d, a)) far.push([x, z, 4.6 + q() * 4.4]); } }
  const roots = [...near.map(([x, z, t]) => [x, z, t * 0.30]), ...mid.map(([x, z, t]) => [x, z, t * 0.26])];
  const m = terrain({ r0: 0.01, r1: 140, a0: -PI, a1: PI, na: small ? 220 : 340, nr: small ? 110 : 170, pow: 1.75, h: (a, d, x, z) => FLOOR + h(x, z), mat: (() => { const t = snowMat(); t.defines.NOFADE = 1; t.customProgramCacheKey = () => 'snowground'; return t; })(), col: (y, s, a, d, n) => {
    const x = Math.sin(a) * d, z = -Math.cos(a) * d, c = mixC('#dcdcf8', '#ffffff', n * 1.1 + 0.15 + 0.35 * noise(x * 0.35 + z * 0.12, z * 1.1 - x * 0.3)); if (d < 48) { let k = 1; for (const [px, pz, r] of roots) { const q = Math.hypot(x - px, z - pz); if (q < r * 1.6) k *= 0.80 + 0.20 * sstep(r * 0.4, r * 1.6, q); } if (k < 1) c.lerp(C('#a8a8e8'), (1 - k) * 2.2);  }
    for (const [hx, hz] of homes) { const q = Math.hypot(x - hx, z - hz); if (q < 7) c.lerp(C('#ffd2a8'), 0.42 * sstep(7, 2.6, q)); }   // 窗里的光落在门前的雪上
    return c; } });
  m.renderOrder = -4; m.userData.noTap = true; S.g.add(m); S.lands.push(m.userData.y, (x, z) => { const { c, s } = creekAt(x, z); return c < wide(s) + 1.5 * far0(x, z) ? FLOOR + bank(x, z) : null; }); S.laid = true; const H = (x, z) => S.up(x, z), G = (x, z) => FLOOR + H(x, z);
  // 两岸的雪：沿着小溪单独铺一条细密的雪带，外沿贴着地面，里沿圆圆地垂到水边
  { const pos = [], col = [], idx = [], E = [0, 0.12, 0.26, 0.42, 0.60, 0.80, 1.0, 1.25], c = new THREE.Color(), n = small ? NB : NB * 2; for (let i = 0; i <= n; i++) { const s = i / n * NB, k = Math.min(NB - 1, Math.floor(s)), p = P[k].clone().lerp(P[k + 1], s - k), d = T[k].clone().lerp(T[k + 1], s - k), w = wide(s), f = far0(p.x, p.z);
      for (const sd of [-1, 1]) E.forEach((e, j) => { const r = w - 0.24 + e * (1.75 * f + 0.24), x = p.x - d.z * sd * r, z = p.z + d.x * sd * r, g = m.userData.y(x, z) ?? FLOOR + flat(x, z), y = j === 7 ? g - 0.30 : Math.max(j > 4 ? g + 0.035 : -99, FLOOR + bank(x, z)); pos.push(x, y, z); c.copy(mixC('#a9b6ee', '#ffffff', sstep(-0.05, 0.42, e) * (0.86 + 0.2 * noise(x * 0.9, z * 0.9)))).toArray(col, col.length); }); }
    const N = E.length, R = N * 2; for (let i = 0; i < n; i++) for (const o of [0, N]) for (let j = 0; j < N - 1; j++) { const a = i * R + o + j, b = a + R; o ? idx.push(a, a + 1, b, a + 1, b + 1, b) : idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); if (g.attributes.normal.getY(N * 2 * mid0 + 5) < 0) { for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]]; g.setIndex(idx); g.computeVertexNormals(); }
    const s = new THREE.Mesh(g, m.material); s.userData.keep = s.userData.noTap = true; s.receiveShadow = true; s.frustumCulled = false; s.renderOrder = -4; S.g.add(s); }
  S.g.add(river(u, P, T, wide, (i) => FLOOR + lv[i], S.atm));
  // 背后一圈雪山：有山脊、有沟壑，陡的地方露出岩石；正前方留给晚霞
  { const top = (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, -z), va = sstep(1.25, 0.55, Math.abs(a + 0.16)), wx = x + (fbm(x * 0.03 + 5, z * 0.03, 3) - 0.5) * 26, wz = z + (fbm(x * 0.03, z * 0.03 + 8, 3) - 0.5) * 26, big = fbm(wx * 0.017 + 3, wz * 0.017 + 1, 2), r = ridged(wx * 0.021 + 11, wz * 0.021 + 4, 5); return Math.pow(sstep(92, 164, d), 1.15) * (1 - 0.86 * va) * (5 + 40 * Math.pow(big, 1.3) + 26 * Math.pow(r, 1.2) * (0.25 + big) + 13 * (ridged(wx * 0.062 + 3, wz * 0.062 + 9, 3) - 0.3) * (0.3 + big)); };
    const g = terrain({ r0: 96, r1: 176, a0: -PI, a1: PI, na: small ? 620 : 760, nr: small ? 68 : 84, pow: 1, h: (a, d, x, z) => { const b = Math.min(1, 132 / d); return FLOOR + (d < 134 ? slope(x, z) : slope(x * b, z * b)) - 1.2 * sstep(106, 97, d) + top(x, z); }, mat: m.material, col: (y, s, a, d, n) => mixC('#f2efff', '#ffffff', n).lerp(C('#6f68a4'), sstep(0.40, 0.52, s + (n - 0.5) * 0.18) * sstep(104, 122, d) * 0.80) });
    g.userData.noTap = true; g.userData.ground = false; g.renderOrder = -5; g.receiveShadow = false; S.far(g); }
  // 木屋：烟囱冒烟，窗里亮着灯
  { const [x, z, ry, k] = CB, c = lit(S, 'xmas', 'lodge', { tap: false }), y = G(x, z), at = (a, b, e) => V(a, b, e).multiplyScalar(k).applyAxisAngle(V(0, 1, 0), ry).add(V(x, y, z)); c.userData.noTap = true; c.position.set(x, y - 0.04, z); c.rotation.y = ry; c.scale.setScalar(k); S.g.add(c);
    const q = at(3.62, 7.9, -3.8); for (let i = 0; i < 26; i++) S.pb.add(q.x, q.y, q.z, C('#c8b0c8').multiplyScalar(0.2), 0.8, 3); S.shade(kx, kz, 12 * k, 0.4);
    const p = at(0, 2.2, 3.4); S.light('cabin', '#ffa850', 9, 9, p.x, p.y - FLOOR, p.z); S.lan.push(...[[-0.98, 2.15, 0.6, 2.4], [0.98, 2.15, 0.6, 2.4], [-2.05, 1.98, 0.5, 3.4], [2.05, 1.98, 0.5, 3.4], [0, 4.75, 0.5, 2.6]].map(([a, b, e, s]) => { const w = at(a, b, e); return [w.x, w.y, w.z, '#ffa040', s * k]; })); }
  // 路灯、长椅、拱桥、一小段篱笆
  { const [x, z] = LP, g = lit(S, 'xmas', 'lamppost', {}); S.at(g, x, 0, z, 0.2, 0.98); S.shade(x, z, 1.4, 0.4); S.lan.push([x, G(x, z) + 3.15, z, '#ffb050', 4.6]); S.light('lamp', '#ffbe6a', 10, 7.5, x, H(x, z) + 3.0, z); S.thing('parkbench', BN[0], 0, BN[1], { ry: BN[2], s: S.p(0.9, 1.1), shade: 3 }); }
  { const b = asset('xmas', 'bridge', { tap: false }), [x, z, ry] = BR; b.userData.noTap = true; b.position.set(x, FLOOR + flat(x, z) - 0.06, z); b.rotation.y = ry; S.g.add(b); }
  { const l = [], run = (x, z, a, n) => { for (let i = 0; i < n; i++) { l.push([x, z, a]); x += Math.cos(a) * 2.4; z -= Math.sin(a) * 2.4; a += (r0() - 0.5) * 0.08; } }; run(S.p(-3.6, -7.2), S.p(-9.6, -10.6), -0.10, S.p(2, 3)); run(S.p(11.4, 17), S.p(-1, 6.5), 1.25, 3); run(S.p(-8.8, -13.6), S.p(2.6, 9.4), -0.62, 3);
    S.add(scatter('xmas', 'rail', l.length, (i, M) => { const [x, z, a] = l[i], c = Math.cos(a) * 1.2, s = Math.sin(a) * 1.2, y0 = G(x - c, z + s), y1 = G(x + c, z - s); M.makeRotationFromEuler(new THREE.Euler(0, a, Math.atan2(y1 - y0, 2.4), 'YXZ')).setPosition(x, (y0 + y1) / 2 - 0.02, z); }, { shadow: true })); }
  // 带雪的石头
  { const l = S.p([[-5.6, -4.2, 0.9], [7.4, -3.2, 1.0], [-6.8, 2.8, 1.1], [2.4, -11.6, 0.7]], [[-8.7, -3.6, 0.9], [-12.6, -3.6, 1.2], [-12.4, -9.6, 0.9], [4.0, -9.4, 0.8], [14.8, -2.6, 1.2], [-11.4, 2.6, 1.0], [9.6, 9.6, 1.3], [-4.0, -12.2, 0.6]]);
    ['boulderA', 'boulderB', 'boulderC'].forEach((n, k) => { const q = l.filter((_, i) => i % 3 === k); if (q.length) S.add(scatter('xmas', n, q.length, (i, M) => { const [x, z, s] = q[i]; M.makeRotationY(i * 2.2 + k).scale(V(s, s, s)).setPosition(x, G(x, z) - 0.10 * s, z); }, { shadow: true })); }); }
  // 松林：近处、中景、远山上
  S.add(firs(near.map(([x, z, t]) => [x, G(x, z) - 0.12, z, t]))); // 按方向分成 8 份，看不见的方向整份不画
  const pie = (l) => { const o = Array.from({ length: 8 }, () => []); for (const p of l) o[Math.floor((Math.atan2(p[0], -p[1]) / PI / 2 + 0.5) * 7.999)].push(p); return o.filter((q) => q.length); };
  for (const l of pie(mid)) S.far(firs(l.map(([x, z, t]) => [x, G(x, z) - 0.2, z, t]), { low: true, cull: true }));
  for (const l of pie(far)) S.far(firs(l.map(([x, z, t]) => [x, G(x, z) - 0.2, z, t, 1.12]), { low: 2, cull: true }));
  // 山谷里的小镇：教堂、四种房子、一盏盏路灯，烟囱冒着烟
  const foot = (x, z, r) => { let m = G(x, z); for (let i = 0; i < 8; i++) m = Math.min(m, G(x + Math.cos(i * 0.785) * r, z + Math.sin(i * 0.785) * r)); return m; };   // 坡上的房子按最低的一角落地
  { const gl = []; for (let k = 0; k < 5; k++) { const s = homes.filter((n) => n[3] === k); if (s.length) S.far(scatter('xmas', ['townA', 'townB', 'townC', 'townD', 'chapel'][k], s.length, (i, M) => { const [x, z, ry, , e] = s[i]; M.makeRotationY(ry).scale(V(e, e, e)).setPosition(x, foot(x, z, 3 * e) + 0.05, z); }, { mat: (t, n) => { if (n === 'paper') t.emissiveIntensity = 0.95; } })); }
    homes.forEach(([x, z, ry, k, e], i) => { gl.push([x + Math.sin(ry) * 3.2 * e, G(x, z) + 1.8, z + Math.cos(ry) * 3.2 * e, '#ff9c40', 5]); if (k < 4 && i % 3 === 0) { const a = foot(x, z, 3) + 7.4 * e; for (let j = 0; j < 12; j++) S.pb.add(x - Math.cos(ry) * e, a, z + Math.sin(ry) * e, C('#c8b0c8').multiplyScalar(0.16), 1.1, 3); } });
    S.far(scatter('xmas', 'lamppost', lamps.length, (i, M) => { const [x, z] = lamps[i]; M.makeRotationY(i).scale(V(1.15, 1.15, 1.15)).setPosition(x, G(x, z) - 0.05, z); })); for (const [x, z] of lamps) gl.push([x, G(x, z) + 3.6, z, '#ffc070', 3.4]); S.far(glows(u, gl, { k: 0.34, day: 1 })); }
  // 脚印：从镜头前走到木屋门口，另一行拐去长椅
  { const l = [], walk = (pts, n) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => V(x, 0, z))); for (let i = 1; i < n; i++) { const p = c.getPointAt(i / n), t = c.getTangentAt(i / n), s = i % 2 ? 0.17 : -0.17; l.push([p.x - t.z * s, p.z + t.x * s, Math.atan2(t.x, t.z)]); } }, door = [CB[0] + Math.sin(CB[2]) * 3.1, CB[1] + Math.cos(CB[2]) * 3.1];
    walk([[S.p(1.2, 2), 13], [S.p(2.6, 3.4), 8], [S.p(4.1, 5.0), 3.8], [S.p(4.4, 6.6), -0.8], door], 34); walk([[S.p(0.4, 1), 12.4], [S.p(-1.8, -2.4), 8], [S.p(-4.4, -5.8), 4.6], [S.p(-3.4, -6.6), 1]], 24); if (!portrait) walk([[-7.4, -2], [-8.4, -4.6], [BR[0] + 2.6, BR[1] - 0.6]], 9);
    S.add(scatter('xmas', 'boot', l.length, (i, M) => { const [x, z, a] = l[i]; M.makeRotationY(a).setPosition(x, G(x, z) + 0.036, z); }, { mat: (t) => { t.defines = { ...t.defines, NOFADE: 1 }; t.customProgramCacheKey = () => 'snowground'; } })); }
  S.add(asset('cozy', 'snowman', { pos: [S.p(3.0, 6.1), G(S.p(3.0, 6.1), S.p(2.9, 2.6)), S.p(2.9, 2.6)], rotY: -0.35, scale: S.p(0.8, 0.95) })); S.shade(S.p(3.0, 6.1), S.p(2.9, 2.6), 2.4, 0.4);
  S.at(asset('outdoor', 'sled'), S.p(-3.5, -4.6), 0.02, S.p(4.1, 3.4), 0.55, S.p(0.72, 0.9), true); S.shade(S.p(-3.1, -4.6), S.p(3.6, 3.4), 2.6, 0.35);
  S.gifts([[-1.85, 2.9, 0.95, 0.74, '#d8394c', '#ffe3a0', 10, 0.3], [-0.7, 3.5, 0.66, 0.52, '#f4ecdf', '#d8394c', 13, -0.35], [0.7, 3.3, 0.86, 0.86, '#2f6fae', '#fff0cc', 10, 0.2], [1.95, 2.8, 0.74, 0.5, '#2f8a6c', '#ffd27a', 12, -0.4], [2.9, 1.7, 0.6, 0.6, '#f0a03c', '#fff4dc', 11, 0.7], [-2.9, 1.5, 0.62, 0.46, '#7a5ac0', '#ffe3a0', 12, -0.8], [-1.2, -3.2, 0.8, 0.6, '#d8394c', '#fff0cc', 13, 0.5], [1.4, -3.1, 0.66, 0.72, '#2f8a6c', '#ffe3a0', 11, -0.3]]);
  S.show('mailbox', S.p(3.3, 4.2), S.p(-2.2, -0.9), { ry: S.p(-0.4, -0.2), s: S.p(1.15, 1.15) });
  // 雪地里冒出来的小松苗
  S.add(firs(S.p([[-3.9, -5.6, 1.3], [4.9, 0.6, 0.9], [-5.4, 1.4, 1.1], [3.2, 7.4, 1.4]], [[-6.9, -5.6, 1.4], [-8.7, 1.9, 1.7], [-9.3, 2.7, 1.1], [3.8, -7.6, 1.2], [9.4, 3.8, 1.5], [10.3, 4.5, 1.0], [-3.4, 9.8, 1.6], [4.4, 10.8, 1.2]]).map(([x, z, t]) => [x, G(x, z) - 0.05, z, t, 1.25]), { low: true }));
  S.far(drift(u, small ? 420 : 900, { center: [0, 5, 0], box: [46, 24, 46], size: [0.07, 0.17], fall: 0.45, k: 0.95, cols: ['#ffffff', '#ffe4ea', '#e4e8ff'], hole: 4 }));
  { const f = [], r = seeded(8); for (let i = 0; i < 60; i++) { const a = r() * 6.28, d = 2.2 + r() * 2.4; f.push([Math.cos(a) * d, FLOOR + r() * 8.5, Math.sin(a) * d, ['#ffb347', '#ffd98a'][i % 2], 0.22 + r() * 0.16]); } S.far(glows(u, f, { sway: 0.5, k: 0.8, day: 1 })); }
  return S.end({ free: true, viewLimit: 0, tiltMin: -0.12, tilt0: 0.02, maxZoom: 1.55, floor: (x, z) => S.ground(x, z) });
}
