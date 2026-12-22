// 节日用的小物件：礼盒、灯笼、春联、蜡烛、灯串、花枝、点心茶具……各个场景按需要拿来摆。
import * as THREE from 'three';
import { tween, ease, sfx } from './interact.js';
import { asset, sculpt } from './models.js';
import { firBranch } from './world.js';
import { FLOOR, C, PB, envUniforms, bulb, std, glow, box, roundBox, cyl, sphere, picture, canvasTex } from './scenekit.js';

const rand = Math.random;
const FONT = '"Tree Serif","Noto Serif SC","Songti SC","SimSun",serif';

// ---------- 小零件 ----------

export function candyCane(h = 0.9) {                 // 红白拐杖糖：螺旋条纹画在贴图上
  const tex = canvasTex('cane', [64, 64], (c) => { c.fillStyle = '#f6f2ea'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#c8101c'; for (let i = -2; i < 4; i++) { c.beginPath(); c.moveTo(i * 22, 64); c.lineTo(i * 22 + 10, 64); c.lineTo(i * 22 + 42, 0); c.lineTo(i * 22 + 32, 0); c.fill(); } }, { repeat: [6, 1] });
  const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35 });
  const path = new THREE.CurvePath();
  path.add(new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, h, 0)));
  const r = h * 0.18;
  path.add(new THREE.CubicBezierCurve3(new THREE.Vector3(0, h, 0), new THREE.Vector3(0, h + r * 1.3, 0), new THREE.Vector3(r * 2, h + r * 1.3, 0), new THREE.Vector3(r * 2, h - r * 0.4, 0)));
  return new THREE.Mesh(new THREE.TubeGeometry(path, 40, h * 0.045, 10), m);
}
export function carousel(pb, s = 1) {                // 旋转木马八音盒：红白伞篷，六匹小马
  const root = new THREE.Group(), g = new THREE.Group(); root.add(g); root.scale.setScalar(s); root.userData.spin = g; root.userData.keep = true;
  root.add(asset('chalet', 'carobase', { tap: false })); g.add(asset('chalet', 'carotop', { tap: false }));
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, y = 0.56 + (i % 2) * 0.09, q = asset('chalet', 'pony', { pos: [Math.cos(a) * 0.4, y, Math.sin(a) * 0.4], rotY: -a - Math.PI / 2, tap: false }); q.userData.bob = y; g.add(q); }
  root.userData.bulbs = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; root.userData.bulbs.push([Math.cos(a) * 0.68 * s, 1.045 * s, Math.sin(a) * 0.68 * s]); }
  return root;
}
export function catenary(x1, y1, z1, x2, y2, z2, sag, n = 40) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push(new THREE.Vector3(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - Math.sin(t * Math.PI) * sag, z1 + (z2 - z1) * t)); }
  return pts;
}
// 灯串：细电线 + 一颗颗彩色小灯泡
export function stringLights(g, pb, pts, colors, every = 3, size = 0.07) {
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, 0.015, 4), std('#1a1a14', { roughness: 0.6 })));
  pts.forEach((p, i) => {
    if (i % every) return;
    const col = colors[(i / every) % colors.length | 0];
    const b = sphere(size, glow(col, 1.4), 8); b.scale.y = 1.3; b.position.set(p.x, p.y - size * 1.3, p.z); g.add(b);
    pb.add(p.x, p.y - size * 1.3, p.z, C(col).multiplyScalar(0.25), 1.0, 5);
    pb.add(p.x, p.y - size * 1.3, p.z, C(col), 0.16, 1);
  });
}
// 松枝花环：一条粗的深绿枝叶 + 红果 + 小灯
export function garland(g, pb, pts, lights = ['#ffd27a'], { r = 0.3, dense = 38 } = {}) {
  const curve = new THREE.CatmullRomCurve3(pts), L = curve.getLength(), n = Math.round(L * dense), M = new THREE.Matrix4(), q = new THREE.Quaternion(), x = new THREE.Vector3(1, 0, 0), d = new THREE.Vector3(), t = new THREE.Vector3(), c = new THREE.Color();
  const { geo, mat } = firBranch(0.85), k0 = mat ? 1.25 : 1;
  const im = new THREE.InstancedMesh(geo, mat || new THREE.MeshStandardMaterial({ color: C('#2c5a35'), roughness: 0.85, side: THREE.DoubleSide }), n);
  for (let i = 0; i < n; i++) {      // 一枝枝松针顺着藤往外斜着长
    const k = (i + rand()) / n; curve.getPointAt(Math.min(1, k), t); curve.getTangentAt(Math.min(1, k), d);
    d.multiplyScalar(i % 2 ? 0.75 : -0.75).add(new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize().multiplyScalar(0.95)).normalize();
    im.setMatrixAt(i, M.compose(t, q.setFromUnitVectors(x, d), new THREE.Vector3().setScalar(k0 * r * (0.8 + rand() * 0.5)))); im.setColorAt(i, c.setHSL(0.36 + rand() * 0.04, 0.2, 0.55 + rand() * 0.45));
  }
  im.frustumCulled = false; im.castShadow = true; g.add(im);
  const core = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(12, Math.round(L * 6)), r * 0.24, 6), std('#1b3a23', { roughness: 1 })); g.add(core);
  const berry = std('#b0101c', { roughness: 0.3 }), gold = std('#d9ae4a', { metalness: 0.6, roughness: 0.22 });
  for (let i = 0; i < L * 2.4; i++) { const p = curve.getPointAt(rand()); for (let j = 0; j < 3; j++) { const b = sphere(0.045, berry, 8); b.position.set(p.x + (rand() - 0.5) * 0.12, p.y + (rand() - 0.3) * 0.14, p.z + r * 0.5 + rand() * 0.04); g.add(b); } }
  for (let i = 0; i < L * 0.9; i++) { const p = curve.getPointAt((i + 0.5) / Math.ceil(L * 0.9)), b = sphere(0.085, gold, 14); b.position.set(p.x, p.y - 0.06, p.z + r * 0.55); g.add(b); }
  const nl = Math.round(L * 4.5); for (let i = 0; i < nl; i++) { const p = curve.getPointAt(i / (nl - 1)); bulb(pb, p.x + (rand() - 0.5) * r * 0.8, p.y + (rand() - 0.5) * r * 0.8, p.z + r * 0.6, lights[i % lights.length], 0.13, 0.42); }
}
export function gift(w, h, d, paper, ribbon, pattern = 0, bow = true) {
  const calm = (c) => { const k = C(c), l = k.getHSL({}).l; return l > 0.6 ? '#' + k.multiplyScalar(0.74).getHexString() : c; }; paper = calm(paper); ribbon = calm(ribbon);   // 很浅的纸和缎带压一点，夜里灯一照不会亮成一团白
  const lum = C(paper).getHSL({}).l, ink = lum > 0.45 ? 'rgba(160,40,44,.75)' : 'rgba(255,240,214,.62)', ink2 = lum > 0.45 ? 'rgba(44,92,70,.75)' : 'rgba(232,196,110,.75)';
  const tex = canvasTex('paper' + paper + pattern, [256, 256], (c, W) => {
    c.fillStyle = paper; c.fillRect(0, 0, W, W); c.lineCap = 'round';
    const flake = (x, y, r) => { c.strokeStyle = ink; c.lineWidth = 2.4; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, q = (k, e) => [x + Math.cos(a) * r * k + Math.cos(a + e) * r * 0.26 * Math.abs(Math.sign(e)), y + Math.sin(a) * r * k + Math.sin(a + e) * r * 0.26 * Math.abs(Math.sign(e))]; c.beginPath(); c.moveTo(x, y); c.lineTo(...q(1, 0)); for (const e of [-0.9, 0.9]) { c.moveTo(...q(0.55, 0)); c.lineTo(...q(0.55, e)); } c.stroke(); } };
    const holly = (x, y, k) => { for (const e of [-1, 1]) { c.save(); c.translate(x, y); c.rotate(e * 0.7 + k); c.scale(e, 1); c.fillStyle = ink2; c.beginPath(); c.moveTo(3, 0); c.quadraticCurveTo(12, -13, 32, -2); c.quadraticCurveTo(14, 11, 3, 0); c.fill(); c.restore(); } c.fillStyle = ink; for (const [a, b] of [[-4, 1], [4, 1], [0, 7]]) { c.beginPath(); c.arc(x + a, y + b, 4.2, 0, 7); c.fill(); } };
    const at = (f, step) => { for (let j = 0; j * step < W; j++) for (let i = 0; i * step < W; i++) f(i * step + (j % 2 ? step / 2 : 0) + step / 4, j * step + step / 2, i + j); };
    if (pattern === 0) at((x, y, k) => holly(x, y, k * 0.8), 64);
    if (pattern === 1) { at((x, y, k) => { c.fillStyle = k % 2 ? ink2 : ink; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); }, 42.67); }
    if (pattern === 2) for (let x = -W; x < W * 2; x += 32) for (const [o, w, s] of [[0, 11, ink], [16, 3, ink2]]) { c.strokeStyle = s; c.lineWidth = w; c.lineCap = 'butt'; c.beginPath(); c.moveTo(x + o, -4); c.lineTo(x + o + W + 8, W + 4); c.stroke(); }
    if (pattern === 3) at((x, y, k) => { flake(x, y, k % 2 ? 22 : 15); c.fillStyle = ink2; c.beginPath(); c.arc(x + 32, y, 2.6, 0, 7); c.fill(); }, 64);
    // 纸张细细的纹理
    for (let i = 0; i < 1400; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.035)'; c.fillRect(rand() * W, rand() * W, 1 + rand() * 5, 1); }
  }, { repeat: [0.8, 0.8] });
  const g = new THREE.Group(), rm = std(ribbon, { roughness: 0.32, metalness: 0.12 }), pm = std('#ffffff', { map: tex, roughness: 0.42 }), rw = Math.min(0.17, w * 0.17);
  // 盒身 + 单独的盖子（点了会弹开）
  const bh = h * 0.84, lh = h * 0.2;
  const b = roundBox(w, bh, d, 0.03, pm); b.position.y = bh / 2; g.add(b);
  g.add(roundBox(w + 0.02, bh, rw, 0.008, rm).translateY(bh / 2));
  g.add(roundBox(rw, bh, d + 0.02, 0.008, rm).translateY(bh / 2));
  const lid = new THREE.Group(); lid.position.set(0, h - lh, -d / 2 - 0.03);   // 绕后边沿翻开
  const lb = roundBox(w + 0.06, lh, d + 0.06, 0.03, pm); lb.position.set(0, lh / 2, d / 2 + 0.03); lid.add(lb);
  for (const [a, b] of [[w + 0.08, rw], [rw, d + 0.08]]) { const q = roundBox(a, lh + 0.016, b, 0.008, rm); q.position.set(0, lh / 2, d / 2 + 0.03); lid.add(q); }
  // 蝴蝶结：大盒子用层层叠叠的花球结，小盒子用带飘带的双圈结
  const pom = w > 0.72, bs = pom ? Math.min(1, w * 0.78) : Math.min(0.8, w * 0.95);
  const bw = asset('chalet', pom ? 'bowB' : 'bowA', { pos: [0, lh - 0.01, d / 2 + 0.03], scale: bs, rotY: w * 7 % 0.8 - 0.2, tint: { ribbon }, tap: false }); if (bow) lid.add(bw);
  g.add(lid);
  // 点一下：盖子弹开、冒金光，然后随机打开一张照片；过一会儿盖子自己合上
  g.userData.tap = (ctx) => {
    if (g.userData.busy) return;
    g.userData.busy = true; sfx.chime();
    tween(0.45, (t) => { lid.rotation.x = -ease.out(t) * 1.9; lid.position.y = h - lh + ease.hop(Math.min(1, t * 1.4)) * 0.25; });
    const p = new THREE.Vector3(0, h + 0.2, 0); g.localToWorld(p);
    ctx.burst.emit(p, 120, '#ffd27a', 2.6, 2.2);
    setTimeout(() => ctx.openPhoto(), 650);
    setTimeout(() => tween(0.5, (t) => { lid.rotation.x = -1.9 * (1 - ease.inOut(t)); }, () => { lid.rotation.x = 0; lid.position.y = h - lh; g.userData.busy = false; }), 2500);
  };
  return g;
}
export function candle(pb, x, y, z, h = 0.6, col = '#f4ead8') {
  const c = cyl(0.09, 0.09, h, std(col, { roughness: 0.6 }), 12); c.position.set(x, y + h / 2, z);
  for (let i = 0; i < 26; i++) pb.add(x + (rand() - 0.5) * 0.04, y + h + 0.05, z, C(rand() < 0.5 ? '#fff0b0' : '#ffb040'), 0.07, 2);
  pb.add(x, y + h + 0.15, z, C('#ffa040').multiplyScalar(0.35), 1.2, 5);
  return c;
}
// 中式红灯笼
export function lantern(pb, r = 0.55, col = '#d81e1e') {
  const g = new THREE.Group(), goldM = std('#d9a83a', { metalness: 0.6, roughness: 0.35 });
  const body = sphere(r, std(col, { emissive: C(col), emissiveIntensity: 0.55, roughness: 0.6 }), 20); body.scale.y = 0.82; g.add(body);
  for (let i = 0; i < 8; i++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(r * 1.002, 0.012, 4, 24, Math.PI), goldM); rib.rotation.set(0, i * Math.PI / 8, Math.PI / 2); rib.scale.y = 0.82; g.add(rib); }
  for (const s of [-1, 1]) { const cap = cyl(r * 0.42, r * 0.42, 0.12, goldM, 16); cap.position.y = s * r * 0.82; g.add(cap); }
  const tassel = cyl(0.02, 0.09, r * 0.9, std('#ffcc40', { roughness: 0.8 }), 8); tassel.position.y = -r * 0.82 - r * 0.5; g.add(tassel);
  pb.add(0, 0, 0, C(col).multiplyScalar(0.45), r * 6, 5);
  return g;
}
// 一张红纸金字（春联、福字）
export function redPaper(w, h, text, vertical, key, rot = 0) {
  return picture(w, h, key, (c, W, H) => {
    c.fillStyle = '#b8141c'; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#e8b84a'; c.lineWidth = Math.min(W, H) * 0.03; c.strokeRect(W * 0.04, H * 0.03, W * 0.92, H * 0.94);
    c.fillStyle = '#f2c65a'; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (vertical) {
      const n = text.length, fs = Math.min(W * 0.72, H / n * 0.86);
      c.font = `700 ${fs}px ${FONT}`;
      [...text].forEach((ch, i) => c.fillText(ch, W / 2, H * (i + 0.5) / n));
    } else {
      const n = text.length, fs = Math.min(H * 0.7, W / n * 0.86);
      c.font = `700 ${fs}px ${FONT}`;
      c.save(); c.translate(W / 2, H / 2); c.rotate(rot); c.fillText(text, 0, H * 0.03); c.restore();
    }
  }, { roughness: 0.75, side: THREE.DoubleSide });
}
export function plate(r = 0.42, col = '#f4f0e8') { const p = cyl(r, r * 0.8, 0.05, std(col, { roughness: 0.3 }), 28); p.position.y = 0.025; return p; }
export function bowl(r = 0.32, col = '#f2efe8') {
  const pts = [];
  for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new THREE.Vector2(r * 0.5 + r * 0.5 * Math.sin(t * Math.PI / 2), r * 0.7 * t)); }
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), std(col, { roughness: 0.3, side: THREE.DoubleSide }));
  return m;
}
export function vase(h = 0.9, col = '#2a4a7a') {
  const pts = [];
  for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push(new THREE.Vector2(0.12 + 0.16 * Math.sin(t * Math.PI * 0.9) + (t > 0.85 ? (t - 0.85) * 0.6 : 0), t * h)); }
  return new THREE.Mesh(new THREE.LatheGeometry(pts, 24), std(col, { roughness: 0.25, metalness: 0.1 }));
}
// 花枝：树枝 + 一簇簇花
export function branch(g, x, y, z, h, flower, n = 60, droop = 0) {
  const wood = std('#3a2a20', { roughness: 0.9 }), fm = std(flower, { roughness: 0.6, emissive: C(flower), emissiveIntensity: 0.12 });
  for (let b = 0; b < 4; b++) {
    const a = (b / 4) * Math.PI * 2 + rand(), pts = [new THREE.Vector3(x, y, z)];
    let p = new THREE.Vector3(x, y, z);
    for (let i = 1; i <= 6; i++) { p = p.clone().add(new THREE.Vector3(Math.cos(a) * 0.12, h / 6 - droop * i * 0.05, Math.sin(a) * 0.12)); pts.push(p); }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.02, 5), wood));
    for (let i = 0; i < n / 4; i++) {
      const q = pts[2 + Math.floor(rand() * 5)], f = sphere(0.045 + rand() * 0.03, fm, 6);
      f.position.set(q.x + (rand() - 0.5) * 0.15, q.y + (rand() - 0.5) * 0.12, q.z + (rand() - 0.5) * 0.15); g.add(f);
    }
  }
}
export function mug(col = '#b8423a') {
  const g = new THREE.Group(), m = std(col, { roughness: 0.35 });
  const b = cyl(0.14, 0.13, 0.3, m, 18); b.position.y = 0.15; g.add(b);
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 6, 12), m); h.position.set(0.17, 0.15, 0); g.add(h);
  const c = cyl(0.125, 0.125, 0.01, std('#4a2a1a', { roughness: 0.3 }), 18); c.position.y = 0.27; g.add(c);
  return g;
}
export function steam(pb, x, y, z, n = 30) { for (let i = 0; i < n; i++) pb.add(x + (rand() - 0.5) * 0.15, y, z + (rand() - 0.5) * 0.15, C('#ffffff').multiplyScalar(0.12), 0.18, 3); }
export function teapot(col = '#e8e4dc') {
  const g = new THREE.Group(), m = std(col, { roughness: 0.25 });
  const b = sphere(0.22, m, 18); b.scale.y = 0.8; b.position.y = 0.18; g.add(b);
  const lid = sphere(0.09, m, 10); lid.position.y = 0.36; lid.scale.y = 0.5; g.add(lid);
  const sp = cyl(0.025, 0.05, 0.25, m, 8); sp.position.set(0.24, 0.24, 0); sp.rotation.z = -0.9; g.add(sp);
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.022, 6, 12), m); h.position.set(-0.22, 0.2, 0); g.add(h);
  return g;
}
export function cup(col = '#e8e4dc') { const c = cyl(0.08, 0.06, 0.12, std(col, { roughness: 0.25 }), 14); c.position.y = 0.06; return c; }
export function pumpkin(r = 0.35, col = '#d9701a') {
  const geo = new THREE.SphereGeometry(r, 32, 16), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i), a = Math.atan2(z, x), k = 1 - 0.08 * Math.abs(Math.sin(a * 5)); p.setXYZ(i, x * k, y * 0.72, z * k); }
  geo.computeVertexNormals();
  const g = new THREE.Group(), m = new THREE.Mesh(geo, std(col, { roughness: 0.55 })); m.position.y = r * 0.72; g.add(m);
  const st = cyl(0.03, 0.05, 0.16, std('#4a5a2a'), 6); st.position.y = r * 1.5; g.add(st);
  return g;
}
export function fruitPile(g, base, n, r, col, leaf) {
  const m = std(col, { roughness: 0.45 }), lm = std('#3a7a2a', { roughness: 0.6, side: THREE.DoubleSide });
  for (let i = 0; i < n; i++) {
    const a = (i / Math.min(n, 5)) * Math.PI * 2, ring = i < 5 ? 0.2 : 0, s = sphere(r, m, 14);
    s.scale.y = 0.88;
    s.position.set(base.x + Math.cos(a) * ring, base.y + r * 0.9 + (i >= 5 ? r * 1.3 : 0), base.z + Math.sin(a) * ring);
    g.add(s);
    if (leaf) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.06, 6), lm); l.scale.x = 0.5; l.position.set(s.position.x + 0.03, s.position.y + r * 0.9, s.position.z); l.rotation.x = -1.2; g.add(l); }
  }
}
