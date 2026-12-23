// 圣诞的雪坡：树立在坡上，左边一条结冰的小溪和拱桥，右边是木屋和松林，坡下是亮着灯的小镇。能整圈转着看，每一面都有东西。其余 14 处在 vistas.js。
import * as THREE from 'three';
import { FLOOR, C } from './scenekit.js';
import { asset, scatter } from './models.js';
import { terrain, sstep, lerp, noise, fbm, level, mixC, seeded, drift, glows, forest, pineGeo } from './world.js';
import { Stage, lit } from './stage.js';
import { firs, snowMat } from './boughs.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);

export function shengdan(u, small, portrait) {
  const S = new Stage(u, small, portrait); S.sky({}, { fog: 0.0052 });
  const CB = S.p([5.4, -9.0, -0.50, 0.84], [9.6, -7.2, -0.48, 0.98]), LP = S.p([-3.2, -3.4], [-5.5, -1.9]), BN = S.p([-3.5, -1.3, 0.55], [-7.3, -0.4, 0.5]), BR = S.p([-6.6, -7.6, 0.30], [-10.6, -6.4, 0.34]), r0 = seeded(21);
  // 小溪：从左后方的山坡下来，穿过拱桥，往山谷流
  const bed = new THREE.CatmullRomCurve3([[-34, 26], [-24, 15], [-16.5, 7], [BR[0] - 1.2, BR[1] + 7], [BR[0], BR[1]], [BR[0] + 1.0, BR[1] - 7], [-7, -24], [-11, -36]].map(([x, z]) => V(x, 0, z))), P = bed.getSpacedPoints(90);
  const creek = (x, z) => { let m = 1e9; for (let i = 0; i < 90; i++) { const a = P[i], b = P[i + 1], dx = b.x - a.x, dz = b.z - a.z, t = Math.min(1, Math.max(0, ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz))), q = Math.hypot(x - a.x - dx * t, z - a.z - dz * t); if (q < m) m = q; } return m; };
  // 地形：树下平坦；正前方落进山谷，谷对面再升起来；右边和背后是长满松树的山坡，最远一圈是雪山
  const slope = (x, z) => {
    const d = Math.hypot(x, z), a = Math.atan2(x, -z), va = sstep(1.35, 0.75, Math.abs(a + 0.16)), soft = sstep(4, 13, d);
    const hill = 7.5 * sstep(13, 52, d) + 5 * sstep(45, 95, d), vale = -9.5 * sstep(11.5, 40, d) + 6.3 * sstep(46, 84, d) - 2.5 * sstep(88, 118, d);
    const roll = (Math.sin(x * 0.23 + 1.3) * Math.cos(z * 0.19) * 0.45 + Math.sin(x * 0.5 + z * 0.37) * 0.14) * soft + (fbm(x * 0.07 + 9, z * 0.07, 3) - 0.5) * 3.2 * sstep(16, 40, d);
    const peaks = sstep(96, 134, d) * (13 - 8.5 * va) * Math.pow(fbm(x * 0.035 + 4, z * 0.035 + 7, 4), 1.4) * 1.9; return lerp(hill, vale, va) + roll + peaks;
  };
  const kx = CB[0] - Math.sin(CB[2]) * 2.4 * CB[3], kz = CB[1] - Math.cos(CB[2]) * 2.4 * CB[3], flat = level(slope, [[kx, kz, 5.6 * CB[3]], [LP[0], LP[1], 1.2], [BN[0], BN[1], 1.8], [BR[0], BR[1], 3.4]]);
  const h = (x, z) => { const c = Math.hypot(x, z) > 48 ? 99 : creek(x, z); return flat(x, z) - 0.95 * sstep(2.0, 0.75, c); };
  // 松树的位置先定好，树脚下的雪跟着暗一点
  const near = S.p([[-8.6, -13.5, 5.0], [1.6, -14.4, 3.4], [11.2, -14.6, 7.2], [10.8, -4.2, 7.0], [-10.2, -3.4, 5.4], [-2.6, -15.2, 2.8], [10.2, 1.2, 6.2], [-10.4, 5.0, 5.6], [3.5, 14.5, 6.8], [-4.5, 15.5, 7.4]], [[-14.6, -10.6, 5.6], [-17.4, -6.4, 7.2], [-5.8, -14.2, 3.4], [2.8, -13.8, 3.2], [4.6, -15.2, 4.4], [16.8, -10.6, 7.8], [18.8, -5.4, 8.8], [14.4, -15.4, 6.2], [16.2, 1.4, 6.6], [13.4, 7.6, 7.4], [-14.2, 5.0, 6.4], [-9.4, 11.6, 7.2], [6.2, 15.4, 7.8], [-2.8, 17.2, 6.4], [20.5, 3.6, 8.2]]);
  const mid = [], far = []; { const q = seeded(77); const ok = (x, z, d, a) => { const v = Math.abs(a + 0.16) < 0.95; return noise(x * 0.12 + 7, z * 0.12 + 3) > (v ? 0.66 : 0.34) && (d > 48 || creek(x, z) > 2.4) && Math.hypot(x - kx, z - kz) > 7.5 && near.every((n) => Math.hypot(x - n[0], z - n[1]) > 2.2); };
    for (let i = 0; i < 4000 && mid.length < (small ? 64 : 120); i++) { const a = (q() * 2 - 1) * PI, d = 17 + Math.pow(q(), 1.2) * 26, x = Math.sin(a) * d, z = -Math.cos(a) * d; if (ok(x, z, d, a) && mid.every((n) => Math.hypot(x - n[0], z - n[1]) > 1.9)) mid.push([x, z, 4.2 + q() * 4.6]); }
    for (let i = 0; i < 9000 && far.length < (small ? 420 : 900); i++) { const a = (q() * 2 - 1) * PI, d = 43 + Math.pow(q(), 1.1) * 62, x = Math.sin(a) * d, z = -Math.cos(a) * d; if (ok(x, z, d, a)) far.push([x, z, 4.6 + q() * 4.4]); } }
  const roots = [...near.map(([x, z, t]) => [x, z, t * 0.30]), ...mid.map(([x, z, t]) => [x, z, t * 0.26])];
  const m = terrain({ r0: 0.01, r1: 140, a0: -PI, a1: PI, na: small ? 220 : 340, nr: small ? 110 : 170, pow: 1.75, h: (a, d, x, z) => FLOOR + h(x, z), mat: (() => { const t = snowMat(); t.defines.NOFADE = 1; t.customProgramCacheKey = () => 'snowground'; return t; })(), col: (y, s, a, d, n) => {
    const x = Math.sin(a) * d, z = -Math.cos(a) * d, c = mixC('#dcdcf8', '#ffffff', n * 1.1 + 0.15 + 0.35 * noise(x * 0.35 + z * 0.12, z * 1.1 - x * 0.3)); if (d < 48) { let k = 1; for (const [px, pz, r] of roots) { const q = Math.hypot(x - px, z - pz); if (q < r * 1.6) k *= 0.80 + 0.20 * sstep(r * 0.4, r * 1.6, q); } if (k < 1) c.lerp(C('#a8a8e8'), (1 - k) * 2.2); c.lerp(C('#b4c0f0'), 0.6 * sstep(1.9, 0.9, creek(x, z))); }
    return c.lerp(C('#8f84c4'), sstep(0.16, 0.36, s) * sstep(80, 105, d) * 0.85); } });
  m.renderOrder = -4; m.userData.noTap = true; S.g.add(m); S.lands.push(m.userData.y); S.laid = true; const H = (x, z) => S.up(x, z), G = (x, z) => FLOOR + H(x, z);
  // 冰面：一条弯弯的冰带，有深浅、白色的裂纹
  { const pos = [], col = [], idx = [], n = 150, W = 1.55, q = bed.getSpacedPoints(n), a = C('#7fb8ee'), b = C('#d6efff'), t = new THREE.Color(); for (let i = 0; i <= n; i++) { const p = q[i], d = q[Math.min(n, i + 1)].clone().sub(q[Math.max(0, i - 1)]).normalize(); for (let j = 0; j <= 6; j++) { const e = (j / 6 - 0.5) * 2, x = p.x - d.z * e * W, z = p.z + d.x * e * W; pos.push(x, FLOOR + flat(p.x, p.z) - 0.55, z); t.copy(a).lerp(b, Math.pow(Math.abs(e), 1.6) * 0.8 + noise(x * 0.9, z * 0.9) * 0.4).toArray(col, col.length); } } for (let i = 0; i < n; i++) for (let j = 0; j < 6; j++) { const k = i * 7 + j; idx.push(k, k + 7, k + 1, k + 1, k + 7, k + 8); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); const nn = g.attributes.normal; if (nn.getY(10) < 0) { for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]]; g.setIndex(idx); g.computeVertexNormals(); }
    const im = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, defines: { NOFADE: 1 } })); im.userData.keep = im.userData.noTap = true; im.receiveShadow = true; S.g.add(im);
    const cr = [], line = (x, y, z, a, L, w) => { let px = x, pz = z; for (let i = 0; i < 4; i++) { const b = a + (r0() - 0.5) * 0.9, qx = px + Math.cos(b) * L / 4, qz = pz + Math.sin(b) * L / 4, nx = -Math.sin(b) * w * (1 - i / 5), nz = Math.cos(b) * w * (1 - i / 5); cr.push(px - nx, y, pz - nz, qx + nx, y, qz + nz, px + nx, y, pz + nz, px - nx, y, pz - nz, qx - nx * 0.8, y, qz - nz * 0.8, qx + nx, y, qz + nz); px = qx; pz = qz; } };
    for (let i = 24; i < 128; i += 4) { const p = q[i]; line(p.x + (r0() - 0.5) * 1.1, FLOOR + flat(p.x, p.z) - 0.542, p.z + (r0() - 0.5) * 1.1, r0() * 6.28, 0.9 + r0() * 0.9, 0.022); }
    const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(cr, 3)); const cm = new THREE.Mesh(cg, new THREE.MeshBasicMaterial({ color: C('#eef8ff'), side: THREE.DoubleSide, transparent: true, opacity: 0.8 })); cm.userData.keep = cm.userData.noTap = true; S.g.add(cm); }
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
  { const gs = [1, 2].map((v) => pineGeo(v, 1, false, ['#1b4f6a', '#2f8494'])), mt = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }); for (const l of pie(far)) S.far(forest(gs, l.map(([x, z, t]) => [x, G(x, z) - 0.3, z, t]), mt, true)); }
  // 山谷对面的小镇：一层层的小房子，中间一座教堂，街上一盏盏灯
  const foot = (x, z, r) => { let m = G(x, z); for (let i = 0; i < 8; i++) m = Math.min(m, G(x + Math.cos(i * 0.785) * r, z + Math.sin(i * 0.785) * r)); return m; };   // 坡上的房子按最低的一角落地
  { const q = seeded(5), l = [], gl = []; const clear = (x, z, r) => l.every((n) => Math.hypot(x - n[0], z - n[1]) > r);
    l.push([-13, -62, 0.12, 3, 1.35]); for (let i = 0; i < 3000 && l.length < (small ? 34 : 52); i++) { const a = -0.16 + (q() * 2 - 1) * 0.80, d = 46 + q() * 36, x = Math.sin(a) * d, z = -Math.cos(a) * d; if (clear(x, z, 5.4) && noise(x * 0.07 + 2, z * 0.07) > 0.36) l.push([x, z, a * -1 + (q() - 0.5) * 0.9, Math.floor(q() * 3), 0.95 + q() * 0.3]); }
    for (let k = 0; k < 4; k++) { const s = l.filter((n) => n[3] === k); if (s.length) S.far(scatter('xmas', ['townA', 'townB', 'townC', 'chapel'][k], s.length, (i, M) => { const [x, z, ry, , e] = s[i]; M.makeRotationY(ry).scale(V(e, e, e)).setPosition(x, foot(x, z, 3.2 * e) - 0.1, z); }, { mat: (t, n) => { if (n === 'paper') t.emissiveIntensity = 0.9; } })); }
    for (const [x, z, ry] of l) gl.push([x + Math.sin(ry) * 3, G(x, z) + 1.6, z + Math.cos(ry) * 3, '#ff9c40', 5.5]); for (let i = 0; i < 40; i++) { const a = -0.16 + (q() * 2 - 1) * 0.85, d = 44 + q() * 40, x = Math.sin(a) * d, z = -Math.cos(a) * d; gl.push([x, G(x, z) + 1.4, z, i % 3 ? '#ffb860' : '#ffd8a0', 1.7]); } S.far(glows(u, gl, { k: 0.34, day: 1 })); }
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
