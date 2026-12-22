// 各个场景里自己搭的大件：花田和芒草、电车、星空列车、站牌、大月亮……都是程序画的，不用下载模型。
import * as THREE from 'three';
import { FLOOR, C, canvasTex } from './scenekit.js';
import { wind, ONLINE, wanted } from './models.js';
import { seeded, lerp, mergeGeos, vcMat, noise } from './world.js';

const PI = Math.PI, UP = new THREE.Vector3(0, 1, 0);

// ---------- 拼装：往里丢方块、圆柱，最后合成三个网格（漆面、玻璃、发光） ----------
export class Kit {
  constructor() { this.l = { paint: [], glass: [], glow: [] }; this.m = new THREE.Matrix4(); }
  put(geo, col, layer = 'paint') { if (geo.index) geo = geo.toNonIndexed(); this.l[layer].push([geo, col, this.m.clone()]); return this; }
  at(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, s = 1) { this.m.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(s, s, s)); return this; }
  box(w, h, d, x, y, z, col, layer, r = [0, 0, 0]) { return this.at(x, y, z, r[1], r[0], r[2]).put(new THREE.BoxGeometry(w, h, d), col, layer); }
  // axis：圆柱的轴朝哪边
  cyl(r0, r1, h, x, y, z, col, axis = 'y', seg = 16, layer) { const g = new THREE.CylinderGeometry(r0, r1, h, seg); if (axis === 'x') g.rotateZ(-PI / 2); if (axis === 'z') g.rotateX(PI / 2); return this.at(x, y, z).put(g, col, layer); }
  ball(r, x, y, z, col, layer, sy = 1) { return this.at(x, y, z).put(new THREE.SphereGeometry(r, 16, 12).scale(1, sy, 1), col, layer); }
  // 圆角的长条：截面在 (横, 竖) 平面上，沿长度方向拉伸 L。axis 是长度的方向
  slab(w, h, L, r, x, y, z, col, axis = 'z', layer) { const s = new THREE.Shape(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); const g = new THREE.ExtrudeGeometry(s, { depth: L, bevelEnabled: false, curveSegments: 6 }).translate(0, 0, -L / 2); if (axis === 'x') g.rotateY(PI / 2); g.deleteAttribute('uv'); return this.at(x, y, z).put(g, col, layer); }
  rod(a, b, r, col, layer, seg = 6) { const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), d = q.clone().sub(p), L = d.length(); this.m.compose(p.add(q).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()), new THREE.Vector3(1, 1, 1)); return this.put(new THREE.CylinderGeometry(r, r, L, seg), col, layer); }
  build(atm, { glow = 0.8, shadow = true, rough = 0.6 } = {}) {
    const g = new THREE.Group(); g.userData.keep = g.userData.noTap = true;
    const add = (l, mat, cast) => { if (!l.length) return; const m = new THREE.Mesh(mergeGeos(l), mat); m.castShadow = cast; m.receiveShadow = cast; m.userData.keep = true; m.userData.noShadow = !cast; g.add(m); };
    add(this.l.paint, vcMat({ roughness: rough }), shadow); add(this.l.glass, vcMat({ roughness: 0.15 }), false); if (this.l.glow.length) add(this.l.glow, lampMat(atm, glow), false); return g;
  }
}
// 按顶点颜色发光的材质：窗户、灯，跟着昼夜变亮变暗
export const lampMat = (atm, k = 0.8, o = {}) => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, emissive: C('#ffffff'), emissiveIntensity: k, roughness: 0.6, ...o }); m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= diffuseColor.rgb;'); }; m.customProgramCacheKey = () => 'lampvc'; return atm.lamp(m); };
// 一块写了字、画了图的板
export const panel = (w, h, key, size, draw, { glow = 0, atm, ...o } = {}) => { const t = canvasTex(key, size, draw), m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, ...o }); if (glow) { m.emissive = C('#ffffff'); m.emissiveMap = t; m.emissiveIntensity = glow; atm?.lamp(m); } const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.userData.keep = p.userData.noTap = true; return p; };
export const SERIF = '"Tree Serif","Noto Serif SC","Songti SC","SimSun",serif', SANS = '"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif';

// ---------- 花田、芒草：画出来的一丛，一片片插在地上，随风起伏 ----------
const cards = new Map();
// 透明的地方填上底色，缩小时边上不发黑
export function cardTex(key, W, H, edge, draw) {
  if (cards.has(key)) return cards.get(key); const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.lineCap = 'round'; draw(x, W, H, seeded(key.length * 31 + 7));
  const d = x.getImageData(0, 0, W, H), e = C(edge).convertLinearToSRGB().toArray().map((v) => v * 255), out = new Uint8Array(W * H * 4);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const p = (j * W + i) * 4, q = ((H - 1 - j) * W + i) * 4; for (let k = 0; k < 3; k++) out[q + k] = d.data[p + 3] ? d.data[p + k] : e[k]; out[q + 3] = d.data[p + 3]; }
  const t = new THREE.DataTexture(out, W, H); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; cards.set(key, t); return t;
}
// 一片叶子：从 (x,y) 往上弯到 (x1,y1)
const blade = (c, x, y, x1, y1, w, col) => { const mx = x + (x1 - x) * 0.2, my = y + (y1 - y) * 0.62; c.fillStyle = col; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(mx - w * 0.8, my, x1, y1); c.quadraticCurveTo(mx + w * 0.8, my, x + w, y); c.fill(); };
export const CARD = {
  // 芒草：细长的叶子，顶上银白的穗
  reed: () => cardTex('reed', 512, 1024, '#c9ccc4', (c, W, H, r) => {
    for (let i = 0; i < 26; i++) { const x = W / 2 + (r() - 0.5) * 120, d = (r() - 0.5) * 2; blade(c, x, H, x + d * 200, H * (0.42 + r() * 0.36), 7 + r() * 5, ['#7f9488', '#96a896', '#aab4a0', '#6c8480'][i % 4]); }
    for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, x0 = W / 2 + (r() - 0.5) * 90, x1 = x0 + s * (30 + r() * 80), y1 = H * (0.24 + r() * 0.2), x2 = x1 + s * (30 + r() * 60), y2 = y1 - H * (0.14 + r() * 0.05);
      c.strokeStyle = '#a8b0a0'; c.lineWidth = 5; c.beginPath(); c.moveTo(x0, H); c.quadraticCurveTo(x0 + s * 10, H * 0.6, x1, y1); c.stroke();
      for (let pass = 0; pass < 3; pass++) for (let k = 0; k < 60; k++) { const t = k / 60, px = lerp(x1, x2, t * t * 0.6 + t * 0.4), py = lerp(y1, y2, t), L = (52 - 34 * t) * (0.6 + r() * 0.6), a = (r() - 0.5) * 1.7 + s * 0.5; c.strokeStyle = [['#b0b4b4', '#c4c4bc'], ['#dcdcd4', '#e8e6dc'], ['#ffffff', '#fffaf0']][pass][k % 2]; c.lineWidth = 5.5 - pass; c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo(px + Math.sin(a) * L * 0.6, py - Math.cos(a) * L * 0.7, px + Math.sin(a) * L, py - Math.cos(a) * L * 0.55); c.stroke(); } }
  }),
  // 一丛草
  grass: () => cardTex('grass', 512, 256, '#b8c890', (c, W, H, r) => { for (let i = 0; i < 90; i++) { const x = 30 + r() * (W - 60), v = 150 + r() * 105 | 0; blade(c, x, H, x + (r() - 0.5) * 90, H * (0.05 + r() * 0.55), 5 + r() * 5, `rgb(${v * 0.92 | 0},${v},${v * 0.72 | 0})`); } }),
  // 小花一片：col 是花瓣，两种颜色轮着
  bloom: (key, petals, eye, leaf = ['#5a9a5a', '#7ab86a', '#4a8a52'], n = 26, size = 25) => cardTex('bloom' + key, 512, 384, leaf[1], (c, W, H, r) => {
    for (let i = 0; i < 70; i++) { const x = 20 + r() * (W - 40); blade(c, x, H, x + (r() - 0.5) * 60, H * (0.3 + r() * 0.5), 6 + r() * 5, leaf[i % 3]); }
    const l = Array.from({ length: n }, () => [26 + r() * (W - 52), H * (0.09 + r() * 0.62), size * (0.75 + r() * 0.5)]).sort((a, b) => a[1] - b[1]);
    for (const [x, y, s] of l) { const q = r() * 6; for (let k = 0; k < 5; k++) { const a = q + k * PI * 0.4; c.fillStyle = petals[(k + (s * 10 | 0)) % petals.length]; c.beginPath(); c.ellipse(x + Math.cos(a) * s * 0.52, y + Math.sin(a) * s * 0.42, s * 0.52, s * 0.36, a, 0, 7); c.fill(); } c.fillStyle = eye; c.beginPath(); c.ellipse(x, y, s * 0.24, s * 0.2, 0, 0, 7); c.fill(); } }),
  // 油菜花：一串串小黄花
  rape: () => cardTex('rape', 512, 512, '#d8c840', (c, W, H, r) => {
    for (let i = 0; i < 26; i++) { const x = 40 + r() * (W - 80), y = H * (0.1 + r() * 0.36); c.strokeStyle = ['#7aa848', '#94bc54', '#5f9444'][i % 3]; c.lineWidth = 6; c.beginPath(); c.moveTo(x + (r() - 0.5) * 40, H); c.lineTo(x, y); c.stroke(); for (let k = 0; k < 3; k++) blade(c, x, H * (0.62 + k * 0.12), x + (r() - 0.5) * 90, H * (0.5 + k * 0.1), 9, '#7fae50');
      for (let k = 0; k < 34; k++) { const t = r(), a = r() * 6.3, R = (1 - t) * 30 + 8; c.fillStyle = ['#ffe05c', '#fad244', '#fff2a0', '#f0be3c'][k % 4]; c.beginPath(); c.arc(x + Math.cos(a) * R, y + (1 - t) * 90 - 10 + Math.sin(a) * 8, 8 + r() * 6, 0, 7); c.fill(); } } }),
  // 向日葵：一株
  sun: () => cardTex('sunflower', 512, 1024, '#7ab04a', (c, W, H, r) => {
    const cx = W / 2, cy = 236; c.strokeStyle = '#5f9a3c'; c.lineWidth = 24; c.beginPath(); c.moveTo(cx + 16, H); c.quadraticCurveTo(cx + 34, H * 0.55, cx, cy); c.stroke(); c.strokeStyle = '#86bc50'; c.lineWidth = 9; c.beginPath(); c.moveTo(cx + 12, H); c.quadraticCurveTo(cx + 28, H * 0.55, cx - 4, cy); c.stroke();
    for (const [y, s, L] of [[0.52, 1, 190], [0.6, -1, 200], [0.74, 1, 210], [0.82, -1, 180]]) { const y0 = H * y, x0 = cx + 18; c.fillStyle = s > 0 ? '#6cab42' : '#559438'; c.beginPath(); c.moveTo(x0, y0); c.bezierCurveTo(x0 + s * L * 0.3, y0 - 130, x0 + s * L * 0.9, y0 - 90, x0 + s * L, y0 + 34); c.bezierCurveTo(x0 + s * L * 0.7, y0 + 60, x0 + s * L * 0.3, y0 + 50, x0, y0); c.fill(); c.strokeStyle = '#9ccc62'; c.lineWidth = 5; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + s * L * 0.5, y0 - 40, x0 + s * L * 0.94, y0 + 26); c.stroke(); }
    for (let p = 0; p < 3; p++) for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * PI + p * 0.11, L = 206 - p * 24; c.save(); c.translate(cx, cy); c.rotate(a); c.fillStyle = ['#f0a010', '#ffc21c', '#ffd83c'][p]; c.beginPath(); c.moveTo(0, -60); c.bezierCurveTo(-34, -120, -20, -L * 0.94, 0, -L); c.bezierCurveTo(20, -L * 0.94, 34, -120, 0, -60); c.fill(); c.restore(); }
    c.fillStyle = '#7a4a1e'; c.beginPath(); c.arc(cx, cy, 94, 0, 7); c.fill(); for (let i = 0; i < 230; i++) { const a = i * 2.39996, R = Math.sqrt(i / 230) * 88; c.fillStyle = R > 58 ? '#a8691f' : i % 2 ? '#4a2a14' : '#5c3818'; c.beginPath(); c.arc(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 5, 0, 7); c.fill(); } }),
  // 菊花
  mum: () => cardTex('mum', 512, 512, '#6a9a50', (c, W, H, r) => {
    for (let i = 0; i < 30; i++) { const x = 60 + r() * (W - 120), y = H * (0.45 + r() * 0.3); c.fillStyle = ['#4f8a48', '#6aa454', '#3f7a44'][i % 3]; c.beginPath(); c.ellipse(x, y, 46, 22, r() * 3, 0, 7); c.fill(); } c.strokeStyle = '#4f8a48'; c.lineWidth = 9; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(W / 2 + (i - 4) * 22, H); c.lineTo(W / 2 + (i - 4) * 46, H * 0.4); c.stroke(); }
    for (const [x, y, s] of [[110, 190, 78], [390, 170, 82], [250, 110, 88], [180, 290, 70], [340, 300, 74]]) for (let p = 0; p < 4; p++) { const n = 20 - p * 3, L = s * (1 - p * 0.21); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + p * 0.3; c.save(); c.translate(x, y + p * 2); c.scale(1, 0.86); c.rotate(a); c.fillStyle = ['#c8c8c8', '#dcdcdc', '#f0f0f0', '#ffffff'][p]; c.beginPath(); c.ellipse(0, -L * 0.62, s * 0.11, L * 0.42, 0, 0, 7); c.fill(); c.restore(); } } }),
};
// list = [x, z, 高, 颜色, 再抬高多少]。ratio 是宽 / 高；sway 随风晃多少；turn 左右转开的角度
export function field(S, tex, list, { ratio = 1, sway = 0.12, turn = 0.6, cross = false, lean = 0, shadow = false, root = '#ffffff', y } = {}) {
  if (!list.length) return null; const one = (a) => new THREE.PlaneGeometry(ratio, 1, 1, 4).translate(0, 0.5, 0).rotateX(lean).rotateY(a), gs = cross ? [one(0.55), one(-0.75)] : [one(0)], G = gs.length > 1 ? join(gs) : gs[0], n = G.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0);
  const m = new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, alphaTest: 0.4, alphaToCoverage: true, roughness: 1 });
  m.onBeforeCompile = (s) => { s.uniforms.uWind = wind; s.uniforms.uSway = { value: sway }; s.uniforms.uRoot = { value: C(root) };
    s.vertexShader = 'uniform float uWind, uSway;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
  { vec3 o = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; float w = sin(uWind * 1.1 - o.x * 0.35 + o.z * 0.2) * 0.6 + sin(uWind * 2.3 + o.x * 0.9 + o.z * 1.3) * 0.25 + 0.35; float k = uv.y * uv.y; transformed.x += w * uSway * k; transformed.y -= abs(w) * uSway * 0.25 * k; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n  normal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); nonPerturbedNormal = normal;').replace('#include <color_fragment>', '#include <color_fragment>\n  diffuseColor.rgb *= mix(uRoot, vec3(1.0), smoothstep(0.0, 0.62, vMapUv.y));').replace('void main() {', 'uniform vec3 uRoot;\nvoid main() {'); };
  m.customProgramCacheKey = () => 'field';
  const im = new THREE.InstancedMesh(G, m, list.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), r = seeded(list.length + 5), v = new THREE.Vector3(), sc = new THREE.Vector3();
  list.forEach(([x, z, h, col = '#ffffff', dy = 0], i) => { const w = h * (0.85 + r() * 0.3) * (r() < 0.5 ? -1 : 1), gy = y ?? FLOOR + S.up(x, z); im.setMatrixAt(i, M.compose(v.set(x, gy + dy - h * 0.03, z), q.setFromAxisAngle(UP, (r() - 0.5) * 2 * turn), sc.set(w, h, Math.abs(w)))); im.setColorAt(i, c.set(col).multiplyScalar(0.88 + r() * 0.2)); });
  im.frustumCulled = false; im.castShadow = shadow; im.receiveShadow = true; im.userData.keep = im.userData.noTap = true; S.g.add(im); return im;
}
const join = (gs) => { const o = new THREE.BufferGeometry(), idx = []; let b = 0; for (const [n, k] of [['position', 3], ['normal', 3], ['uv', 2]]) o.setAttribute(n, new THREE.Float32BufferAttribute(gs.flatMap((g) => [...g.attributes[n].array]), k)); for (const g of gs) { for (const i of g.index.array) idx.push(i + b); b += g.attributes.position.count; } o.setIndex(idx); return o; };
// 在一块地方撒点：keep(x, z) 返回 0~1 的概率
export const sow = (n, seed, [x0, x1, z0, z1], keep) => { const r = seeded(seed), l = []; for (let i = 0; i < n * 14 && l.length < n; i++) { const x = lerp(x0, x1, r()), z = lerp(z0, z1, r()); if (r() < keep(x, z)) l.push([x, z, r()]); } return l; };

