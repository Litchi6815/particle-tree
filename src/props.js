// 节日用的小物件：礼盒、灯笼、春联、蜡烛、灯串、花枝、点心茶具……各个场景按需要拿来摆。
import * as THREE from 'three';
import { tween, ease, sfx } from './interact.js';
import { sculpt } from './models.js';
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
export function carousel(pb, s = 1) {                // 旋转木马八音盒：金顶红棚，小马，顶上一圈灯
  const root = new THREE.Group(), g = new THREE.Group(), gold = std('#d8a84a', { metalness: 0.5, roughness: 0.5 }), cream = std('#f2e6d0', { roughness: 0.5 });
  root.add(g); root.userData.spin = g;
  const base = cyl(0.55 * s, 0.6 * s, 0.16 * s, std('#7a1018', { roughness: 0.5 }), 32); base.position.y = 0.08 * s;
  const deck = cyl(0.5 * s, 0.5 * s, 0.05 * s, gold, 32); deck.position.y = 0.18 * s;
  const pole = cyl(0.05 * s, 0.05 * s, 0.9 * s, gold, 10); pole.position.y = 0.6 * s;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.62 * s, 0.38 * s, 12), std('#b01a24', { roughness: 0.5 })); roof.position.y = 1.2 * s;
  const rim = cyl(0.62 * s, 0.62 * s, 0.06 * s, gold, 32); rim.position.y = 1.0 * s;
  const top = sphere(0.06 * s, gold, 8); top.position.y = 1.42 * s;
  g.add(base, deck, pole, roof, rim, top);
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2, x = Math.cos(a) * 0.36 * s, z = Math.sin(a) * 0.36 * s;
    const rod = cyl(0.012 * s, 0.012 * s, 0.82 * s, gold, 6); rod.position.set(x, 0.6 * s, z); g.add(rod);
    const horse = box(0.08 * s, 0.12 * s, 0.22 * s, cream); horse.position.set(x, 0.5 * s + (i % 2) * 0.08 * s, z); horse.rotation.y = -a; g.add(horse);
    const head = box(0.06 * s, 0.12 * s, 0.07 * s, cream); head.position.set(x - Math.sin(a) * 0.1 * s, 0.6 * s + (i % 2) * 0.08 * s, z + Math.cos(a) * 0.1 * s); head.rotation.y = -a; g.add(head);
    horse.userData.bob = horse.position.y; head.userData.bob = head.position.y;
  }
  root.userData.bulbs = [];
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; root.userData.bulbs.push([Math.cos(a) * 0.62 * s, 1.0 * s, Math.sin(a) * 0.62 * s]); }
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
export function garland(g, pb, pts, lights = ['#ffd27a']) {
  const curve = new THREE.CatmullRomCurve3(pts);
  const needleMat = std('#1f4a2c', { roughness: 0.9 });
  for (let i = 0; i < 260; i++) {
    const p = curve.getPoint(rand()), n = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.42, 4), needleMat);
    n.position.set(p.x + (rand() - 0.5) * 0.12, p.y + (rand() - 0.5) * 0.12, p.z + (rand() - 0.5) * 0.12);
    n.rotation.set(rand() * 6, rand() * 6, rand() * 6);
    g.add(n);
  }
  const berry = std('#b0101c', { roughness: 0.35 });
  for (let i = 0; i < 26; i++) { const p = curve.getPoint(rand()), b = sphere(0.055, berry, 8); b.position.set(p.x, p.y + 0.05, p.z + 0.12); g.add(b); }
  for (let i = 0; i < 18; i++) { const p = curve.getPoint(i / 17); bulb(pb, p.x, p.y, p.z + 0.15, lights[i % lights.length], 0.14, 0.5); }
}
export function gift(w, h, d, paper, ribbon, pattern = 0) {
  const tex = canvasTex('paper' + paper + pattern, [128, 128], (c, W, H) => {
    c.fillStyle = paper; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(255,255,255,.28)';
    if (pattern === 1) for (let y = 0; y < H; y += 32) for (let x = (y / 32 % 2) * 16; x < W; x += 32) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); }
    if (pattern === 2) for (let x = -W; x < W; x += 24) { c.save(); c.translate(x, 0); c.rotate(0.6); c.fillRect(0, -H, 8, H * 3); c.restore(); }
    if (pattern === 3) for (let y = 8; y < H; y += 32) for (let x = 8; x < W; x += 32) { c.font = '20px serif'; c.fillText('✦', x, y + 12); }
  }, { repeat: [Math.max(1, w), Math.max(1, h)] });
  const g = new THREE.Group(), rm = std(ribbon, { roughness: 0.35, metalness: 0.15 }), pm = std('#ffffff', { map: tex, roughness: 0.55 });
  // 盒身 + 单独的盖子（点了会弹开）
  const bh = h * 0.84, lh = h * 0.2;
  const b = roundBox(w, bh, d, 0.03, pm); b.position.y = bh / 2; g.add(b);
  g.add(box(w + 0.02, bh, 0.12, rm, 0, bh / 2, 0));
  g.add(box(0.12, bh, d + 0.02, rm, 0, bh / 2, 0));
  const lid = new THREE.Group(); lid.position.set(0, h - lh, -d / 2 - 0.03);   // 绕后边沿翻开
  const lb = roundBox(w + 0.06, lh, d + 0.06, 0.03, pm); lb.position.set(0, lh / 2, d / 2 + 0.03); lid.add(lb);
  lid.add(box(w + 0.08, lh + 0.01, 0.12, rm, 0, lh / 2, d / 2 + 0.03), box(0.12, lh + 0.01, d + 0.08, rm, 0, lh / 2, d / 2 + 0.03));
  const bw = sculpt('bow', { pos: [0, lh - 0.02, d / 2 + 0.03], scale: Math.min(1.1, 0.35 + w * 0.6), tint: ribbon, rough: 0.35, fuzz: 0 }); bw.rotation.y = w > d ? 0 : 0.6; bw.userData.noTap = true; lid.add(bw);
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
