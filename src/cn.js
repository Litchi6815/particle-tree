// 中式建筑和器物：翘角瓦顶、厅堂、亭子、石拱桥、粉墙黛瓦的民居、灯笼。
import * as THREE from 'three';
import { FLOOR, C, std, box, roundBox, cyl, sphere, canvasTex } from './scenekit.js';
import { mergeGeos, vcMat, mixC, noise, sstep, lerp, seeded } from './world.js';

const TILE = ['#2b3238', '#3d464d'];
// 两坡瓦顶：屋面往下是凹的曲线，四角往上翘，一垄垄的筒瓦是真的起伏。snow 0~1 是积雪多少
export function gableRoof(w, d, h, { lift = 0.5, snow = 0, tile = TILE, rib = 0.36, ridge = '#262c31', low = false } = {}) {
  const nu = Math.max(12, Math.round(w / rib) * (low ? 1 : 4)), nv = low ? 6 : 20, list = [], Y = (x, s) => h * Math.pow(1 - Math.abs(s), 1.32) + lift * Math.pow(Math.abs(2 * x / w), 5) * Math.pow(Math.abs(s), 1.5);
  const cap = (x, z, ny) => snow * sstep(0.42, 0.6, noise(x * 0.9 + 9, z * 1.2) * 0.75 + ny * 0.3);
  for (const side of [1, -1]) {
    const pos = [], idx = [], W = nu + 1;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const x = (i / nu - 0.5) * w, s = j / nv; pos.push(x * (1 + 0.03 * s), Y(x, s) + (low ? 0 : 0.055 * Math.abs(Math.cos(Math.PI * i / 4))), side * s * d / 2 * (1 + 0.05 * Math.pow(Math.abs(2 * x / w), 6))); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const p = j * W + i; side > 0 ? idx.push(p, p + W, p + 1, p + 1, p + W, p + W + 1) : idx.push(p, p + 1, p + W, p + 1, p + W + 1, p + W); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    list.push([g, (x, y, z, ny) => mixC(mixC(tile[0], tile[1], 0.5 + 0.5 * Math.cos(2 * Math.PI * (x / (w * 1.03) + 0.5) * nu / 4) * 0.8), '#eef4fb', cap(x, z, ny))]);
    if (low) continue;
    const und = g.clone(); und.translate(0, -0.12, 0); const ix = Array.from(und.index.array); for (let k = 0; k < ix.length; k += 3) [ix[k], ix[k + 1]] = [ix[k + 1], ix[k]]; und.setIndex(ix); und.computeVertexNormals(); list.push([und, '#5a2a22']);
    if (!low) for (let i = 0; i <= nu; i += 4) { const x = (i / nu - 0.5) * w * 1.03; list.push([new THREE.CylinderGeometry(0.085, 0.085, 0.08, 10).rotateX(Math.PI / 2).translate(x, Y(x / 1.03, 1) + 0.02, side * d / 2 * (1 + 0.05 * Math.pow(Math.abs(2 * x / w / 1.03), 6))), '#4a555c']); }
  }
  const rd = []; for (let i = 0; i <= 16; i++) { const x = (i / 16 - 0.5) * w * 0.98; rd.push(new THREE.Vector3(x, h + 0.12 + 0.5 * lift * Math.pow(Math.abs(2 * x / w), 6), 0)); }
  list.push([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rd), 24, 0.17, 7), (x, y, z, ny) => mixC(ridge, '#eef4fb', ny > 0.35 ? snow : 0)]);
  for (const s of [-1, 1]) { list.push([new THREE.SphereGeometry(0.26, 10, 8).scale(0.7, 1.35, 0.7).translate(s * w * 0.49, h + 0.42 + 0.4 * lift, 0), ridge]); for (const k of [1, -1]) { const e = []; for (let j = 0; j <= 8; j++) { const t = j / 8; e.push(new THREE.Vector3(s * w * 0.5 * (1 + 0.03 * t), Y(w / 2, t) + 0.1 + (t > 0.85 ? 0.2 * (t - 0.85) / 0.15 : 0), k * t * d / 2 * 1.05)); } list.push([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(e), 14, 0.1, 6), (x, y, z, ny) => mixC(ridge, '#eef4fb', ny > 0.4 ? snow : 0)]); } }
  return mergeGeos(list);
}
// 攒尖顶（亭子、塔）：n 条脊
export function spireRoof(R, h, n = 6, { lift = 0.45, snow = 0, tile = TILE, tip = true, tipCol = '#c39a4a', low = false } = {}) {
  const per = low ? 8 : 20, N = n * per, M = low ? 6 : 14, pos = [], idx = [], list = [], rad = (a) => { const s = 2 * Math.PI / n, q = ((a % s) + s) % s - s / 2; return Math.cos(Math.PI / n) / Math.cos(q); };
  const Y = (t, a) => { const s = 2 * Math.PI / n, q = Math.abs((((a % s) + s) % s) / s - 0.5) * 2; return h * Math.pow(1 - t, 1.55) + lift * Math.pow(q, 6) * t * t; };
  for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const a = i / N * 6.2832, t = j / M, r = R * t * rad(a) * (1 + 0.05 * Math.pow(t, 3)); pos.push(Math.cos(a) * r, Y(t, a) + 0.045 * Math.abs(Math.cos(Math.PI * i / 4)) * sstep(0.1, 0.4, t), Math.sin(a) * r); }
  const W = N + 1; for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const p = j * W + i; idx.push(p, p + 1, p + W, p + 1, p + W + 1, p + W); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  list.push([g, (x, y, z, ny) => mixC(mixC(tile[0], tile[1], noise(x * 5, z * 5)), '#eef4fb', snow * sstep(0.42, 0.6, noise(x * 1.1 + 9, z * 1.1) * 0.75 + ny * 0.3))]);
  const un = g.clone(), ix = Array.from(un.index.array); for (let k = 0; k < ix.length; k += 3) [ix[k], ix[k + 1]] = [ix[k + 1], ix[k]]; un.setIndex(ix); un.translate(0, -0.1, 0); un.computeVertexNormals(); list.push([un, '#5a2a22']);
  for (let k = 0; k < n; k++) { const a = k / n * 6.2832, e = []; for (let j = 0; j <= 8; j++) { const t = 0.04 + j / 8 * 0.99, r = R * t * 1.05; e.push(new THREE.Vector3(Math.cos(a) * r, Y(Math.min(1, t), a) + 0.08 + (j === 8 ? 0.16 : 0), Math.sin(a) * r)); } list.push([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(e), 14, 0.075 + R * 0.008, 6), (x, y, z, ny) => mixC('#262c31', '#eef4fb', ny > 0.4 ? snow : 0)]); }
  if (tip) list.push([new THREE.SphereGeometry(R * 0.07, 12, 10).translate(0, h + R * 0.06, 0), tipCol], [new THREE.CylinderGeometry(0.01, R * 0.035, R * 0.22, 8).translate(0, h + R * 0.2, 0), tipCol]);
  return mergeGeos(list);
}
// 透着灯光的花格窗
export const lattice = (kind = 0, frame = '#6a1c18') => canvasTex('lat' + kind + frame, [256, 384], (c, W, H) => {
  const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#ffcf80'); gr.addColorStop(1, '#ffae52'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
  c.strokeStyle = frame; c.fillStyle = frame; c.lineWidth = 9; const h0 = H * 0.66;
  if (kind === 0) for (let i = -8; i < 12; i++) { c.beginPath(); c.moveTo(i * 40, 0); c.lineTo(i * 40 + h0, h0); c.moveTo(i * 40, 0); c.lineTo(i * 40 - h0, h0); c.stroke(); }
  if (kind === 1) { for (let x = 0; x <= W; x += 43) c.fillRect(x - 4, 0, 8, h0); for (const y of [0.14, 0.32, 0.5]) c.fillRect(0, H * y, W, 8); }
  if (kind === 2) for (let y = 30; y < h0; y += 64) for (let x = 32; x < W; x += 64) { c.strokeRect(x - 30, y - 30, 60, 60); c.beginPath(); c.arc(x, y, 17, 0, 7); c.stroke(); }
  c.fillRect(0, h0, W, H - h0); c.strokeStyle = 'rgba(230,170,90,.55)'; c.lineWidth = 4; c.strokeRect(26, h0 + 22, W - 52, H - h0 - 44); c.beginPath(); c.arc(W / 2, h0 + (H - h0) / 2, 22, 0, 7); c.stroke();
  c.strokeStyle = frame; c.lineWidth = 16; c.strokeRect(0, 0, W, H);
});
export function paperGlow(atm, kind, k = 0.85, frame) { const t = lattice(kind, frame); return atm.lamp(new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: C('#ffb060'), emissiveIntensity: k, roughness: 0.8 })); }