// ---------- 水面上一闪一闪的光点：慢慢亮起又暗下去 ----------
export function glints(u, list, { col = '#ffffff', size = 0.7, k = 1, wide = 3 } = {}) {
  const g = new THREE.BufferGeometry(), r = seeded(9); g.setAttribute('position', new THREE.Float32BufferAttribute(list.flat(), 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(list.map(() => r()), 1));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: u.uTime, uScale: u.uScale, uProg: u.uProg, uFade: u.uFade, uC: { value: C(col).multiplyScalar(k) }, uZ: { value: size }, uW: { value: wide } },
    vertexShader: 'attribute float aS; uniform float uTime, uScale, uZ; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; float s = uZ * (0.6 + aS) * uScale / -mv.z; vA = smoothstep(0.25, 1.0, sin(uTime * (0.5 + aS * 0.7) + aS * 90.0)) * min(1.0, s / 3.0); gl_PointSize = max(s, 4.0); }',
    fragmentShader: 'uniform vec3 uC; uniform float uProg, uFade, uW; varying float vA; void main(){ vec2 q = (gl_PointCoord - 0.5) * 2.0; float d = length(q * vec2(1.0, uW)); gl_FragColor = vec4(uC * smoothstep(1.0, 0.1, d) * vA * uFade * (1.0 - uProg * 0.6), 1.0); }' }));
  m.frustumCulled = false; m.renderOrder = 2; m.userData.keep = true; return m;
}

