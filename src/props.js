// 节日用的小物件：礼盒、灯笼、春联、蜡烛、灯串、花枝、点心茶具……各个场景按需要拿来摆。
import * as THREE from 'three';
import { tween, ease, sfx } from './interact.js';
import { part } from './boughs.js';
import { asset } from './models.js';
import { firBranch, lerp } from './world.js';
import { C, bulb, std, glow, roundBox, mergeStatic, cyl, sphere, picture, canvasTex } from './scenekit.js';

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
const PI = Math.PI;
// 礼盒上的花样是一颗颗凸起来的小浮雕（雪花、圆点、星星、小松树），不是印上去的图
function emboss(g, lid, w, h, d, lh, rw, kind, ink) {
  part(['flake', 'dot', 'starlet', 'pinelet'][kind]).then((geo) => {
    const k = [0.62, 0.30, 0.42, 0.62][kind], put = [], M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    const face = (len, hh, ry, off, y0) => { const step = 0.27, nx = Math.max(2, Math.round(len / step)), ny = Math.max(1, Math.round(hh / step)); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const u = ((i + 0.5 + (j % 2 ? 0.25 : -0.25) * (nx > 2)) / nx - 0.5) * len, s = step * k * ((i + j) % 2 ? 1 : 0.72); if (Math.abs(u) < rw / 2 + s * 0.52 || Math.abs(u) > len / 2 - s * 0.5) continue; put.push([Math.cos(ry) * u + Math.sin(ry) * off, y0 + (j + 0.5) / ny * hh, -Math.sin(ry) * u + Math.cos(ry) * off, ry, s]); } };
    face(w, h * 0.80, 0, d / 2, 0.02); face(w, h * 0.80, PI, d / 2, 0.02); face(d, h * 0.80, PI / 2, w / 2, 0.02); face(d, h * 0.80, -PI / 2, w / 2, 0.02);
    const m = new THREE.InstancedMesh(geo, std(ink, { roughness: 0.4 }), put.length); put.forEach(([x, y, z, ry, s], i) => m.setMatrixAt(i, M.compose(new THREE.Vector3(x, y, z), q.setFromEuler(e.set(0, ry, kind === 0 ? i : 0)), new THREE.Vector3(s, s, s)))); m.receiveShadow = true; m.frustumCulled = false; g.add(m);
  }).catch(() => {});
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
  const g = new THREE.Group(), raised = pattern >= 10, rm = std(ribbon, { roughness: 0.32, metalness: 0.12 }), pm = raised ? std(paper, { roughness: 0.42 }) : std('#ffffff', { map: tex, roughness: 0.42 }), rw = Math.min(0.17, w * 0.17);
  // 盒身 + 单独的盖子（点了会弹开）
  const bh = h * 0.84, lh = h * 0.2;
  const b = roundBox(w, bh, d, 0.03, pm), band = new THREE.Group(); b.position.y = bh / 2; g.add(b);
  band.add(roundBox(w + 0.02, bh, rw, 0.008, rm).translateY(bh / 2), roundBox(rw, bh, d + 0.02, 0.008, rm).translateY(bh / 2)); g.add(mergeStatic(band));
  const lid = new THREE.Group(); lid.position.set(0, h - lh, -d / 2 - 0.03);   // 绕后边沿翻开
  const lb = roundBox(w + 0.06, lh, d + 0.06, 0.03, pm); lb.position.set(0, lh / 2, d / 2 + 0.03); lid.add(lb);
  for (const [a, b] of [[w + 0.08, rw], [rw, d + 0.08]]) { const q = roundBox(a, lh + 0.016, b, 0.008, rm); q.position.set(0, lh / 2, d / 2 + 0.03); lid.add(q); } mergeStatic(lid);
  if (raised) emboss(g, lid, w, bh, d, lh, rw, pattern - 10, ribbon);
  // 蝴蝶结：大盒子用层层叠叠的花球结，小盒子用带飘带的双圈结
  const pom = w > 0.72, bs = pom ? Math.min(1, w * 0.78) : Math.min(0.8, w * 0.95);
  const bw = asset('chalet', pom ? 'bowB' : 'bowA', { pos: [0, lh - 0.01, d / 2 + 0.03], scale: bs, rotY: w * 7 % 0.8 - 0.2, tint: { ribbon }, tap: false }); if (bow) lid.add(bw);
  g.add(lid);
  // 点一下：盒子一抖，盖子翻开，光从里面透出来，一张照片升到眼前，停一停再放大
  g.userData.keep = true;      // 盒子和盖子不能并进场景里不动的东西，不然点了只有蝴蝶结飞起来，盖子打不开
  g.userData.easy = true;      // 盒子小，手指点在边上也算
  g.userData.tap = (ctx) => {
    if (g.userData.busy) return;
    g.userData.busy = true; sfx.chime();
    const s0 = g.scale.clone(), top = new THREE.Vector3(0, h, 0), shut = () => tween(0.6, (t) => { lid.rotation.x = -1.95 * (1 - ease.inOut(t)); }, () => { lid.rotation.x = 0; lid.position.y = h - lh; g.userData.busy = false; });
    const inner = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.86, d * 0.86).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: C('#ffdf9c') })); inner.position.y = bh + 0.012; inner.visible = false; g.add(inner);
    tween(0.28, (t) => { const k = Math.sin(t * Math.PI * 3) * (1 - t); g.scale.set(s0.x * (1 + k * 0.05), s0.y * (1 - k * 0.09), s0.z * (1 + k * 0.05)); }, () => {
      g.scale.copy(s0); inner.visible = true; ctx.burst.emit(g.localToWorld(top.clone()), 130, '#ffd27a', 2.6, 2.4);
      tween(0.5, (t) => { lid.rotation.x = -1.95 * ease.out(t); lid.position.y = h - lh + ease.hop(t) * 0.3; });
      let m; const pic = ctx.pickPhoto?.((t) => { m.map = t; m.color.set('#ffffff'); m.needsUpdate = true; }); if (!pic) { setTimeout(() => { inner.visible = false; shut(); }, 3500); return; }
      m = new THREE.MeshBasicMaterial({ color: '#d8d2c6', depthTest: false, transparent: true, fog: false, toneMapped: false }); const card = new THREE.Group(), q = new THREE.Quaternion(), from = new THREE.Vector3(), to = new THREE.Vector3(), root = ctx.scenes.group;
      const back = new THREE.Mesh(new THREE.PlaneGeometry(1.14, 1.34), new THREE.MeshBasicMaterial({ color: '#fbf6ea', depthTest: false, transparent: true, fog: false, toneMapped: false })), face = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); back.position.y = -0.1; back.renderOrder = 60; face.renderOrder = 61; card.add(back, face); card.userData.noTap = true; card.visible = false; root.add(card);
      const cam = ctx.camera;
      tween(1.0, (t) => {
        card.visible = true; const e = ease.inOut(t); g.localToWorld(from.set(0, h * 0.8, 0)); root.worldToLocal(from);
        cam.updateMatrixWorld(); to.set(0, -0.1, -7.5).applyMatrix4(cam.matrixWorld); root.worldToLocal(to); card.position.lerpVectors(from, to, e); card.position.y += Math.sin(Math.PI * e) * 0.7;
        root.getWorldQuaternion(q).invert(); card.quaternion.copy(q).multiply(cam.quaternion); card.rotateY((1 - e) * 5); card.scale.setScalar(lerp(Math.min(w, d) * 0.6, innerWidth < innerHeight ? 1.7 : 2.6, e));
      }, () => setTimeout(() => {
        // 照片从画面上这张拍立得的位置接着放大
        cam.updateMatrixWorld(); const px = (x, y) => { const v = to.set(x, y, 0).applyMatrix4(card.matrixWorld).project(cam); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }; card.updateMatrixWorld(true); const [left, top] = px(-0.5, 0.5), [right, bottom] = px(0.5, -0.5); pic.open({ left, top, right, bottom, width: right - left, height: bottom - top });
        setTimeout(() => { root.remove(card); card.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map = null; o.material.dispose(); } }); pic.done(); }, 420); setTimeout(() => { inner.visible = false; g.remove(inner); shut(); }, 1400); }, 420));
    });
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
export const mug = (col = '#b8423a') => asset('treats', 'mug', { tint: { ceramic: col } });
export function steam(pb, x, y, z, n = 30) { for (let i = 0; i < n; i++) pb.add(x + (rand() - 0.5) * 0.15, y, z + (rand() - 0.5) * 0.15, C('#ffffff').multiplyScalar(0.12), 0.18, 3); }
export const teapot = (col = '#e8e4dc') => asset('treats', 'teapot', { tint: { ceramic: col } });
export const cup = (col = '#e8e4dc') => asset('treats', 'cup', { tint: { ceramic: col } });
export function pumpkin(r = 0.35, col = '#d9701a') { const g = new THREE.Group(); g.add(asset('treats', 'pumpkin', { scale: r, tint: { pumpkin: col } })); return g; }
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