// 厅堂：台基、红柱、彩画额枋、满面花格门窗，瓦顶。原点在台基正面中央地面，朝 +z
export function hall(atm, { w = 13, d = 6, wallH = 4.4, roofH = 3, bays = 5, snow = 0, base = 0.6, col = '#8e2018', lift = 0.8, k = 0.85, doors = true } = {}) {
  const g = new THREE.Group(), red = std(col, { roughness: 0.45 }), stone = std('#8f8a84', { roughness: 0.95 }), P = 1.3;
  const bs = box(w + 1.4, base, d + 1.6, stone, 0, base / 2, -d / 2); g.add(bs); for (let i = 0; i < 3; i++) g.add(box(3.4, base / 3, 0.4 * (3 - i), stone, 0, base * (i + 0.5) / 3, 0.8 + 0.2 * (3 - i)));
  const bw = w / bays, inst = [];
  for (let i = 0; i <= bays; i++) { const x = -w / 2 + i * bw; const c = cyl(0.21, 0.23, wallH, red, 18); c.position.set(x, base + wallH / 2, 0); g.add(c); const q = cyl(0.34, 0.38, 0.16, stone, 18); q.position.set(x, base + 0.08, 0); g.add(q); }
  const mats = [0, 2].map((n) => paperGlow(atm, n, k));
  for (let i = 0; i < bays; i++) for (let j = 0; j < 2; j++) { const mid = i === (bays - 1) / 2 && doors, p = new THREE.Mesh(new THREE.PlaneGeometry(bw / 2 - 0.05, wallH - 0.7), mats[mid ? 1 : 0]); p.position.set(-w / 2 + (i + 0.25 + j * 0.5) * bw, base + (wallH - 0.7) / 2, -P); g.add(p); }
  g.add(box(w, wallH, 0.1, std('#4a1a14'), 0, base + wallH / 2, -P - 0.1)); for (const s of [-1, 1]) g.add(box(0.3, wallH, d - P, std('#7a7068', { roughness: 0.95 }), s * w / 2, base + wallH / 2, -P - (d - P) / 2));
  const paint = new THREE.MeshStandardMaterial({ map: canvasTex('caihua', [512, 64], (c, W, H) => { c.fillStyle = '#1f5a63'; c.fillRect(0, 0, W, H); for (let i = 0; i < 4; i++) { const x = i * W / 4; c.fillStyle = '#24406e'; c.beginPath(); c.moveTo(x + 14, H / 2); c.lineTo(x + 34, 8); c.lineTo(x + W / 4 - 34, 8); c.lineTo(x + W / 4 - 14, H / 2); c.lineTo(x + W / 4 - 34, H - 8); c.lineTo(x + 34, H - 8); c.fill(); c.strokeStyle = '#e0b050'; c.lineWidth = 4; c.stroke(); c.beginPath(); c.arc(x + W / 8, H / 2, 13, 0, 7); c.stroke(); c.fillStyle = '#e0b050'; c.beginPath(); c.arc(x + W / 8, H / 2, 5, 0, 7); c.fill(); } c.fillStyle = '#e0b050'; c.fillRect(0, 0, W, 4); c.fillRect(0, H - 4, W, 4); }, { repeat: [bays, 1] }), roughness: 0.6 });
  const bm = box(w + 0.3, 0.5, 0.26, paint, 0, base + wallH - 0.25, 0); g.add(bm); g.add(box(w + 0.3, 0.12, 0.5, red, 0, base + wallH + 0.06, 0));
  for (let i = 0; i <= bays * 2; i++) { const x = -w / 2 + i * bw / 2; for (let q = 0; q < 2; q++) g.add(box(0.24 + q * 0.26, 0.15, 0.4 + q * 0.3, std(q ? '#2b6a6a' : '#8e2018', { roughness: 0.6 }), x, base + wallH + 0.2 + q * 0.17, 0.05)); }
  const rf = new THREE.Mesh(gableRoof(w + 2.6, d + 2.6, roofH, { lift, snow }), vcMat({ roughness: 0.75 })); rf.position.set(0, base + wallH + 0.42, -d / 2); rf.userData.keep = true; g.add(rf);
  g.userData.eave = base + wallH + 0.3; g.userData.keep = false; return g;
}
// 亭子
export function pavilion(atm, { R = 2.6, H = 3.3, roof = 1.9, n = 6, snow = 0, col = '#8e2018', tiers = 1, base = 0.5, tile } = {}) {
  const g = new THREE.Group(), red = std(col, { roughness: 0.5 }), stone = std('#96918a', { roughness: 0.95 });
  const b = cyl(R * 1.22, R * 1.3, base, stone, n); b.position.y = base / 2; b.rotation.y = Math.PI / 2 - Math.PI / n; g.add(b);
  for (let i = 0; i < n; i++) { const a = i / n * 6.2832, a2 = (i + 1) / n * 6.2832, x = Math.cos(a) * R, z = Math.sin(a) * R, x2 = Math.cos(a2) * R, z2 = Math.sin(a2) * R, L = Math.hypot(x2 - x, z2 - z), ry = -Math.atan2(z2 - z, x2 - x); const c = cyl(0.13, 0.15, H, red, 14); c.position.set(x, base + H / 2, z); g.add(c); const m = box(L, 0.3, 0.14, std('#1f5a63', { roughness: 0.6 }), (x + x2) / 2, base + H - 0.2, (z + z2) / 2); m.rotation.y = ry; g.add(m); if (i !== 1) { const r = box(L, 0.12, 0.34, red, (x + x2) / 2, base + 0.62, (z + z2) / 2); r.rotation.y = ry; g.add(r); for (let k = 1; k < 7; k++) g.add(box(0.06, 0.6, 0.06, red, lerp(x, x2, k / 7), base + 0.3, lerp(z, z2, k / 7))); } }
  for (let t = 0; t < tiers; t++) { const r = new THREE.Mesh(spireRoof(R * (1.45 - t * 0.42), roof * (1 - t * 0.1), n, { snow, tip: t === tiers - 1, ...(tile ? { tile } : {}) }), vcMat({ roughness: 0.75 })); r.position.y = base + H + t * roof * 0.55; r.userData.keep = true; g.add(r); }
  g.userData.keep = false; return g;
}
// 宝塔：一层层透着灯
export function pagoda(atm, { R = 3, floors = 7, fh = 3, n = 8, snow = 0, k = 0.9 } = {}) {
  const g = new THREE.Group(), wm = paperGlow(atm, 1, k, '#5a2018'), rm = vcMat({ roughness: 0.8 }); let y = 0;
  for (let i = 0; i < floors; i++) { const r = R * (1 - i * 0.085), b = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.02, fh, n, 1, true), wm); const uv = b.geometry.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setX(q, uv.getX(q) * n * 2); wm.map.wrapS = wm.emissiveMap.wrapS = THREE.RepeatWrapping; b.position.y = y + fh / 2; b.rotation.y = Math.PI / 2; g.add(b); const top = i === floors - 1, rf = new THREE.Mesh(spireRoof(r * 1.5, top ? fh * 1.2 : fh * 0.42, n, { snow, tip: top, lift: 0.3, low: true }), rm); rf.position.y = y + fh; g.add(rf); y += fh * 1.12; }
  g.userData.keep = true; g.userData.noTap = true; return g;
}
// 江南民居：白墙、黑瓦、马头墙、几扇亮灯的窗。一次出一排，合并成一个网格
export function whiteHouses(list, { snow = 0, wall = '#e6e3da', night = true } = {}) {
  const geo = [], lit = [], r = seeded(12);
  for (const [x, y, z, w, h, d, ry, two] of list) {
    const m = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z), T = (g) => g, put = (g, c) => geo.push([g, c, m]);
    put(new THREE.BoxGeometry(w, h + 1.6, d).translate(0, h / 2 - 0.8, 0), (px, py, pz) => mixC(wall, '#8f9088', sstep(1.4, -0.2, py - y) * 0.6 + noise(px * 0.7, py * 0.9) * 0.22));
    put(gableRoof(w + 0.9, d + 1.3, d * 0.36, { lift: 0.12, snow, low: true, rib: 0.3 }).translate(0, h, 0), snow > 0.5 ? '#e6edf5' : '#30373c');
    for (const s of [-1, 1]) for (const [q, yy, dd] of [[0, d * 0.42, 0.42], [1, d * 0.2, 0.74], [2, 0.02, 1.06]]) { put(new THREE.BoxGeometry(0.22, yy + 0.7, d * (dd - (q ? 0 : 0))).translate(s * (w / 2 + 0.3), h + (yy + 0.7) / 2 - 0.3, 0), wall); put(new THREE.BoxGeometry(0.44, 0.14, d * dd + 0.24).translate(s * (w / 2 + 0.3), h + yy + 0.46, 0), snow ? '#e6edf5' : '#2a3035'); }
    for (const s of [-1, 1]) { const p = new THREE.Vector3(s * (w / 2 + 0.03), h * 0.52, 0).applyMatrix4(m); put(new THREE.BoxGeometry(0.08, 1.18, 0.98).translate(s * w / 2, h * 0.52, 0), '#4a3226'); put(new THREE.BoxGeometry(0.5, 0.1, 1.4).rotateZ(-s * 0.35).translate(s * (w / 2 + 0.2), h * 0.52 + 0.82, 0), '#2a3035'); lit.push([p.x, p.y, p.z, ry + s * Math.PI / 2, r() < 0.7]); }
    const n = Math.max(1, Math.round(w / 1.9));
    for (let f = 0; f < (two ? 2 : 1); f++) for (let i = 0; i < n; i++) { const wx = (i + 0.5 - n / 2) * w / n, wy = two ? (f ? h * 0.74 : h * 0.3) : h * 0.5, p = new THREE.Vector3(wx, wy, d / 2 + 0.03).applyMatrix4(m); put(new THREE.BoxGeometry(0.98, 1.18, 0.08).translate(wx, wy, d / 2), '#4a3226'); lit.push([p.x, p.y, p.z, ry, r() < 0.78]); }
  }
  const mesh = new THREE.Mesh(mergeGeos(geo), vcMat()); mesh.userData.keep = true; return { mesh, lit };
}
export function windows(atm, lit, { w = 0.8, h = 1.0, k = 1.0, kind = 1 } = {}) {
  const on = lit.filter((q) => q[4]), im = new THREE.InstancedMesh(new THREE.PlaneGeometry(w, h), paperGlow(atm, kind, k, '#5a3a28'), on.length), m = new THREE.Matrix4();
  on.forEach(([x, y, z, ry], i) => im.setMatrixAt(i, m.makeRotationY(ry).setPosition(x + Math.sin(ry) * 0.05, y, z + Math.cos(ry) * 0.05))); im.userData.keep = true; im.frustumCulled = false; return im;
}
// 石拱桥，沿 x 方向跨过去；中间拱洞半径 r
export function archBridge({ L = 18, r = 3.6, w = 3, top = 1.3, col = '#a49e94', snow = 0 } = {}) {
  const Y = (x) => (r + top) * Math.pow(Math.cos(Math.min(1, Math.abs(x) / (L / 2)) * Math.PI / 2), 0.85), s = new THREE.Shape(); s.moveTo(-L / 2, -1.5);
  for (let i = 0; i <= 40; i++) { const x = (i / 40 - 0.5) * L; s.lineTo(x, Y(x)); } s.lineTo(L / 2, -1.5); s.lineTo(r, -1.5); s.lineTo(r, 0); s.absarc(0, 0, r, 0, Math.PI, false); s.lineTo(-r, -1.5);
  const list = [[new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 24 }).translate(0, 0, -w / 2), (x, y, z, ny) => mixC(mixC(col, '#6f6a62', noise(x * 1.6, y * 2.6 + z) * 0.8), '#eef4fb', ny > 0.5 ? snow : 0)]];
  for (const k of [-1, 1]) { const rail = []; for (let i = 0; i <= 26; i++) { const x = (i / 26 - 0.5) * L * 0.98; rail.push(new THREE.Vector3(x, Y(x) + 0.78, k * w / 2)); if (i % 2 === 0) list.push([new THREE.BoxGeometry(0.24, 1.15, 0.24).translate(x, Y(x) + 0.5, k * w / 2), '#b5afa4'], [new THREE.SphereGeometry(0.16, 8, 6).translate(x, Y(x) + 1.14, k * w / 2), snow ? '#eef4fb' : '#b5afa4']); }
    list.push([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rail), 60, 0.1, 5), '#b5afa4'], [new THREE.TorusGeometry(r + 0.16, 0.16, 6, 40, Math.PI).translate(0, 0, k * (w / 2 + 0.02)), '#bdb6aa']); }
  const m = new THREE.Mesh(mergeGeos(list), vcMat()); m.userData.keep = true; m.userData.Y = Y; return m;
}
// 一批灯笼：pts = [x, y, z, 半径, 颜色?]。圆灯笼是一个合并好的形状，几百盏也只画一次
let lanGeo = null;
export function lanterns(atm, pts, { col = '#e02a1c', k = 0.95, cord = 0.6 } = {}) {
  lanGeo ||= (() => { const s = new THREE.SphereGeometry(1, 24, 14), p = s.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), q = 1 - 0.05 * Math.pow(Math.abs(Math.cos(a * 6)), 3); p.setXYZ(i, p.getX(i) * q, p.getY(i) * 0.82, p.getZ(i) * q); } s.computeVertexNormals(); return s; })();
  const g = new THREE.Group(), n = pts.length, body = new THREE.InstancedMesh(lanGeo, atm.lamp(new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: k, roughness: 0.6 })), n);
  body.material.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= diffuseColor.rgb * (0.55 + 0.75 * pow(saturate(dot(normalize(vNormal), normalize(vViewPosition))), 1.5));'); };
  const fit = mergeGeos([[new THREE.CylinderGeometry(0.42, 0.42, 0.14, 14).translate(0, 0.82, 0), '#d2a040'], [new THREE.CylinderGeometry(0.42, 0.42, 0.14, 14).translate(0, -0.82, 0), '#d2a040'], [new THREE.CylinderGeometry(0.05, 0.16, 0.95, 8).translate(0, -1.4, 0), '#f0b83c'], [new THREE.SphereGeometry(0.1, 8, 6).translate(0, -0.95, 0), '#d2a040'], [new THREE.CylinderGeometry(0.018, 0.018, cord * 2, 4).translate(0, 0.9 + cord, 0), '#3a2620']]);
  const f = new THREE.InstancedMesh(fit, vcMat({ roughness: 0.5 }), n), m = new THREE.Matrix4(), c = new THREE.Color();
  pts.forEach(([x, y, z, r, cc], i) => { m.makeScale(r, r, r).setPosition(x, y, z); body.setMatrixAt(i, m); f.setMatrixAt(i, m); body.setColorAt(i, c.set(cc || col)); });
  for (const o of [body, f]) { o.frustumCulled = false; o.userData.keep = true; } body.userData.noShadow = true; g.add(body, f); g.userData.keep = true; g.userData.noTap = true; return g;
}
export const lanternGlow = (pts, col = '#ff5a28', k = 6.5) => pts.map(([x, y, z, r, c]) => [x, y, z, c || col, r * k]);
export { FLOOR, sphere, roundBox };