// ---------- 电车：奶油色和绿色的老式单节电车，长 11.6，车头朝 +x ----------
export function tram(atm, { top = '#fbf3dc', low = '#3f9e78', line = '#f4b83c', name = '海岸线', no = '707' } = {}) {
  const k = new Kit(), L = 11.6, W = 2.5, g = new THREE.Group(); g.userData.keep = g.userData.noTap = true;
  k.slab(W, 2.9, L - 1, 0.32, 0, 2.35, 0, top, 'x').slab(W - 0.22, 2.7, L, 0.4, 0, 2.3, 0, top, 'x').slab(W + 0.05, 0.98, L - 0.9, 0.06, 0, 1.36, 0, low, 'x').slab(W - 0.16, 0.98, L + 0.06, 0.2, 0, 1.36, 0, low, 'x').slab(W + 0.08, 0.09, L - 0.88, 0.02, 0, 1.9, 0, line, 'x').slab(W - 0.12, 0.09, L + 0.1, 0.02, 0, 1.9, 0, line, 'x');
  k.slab(W - 0.3, 0.32, L - 0.8, 0.14, 0, 3.86, 0, '#b8c4c4', 'x').slab(1.5, 0.34, 2.4, 0.08, -2.6, 4.14, 0, '#d8dedc', 'x').slab(1.5, 0.34, 1.8, 0.08, 3.4, 4.14, 0, '#d8dedc', 'x');
  for (const s of [-1, 1]) { const z = s * (W / 2 + 0.005); for (let i = 0; i < 7; i++) { const x = -3.9 + i * 1.3, door = i === 0 || i === 4; if (door) { k.box(1.06, 2.4, 0.05, x, 2.05, z, '#e4ead8').box(0.42, 1.25, 0.06, x - 0.26, 2.5, z + s * 0.01, '#3f7fb4', 'glass').box(0.42, 1.25, 0.06, x + 0.26, 2.5, z + s * 0.01, '#3f7fb4', 'glass').box(0.035, 2.3, 0.08, x, 2.05, z, '#8aa49a'); }
      else k.box(1.12, 1.18, 0.05, x, 2.56, z, '#e9dfc0').box(1.0, 1.06, 0.06, x, 2.56, z + s * 0.008, '#3f7fb4', 'glass').box(1.0, 0.035, 0.08, x, 2.86, z + s * 0.01, '#e9dfc0').at(x - 0.12, 2.56, z + s * 0.042, 0, 0, -0.42).put(new THREE.PlaneGeometry(0.16, 1.02).rotateY(s < 0 ? PI : 0), '#a8dcf4', 'glass').at(x + 0.16, 2.56, z + s * 0.042, 0, 0, -0.42).put(new THREE.PlaneGeometry(0.07, 1.02).rotateY(s < 0 ? PI : 0), '#a8dcf4', 'glass'); } }
  for (const s of [-1, 1]) { const x = s * (L / 2 + 0.02); for (const z of [-0.56, 0.56]) k.box(0.06, 1.12, 0.98, x, 2.6, z, '#3b3f45').box(0.07, 1.0, 0.86, x + s * 0.01, 2.6, z, '#4b8cc0', 'glass'); k.box(0.07, 0.34, 1.1, x, 3.42, 0, '#20342e').cyl(0.17, 0.17, 0.1, x + s * 0.04, 1.52, -0.8, '#fffbe4', 'x', 18, 'glow').cyl(0.17, 0.17, 0.1, x + s * 0.04, 1.52, 0.8, '#fffbe4', 'x', 18, 'glow').cyl(0.21, 0.21, 0.06, x + s * 0.03, 1.52, -0.8, '#d8d4c0', 'x', 18).cyl(0.21, 0.21, 0.06, x + s * 0.03, 1.52, 0.8, '#d8d4c0', 'x', 18).box(0.5, 0.3, 2.0, s * (L / 2 - 0.1), 0.72, 0, '#4a5258').box(0.4, 0.14, 0.24, s * (L / 2 + 0.2), 0.82, 0, '#4a5258'); }
  k.box(L - 1.2, 0.34, 1.7, 0, 0.82, 0, '#4a5258'); for (const x of [-3.6, 3.6]) { k.box(2.5, 0.3, 2.0, x, 0.52, 0, '#5a6268'); for (const d of [-0.8, 0.8]) for (const z of [-0.85, 0.85]) k.cyl(0.4, 0.4, 0.16, x + d, 0.42, z, '#3a4046', 'z', 20).cyl(0.16, 0.16, 0.2, x + d, 0.42, z, '#8a9298', 'z', 12); }
  // 受电弓
  k.rod([0.2, 4.0, -0.5], [1.1, 4.72, -0.35], 0.035, '#5a6a70').rod([0.2, 4.0, 0.5], [1.1, 4.72, 0.35], 0.035, '#5a6a70').rod([1.1, 4.72, -0.35], [0.3, 5.36, -0.2], 0.03, '#5a6a70').rod([1.1, 4.72, 0.35], [0.3, 5.36, 0.2], 0.03, '#5a6a70').box(0.12, 0.06, 1.5, 0.3, 5.4, 0, '#5a6a70');
  g.add(k.build(atm, { glow: 0.5 }));
  for (const s of [-1, 1]) { const p = panel(1.0, 0.27, 'tramname' + name, [384, 104], (c, w, h) => { c.fillStyle = '#17302a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd87a'; c.font = `700 66px ${SANS}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(name, w / 2, h / 2 + 4); }, { glow: 0.6, atm }); p.position.set(s * (L / 2 + 0.065), 3.42, 0); p.rotation.y = s * PI / 2; g.add(p); const q = panel(0.62, 0.3, 'tramno' + no, [192, 96], (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#fff6da'; c.font = `800 80px ${SANS}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(no, w / 2, h / 2 + 4); }, { transparent: true }); q.position.set(s * 1.95, 1.4, s * (W / 2 + 0.04)); q.rotation.y = s > 0 ? 0 : PI; g.add(q); }
  return g;
}
// 铁轨：一段直的，沿 x。枕木、道砟、两根轨；bare 的一段不放枕木（道口铺着路面）
export function rails(len, bare = [0, 0], { bed = '#c4b8a4', tie = '#8a6a50', steel = '#a8b4bc' } = {}) {
  const k = new Kit(); k.box(len, 0.16, 3.4, 0, 0.02, 0, bed); for (let x = -len / 2; x < len / 2; x += 0.72) if (x < bare[0] || x > bare[1]) k.box(0.24, 0.14, 2.3, x, 0.13, 0, tie); for (const z of [-0.78, 0.78]) k.box(len, 0.12, 0.09, 0, 0.26, z, steel).box(len, 0.03, 0.11, 0, 0.33, z, '#e4eef2'); return k.build(null);
}
// 道口：黄黑相间的横杆、红灯、叉形牌。横杆朝 dir 方向伸出去 L 长
export function crossing(atm, dir = 1, L = 4.2) {
  const k = new Kit(), Y = '#ffcf2e', B = '#2e2e34'; k.cyl(0.09, 0.1, 3.7, 0, 1.85, 0, '#e8e8e0'); for (let i = 0; i < 5; i++) k.cyl(0.105, 0.105, 0.3, 0, 0.3 + i * 0.6, 0, i % 2 ? B : Y); k.box(0.5, 0.75, 0.5, dir * -0.42, 0.42, 0, '#e8e4d4').box(0.4, 0.5, 0.42, 0, 1.12, 0.1, Y);
  const n = 9; for (let i = 0; i < n; i++) k.box(L / n + 0.002, 0.13, 0.09, dir * (0.2 + (i + 0.5) * L / n), 1.15, 0.24, i % 2 ? B : Y);
  k.box(1.05, 0.34, 0.1, 0, 2.5, 0.06, B); for (const x of [-0.33, 0.33]) k.cyl(0.2, 0.2, 0.08, x, 2.5, 0.14, '#3c3036', 'z', 20).cyl(0.13, 0.13, 0.1, x, 2.5, 0.16, x < 0 ? '#ff4a3a' : '#8a2a2a', 'z', 18, x < 0 ? 'glow' : 'paint');
  for (const r of [0.62, -0.62]) for (let i = 0; i < 5; i++) { const t = (i - 2) * 0.27; k.box(0.272, 0.17, 0.05, Math.cos(r) * t, 3.32 + Math.sin(r) * t, 0.1 + (r > 0 ? 0.03 : 0), i % 2 ? B : Y, 'paint', [0, 0, r]); }
  return k.build(atm, { glow: 1 });
}
// 电线杆：两层横担、瓷瓶、变压器；返回挂线的点
export function utilityPole(S, x, z, h = 8.4, ry = 0, { trans = true, col = '#a89c94', lamp = false } = {}) {
  const k = new Kit(); k.cyl(0.1, 0.17, h, 0, h / 2, 0, col); const pts = [];
  for (const [y, w] of [[h - 0.5, 1.7], [h - 1.3, 1.3]]) { k.box(w, 0.1, 0.12, 0, y, 0.1, '#7c7470'); for (const s of [-1, -0.45, 0.45, 1]) { k.cyl(0.05, 0.07, 0.2, s * w * 0.46, y + 0.15, 0.1, '#f4f0ea', 'y', 8); pts.push([s * w * 0.46, y + 0.24, 0.1]); } }
  if (trans) k.cyl(0.32, 0.32, 0.9, 0.42, h - 2.35, 0, '#b8bcc0', 'y', 18).cyl(0.34, 0.34, 0.08, 0.42, h - 1.9, 0, '#8c9298', 'y', 18); for (let i = 0; i < 4; i++) k.box(0.4, 0.03, 0.03, 0, 2.6 + i * 0.7, 0, '#6c6864');
  k.box(0.36, 0.56, 0.03, 0, 1.75, 0.17, '#f6e3a4'); if (lamp) k.rod([0, 4.5, 0], [0.9, 4.95, 0.5], 0.035, '#7c7470').cyl(0.26, 0.1, 0.16, 0.95, 4.92, 0.53, '#6c7470', 'y', 16).ball(0.13, 0.95, 4.82, 0.53, '#ffe2a0', 'glow');
  const g = k.build(S.atm, { glow: 1 }); S.at(g, x, 0, z, ry); const y0 = g.position.y; return pts.map(([a, b, c]) => [x + a * Math.cos(ry) + c * Math.sin(ry), y0 + b, z - a * Math.sin(ry) + c * Math.cos(ry)]);
}
// 电线：从一组点拉到另一组点，微微下垂
export function wires(S, a, b, { sag = 0.7, col = '#4a4a5a', r = 0.018 } = {}) { const l = a.map((p, i) => { const q = b[i], m = new THREE.Vector3((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - sag * 2, (p[2] + q[2]) / 2); return [new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(...p), m, new THREE.Vector3(...q)), 24, r, 4), col]; }), m = new THREE.Mesh(mergeGeos(l), vcMat()); m.userData.keep = m.userData.noTap = true; return S.g.add(m), m; }
// 白色波形护栏，沿一串点
export function guardrail(S, pts, { col = '#f4f6f4', post = '#d4dcdc' } = {}) { const k = new Kit(); pts.forEach(([x, z], i) => { const y = S.up(x, z); k.box(0.11, 0.95, 0.11, x, y + 0.4, z, post); if (i) { const [a, b] = pts[i - 1], Y = S.up(a, b); for (const [h, r] of [[0.82, 0.075], [0.62, 0.075], [0.72, 0.05]]) k.rod([a, Y + h, b + 0.08], [x, y + h, z + 0.08], r, h === 0.72 ? '#dfe6e6' : col); } }); const g = k.build(S.atm); g.position.y = FLOOR; S.g.add(g); return g; }
// 街角的自动售货机
export function vending(atm, col = '#e8483c') {
  const k = new Kit(), r = seeded(4); k.slab(1.3, 2.3, 0.95, 0.06, 0, 1.2, 0, col).box(1.2, 0.06, 0.96, 0, 0.05, 0, '#4a4a52').box(1.12, 1.06, 0.04, 0, 1.68, 0.47, '#eaf4f8', 'glow'); const p = ['#e8483c', '#3f9ed8', '#5ab86a', '#f4b83c', '#f8f4ea', '#8a5ac0', '#f08a4a'];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) k.cyl(0.055, 0.055, 0.2, -0.44 + i * 0.176, 1.34 + j * 0.33, 0.52, p[Math.floor(r() * 7)], 'y', 10).box(0.08, 0.035, 0.02, -0.44 + i * 0.176, 1.2 + j * 0.33, 0.5, '#3f7fd0'); k.box(1.12, 0.26, 0.04, 0, 0.42, 0.47, '#33363e').box(0.2, 0.42, 0.05, 0.42, 0.92, 0.47, '#f0ece0').box(0.7, 0.2, 0.05, -0.18, 0.92, 0.47, '#f8f4ea'); return k.build(atm, { glow: 0.75 });
}

