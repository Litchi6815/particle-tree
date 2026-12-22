// 中式建筑和器物：翘角瓦顶、厅堂、亭子、石拱桥、粉墙黛瓦的民居、灯笼。
import * as THREE from 'three';
import { C, canvasTex } from './scenekit.js';
import { scatter } from './models.js';
import { mergeGeos, mixC, noise, sstep, seeded } from './world.js';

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

// 以下建筑和灯笼都是 Blender 里建好的（tools/blender/cn.py → vendor/room/cn.glb）
// 窗纸透出屋里的灯光，天亮了就暗下去
const lit = (atm, k = 0.85) => (m, n) => { if (n === 'paper') { m.emissiveIntensity = k; atm.lamp(m); } if (/snow/.test(n)) ribs(m); };
// 屋面的雪顺着瓦垄起伏，不是一整块白板
const ribs = (m) => { m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n  { float w = 0.5 + 0.5 * cos(vAP.x * 11.0 + vnA(vAP * 1.3) * 1.2), f = 1.0 - smoothstep(0.3, 1.2, fwidth(vAP.x) * 11.0); diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(0.70, 0.74, 0.92), vec3(1.0), smoothstep(0.08, 0.42, w)), f); }'); }; m.customProgramCacheKey = () => 'ribs'; };
const build = (atm, name, { k, tint, shadow = true } = {}) => scatter('cn', name, 1, () => {}, { mat: lit(atm, k), tint, shadow });

// 厅堂：三间或五间，屋面压着雪。原点在台基正面中央地面，朝 +z
export function hall(atm, { w = 14, d = 6, wallH = 4.9, roofH = 3.4, bays = 5, k = 0.85 } = {}) {
  const g = new THREE.Group(), b = build(atm, bays === 5 ? 'hall5' : 'hall3', { k }), sy = wallH / 4.9; b.scale.set(w / (bays === 5 ? 14 : 9.4), sy, d / 6); g.add(b); void roofH;
  g.userData.eave = 5.8 * sy; g.userData.keep = true; return g;
}
// 六角亭；tiers=2 是重檐。col 是柱子的漆色，tile 是瓦色
export function pavilion(atm, { R = 2.5, H = 3.3, tiers = 1, col, tile } = {}) {
  const g = new THREE.Group(), tint = { ...(col ? { lacquer: col } : {}), ...(tile ? { tile: tile[1], ridge: tile[0] } : {}) }, k = R / 2.5, ky = H / 3.3;
  const b = build(atm, 'pavilion', { tint }); g.add(b); if (tiers > 1) { const t = build(atm, 'pavtop', { tint }); t.position.y = 5.0; g.add(t); }
  g.scale.set(k, ky, k); g.userData.keep = true; return g;
}
// 八角七层宝塔：一层层透着灯
export function pagoda(atm, { R = 2.6, floors = 7, fh = 2.5, k = 0.9 } = {}) {
  const g = new THREE.Group(), b = build(atm, 'pagoda', { k, shadow: false }); b.scale.set(R / 2.6, fh * floors / 17.5, R / 2.6); g.add(b); g.userData.keep = g.userData.noTap = true; return g;
}
// 江南民居：粉墙、黛瓦、马头墙。list = [x, y, z, 宽, 高, 深, 朝向, 两层?]；lit 是每扇窗的位置，交给 windows() 点灯
export function whiteHouses(list, { snow = 0, wall = '#e6e3da' } = {}) {
  const mesh = new THREE.Group(), lamps = [], r = seeded(12), S = new THREE.Vector3(), kinds = [[], [], [], []]; mesh.userData.keep = true;
  for (const q of list) {
    const [x, y, z, w, h, d, ry, two] = q, m = new THREE.Matrix4().makeRotationY(ry).scale(S.set(w / 5.5, h / 4.5, d / 4.4)).setPosition(x, y, z), put = (px, py, pz, turn, p) => { const v = new THREE.Vector3(px, py, pz).applyMatrix4(m); lamps.push([v.x, v.y, v.z, ry + turn, r() < p]); };   // 灯光夹在窗框和木格之间，三层错开，不会叠在一个面上闪
    kinds[(two ? 1 : 0) + (Math.hypot(x, z) > 24 ? 2 : 0)].push([m, 0.88 + r() * 0.16]); for (const s of [-1, 1]) put(s * 3.0, 2.34, 0, s * Math.PI / 2, 0.7);
    for (const f of two ? [0.3, 0.74] : [0.5]) for (let i = 0; i < 3; i++) put((i - 1) * 5.5 / 3, 4.5 * f, 2.28, 0, 0.78);
  }
  kinds.forEach((l, i) => { if (l.length) mesh.add(scatter('cn', (snow ? 'huisnow' : 'hui') + 'AB'[i % 2] + (i > 1 ? 'low' : ''), l.length, (k, M, c) => { M.copy(l[k][0]); c.setScalar(l[k][1]); }, { tint: { plaster: wall } })); });
  return { mesh, lit: lamps };
}
export function windows(atm, lit, { w = 0.8, h = 1.0, k = 1.0, kind = 1 } = {}) {
  const on = lit.filter((q) => q[4]), im = new THREE.InstancedMesh(new THREE.PlaneGeometry(w, h), paperGlow(atm, kind, k, '#5a3a28'), on.length), m = new THREE.Matrix4();
  on.forEach(([x, y, z, ry], i) => im.setMatrixAt(i, m.makeRotationY(ry).setPosition(x, y, z))); im.userData.keep = true; im.frustumCulled = false; return im;
}
// 石拱桥，沿 x 方向跨过去；中间拱洞半径 r。userData.Y(x) 是桥面高度
export function archBridge({ L = 16, r = 3.4, w = 3 } = {}) {
  const g = new THREE.Group(), b = scatter('cn', 'bridge', 1, () => {}); b.scale.set(L / 16, (r + 1.3) / 4.7, w / 3); g.add(b);
  g.userData.keep = true; g.userData.Y = (x) => (r + 1.3) * Math.pow(Math.cos(Math.min(1, Math.abs(x) / (L / 2)) * Math.PI / 2), 0.85); return g;
}
// 一批灯笼：pts = [x, y, z, 半径, 颜色?]。几百盏也只画一次；灯纱中间亮、边上暗，像里面点着火
export function lanterns(atm, pts, { col = '#e02a1c', k = 0.95 } = {}) {
  // 离树远的灯笼用简化的模型，手机上省不少
  const near = pts.filter((p) => p[2] > -9), far = pts.filter((p) => p[2] <= -9); if (near.length && far.length) { const g = new THREE.Group(); g.userData.keep = true; g.add(lanterns(atm, near, { col, k }), lanterns(atm, far, { col, k })); return g; }
  return scatter('cn', far.length ? 'lanternlow' : 'lantern', pts.length, (i, M, c) => { const [x, y, z, r, cc] = pts[i]; M.makeScale(r, r, r).setPosition(x, y, z); c.set(cc || col); }, { mat: (m, n) => {
    if (n !== 'silk') return 'plain';
    m.emissive = C('#ffffff'); m.emissiveIntensity = k; atm.lamp(m);
    m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= diffuseColor.rgb * (0.55 + 0.75 * pow(saturate(dot(normalize(vNormal), normalize(vViewPosition))), 1.5));'); }; return null;
  } });
}
export const lanternGlow = (pts, col = '#ff5a28', k = 6.5) => pts.map(([x, y, z, r, c]) => [x, y, z, c || col, r * k]);