// ---------- 星空列车：黑蓝色的老蒸汽机车，后面拖着一节节亮着窗的车厢 ----------
export function loco(atm, { body = '#34397c', trim = '#f0c468', red = '#d8485c' } = {}) {   // 车头朝 +z，长约 7
  const k = new Kit(); k.cyl(0.78, 0.78, 3.7, 0, 2.02, 0.9, body, 'z', 28).cyl(0.84, 0.84, 0.7, 0, 2.02, 2.85, '#262a5c', 'z', 28).cyl(0.72, 0.8, 0.12, 0, 2.02, 3.24, '#3f468c', 'z', 28).cyl(0.2, 0.2, 0.12, 0, 2.02, 3.34, trim, 'z', 16);
  for (const z of [-0.6, 0.5, 1.6, 2.5]) k.cyl(0.81, 0.81, 0.08, 0, 2.02, z, trim, 'z', 28); k.cyl(0.24, 0.2, 0.8, 0, 3.1, 2.75, '#262a5c').cyl(0.31, 0.26, 0.14, 0, 3.52, 2.75, trim).ball(0.38, 0, 2.78, 1.2, trim, 'paint', 0.95).ball(0.3, 0, 2.78, 0.1, body, 'paint', 1);
  k.cyl(0.24, 0.24, 0.34, 0, 3.02, 3.2, trim, 'z', 18).cyl(0.2, 0.2, 0.06, 0, 3.02, 3.38, '#fff4d0', 'z', 18, 'glow'); // 头灯
  k.slab(2.0, 1.9, 1.7, 0.08, 0, 2.35, -1.9, body).slab(2.3, 0.16, 2.1, 0.07, 0, 3.4, -1.9, '#262a5c').box(2.06, 0.08, 1.74, 0, 1.5, -1.9, trim); for (const s of [-1, 1]) k.box(0.05, 0.68, 0.62, s * 1.0, 2.68, -1.55, '#ffd890', 'glow').box(0.05, 0.68, 0.5, s * 1.0, 2.68, -2.28, '#ffd890', 'glow');
  k.box(2.1, 0.12, 6.0, 0, 1.26, 0.35, '#4a50a0').box(2.12, 0.05, 6.02, 0, 1.33, 0.35, trim).box(1.5, 0.5, 5.6, 0, 0.92, 0.3, '#262a5c').box(2.2, 0.36, 0.24, 0, 0.98, 3.4, red); for (let i = 0; i < 7; i++) k.box(0.1, 0.66, 0.12, (i - 3) * 0.27, 0.56, 3.62 + (3 - Math.abs(i - 3)) * 0.09, red, 'paint', [-0.5, 0, 0]);
  for (const s of [-1, 1]) { for (const z of [-1.7, -0.2, 1.3]) { k.cyl(0.66, 0.66, 0.16, s * 0.86, 0.68, z, red, 'x', 24).cyl(0.52, 0.52, 0.18, s * 0.86, 0.68, z, '#262a5c', 'x', 24).cyl(0.16, 0.16, 0.24, s * 0.88, 0.68, z, trim, 'x', 14); for (let i = 0; i < 4; i++) k.box(0.2, 0.07, 1.06, s * 0.86, 0.68, z, red, 'paint', [i * PI / 4, 0, 0]); } k.box(0.07, 0.1, 3.3, s * 1.02, 0.56, -0.2, '#c8d0e8').cyl(0.32, 0.32, 0.36, s * 0.86, 0.36, 2.6, red, 'x', 18).cyl(0.27, 0.27, 0.9, s * 0.95, 0.86, 2.55, '#4a50a0', 'z', 16); }
  return k.build(atm, { glow: 1 });
}
export function coach(atm, { body = '#3c4494', trim = '#f0c468', n = 6 } = {}) {   // 长 7.4
  const k = new Kit(), L = 7.4; k.slab(2.1, 2.05, L, 0.12, 0, 2.05, 0, body).slab(2.14, 0.1, L + 0.02, 0.03, 0, 1.5, 0, trim).slab(2.14, 0.07, L + 0.02, 0.03, 0, 2.86, 0, trim).slab(2.26, 0.5, L + 0.2, 0.24, 0, 3.12, 0, '#262a5c').slab(0.9, 0.24, L - 0.8, 0.1, 0, 3.44, 0, '#343a7c').box(1.6, 0.34, L - 0.4, 0, 0.86, 0, '#262a5c');
  for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const z = (i - (n - 1) / 2) * 1.12; k.box(0.05, 0.94, 0.86, s * 1.045, 2.2, z, trim).box(0.07, 0.82, 0.74, s * 1.045, 2.2, z, '#ffd488', 'glow').box(0.09, 0.03, 0.74, s * 1.045, 2.32, z, trim).box(0.09, 0.4, 0.13, s * 1.045, 2.41, z - 0.3, '#e88a7a', 'glow').box(0.09, 0.4, 0.13, s * 1.045, 2.41, z + 0.3, '#e88a7a', 'glow'); }
  for (const z of [-2.5, 2.5]) for (const s of [-1, 1]) for (const d of [-0.5, 0.5]) k.cyl(0.4, 0.4, 0.14, s * 0.86, 0.42, z + d, '#5a62b0', 'x', 18).cyl(0.14, 0.14, 0.18, s * 0.86, 0.42, z + d, trim, 'x', 12); k.box(0.3, 0.2, 0.7, 0, 0.9, L / 2 + 0.2, '#262a5c'); return k.build(atm, { glow: 0.9 });
}
// 把一节车放到曲线上：d 是离起点多远，half 是前后转向架离中心多远
export function onTrack(curve, len, o, d, half = 2.4) { const f = curve.getPointAt(Math.min(1, Math.max(0, (d + half) / len))), b = curve.getPointAt(Math.min(1, Math.max(0, (d - half) / len))); o.position.copy(f).add(b).multiplyScalar(0.5); o.up.set(0, 1, 0); o.lookAt(f.x * 2 - b.x, f.y * 2 - b.y, f.z * 2 - b.z); return o; }

// ---------- 站牌：白底蓝条，写着这一站和前后两站 ----------
export function stationSign(atm, name, pinyin, prev, next, { bar = '#4a6ae0', leg = '#5a62a8', note = '' } = {}) {
  const k = new Kit(); for (const x of [-1.15, 1.15]) k.cyl(0.06, 0.06, 2.9, x, 1.45, 0, leg); k.slab(2.9, 1.42, 0.12, 0.08, 0, 2.2, 0, leg); const g = k.build(atm);
  for (const s of [1, -1]) { const p = panel(2.74, 1.28, 'station' + name, [1096, 512], (c, w, h) => { c.fillStyle = '#fbfaff'; c.fillRect(0, 0, w, h); c.fillStyle = '#26305c'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 176px ${SERIF}`; [...name].forEach((q, i, a) => c.fillText(q, w / 2 + (i - (a.length - 1) / 2) * 210, 142)); c.font = `500 44px ${SANS}`; c.fillStyle = '#6a74a8'; c.fillText(pinyin, w / 2, 268); c.fillStyle = bar; c.fillRect(0, 318, w, 62); c.beginPath(); c.moveTo(w - 90, 296); c.lineTo(w - 24, 349); c.lineTo(w - 90, 402); c.fill(); c.fillStyle = '#ffd45a'; c.fillRect(w / 2 - 36, 312, 72, 74); c.fillStyle = '#26305c'; c.font = `600 60px ${SANS}`; c.textAlign = 'left'; c.fillText(prev, 46, 446); c.textAlign = 'right'; c.fillText(next, w - 46, 446); if (note) { c.textAlign = 'center'; c.font = `500 40px ${SANS}`; c.fillStyle = '#6a74a8'; c.fillText(note, w / 2, 448); } }, { glow: 0.06, atm }); p.position.set(0, 2.2, s * 0.07); if (s < 0) p.rotation.y = PI; g.add(p); }
  return g;
}

// ---------- 大月亮：占掉半边天，月海画得细 ----------
export function bigMoon(u, { a = 0, r = 152, y = 30, size = 40, col = '#fffaea', halo = 1.9, k = 0.98, haloK = 0.34 } = {}) {
  const g = new THREE.Group(), N = 1024, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), rr = seeded(12), gr = x.createRadialGradient(N * 0.42, N * 0.36, N * 0.1, N / 2, N / 2, N / 2); gr.addColorStop(0, '#fffef6'); gr.addColorStop(0.6, '#fff8e0'); gr.addColorStop(1, '#ffeec0'); x.fillStyle = gr; x.beginPath(); x.arc(N / 2, N / 2, N / 2 - 3, 0, 7); x.fill(); x.globalCompositeOperation = 'source-atop';
  const d = x.getImageData(0, 0, N, N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const p = (j * N + i) * 4; if (!d.data[p + 3]) continue; const X = i / N * 5, Y = j / N * 5, w = noise(X * 1.6 + 40, Y * 1.6) * 1.1, sea = noise(X * 0.62 + w * 0.5 + 21, Y * 0.62 + w * 0.4 + 13) * 0.62 + noise(X * 1.9 + w + 7, Y * 1.9 + 60) * 0.26 + noise(X * 6, Y * 6 + 30) * 0.12, s = Math.min(1, Math.max(0, (sea - 0.52) / 0.07)), t = Math.min(1, Math.max(0, (sea - 0.64) / 0.05)); d.data[p] *= 1 - 0.10 * s - 0.06 * t; d.data[p + 1] *= 1 - 0.13 * s - 0.08 * t; d.data[p + 2] *= 1 - 0.12 * s - 0.05 * t; } x.putImageData(d, 0, 0);
  for (let i = 0; i < 46; i++) { const px = rr() * N, py = rr() * N, s = 5 + rr() ** 3 * 34; x.fillStyle = 'rgba(214,160,86,.22)'; x.beginPath(); x.arc(px, py, s, 0, 7); x.fill(); x.fillStyle = 'rgba(255,252,232,.5)'; x.beginPath(); x.arc(px + s * 0.14, py + s * 0.16, s * 0.84, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const p = new THREE.Vector3(Math.sin(a) * r, y, -Math.cos(a) * r), disc = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color: C(col).multiplyScalar(k), transparent: true, depthWrite: false, fog: false })); disc.position.copy(p); disc.scale.setScalar(size * 2); disc.renderOrder = -16;
  const h = document.createElement('canvas'); h.width = h.height = 256; const q = h.getContext('2d'), hg = q.createRadialGradient(128, 128, 128 / halo * 0.92, 128, 128, 128); hg.addColorStop(0, 'rgba(255,255,255,1)'); hg.addColorStop(0.25, 'rgba(255,255,255,.42)'); hg.addColorStop(0.6, 'rgba(255,255,255,.11)'); hg.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = hg; q.fillRect(0, 0, 256, 256);
  const hal = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(h), color: C('#ffe2a0').multiplyScalar(haloK), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); hal.position.copy(p); hal.scale.setScalar(size * 2 * halo); hal.renderOrder = -17; g.add(hal, disc); g.userData.keep = true; void u; return g;
}

// ---------- 一圈雾墙：下面浓、上面散开，远处的楼和山从里面露出头来 ----------
export function mistRing(u, r, y0, y1, col, k = 1, arc = 1.7) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, 72, 1, true, PI - arc, arc * 2).translate(0, (y0 + y1) / 2, 0), new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, uniforms: { uC: { value: C(col) }, uK: { value: k }, uTime: u.uTime, uFade: u.uFade, uProg: u.uProg },
    vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 uC; uniform float uK, uTime, uFade, uProg; varying vec2 v; void main(){ float x = v.x * 34.0 + uTime * 0.02, w = (sin(x) + sin(x * 2.3 + 1.0) * 0.6 + sin(x * 5.1 + uTime * 0.05) * 0.3) * 0.07; float a = smoothstep(0.98, 0.25, v.y + w); gl_FragColor = vec4(uC * uFade * (1.0 - uProg * 0.6), a * a * uK); }' }));
  m.renderOrder = -9; m.frustumCulled = false; m.userData.keep = true; return m;
}

// ---------- 翘角的屋檐：从四边往里收，四个角扬起来；snow 是盖在上面的雪 ----------
export function eaveGeo(w, d, over, h, lift, top = 0.0, grow = 0) {
  const W1 = w / 2 + over + grow, D1 = d / 2 + over + grow, W0 = w / 2 * (1 - top), D0 = Math.max(0.02, d / 2 * (1 - top)), n = 10, m = 5, P = [], I = [];
  const rim = []; for (const [ax, az, bx, bz] of [[-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]]) for (let i = 0; i < n; i++) { const t = i / n; rim.push([lerp(ax, bx, t), lerp(az, bz, t)]); }
  const N = rim.length; for (let j = 0; j <= m; j++) { const v = j / m; for (const [x, z] of rim) { const c = Math.min(Math.abs(x), Math.abs(z)), up = lift * Math.pow(c, 4) * (1 - v) * (1 - v), k = 1 + 0.06 * Math.pow(c, 6) * (1 - v); P.push(x * lerp(W1, W0, v) * k, h * (0.75 * v * v + 0.25 * v) + up + grow * 0.5, z * lerp(D1, D0, v) * k); } }
  for (let j = 0; j < m; j++) for (let i = 0; i < N; i++) { const a = j * N + i, b = j * N + (i + 1) % N; I.push(a, b, a + N, b, b + N, a + N); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
// 山城里的木楼：一层层往上收，每层都有翘檐、栏杆和亮着的木格窗。底面中心是原点，返回灯笼的位置
export function lou(k, x, y, z, { w = 6, d = 4, floors = 3, fh = 2.5, ry = 0, snow = true, wood = '#8a3a30', dark = '#4a2c3a', tile = '#48507c', seed = 1 } = {}) {
  const r = seeded(seed), lan = [], base = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z), put = (g, col, layer, px = 0, py = 0, pz = 0) => { k.m.copy(base).multiply(new THREE.Matrix4().makeTranslation(px, py, pz)); k.put(g, col, layer); }, B = (a, b, c, px, py, pz, col, layer) => put(new THREE.BoxGeometry(a, b, c), col, layer, px, py, pz);
  for (let f = 0; f < floors; f++) {
    const s = 1 - f * 0.13, W = w * s, D = d * s, Y = f * (fh + 0.55), warm = ['#ffc870', '#ffb65a', '#ffd488'][Math.floor(r() * 3)]; B(W, fh, D, 0, Y + fh / 2, 0, dark); B(W + 0.24, 0.18, D + 0.24, 0, Y + 0.09, 0, wood);
    const n = Math.max(3, Math.round(W / 1.15)), cw = W / n; for (const [axis, len, off] of [['z', n, D / 2], ['x', Math.max(2, Math.round(D / 1.15)), W / 2]]) { const cc = axis === 'z' ? cw : D / len; for (const sg of [-1, 1]) for (let i = 0; i < len; i++) { const p = (i - (len - 1) / 2) * cc, on = r() < 0.86, a = cc - 0.2, g = axis === 'z' ? [a, 1.35, 0.08, p, Y + 1.28, sg * off] : [0.08, 1.35, a, sg * off, Y + 1.28, p]; B(...g, on ? warm : '#5a4a6a', on ? 'glow' : 'paint'); const t = (q, h, yy, dd) => (axis === 'z' ? B(q, h, 0.05, p + dd, yy, sg * (off + 0.05), wood) : B(0.05, h, q, sg * (off + 0.05), yy, p + dd, wood)); for (const q of [-0.3, 0.3]) { t(0.05, 1.35, Y + 1.28, a * q); t(a, 0.05, Y + 1.28 + q * 1.35, 0); } if (axis === 'z' && on) { t(0.05, 0.42, Y + 1.28, -a * 0.13); t(0.05, 0.42, Y + 1.28, a * 0.13); t(a * 0.6, 0.05, Y + 1.42, 0); t(a * 0.6, 0.05, Y + 1.14, 0); t(a, 0.22, Y + 0.72, 0); } } }
    for (const a of [-1, 1]) for (const b of [-1, 1]) B(0.2, fh, 0.2, a * W / 2, Y + fh / 2, b * D / 2, wood); if (f) { B(W + 0.7, 0.09, 0.08, 0, Y + 0.72, D / 2 + 0.34, wood); B(W + 0.7, 0.07, 0.07, 0, Y + 0.42, D / 2 + 0.34, wood); for (let i = 0; i <= n; i++) B(0.07, 0.6, 0.07, (i / n - 0.5) * (W + 0.62), Y + 0.45, D / 2 + 0.34, wood); B(W + 0.8, 0.1, 0.5, 0, Y + 0.12, D / 2 + 0.24, wood); }
    const last = f === floors - 1, H = last ? 1.7 : 0.75, ov = 0.85, top = last ? 0.35 : 0.13; put(eaveGeo(W, D, ov, H, 0.5, top), tile, 'paint', 0, Y + fh, 0); if (snow) put(eaveGeo(W, D, ov - 0.22, H, 0.42, top, 0.12), '#f2f4ff', 'paint', 0, Y + fh + 0.06, 0); put(eaveGeo(W, D, ov, 0.02, 0.5, top).scale(1, 1, 1), '#7a4a4a', 'paint', 0, Y + fh - 0.03, 0);
    if (last) { B(W * 0.72, 0.26, 0.3, 0, Y + fh + H, 0, snow ? '#f2f4ff' : tile); for (const s2 of [-1, 1]) B(0.2, 0.5, 0.34, s2 * W * 0.36, Y + fh + H + 0.1, 0, tile); B(W * 0.65, 0.3, Math.max(0.3, D * 0.65), 0, Y + fh + H - 0.16, 0, tile); }
    for (const q of [-1, 0, 1]) if (q || f === 0) lan.push(V3(q * (W / 2 + 0.3), Y + fh - 0.42, D / 2 + 0.66).applyMatrix4(base));
  }
  return lan;
}
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- 鱼灯：竹骨彩纸扎的大锦鲤，里面点着灯，在天上慢慢游 ----------
export function koi(u, { L = 15, cols = ['#ffd9a0', '#ff6a3a', '#fff0d0'], k = 1, phase = 0 } = {}) {
  const pos = [], uv = [], part = [], idx = [], n = 44, m = 26; const add = (P, U, w) => { const b = pos.length / 3; pos.push(...P); uv.push(...U); for (let i = 0; i < P.length / 3; i++) part.push(w); return b; };
  // 身子：头在 +x
  const R = (t) => 0.175 * Math.pow(Math.sin(PI * Math.min(1, 0.055 + t * 0.9)), 0.72) * (1 - 0.42 * t); { const P = [], U = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const t = i / n, a = j / m * 2 * PI, r = R(t); P.push((0.5 - t * 0.8) * L, Math.sin(a) * r * L * 1.06, Math.cos(a) * r * L * 0.72); U.push(t, j / m); } const b = add(P, U, 0); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = b + i * (m + 1) + j; idx.push(a, a + 1, a + m + 1, a + 1, a + m + 2, a + m + 1); } }
  // 鳍和尾巴：一片片扇形的薄纱。f(s, t) → 位置
  const fan = (f, a = 14, b2 = 8) => { const P = [], U = []; for (let i = 0; i <= a; i++) for (let j = 0; j <= b2; j++) { P.push(...f(i / a, j / b2).map((q) => q * L)); U.push(i / a, j / b2); } const b = add(P, U, 1); for (let i = 0; i < a; i++) for (let j = 0; j < b2; j++) { const q = b + i * (b2 + 1) + j; idx.push(q, q + 1, q + b2 + 1, q + 1, q + b2 + 2, q + b2 + 1); } };
  for (const s of [1, -1]) { fan((a, t) => { const A = lerp(0.1, 1.05, a) * s, r = t * (0.36 + 0.2 * Math.sin(a * PI * 0.8) + 0.12 * a); return [-0.29 - Math.cos(A) * r, Math.sin(A) * r * 0.95, s * 0.02 + t * t * 0.05 * s]; }); fan((a, t) => { const A = lerp(0.35, 1.5, a), r = 0.24 * t * (0.75 + 0.4 * Math.sin(a * PI)); return [0.24 - Math.sin(A) * r * 0.9 - a * 0.04, -0.06 - Math.cos(A) * r * 0.8, s * (0.09 + r * 0.75)]; }, 10, 6); fan((a, t) => { const A = lerp(0.4, 1.4, a), r = 0.15 * t; return [-0.06 - Math.sin(A) * r - a * 0.03, -0.1 - Math.cos(A) * r, s * (0.05 + r * 0.6)]; }, 8, 4); }
  fan((a, t) => { const x = 0.22 - a * 0.42, h = 0.135 * (1 - 0.35 * a) * Math.sin(Math.min(1, a * 2.2 + 0.12) * PI / 2) * t; return [x - t * 0.09, R(0.5 - x < 0 ? 0 : (0.5 - x) / 0.8) * 1.02 + h, 0]; }, 14, 6);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aP', new THREE.Float32BufferAttribute(part, 1)); g.setIndex(idx); g.computeVertexNormals();
  const M = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, uniforms: { uTime: u.uTime, uFade: u.uFade, uProg: u.uProg, uL: { value: L }, uPh: { value: phase }, uK: { value: k }, cA: { value: C(cols[0]) }, cB: { value: C(cols[1]) }, cW: { value: C(cols[2]) } },
    vertexShader: `attribute float aP; uniform float uTime, uL, uPh; varying vec2 v; varying float vP, vF; varying vec3 vO;
      void main(){ vec3 p = position; float t = (uL * 0.5 - p.x) / uL, w = sin(uTime * 1.15 + uPh - t * 4.2); p.z += w * uL * 0.10 * t * t + w * 0.012 * uL; p.y += sin(uTime * 0.9 + uPh - t * 3.0 + p.z * 0.4) * uL * 0.012 * t; if (aP > 0.5) { p.z += sin(uTime * 1.7 + uv.x * 5.0 + uPh) * uv.y * uL * 0.016; p.y += cos(uTime * 1.3 + uv.x * 4.0) * uv.y * uL * 0.012; }
        v = uv; vP = aP; vO = position / uL; vec4 mv = modelViewMatrix * vec4(p, 1.0); vF = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 cA, cB, cW; uniform float uFade, uProg, uK; varying vec2 v; varying float vP, vF; varying vec3 vO;
      float blob(vec2 p, vec2 c, vec2 s){ return smoothstep(1.1, 0.75, length((p - c) / s)); }
      void main(){ vec3 c; float a = 1.0;
        if (vP < 0.5) { float up = vO.y / 0.18; float s = max(max(blob(vec2(v.x, up), vec2(0.30, 0.55), vec2(0.13, 0.75)), blob(vec2(v.x, up), vec2(0.58, 0.45), vec2(0.10, 0.62))), max(blob(vec2(v.x, up), vec2(0.05, 0.7), vec2(0.07, 0.6)), blob(vec2(v.x, up), vec2(0.84, 0.1), vec2(0.08, 0.55))));
          vec2 q = vec2(v.x * 30.0, v.y * 26.0); q.y += 0.5 * mod(floor(q.x), 2.0); vec2 f = fract(q) - vec2(0.0, 0.5); float sc = smoothstep(0.06, 0.0, abs(length(f * vec2(0.9, 1.15)) - 0.62)) * step(0.17, v.x) * smoothstep(1.0, 0.86, v.x);
          c = mix(mix(cW, cA, smoothstep(0.5, -0.8, up)), cB, s); c *= 0.62 + 0.46 * pow(max(vF, 0.0), 1.3); c = mix(c, cA * 0.7, sc * 0.5);
          float rib = smoothstep(0.012, 0.0, abs(v.x - 0.165)); c = mix(c, cB * 0.55, rib * 0.7);
          vec2 e = (vO.xy - vec2(0.425, 0.022)); float d = length(e); c = mix(c, vec3(1.0, 0.95, 0.8), smoothstep(0.024, 0.021, d)); c = mix(c, vec3(0.05, 0.03, 0.06), smoothstep(0.0155, 0.013, d)); c = mix(c, vec3(1.0), smoothstep(0.005, 0.003, length(e - vec2(0.004, 0.006)))); }
        else { float ray = 0.5 + 0.5 * cos(v.x * 62.8); c = mix(cB, cA, v.y * 0.8) * (0.72 + 0.3 * ray); a = (0.9 - 0.62 * v.y) * (0.75 + 0.25 * ray); }
        gl_FragColor = vec4(c * uK * uFade * (1.0 - uProg * 0.5), a); }` }));
  M.frustumCulled = false; M.renderOrder = -8; M.userData.keep = M.userData.noTap = true; return M;
}

// ---------- 一串串气球：慢慢升上天 ----------
export function balloons(u, n, { center = [0, 6, -30], box = [70, 44, 40], size = 0.62, speed = 0.55, cols = ['#ff6a7a', '#ffd05a', '#6ab8f4', '#fff4e4', '#ff9ac0', '#8ad8b0'] } = {}) {
  const b = new THREE.SphereGeometry(1, 18, 14), p = b.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) { const k = 1 + 0.28 * p.getY(i) * p.getY(i); p.setXYZ(i, p.getX(i) * (1 - 0.2 * p.getY(i) ** 2), p.getY(i) * k, p.getZ(i) * (1 - 0.2 * p.getY(i) ** 2)); } b.computeVertexNormals();
  const g = new THREE.Group(), r = seeded(n), M = new THREE.Matrix4(), c = new THREE.Color(), body = new THREE.InstancedMesh(b, new THREE.MeshStandardMaterial({ roughness: 0.2 }), n), str = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.02, 0.02, 2.4, 4).translate(0, -2.45, 0), new THREE.MeshStandardMaterial({ color: '#fff4e8' }), n), D = Array.from({ length: n }, () => [(r() - 0.5) * box[0], r() * box[1], (r() - 0.5) * box[2], 0.7 + r() * 0.6, r()]);
  D.forEach((d, i) => body.setColorAt(i, c.set(cols[i % cols.length]))); const f = (t) => { D.forEach(([x, y, z, s, q], i) => { const Y = (y + t * speed * (0.7 + q * 0.6)) % box[1], e = Math.min(1, Y / 4, (box[1] - Y) / 5) * s * size; M.makeRotationZ(Math.sin(t * 0.8 + q * 30) * 0.1).scale(V3(e, e, e)).setPosition(x + Math.sin(t * 0.3 + q * 40) * 1.2 + center[0], Y - box[1] / 2 + center[1], z + center[2]); body.setMatrixAt(i, M); str.setMatrixAt(i, M); }); body.instanceMatrix.needsUpdate = str.instanceMatrix.needsUpdate = true; };
  f(0); for (const m of [body, str]) { m.frustumCulled = false; m.userData.keep = m.userData.noTap = true; g.add(m); } g.userData = { keep: true, noTap: true, tick: f }; return g;
}
// ---------- 彩虹 ----------
export function rainbow(u, { a = 0.3, r = 140, R = 70, y = -20, k = 0.3 } = {}) {
  const m = new THREE.Mesh(new THREE.RingGeometry(R - 7, R, 96, 1, 0, PI), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uK: { value: k }, uR: { value: R }, uFade: u.uFade, uProg: u.uProg }, vertexShader: 'varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float uK, uR, uFade, uProg; varying vec2 p; void main(){ float t = (uR - length(p)) / 7.0; vec3 c = clamp(abs(fract(vec3(t * 0.78) + vec3(0.0, 0.667, 0.333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); c = mix(c, vec3(1.0), 0.25); float a = smoothstep(0.0, 0.25, t) * smoothstep(1.0, 0.7, t) * smoothstep(0.12, 0.55, p.y / uR); gl_FragColor = vec4(c * a * uK * uFade * (1.0 - uProg * 0.6), 1.0); }' }));
  m.position.set(Math.sin(a) * r, y, -Math.cos(a) * r); m.rotation.y = -a; m.renderOrder = -14; m.frustumCulled = false; m.userData.keep = true; return m;
}

// ---------- 瀑布、水龙：流动的水 ----------
const FLOW = 'float nh(vec2 p){ p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x * 7.13); } float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(nh(i), nh(i + vec2(1, 0)), f.x), mix(nh(i + vec2(0, 1)), nh(i + vec2(1, 1)), f.x), f.y); }';
export function waterfall(u, w, h, { a = '#4cc4dc', b = '#f4ffff' } = {}) {
  const g = new THREE.PlaneGeometry(w, h, 6, 12).translate(0, -h / 2, 0), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = Math.max(0, -p.getY(i) / h); p.setX(i, p.getX(i) * (0.7 + 0.5 * t)); p.setZ(i, Math.sqrt(t) * h * 0.06 + Math.cos(p.getX(i) / w * PI) * w * 0.1); }
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: u.uTime, uFade: u.uFade, uProg: u.uProg, cA: { value: C(a) }, cB: { value: C(b) }, uR: { value: w } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `${FLOW} uniform vec3 cA, cB; uniform float uTime, uFade, uProg, uR; varying vec2 v; void main(){ float x = v.x * uR * 3.4, n = ns(vec2(x, v.y * 1.6 + uTime * 0.8)) * 0.55 + ns(vec2(x * 2.6, v.y * 3.4 + uTime * 1.3)) * 0.45; float s = smoothstep(0.32, 0.62, n + (1.0 - v.y) * 0.14); float e = smoothstep(0.0, 0.12, v.x + (n - 0.5) * 0.1) * smoothstep(1.0, 0.88, v.x + (n - 0.5) * 0.1); gl_FragColor = vec4(mix(cA, cB, s) * uFade * (1.0 - uProg * 0.6), e * smoothstep(0.0, 0.14, v.y) * (0.72 + 0.28 * s)); }` })); m.renderOrder = -7; m.userData.keep = m.userData.noTap = true; return m;
}
// 水做的青龙：身子沿一条曲线，通体透明，背鳍和鬃毛是白浪
export function waterDragon(u, pts, { r = 1, cols = ['#0c8cc0', '#5ce0e4', '#f4ffff'] } = {}) {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => V3(...p)), false, 'centripetal'), N = 220, m = 16, fr = curve.computeFrenetFrames(N, false), pos = [], nor = [], uv = [], kind = [], idx = [], L = curve.getLength(); const up = V3(0, 1, 0);
  const F = (i) => { const t = fr.tangents[i], s = V3().crossVectors(t, up).normalize(), n = V3().crossVectors(s, t).normalize(); return [curve.getPointAt(i / N), t, s, n]; }, R = (t) => r * Math.min(1, 0.12 + t * 2.4) * (t > 0.93 ? 1 - (t - 0.93) * 3 : 1);
  for (let i = 0; i <= N; i++) { const [p, , s, n] = F(i), q = R(i / N); for (let j = 0; j <= m; j++) { const a = j / m * 2 * PI, d = s.clone().multiplyScalar(Math.sin(a)).addScaledVector(n, Math.cos(a)); pos.push(p.x + d.x * q, p.y + d.y * q * 1.12, p.z + d.z * q); nor.push(d.x, d.y, d.z); uv.push(i / N, j / m); kind.push(0); } }
  for (let i = 0; i < N; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j; idx.push(a, a + m + 1, a + 1, a + 1, a + m + 1, a + m + 2); }
  // 背鳍：一朵朵往后翻的浪
  const b0 = pos.length / 3; for (let i = 0; i <= N; i++) { const [p, t, s, n] = F(i), q = R(i / N), w = 0.55 + 0.45 * Math.abs(((i / 5.5) % 1) * 2 - 1); for (const k of [0, 1]) { const o = p.clone().addScaledVector(n, q * (1.0 + k * w * 0.95)).addScaledVector(t, -k * q * 0.8); pos.push(o.x, o.y, o.z); nor.push(s.x, s.y, s.z); uv.push(i / N, k); kind.push(1); } } for (let i = 0; i < N; i++) { const a = b0 + i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const put = (geo, M, k) => { const g = geo.index ? geo.toNonIndexed() : geo; g.applyMatrix4(M); const b = pos.length / 3, P = g.attributes.position, Q = g.attributes.normal; for (let i = 0; i < P.count; i++) { pos.push(P.getX(i), P.getY(i), P.getZ(i)); nor.push(Q.getX(i), Q.getY(i), Q.getZ(i)); uv.push(1, 0.5); kind.push(k); idx.push(b + i); } };
  // 头：局部坐标 z 朝前、y 朝上
  const [hp, ht] = F(N), H = new THREE.Object3D(); H.position.copy(hp).addScaledVector(ht, r * 0.3); H.lookAt(H.position.clone().add(ht)); H.scale.setScalar(r * 1.25); H.updateMatrix(); const at = (x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) => H.matrix.clone().multiply(new THREE.Matrix4().compose(V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V3(sx, sy, sz))), ball = () => new THREE.SphereGeometry(1, 20, 14);
  put(ball(), at(0, 0.1, 0, 0.92, 0.86, 1.1), 2); put(ball(), at(0, 0.10, 1.45, 0.6, 0.38, 1.4, 0.05), 2); put(ball(), at(0, 0.24, 2.6, 0.42, 0.26, 0.34), 2); put(ball(), at(0, -0.5, 1.2, 0.42, 0.16, 1.25, 0.2), 2);
  for (const s of [-1, 1]) { put(ball(), at(s * 0.24, 0.42, 2.76, 0.14, 0.12, 0.15), 4); put(ball(), at(s * 0.58, 0.62, 0.62, 0.3, 0.26, 0.34), 2); put(ball(), at(s * 0.7, 0.6, 0.84, 0.19, 0.21, 0.19), 3); put(ball(), at(s * 0.78, 0.6, 0.99, 0.07, 0.13, 0.07), 5); put(ball(), at(s * 0.5, 0.92, 0.55, 0.34, 0.12, 0.5, -0.4, 0, s * -0.3), 4);
    const horn = new THREE.CatmullRomCurve3([V3(s * 0.42, 0.7, -0.1), V3(s * 0.66, 1.35, -0.9), V3(s * 0.78, 1.7, -2.0), V3(s * 1.1, 2.5, -2.7)]); put(taper(horn, 0.17), H.matrix, 4); put(taper(new THREE.CatmullRomCurve3([V3(s * 0.72, 1.5, -1.3), V3(s * 1.1, 1.95, -1.6), V3(s * 1.4, 2.5, -1.7)]), 0.1), H.matrix, 4);
    put(taper(new THREE.CatmullRomCurve3([V3(s * 0.36, 0.24, 2.6), V3(s * 1.5, 0.7, 2.8), V3(s * 2.4, 0.1, 1.6), V3(s * 3.0, 0.6, 0.2), V3(s * 3.9, 0.2, -1.2)]), 0.11), H.matrix, 4);
    for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.36; put(taper(new THREE.CatmullRomCurve3([V3(s * 0.7, a * 0.8, -0.2), V3(s * (1.25 - Math.abs(a) * 0.1), a * 1.15 + 0.15, -1.1), V3(s * 1.2, a * 1.3 + 0.1, -2.1 - (i % 2) * 0.5)]), 0.26), H.matrix, 4); } for (const z of [1.3, 1.8, 2.3]) put(new THREE.ConeGeometry(0.07, 0.26, 7), at(s * 0.3, -0.24, z, 1, 1, 1, PI), 4); }
  // 四只爪子
  for (const f of [0.38, 0.8]) for (const s of [-1, 1]) { const [p, t, sd] = F(Math.round(N * f)), q = p.clone().addScaledVector(sd, s * r * 0.8), e = q.clone().addScaledVector(sd, s * r * 1.3).add(V3(0, -r * 1.1, 0)), h = e.clone().addScaledVector(t, r * 1.2).add(V3(0, -r * 0.5, 0)); put(taper(new THREE.CatmullRomCurve3([q, e, h]), r * 0.4, 0.4), new THREE.Matrix4(), 2); for (let i = -1; i <= 1; i++) put(taper(new THREE.CatmullRomCurve3([h, h.clone().addScaledVector(t, r * 0.5).addScaledVector(sd, i * r * 0.4).add(V3(0, r * 0.1, 0)), h.clone().addScaledVector(t, r * 0.9).addScaledVector(sd, i * r * 0.5).add(V3(0, -r * 0.4, 0))]), r * 0.14), new THREE.Matrix4(), 4); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aK', new THREE.Float32BufferAttribute(kind, 1)); g.setIndex(idx);
  const mat = new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, uniforms: { uTime: u.uTime, uFade: u.uFade, uProg: u.uProg, uL: { value: L }, cA: { value: C(cols[0]) }, cB: { value: C(cols[1]) }, cW: { value: C(cols[2]) } },
    vertexShader: 'attribute float aK; uniform float uTime, uL; varying vec2 v; varying vec3 vN, vV; varying float vK; void main(){ vec3 p = position; float w = sin(uTime * 0.8 - uv.x * uL * 0.16); p.y += w * 0.45; p.x += cos(uTime * 0.6 - uv.x * uL * 0.13) * 0.3; v = uv; vK = aK; vec4 mv = modelViewMatrix * vec4(p, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }',
    fragmentShader: `${FLOW} uniform vec3 cA, cB, cW; uniform float uTime, uL, uFade, uProg; varying vec2 v; varying vec3 vN, vV; varying float vK;
      void main(){ vec3 n = normalize(vN), e = normalize(vV); if (dot(n, e) < 0.0) n = -n; float f = 1.0 - max(dot(n, e), 0.0), l = smoothstep(-0.1, 0.5, dot(n, normalize(vec3(-0.45, 0.8, 0.4)))); vec3 c; float a;
        if (vK < 0.5) { float along = v.x * uL; vec2 q = vec2(along * 1.05, v.y * 16.0); q.y += 0.5 * mod(floor(q.x), 2.0); vec2 h = fract(q) - vec2(1.0, 0.5); float s = smoothstep(0.07, 0.0, abs(length(h * vec2(0.9, 1.1)) - 0.66)); float flow = ns(vec2(along * 0.5 - uTime * 0.9, v.y * 9.0)); c = mix(cA, cB, l * 0.7 + flow * 0.35); c = mix(c, cW, s * 0.45 * l + smoothstep(0.66, 0.8, flow) * 0.6); float belly = smoothstep(0.13, 0.07, abs(v.y - 0.5)); c = mix(c, mix(cB, cW, 0.6), belly * 0.8); a = 0.80 + 0.2 * f; a *= smoothstep(0.0, 0.06, v.x); }
        else if (vK < 1.5) { c = mix(cB, cW, smoothstep(0.25, 0.7, v.y + ns(vec2(v.x * uL * 1.2 - uTime, v.y * 3.0)) * 0.5)); a = 0.95 - 0.35 * v.y; a *= smoothstep(0.0, 0.08, v.x); }
        else if (vK < 2.5) { c = mix(cA, cB, l * 0.95); c = mix(c, cW, smoothstep(0.55, 0.8, f) * 0.6); a = 0.94; }
        else if (vK < 3.5) { c = mix(vec3(1.0, 0.72, 0.18), vec3(1.0, 0.95, 0.6), l); a = 1.0; } else if (vK > 4.5) { c = vec3(0.04, 0.14, 0.24); a = 1.0; } else { c = mix(cB, cW, 0.45 + 0.55 * l); a = 0.97; }
        c = mix(c, cW, smoothstep(0.72, 0.95, f) * 0.55); gl_FragColor = vec4(c * uFade * (1.0 - uProg * 0.5), a); }` });
  const M = new THREE.Mesh(g, mat); M.frustumCulled = false; M.renderOrder = -6; M.userData.keep = M.userData.noTap = true; M.userData.curve = curve; return M;
}
// 一头粗一头细的弯管
function taper(curve, r, end = 0.06) { const TS = 22; const g = new THREE.TubeGeometry(curve, TS, r, 7), p = g.attributes.position, W = 8; for (let i = 0; i <= TS; i++) { const c = curve.getPointAt(i / TS), k = lerp(1, end, i / TS); for (let j = 0; j < W; j++) { const q = i * W + j; p.setXYZ(q, c.x + (p.getX(q) - c.x) * k, c.y + (p.getY(q) - c.y) * k, c.z + (p.getZ(q) - c.z) * k); } } return g; }

// ---------- 热气球 ----------
export function hotBalloon(atm, a, b, s = 1) {
  const g = new THREE.SphereGeometry(1, 32, 24), p = g.attributes.position, gore = 16; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < 0) { const k = 1 - 0.42 * y * y * -y * -1; p.setXYZ(i, p.getX(i) * (1 - 0.34 * y * y), y * 1.38, p.getZ(i) * (1 - 0.34 * y * y)); void k; } } g.computeVertexNormals();
  const f = g.toNonIndexed(), q = f.attributes.position, c = new Float32Array(q.count * 3), cc = new THREE.Color(); for (let i = 0; i < q.count; i += 3) { const x = (q.getX(i) + q.getX(i + 1) + q.getX(i + 2)) / 3, z = (q.getZ(i) + q.getZ(i + 1) + q.getZ(i + 2)) / 3, y = (q.getY(i) + q.getY(i + 1) + q.getY(i + 2)) / 3, k = Math.floor((Math.atan2(x, z) / (2 * PI) + 0.5) * gore); cc.set(y > -0.18 && y < 0.12 ? '#fff6e0' : k % 2 ? a : b); for (let j = 0; j < 3; j++) cc.toArray(c, (i + j) * 3); } f.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const G = new THREE.Group(), m = new THREE.Mesh(f, vcMat({ roughness: 0.6 })); G.add(m); const k = new Kit(); k.slab(0.44, 0.3, 0.44, 0.06, 0, -2.12, 0, '#b87a48').box(0.48, 0.05, 0.48, 0, -1.96, 0, '#7a4a30').cyl(0.34, 0.26, 0.1, 0, -1.4, 0, a); for (const x of [-0.19, 0.19]) for (const z of [-0.19, 0.19]) k.rod([x, -1.98, z], [x * 1.4, -1.36, z * 1.4], 0.012, '#7a4a30'); G.add(k.build(atm)); G.scale.setScalar(s); G.userData.keep = G.userData.noTap = true; G.traverse((o) => { o.userData.keep = true; o.castShadow = false; }); return G;
}
// 一架拉彩烟的飞机，朝 +x 飞
export function jet(u, atm, col, len = 60) { const k = new Kit(); k.at(0, 0, 0).put(new THREE.CapsuleGeometry(0.34, 3.4, 6, 12).rotateZ(PI / 2), '#f4f6fa').at(2.5, 0, 0).put(new THREE.ConeGeometry(0.3, 1.5, 12).rotateZ(-PI / 2), '#e8483c').ball(0.26, 1.2, 0.26, 0, '#3f6fa8', 'paint', 0.8); const w = (pts) => { const s = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b))), g = new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: false }).rotateX(PI / 2); g.deleteAttribute('uv'); return g; }; for (const s of [1, -1]) k.at(0, 0, 0).put(w([[0.6, 0], [-1.2, s * 2.4], [-1.7, s * 2.4], [-1.3, 0]]), '#e8483c').put(w([[-1.4, 0], [-2.2, s * 1.1], [-2.5, s * 1.1], [-2.3, 0]]), '#f4f6fa'); k.box(0.7, 0.9, 0.08, -1.9, 0.6, 0, '#e8483c', 'paint', [0, 0, -0.5]); const g = k.build(atm, { shadow: false });
  const t = new THREE.Mesh(new THREE.PlaneGeometry(len, 2.6, 40, 1).translate(-len / 2 - 2, 0, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uC: { value: C(col) }, uTime: u.uTime, uFade: u.uFade, uProg: u.uProg }, vertexShader: 'varying vec2 v; void main(){ v = uv; vec3 p = position; p.y *= mix(1.0, 0.16, uv.x); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }', fragmentShader: `${FLOW} uniform vec3 uC; uniform float uTime, uFade, uProg; varying vec2 v; void main(){ float n = ns(vec2(v.x * 26.0, v.y * 3.0)) * 0.7 + ns(vec2(v.x * 70.0, v.y * 7.0)) * 0.3; float e = abs(v.y - 0.5) * 2.0; float a = smoothstep(1.0, 0.45, e + (n - 0.4) * 0.8 * (1.0 - v.x)) * smoothstep(0.0, 0.5, v.x); gl_FragColor = vec4(mix(uC, vec3(1.0), 0.18 + 0.25 * n) * uFade * (1.0 - uProg * 0.6), a * 0.85); }` })); t.renderOrder = -10; t.frustumCulled = false; t.userData.keep = true; g.add(t); return g; }

// ---------- 小镇的房子：人字屋顶、积雪、亮着的窗。底面中心是原点，正面朝 +z ----------
export function cottage(k, x, y, z, { w = 5, d = 5, h = 3, ry = 0, wall = '#c4c8ec', roof = '#4a5c9c', floors = 1, lit = 0.7, seed = 1, snow = true, side = 0 } = {}) {
  const r = seeded(seed), base = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z), put = (g, col, layer, px = 0, py = 0, pz = 0) => { k.m.copy(base).multiply(new THREE.Matrix4().makeTranslation(px, py, pz)); k.put(g, col, layer); }, B = (a, b, c, px, py, pz, col, layer) => put(new THREE.BoxGeometry(a, b, c), col, layer, px, py, pz), H = h * floors, R = d * 0.36;
  B(w, H, d, 0, H / 2, 0, wall); const s = new THREE.Shape(); s.moveTo(-d / 2, 0); s.lineTo(d / 2, 0); s.lineTo(0, R); const gable = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2).rotateY(PI / 2); gable.deleteAttribute('uv'); put(gable, wall, 'paint', 0, H, 0); const L = Math.hypot(d / 2 + 0.5, R * (d / 2 + 0.5) / (d / 2)), A = Math.atan2(R, d / 2);
  for (const q of [-1, 1]) { const slope = (t, off, W, l, col) => { const g = new THREE.BoxGeometry(W, t, l).rotateX(q * A).translate(0, H + R - Math.sin(A) * L / 2 + off * Math.cos(A), q * (Math.cos(A) * L / 2 + off * Math.sin(A))); put(g, col, 'paint'); }; slope(0.16, 0.05, w + 0.8, L, roof); if (snow) slope(0.26, 0.22, w + 0.72, L - 0.12, '#eef0ff'); }
  const win = (px, py, pz, ww, hh, on, rot) => { const f = (a, b, c, ox, oy, oz, col, layer) => { const g = new THREE.BoxGeometry(a, b, c).translate(ox, oy, oz).rotateY(rot); put(g, col, layer, px, py, pz); }; f(ww + 0.18, hh + 0.18, 0.06, 0, 0, 0, '#5a5f98'); f(ww, hh, 0.08, 0, 0, 0.01, on ? ['#ffd078', '#ffc268', '#ffe0a0'][Math.floor(r() * 3)] : '#5470b8', on ? 'glow' : 'glass'); f(0.05, hh, 0.1, 0, 0, 0.02, '#5a5f98'); f(ww, 0.05, 0.1, 0, 0, 0.02, '#5a5f98'); if (snow) f(ww + 0.3, 0.1, 0.2, 0, -hh / 2 - 0.1, 0.05, '#f2f4ff'); };
  for (let f = 0; f < floors; f++) { const n = Math.max(1, Math.round(w / 2.1)); for (let i = 0; i < n; i++) win((i - (n - 1) / 2) * w / n, f * h + h * 0.55, d / 2 + 0.01, Math.min(1.15, w / n * 0.62), h * 0.42, r() < lit, 0); for (const q of [-1, 1]) if (!side || side === q) win(q * (w / 2 + 0.01), f * h + h * 0.55, (r() - 0.5) * d * 0.4, 1.0, h * 0.42, r() < lit, q * PI / 2); }
  if (r() < 0.6) { B(0.5, 1.2, 0.5, w * 0.26, H + R * 0.9, -d * 0.12, '#8a7aa8'); if (snow) B(0.62, 0.14, 0.62, w * 0.26, H + R * 0.9 + 0.64, -d * 0.12, '#f2f4ff'); }
}

// ---------- 云海：画好的云带（tools/sky.py bank）围成一圈圈，前后错开，慢慢流动 ----------
let bankT = null;
export function cloudBank(u, rings, tint = '#ffffff') {
  const g = new THREE.Group(); g.userData.keep = true; if (!ONLINE) return g;
  if (!bankT) { bankT = new THREE.Texture(); bankT.colorSpace = THREE.SRGBColorSpace; bankT.wrapS = THREE.MirroredRepeatWrapping; bankT.anisotropy = 4; wanted(() => new THREE.ImageLoader().loadAsync('./vendor/sky/bank.webp')).then((im) => { bankT.image = im; bankT.needsUpdate = true; }, () => { bankT = null; }); }
  rings.forEach(([r, y0, h, rep, off, col = tint, sp = 1], i) => { const arc = 1.75, m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 64, 1, true, PI - arc, arc * 2).translate(0, y0 + h / 2, 0), new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, uniforms: { map: { value: bankT }, uC: { value: C(col) }, uR: { value: new THREE.Vector2(rep, off) }, uS: { value: 0.0012 * sp * (i % 2 ? 1 : -0.7) }, uTime: u.uTime, uFade: u.uFade, uProg: u.uProg },
    vertexShader: 'varying vec2 v; uniform vec2 uR; uniform float uTime, uS; void main(){ v = vec2((1.0 - uv.x) * uR.x + uR.y + uTime * uS, uv.y); vec3 p = position; p.y += sin(uTime * 0.12 + uR.y * 9.0) * 0.18; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }',
    fragmentShader: 'uniform sampler2D map; uniform vec3 uC; uniform float uFade, uProg; varying vec2 v; void main(){ vec4 c = texture2D(map, v); gl_FragColor = vec4(c.rgb * uC * uFade * (1.0 - uProg * 0.6), c.a); }' })); m.renderOrder = -9 - r * 0.02; m.frustumCulled = false; m.userData.keep = true; g.add(m); }); return g;
}
// ---------- 花瓣汇成的一条河，沿着曲线流过天空 ----------
export function petalStream(u, pts, n, { cols = ['#ffc4d8', '#ffe4ec', '#ff9cc0'], width = 2.4, size = 0.34, speed = 0.018 } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => V3(...p)), false, 'centripetal'), K = 40, tab = c.getSpacedPoints(K), r = seeded(n), D = [], g = new THREE.BufferGeometry(), a = [], q = []; for (let i = 0; i < n; i++) { const w = (r() + r() + r() - 1.5) / 1.5; D.push([r(), w * width, (r() + r() - 1) * width, (r() - 0.5) * width * 0.6]); const k = C(cols[i % cols.length]); a.push(k.r, k.g, k.b); q.push(size * (0.6 + r() * 0.8), r()); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(D.flatMap((d) => d.slice(1)), 3)); g.setAttribute('aT', new THREE.Float32BufferAttribute(D.map((d) => d[0]), 1)); g.setAttribute('aC', new THREE.Float32BufferAttribute(a, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(q, 2));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uP: { value: tab }, uTime: u.uTime, uScale: u.uScale, uFade: u.uFade, uProg: u.uProg, uV: { value: speed } },
    vertexShader: `attribute float aT; attribute vec3 aC; attribute vec2 aS; uniform vec3 uP[${K + 1}]; uniform float uTime, uScale, uV; varying vec3 vC; varying float vA, vR; void main(){ float t = fract(aT + uTime * uV * (0.8 + aS.y * 0.4)), f = t * ${K}.0; int i = int(min(f, ${K - 1}.0)); vec3 p = mix(uP[i], uP[i + 1], f - float(i)); float w = 0.35 + 0.65 * sin(t * 3.14); p += position * w; p.y += sin(uTime * 0.9 + aS.y * 40.0 + t * 20.0) * 0.35; vC = aC; vA = smoothstep(0.0, 0.08, t) * smoothstep(1.0, 0.9, t); vR = uTime * (0.8 + aS.y * 1.6) + aS.y * 30.0; vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = max(aS.x * uScale / -mv.z, 3.0); }`,
    fragmentShader: 'uniform float uFade, uProg; varying vec3 vC; varying float vA, vR; void main(){ vec2 q = gl_PointCoord - 0.5; float c = cos(vR), s = sin(vR); q = mat2(c, -s, s, c) * q; q.y *= 1.5 + 0.9 * sin(vR * 1.7); q.x += q.y * q.y * 0.8; float a = smoothstep(0.46, 0.34, length(q)); gl_FragColor = vec4(vC * uFade * (1.0 - uProg * 0.6), a * vA); }' }));
  m.frustumCulled = false; m.renderOrder = 4; m.userData.keep = true; return m;
}
// ---------- 从树缝里照下来的光 ----------
export function shafts(u, list, col = '#fff0b0', k = 0.22) {
  const g = new THREE.Group(); g.userData.keep = true; list.forEach(([x, y, z, w, h, tilt], i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uC: { value: C(col) }, uK: { value: k }, uI: { value: i * 1.7 }, uTime: u.uTime, uFade: u.uFade, uProg: u.uProg }, vertexShader: 'varying vec2 v; void main(){ v = uv; vec3 p = position; p.x *= 0.55 + 0.9 * (1.0 - uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }', fragmentShader: 'uniform vec3 uC; uniform float uK, uI, uTime, uFade, uProg; varying vec2 v; void main(){ float e = sin(v.x * 3.1416), b = 0.72 + 0.28 * sin(v.x * 17.0 + uI + uTime * 0.12) * sin(v.x * 7.0 - uTime * 0.07 + uI); float a = e * e * b * smoothstep(0.0, 0.35, v.y) * smoothstep(1.0, 0.8, v.y) * (0.85 + 0.15 * sin(uTime * 0.3 + uI)); gl_FragColor = vec4(uC * a * uK * uFade * (1.0 - uProg * 0.6), 1.0); }' })); m.position.set(x, y, z); m.rotation.z = tilt; m.renderOrder = 3; m.userData.keep = m.userData.noTap = true; g.add(m); }); return g;
}
// ---------- 粗大的树干：带树根和竖纹 ----------
export function trunk(k, x, y, z, { r = 0.8, h = 16, lean = 0, col = ['#6a4456', '#a06a5a'], seed = 1, roots = 6 } = {}) {
  const g = new THREE.CylinderGeometry(1, 1, 1, 36, 26, true), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getY(i) + 0.5, a = Math.atan2(p.getX(i), p.getZ(i)), Y = t * t * h, fl = Math.exp(-Y * 0.95), R = r * (1 - 0.34 * t) * (1 + 0.07 * Math.sin(a * 9 + seed + Y * 0.2) + 0.05 * noise(a * 3 + 20 + seed, Y * 0.8)) + r * fl * (0.55 + 0.75 * Math.pow(Math.abs(Math.sin(a * roots / 2 + seed)), 3)); p.setXYZ(i, Math.sin(a) * R + lean * Y + Math.sin(Y * 0.35 + seed) * r * 0.16, Y - 0.25, Math.cos(a) * R); } g.computeVertexNormals(); g.deleteAttribute('uv');
  k.at(x, y, z).put(g, (X, Y, Z) => { const a = Math.atan2(X - x, Z - z); return C(col[0]).lerp(C(col[1]), Math.min(1, Math.max(0, 0.5 + 0.5 * Math.sin(a * 9 + seed + Y * 0.2) * 0.8 + (noise(a * 6 + 30, Y * 0.9 + seed) - 0.5) * 0.9))); });
}
// ---------- 雪砖冰屋：弧形的穹顶、门洞、砖缝里透出暖光 ----------
export function igloo(atm, R = 2.6) {
  const g = new THREE.Group(), t = canvasTex('igloo', [1024, 512], (c, W, H) => { c.fillStyle = '#ffc27a'; c.fillRect(0, 0, W, H); const n = 7, hh = H / n, r = seeded(4); for (let j = 0; j < n; j++) { const m = Math.max(6, Math.round(20 * Math.cos((n - 1 - j) / n * 1.4))), w = W / m; for (let i = -1; i <= m; i++) { const v = 0.93 + r() * 0.07; c.fillStyle = `rgb(${[222, 238, 255].map((q) => q * v | 0)})`; c.beginPath(); c.roundRect((i + (j % 2) / 2) * w + 3, j * hh + 3, w - 6, hh - 6, 9); c.fill(); } } }), em = canvasTex('iglooglow', [1024, 512], (c, W, H) => { c.fillStyle = '#ff9a40'; c.fillRect(0, 0, W, H); const n = 7, hh = H / n; for (let j = 0; j < n; j++) { const m = Math.max(6, Math.round(20 * Math.cos((n - 1 - j) / n * 1.4))), w = W / m; for (let i = -1; i <= m; i++) { c.fillStyle = '#241a30'; c.beginPath(); c.roundRect((i + (j % 2) / 2) * w + 3, j * hh + 3, w - 6, hh - 6, 9); c.fill(); } } });
  const m = atm.lamp(new THREE.MeshStandardMaterial({ map: t, emissive: C('#ffffff'), emissiveMap: em, emissiveIntensity: 0.55, roughness: 0.9 })), dome = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 20, 0, PI * 2, 0, PI / 2), m); dome.scale.y = 0.94; dome.castShadow = dome.receiveShadow = true; dome.userData.keep = true; g.add(dome);
  const k = new Kit(); { const a = (r0, r1, L, z, col, layer) => { const s = new THREE.Shape(); s.moveTo(-r1, 0); s.absarc(0, 0, r1, PI, 0, true); s.lineTo(r0, 0); s.absarc(0, 0, r0, 0, PI, false); s.lineTo(-r1, 0); const G = new THREE.ExtrudeGeometry(s, { depth: L, bevelEnabled: false, curveSegments: 18 }); G.deleteAttribute('uv'); k.at(0, 0, z).put(G, col, layer); }; a(0.86, 1.16, 1.5, R * 0.72, '#dcecff'); a(0.84, 1.28, 0.3, R * 0.72 + 1.45, '#f4faff'); k.at(0, 0, R * 0.72 + 0.35).put(new THREE.CircleGeometry(0.88, 24, 0, PI), '#ffb860', 'glow'); } g.add(k.build(atm, { glow: 1 })); g.userData.keep = g.userData.noTap = true; return g;
}
