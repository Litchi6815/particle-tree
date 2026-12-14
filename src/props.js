// 小屋里的节日摆设：每个主题一套，换主题时整套换掉。
// 圣诞：袜子、松枝花环、灯串、礼盒、蜡烛；春节：灯笼、春联、福字、鞭炮、橘子红包；中秋：月饼、兔子灯、桂花……
import * as THREE from 'three';
import { plant } from './room.js';
import { tween, ease, sfx, hop, makeTappable } from './interact.js';
import { FLOOR, C, PB, envUniforms, bulb, std, glow, box, roundBox, cyl, sphere, picture, canvasTex } from './scenekit.js';

const rand = Math.random;
const FONT = '"Tree Serif","Noto Serif SC","Songti SC","SimSun",serif';

// ---------- 小零件 ----------

function candyCane(h = 0.9) {                 // 红白拐杖糖：螺旋条纹画在贴图上
  const tex = canvasTex('cane', [64, 64], (c) => { c.fillStyle = '#f6f2ea'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#c8101c'; for (let i = -2; i < 4; i++) { c.beginPath(); c.moveTo(i * 22, 64); c.lineTo(i * 22 + 10, 64); c.lineTo(i * 22 + 42, 0); c.lineTo(i * 22 + 32, 0); c.fill(); } }, { repeat: [6, 1] });
  const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35 });
  const path = new THREE.CurvePath();
  path.add(new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, h, 0)));
  const r = h * 0.18;
  path.add(new THREE.CubicBezierCurve3(new THREE.Vector3(0, h, 0), new THREE.Vector3(0, h + r * 1.3, 0), new THREE.Vector3(r * 2, h + r * 1.3, 0), new THREE.Vector3(r * 2, h - r * 0.4, 0)));
  return new THREE.Mesh(new THREE.TubeGeometry(path, 40, h * 0.045, 10), m);
}
function plushSnowman(s = 1) {                // 毛绒雪人：两团白、红围巾、黑纽扣、橙鼻子
  const g = new THREE.Group(), fur = std('#d8d4cc', { roughness: 1 });
  const b = sphere(0.42 * s, fur, 20); b.position.y = 0.4 * s; b.scale.y = 0.92;
  const h = sphere(0.3 * s, fur, 20); h.position.y = 0.98 * s;
  const sc = new THREE.Mesh(new THREE.TorusGeometry(0.25 * s, 0.07 * s, 8, 20), std('#b0141c', { roughness: 1 })); sc.rotation.x = Math.PI / 2; sc.position.y = 0.74 * s;
  const tail = box(0.12 * s, 0.32 * s, 0.04 * s, std('#b0141c', { roughness: 1 })); tail.position.set(0.12 * s, 0.6 * s, 0.24 * s); tail.rotation.z = 0.2;
  const hat = cyl(0.2 * s, 0.24 * s, 0.26 * s, std('#2a3a5a', { roughness: 1 }), 16); hat.position.y = 1.3 * s;
  const pom = sphere(0.08 * s, fur, 8); pom.position.y = 1.47 * s;
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.04 * s, 0.18 * s, 8), std('#e07020')); nose.rotation.x = Math.PI / 2; nose.position.set(0, 0.98 * s, 0.36 * s);
  g.add(b, h, sc, tail, hat, pom, nose);
  const dark = std('#1a1a1a', { roughness: 0.4 });
  for (const [x, y, z] of [[-0.1, 1.05, 0.26], [0.1, 1.05, 0.26], [0, 0.5, 0.4], [0, 0.32, 0.41]]) { const e = sphere(0.03 * s, dark, 6); e.position.set(x * s, y * s, z * s); g.add(e); }
  return g;
}
function carousel(pb, s = 1) {                // 旋转木马八音盒：金顶红棚，小马，顶上一圈灯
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
function catenary(x1, y1, z1, x2, y2, z2, sag, n = 40) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push(new THREE.Vector3(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - Math.sin(t * Math.PI) * sag, z1 + (z2 - z1) * t)); }
  return pts;
}
// 灯串：细电线 + 一颗颗彩色小灯泡
function stringLights(g, pb, pts, colors, every = 3, size = 0.07) {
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
function garland(g, pb, pts, lights = ['#ffd27a']) {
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
function stocking(col, cuff = '#f4f0e8') {
  const s = new THREE.Shape();
  s.moveTo(-0.22, 0); s.lineTo(0.22, 0); s.lineTo(0.22, -0.85); s.quadraticCurveTo(0.24, -1.15, 0.0, -1.18);
  s.lineTo(-0.42, -1.18); s.quadraticCurveTo(-0.62, -1.1, -0.5, -0.92); s.lineTo(-0.22, -0.78); s.lineTo(-0.22, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 3 });
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geo, std(col, { roughness: 0.95 })));
  const c = roundBox(0.6, 0.24, 0.3, 0.08, std(cuff, { roughness: 1 })); c.position.set(0, -0.05, 0.06); g.add(c);
  return g;
}
function gift(w, h, d, paper, ribbon, pattern = 0) {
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
  for (const s of [-1, 1]) {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.035, 6, 16), rm);
    loop.position.set(s * 0.13, lh + 0.09, d / 2 + 0.03); loop.rotation.set(0, 0, s * 0.45); loop.scale.set(1, 0.65, 1); lid.add(loop);
  }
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
function candle(pb, x, y, z, h = 0.6, col = '#f4ead8') {
  const c = cyl(0.09, 0.09, h, std(col, { roughness: 0.6 }), 12); c.position.set(x, y + h / 2, z);
  for (let i = 0; i < 26; i++) pb.add(x + (rand() - 0.5) * 0.04, y + h + 0.05, z, C(rand() < 0.5 ? '#fff0b0' : '#ffb040'), 0.07, 2);
  pb.add(x, y + h + 0.15, z, C('#ffa040').multiplyScalar(0.35), 1.2, 5);
  return c;
}
// 中式红灯笼
function lantern(pb, r = 0.55, col = '#d81e1e') {
  const g = new THREE.Group(), goldM = std('#d9a83a', { metalness: 0.6, roughness: 0.35 });
  const body = sphere(r, std(col, { emissive: C(col), emissiveIntensity: 0.55, roughness: 0.6 }), 20); body.scale.y = 0.82; g.add(body);
  for (let i = 0; i < 8; i++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(r * 1.002, 0.012, 4, 24, Math.PI), goldM); rib.rotation.set(0, i * Math.PI / 8, Math.PI / 2); rib.scale.y = 0.82; g.add(rib); }
  for (const s of [-1, 1]) { const cap = cyl(r * 0.42, r * 0.42, 0.12, goldM, 16); cap.position.y = s * r * 0.82; g.add(cap); }
  const tassel = cyl(0.02, 0.09, r * 0.9, std('#ffcc40', { roughness: 0.8 }), 8); tassel.position.y = -r * 0.82 - r * 0.5; g.add(tassel);
  pb.add(0, 0, 0, C(col).multiplyScalar(0.45), r * 6, 5);
  return g;
}
// 一张红纸金字（春联、福字）
function redPaper(w, h, text, vertical, key, rot = 0) {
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
function plate(r = 0.42, col = '#f4f0e8') { const p = cyl(r, r * 0.8, 0.05, std(col, { roughness: 0.3 }), 28); p.position.y = 0.025; return p; }
function bowl(r = 0.32, col = '#f2efe8') {
  const pts = [];
  for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new THREE.Vector2(r * 0.5 + r * 0.5 * Math.sin(t * Math.PI / 2), r * 0.7 * t)); }
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), std(col, { roughness: 0.3, side: THREE.DoubleSide }));
  return m;
}
function vase(h = 0.9, col = '#2a4a7a') {
  const pts = [];
  for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push(new THREE.Vector2(0.12 + 0.16 * Math.sin(t * Math.PI * 0.9) + (t > 0.85 ? (t - 0.85) * 0.6 : 0), t * h)); }
  return new THREE.Mesh(new THREE.LatheGeometry(pts, 24), std(col, { roughness: 0.25, metalness: 0.1 }));
}
// 花枝：树枝 + 一簇簇花
function branch(g, x, y, z, h, flower, n = 60, droop = 0) {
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
function bunting(g, x1, x2, y, z, colors, sag = 0.5) {
  const pts = catenary(x1, y, z, x2, y, z, sag, 30);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.012, 4), std('#e8e0d0')));
  for (let i = 1; i < pts.length - 1; i += 2) {
    const tri = new THREE.Shape(); tri.moveTo(-0.2, 0); tri.lineTo(0.2, 0); tri.lineTo(0, -0.42);
    const f = new THREE.Mesh(new THREE.ShapeGeometry(tri), std(colors[(i / 2 | 0) % colors.length], { roughness: 0.8, side: THREE.DoubleSide }));
    f.position.copy(pts[i]); g.add(f);
  }
}
function heartPts(cx, cy, z, s, n) {
  return Array.from({ length: n }, (_, i) => {
    const t = i / n * Math.PI * 2;
    return new THREE.Vector3(cx + s * 16 * Math.pow(Math.sin(t), 3) / 16, cy + s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16, z);
  });
}
function mug(col = '#b8423a') {
  const g = new THREE.Group(), m = std(col, { roughness: 0.35 });
  const b = cyl(0.14, 0.13, 0.3, m, 18); b.position.y = 0.15; g.add(b);
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 6, 12), m); h.position.set(0.17, 0.15, 0); g.add(h);
  const c = cyl(0.125, 0.125, 0.01, std('#4a2a1a', { roughness: 0.3 }), 18); c.position.y = 0.27; g.add(c);
  return g;
}
function steam(pb, x, y, z, n = 30) { for (let i = 0; i < n; i++) pb.add(x + (rand() - 0.5) * 0.15, y, z + (rand() - 0.5) * 0.15, C('#ffffff').multiplyScalar(0.12), 0.18, 3); }
function teapot(col = '#e8e4dc') {
  const g = new THREE.Group(), m = std(col, { roughness: 0.25 });
  const b = sphere(0.22, m, 18); b.scale.y = 0.8; b.position.y = 0.18; g.add(b);
  const lid = sphere(0.09, m, 10); lid.position.y = 0.36; lid.scale.y = 0.5; g.add(lid);
  const sp = cyl(0.025, 0.05, 0.25, m, 8); sp.position.set(0.24, 0.24, 0); sp.rotation.z = -0.9; g.add(sp);
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.022, 6, 12), m); h.position.set(-0.22, 0.2, 0); g.add(h);
  return g;
}
function cup(col = '#e8e4dc') { const c = cyl(0.08, 0.06, 0.12, std(col, { roughness: 0.25 }), 14); c.position.y = 0.06; return c; }
function pumpkin(r = 0.35, col = '#d9701a') {
  const geo = new THREE.SphereGeometry(r, 32, 16), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i), a = Math.atan2(z, x), k = 1 - 0.08 * Math.abs(Math.sin(a * 5)); p.setXYZ(i, x * k, y * 0.72, z * k); }
  geo.computeVertexNormals();
  const g = new THREE.Group(), m = new THREE.Mesh(geo, std(col, { roughness: 0.55 })); m.position.y = r * 0.72; g.add(m);
  const st = cyl(0.03, 0.05, 0.16, std('#4a5a2a'), 6); st.position.y = r * 1.5; g.add(st);
  return g;
}
function fruitPile(g, base, n, r, col, leaf) {
  const m = std(col, { roughness: 0.45 }), lm = std('#3a7a2a', { roughness: 0.6, side: THREE.DoubleSide });
  for (let i = 0; i < n; i++) {
    const a = (i / Math.min(n, 5)) * Math.PI * 2, ring = i < 5 ? 0.2 : 0, s = sphere(r, m, 14);
    s.scale.y = 0.88;
    s.position.set(base.x + Math.cos(a) * ring, base.y + r * 0.9 + (i >= 5 ? r * 1.3 : 0), base.z + Math.sin(a) * ring);
    g.add(s);
    if (leaf) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.06, 6), lm); l.scale.x = 0.5; l.position.set(s.position.x + 0.03, s.position.y + r * 0.9, s.position.z); l.rotation.x = -1.2; g.add(l); }
  }
}

// ---------- 每个主题的一套摆设 ----------
// L：房间布局（壁炉、窗户、桌子位置）；返回一个 Group
const SETS = {
  christmas(g, pb, L, full) {
    const mY = L.mantelY + 0.28, mZ = L.WALL_Z + L.FD + 0.3, half = L.FW / 2 + 0.3;
    garland(g, pb, catenary(L.FX - half, mY + 0.05, mZ, L.FX + half, mY + 0.05, mZ, 0.45, 30), ['#ffd27a', '#ff6a5a', '#9fe0a0']);
    if (full) {
      [['#a8141c'], ['#1f5a34', '#f4f0e8'], ['#a8141c']].forEach(([c, cuff], i) => {
        const s = stocking(c, cuff); s.position.set(L.FX + (i - 1) * L.FW * 0.3, L.mantelY - 0.05, mZ + 0.12); s.rotation.y = 0.1 * (i - 1); g.add(s);
      });
      for (const [x, z] of [[L.FX - L.FW / 2 - 0.9, L.WALL_Z + 1.4], [L.FX + L.FW / 2 + 1.9, L.WALL_Z + 2.4], [L.WX + L.WW / 2 + 1.2, L.WALL_Z + 1.9]]) { const p = plant(1, 1.1); p.position.set(x, FLOOR, z); g.add(p); }
      // 窗上的花环
      const wr = new THREE.Group();
      wr.add(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.14, 10, 32), std('#1f4a2c', { roughness: 0.9 })));
      for (let i = 0; i < 14; i++) { const b = sphere(0.05, std('#b0101c', { roughness: 0.3 }), 6); const a = i / 14 * 6.28; b.position.set(Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.13); wr.add(b); }
      for (const s of [-1, 1]) { const bow = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.05, 6, 12), std('#c01020', { roughness: 0.4 })); bow.position.set(s * 0.15, -0.55, 0.15); bow.scale.y = 0.6; wr.add(bow); }
      wr.position.set(L.WX, L.WY + L.WH * 0.12 + 0.2, L.WALL_Z + 0.05); g.add(wr);
      // 桌上：饼干和牛奶（给圣诞老人的）
      const t = L.tableTop, pl = plate(0.32); pl.position.copy(t).add(new THREE.Vector3(-0.2, 0, 0)); g.add(pl);
      for (let i = 0; i < 5; i++) { const ck = cyl(0.09, 0.09, 0.03, std('#b8803a', { roughness: 0.8 }), 12); ck.position.set(t.x - 0.2 + Math.cos(i * 1.3) * 0.15, t.y + 0.06 + i * 0.02, t.z + Math.sin(i * 1.3) * 0.15); ck.rotation.x = (rand() - 0.5) * 0.3; g.add(ck); }
      const milk = cyl(0.09, 0.08, 0.32, std('#f8f8f8', { roughness: 0.2 }), 14); milk.position.set(t.x + 0.35, t.y + 0.16, t.z + 0.1); g.add(milk);
      // 拐杖糖插在壁炉两边的罐子里 / 挂在炉台上
      for (const sx of [-1, 1]) {
        const jar = cyl(0.22, 0.2, 0.5, new THREE.MeshPhysicalMaterial({ color: C('#e8eef0'), roughness: 0.08, transmission: 0.6, thickness: 0.2, transparent: true, opacity: 0.6 }), 20);
        const jx = L.FX + sx * (L.FW / 2 + 0.55), jz = L.WALL_Z + 0.9; jar.position.set(jx, FLOOR + 0.25, jz); g.add(jar);
        for (let k = 0; k < 4; k++) { const cc = candyCane(0.7 + k * 0.05); cc.position.set(jx + (k - 1.5) * 0.07, FLOOR + 0.05, jz + (k % 2 - 0.5) * 0.08); cc.rotation.y = k * 1.6; cc.rotation.z = (k - 1.5) * 0.08; g.add(cc); }
      }
      for (const x of [-0.18, 0.18]) { const cc = candyCane(0.55); cc.rotation.y = Math.PI; cc.rotation.z = Math.PI; cc.position.set(L.FX + x * L.FW, L.mantelY + 0.45, mZ + 0.05); g.add(cc); }
      // 毛绒雪人坐在礼盒旁，旋转木马八音盒放在茶几上
      const sm = plushSnowman(1.1); sm.position.set(4.3, FLOOR, 3.5); sm.rotation.y = -0.5; g.add(sm);
      const cr = carousel(pb, 0.7); cr.position.set(t.x + 0.1, t.y, t.z - 0.45); g.add(cr);
      cr.userData.tap = () => {
        if (cr.userData.busy) return;
        cr.userData.busy = true;
        const len = sfx.musicBox() || 6, spin = cr.userData.spin, ry = spin.rotation.y;
        tween(len, (k) => { spin.rotation.y = ry + k * len * 1.2; spin.children.forEach((c, i) => { if (c.userData.bob) c.position.y = c.userData.bob + Math.sin(k * len * 4 + i) * 0.05; }); }, () => { cr.userData.busy = false; });
      };
      sm.userData.tap = () => hop(sm, 0.4);
      cr.updateMatrixWorld(true);
      for (const [bx, by, bz] of cr.userData.bulbs) { const v = new THREE.Vector3(bx, by, bz).applyMatrix4(cr.matrixWorld); pb.add(v.x, v.y, v.z, C('#ffd88a').multiplyScalar(0.55), 0.13, 1); }
    }
    for (const [x, h] of [[-0.42, 0.7], [0.42, 0.5], [0.62, 0.35]].slice(0, full ? 3 : 2)) g.add(candle(pb, L.FX + x * L.FW, mY, mZ - 0.25, h));
    // 礼盒
    const gifts = [
      [-2.6, 2.6, 1.0, 0.8, 0.9, '#a8141c', '#e8c45a', 1, 0.3], [-1.2, 3.6, 0.7, 0.55, 0.7, '#1f5a34', '#f4f0e8', 2, -0.2],
      [1.4, 3.4, 1.1, 0.7, 0.8, '#f0e8d8', '#b0101c', 0, 0.4], [2.9, 2.2, 0.8, 1.0, 0.8, '#2a4a8a', '#e8c45a', 3, -0.3],
      [0.2, 3.7, 0.6, 0.45, 0.6, '#e8c45a', '#a8141c', 1, 0.8], [-3.3, 1.0, 0.7, 0.6, 0.7, '#6a2a5a', '#f4f0e8', 2, 0.1],
    ].slice(0, full ? 6 : 3);
    if (full) gifts.push(      // 礼物堆成小山：再加几个小的，有的叠在大盒子上
      [-1.9, 1.6, 0.55, 0.4, 0.5, '#c8a050', '#1f5a34', 0, 0.6], [2.2, 1.2, 0.5, 0.5, 0.5, '#a8141c', '#f4f0e8', 3, -0.5],
      [-1.0, 3.3, 0.8, 0.5, 0.6, '#f4f0e8', '#1f5a34', 1, 0.2], [3.6, 1.4, 0.6, 0.7, 0.6, '#1f5a34', '#c8a050', 0, 0.3],
      [-4.7, 3.5, 0.9, 0.6, 0.8, '#b8303a', '#f4f0e8', 2, -0.4]);
    for (const [x, z, w, h, d, p, r, pat, ry] of gifts) { const b = gift(w, h, d, p, r, pat); b.position.set(x, FLOOR, z); b.rotation.y = ry; g.add(b); }
    if (full) {
      // 叠在大礼盒上的小礼盒
      for (const [x, z, y, w, p, r] of [[-2.6, 2.6, 0.8, 0.45, '#2a4a8a', '#e8c45a'], [2.9, 2.2, 1.0, 0.4, '#e8c45a', '#a8141c']]) { const b = gift(w, w * 0.8, w, p, r, 0); b.position.set(x, FLOOR + y, z); b.rotation.y = 0.7; g.add(b); }
      // 散落的圣诞球、积木
      const orn = ['#b0101c', '#e8c45a', '#2a6a4a', '#c0c8d8', '#a8141c'];
      for (let i = 0; i < 9; i++) {
        const a = i * 2.1 + 0.4, r = 2.4 + (i % 3) * 0.7, o = sphere(0.14 + (i % 2) * 0.04, std(orn[i % orn.length], { metalness: 0.6, roughness: 0.2 }), 14);
        o.position.set(Math.cos(a) * r, FLOOR + 0.15, Math.sin(a) * r * 0.8 + 1.6);
        const dr = Math.hypot(o.position.x, o.position.z); if (dr > 4.2 && dr < 5.3) continue;   // 别压在小火车轨道上
        g.add(o);
        o.userData.tap = () => hop(o, 0.5, 0.45);
      }
      const bc = ['#c8302a', '#2a5a9a', '#e8b830', '#3a8a4a'];
      [[1.2, 5.7, 0], [1.55, 5.75, 0], [1.38, 5.7, 0.3]].forEach(([x, z, y], i) => { const b = box(0.32, 0.3, 0.32, std(bc[i], { roughness: 0.5 })); b.position.set(x, FLOOR + 0.15 + y, z); b.rotation.y = i * 0.4; g.add(b); });
    }
  },
  lightsTop(g, pb, L, colors) {
    for (let s = 0; s < 4; s++) {
      const x1 = -L.SIDE_X + 0.5 + s * (L.SIDE_X * 2 - 1) / 4, x2 = x1 + (L.SIDE_X * 2 - 1) / 4;
      stringLights(g, pb, catenary(x1, L.CEIL - 0.7, L.WALL_Z + 0.25, x2, L.CEIL - 0.7, L.WALL_Z + 0.25, 1.1, 36), colors, 3);
    }
  },
  lanterns(g, pb, L, n, col = '#d81e1e') {
    const xs = n === 2 ? [L.WX - L.WW / 2 - 1.6, L.WX + L.WW / 2 + 1.6] : [L.FX - 1.8, L.FX + 1.8, L.WX - L.WW / 2 - 1.6, L.WX + L.WW / 2 + 1.6].slice(0, n);
    xs.forEach((x, i) => {
      const y = L.CEIL - 2.2 - (i % 2) * 0.4, l = lantern(pb, 0.6, col);
      l.position.set(x, y, L.WALL_Z + 1.2); g.add(l);
      const cord = cyl(0.01, 0.01, L.CEIL - y - 0.5, std('#d9a83a'), 4); cord.position.set(x, (L.CEIL + y + 0.5) / 2, L.WALL_Z + 1.2); g.add(cord);
    });
  },
  chunjie(g, pb, L) {
    SETS.lanterns(g, pb, L, 4);
    SETS.lightsTop(g, pb, L, ['#ff3a3a', '#ffcf5a']);
    // 春联贴在壁炉两边，横批在挂画上方
    // 春联贴在壁炉两根立柱上，横批贴在炉口上方
    const ch = L.FH * 0.62, cz = L.WALL_Z + L.FD + 0.16, px = L.FW / 2 - 0.62;
    const left = redPaper(0.5, ch, '福满人间万户欢', true, 'dl'), right = redPaper(0.5, ch, '春回大地千山秀', true, 'dr');
    right.position.set(L.FX - px, FLOOR + L.FH * 0.45, cz); left.position.set(L.FX + px, FLOOR + L.FH * 0.45, cz);
    g.add(left, right);
    const top = redPaper(L.FW * 0.48, 0.42, '万象更新', false, 'hp'); top.position.set(L.FX, FLOOR + L.FH * 0.78, cz - 0.1); g.add(top);
    // 窗上倒贴的福
    const fu = redPaper(1.1, 1.1, '福', false, 'fu', Math.PI); fu.rotation.z = Math.PI / 4; fu.position.set(L.WX, L.WY - L.WH * 0.12, L.WALL_Z - 0.38); g.add(fu);
    // 鞭炮挂在壁炉边
    const fx = L.FX + L.FW / 2 + 1.25, red = std('#c8141c', { roughness: 0.5 }), gold = std('#e8b84a', { metalness: 0.4, roughness: 0.4 });
    for (let i = 0; i < 26; i++) {
      const a = i * 1.9, y = L.mantelY + 1.2 - i * 0.12, c = cyl(0.035, 0.035, 0.22, red, 8);
      c.position.set(fx + Math.cos(a) * 0.1, y, L.WALL_Z + 0.3 + Math.sin(a) * 0.1); c.rotation.z = Math.cos(a) * 0.9; g.add(c);
    }
    const knot = sphere(0.12, gold, 10); knot.position.set(fx, L.mantelY + 1.35, L.WALL_Z + 0.3); g.add(knot);
    // 桌上橘子和红包
    const t = L.tableTop, pl = plate(0.4); pl.position.copy(t); g.add(pl);
    fruitPile(g, t, 6, 0.12, '#ff8a1a', true);
    for (let i = 0; i < 3; i++) { const rp = box(0.22, 0.015, 0.36, std('#c8141c', { roughness: 0.5 })); rp.position.set(t.x + 0.5 - i * 0.05, t.y + 0.01 + i * 0.016, t.z + 0.3); rp.rotation.y = i * 0.3; g.add(rp); }
    for (const [x, z, w, h, ry] of [[-2.4, 2.8, 0.9, 0.7, 0.3], [1.8, 3.2, 1.0, 0.6, -0.3], [0.1, 4.1, 0.6, 0.45, 0.6]]) { const b = gift(w, h, w, '#b8141c', '#e8b84a', 3); b.position.set(x, FLOOR, z); b.rotation.y = ry; g.add(b); }
  },
  yuanxiao(g, pb, L) {
    SETS.lanterns(g, pb, L, 4, '#e8301c');
    for (let s = 0; s < 3; s++) {     // 一串串小灯笼
      const pts = catenary(-L.SIDE_X + 1 + s * 9, L.CEIL - 0.8, L.WALL_Z + 0.4, -L.SIDE_X + 9 + s * 9, L.CEIL - 0.8, L.WALL_Z + 0.4, 1.0, 12);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.012, 4), std('#d9a83a')));
      pts.slice(1, -1).forEach((p, i) => { const l = lantern(pb, 0.18, i % 2 ? '#ff7a1a' : '#e8201c'); l.position.set(p.x, p.y - 0.3, p.z); g.add(l); });
    }
    const t = L.tableTop, b = bowl(0.3); b.position.copy(t); g.add(b);
    for (let i = 0; i < 7; i++) { const s = sphere(0.07, std('#f8f4ec', { roughness: 0.3 }), 10); s.position.set(t.x + (rand() - 0.5) * 0.3, t.y + 0.14, t.z + (rand() - 0.5) * 0.3); g.add(s); }
    steam(pb, t.x, t.y + 0.25, t.z);
  },
  zhongqiu(g, pb, L) {
    SETS.lanterns(g, pb, L, 2, '#ff8a1a');
    const t = L.tableTop, pl = plate(0.45); pl.position.copy(t); g.add(pl);
    const top = canvasTex('mooncake', [128, 128], (c, W) => {
      c.fillStyle = '#c8803a'; c.fillRect(0, 0, W, W);
      c.strokeStyle = '#8a4a1a'; c.lineWidth = 5; c.beginPath(); c.arc(W / 2, W / 2, W * 0.36, 0, 7); c.stroke();
      for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(W / 2 + Math.cos(i / 12 * 6.28) * W * 0.42, W / 2 + Math.sin(i / 12 * 6.28) * W * 0.42, 6, 0, 7); c.stroke(); }
      c.fillStyle = '#8a4a1a'; c.font = `700 ${W * 0.36}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('月', W / 2, W / 2 + 3);
    });
    const side = std('#c8803a', { roughness: 0.6 }), face = std('#ffffff', { map: top, roughness: 0.6 });
    for (const [x, z, y] of [[-0.18, -0.1, 0], [0.18, -0.05, 0], [0, 0.18, 0], [0, 0, 0.16]]) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.14, 24), [side, face, side]); m.position.set(t.x + x, t.y + 0.1 + y, t.z + z); g.add(m);
    }
    const tp = teapot(); tp.position.set(t.x + 0.5, t.y, t.z - 0.3); g.add(tp);
    for (const dx of [0.45, 0.62]) { const c = cup(); c.position.set(t.x + dx, t.y, t.z + 0.35); g.add(c); }
    // 兔子灯
    const r = new THREE.Group(), white = std('#fff4ec', { emissive: C('#ffc890'), emissiveIntensity: 0.18, roughness: 0.7 });
    const body = sphere(0.45, white, 18); body.scale.set(1.3, 0.9, 0.9); body.position.y = 0.55; r.add(body);
    const head = sphere(0.28, white, 16); head.position.set(0.5, 0.95, 0); r.add(head);
    for (const s of [-1, 1]) { const ear = sphere(0.09, white, 10); ear.scale.set(1, 3.2, 0.6); ear.position.set(0.48, 1.4, s * 0.1); ear.rotation.z = -0.2; r.add(ear); const eye = sphere(0.035, glow('#ff2a3a'), 6); eye.position.set(0.72, 1.0, s * 0.12); r.add(eye); }
    for (const [x, z] of [[-0.3, 0.3], [0.3, 0.3], [-0.3, -0.3], [0.3, -0.3]]) { const w = cyl(0.12, 0.12, 0.05, std('#d9a83a'), 12); w.rotation.x = Math.PI / 2; w.position.set(x, 0.12, z * 1.4); r.add(w); }
    const rx = L.portrait ? 1.8 : 3.2, rz = 6.0;
    pb.add(rx, FLOOR + 0.7, rz, C('#ffc890').multiplyScalar(0.12), 2.6, 5);
    r.position.set(rx, FLOOR, rz); r.rotation.y = -0.9; g.add(r);
    // 壁炉上的桂花
    const v = vase(0.7, '#3a5a4a'); v.position.set(L.FX + L.FW * 0.3, L.mantelY + 0.28, L.WALL_Z + L.FD); g.add(v);
    branch(g, L.FX + L.FW * 0.3, L.mantelY + 0.9, L.WALL_Z + L.FD, 0.9, '#ffc43a', 90);
  },
  duanwu(g, pb, L) {
    const t = L.tableTop, pl = plate(0.45); pl.position.copy(t); g.add(pl);
    const leaf = std('#3a7a3a', { roughness: 0.7 }), str = std('#d8c8a0');
    for (const [x, z, y, r] of [[-0.18, -0.08, 0, 0.3], [0.17, -0.06, 0, 2], [0, 0.18, 0, 4], [0, 0, 0.14, 1]]) {
      const z1 = new THREE.Mesh(new THREE.TetrahedronGeometry(0.17), leaf); z1.position.set(t.x + x, t.y + 0.13 + y, t.z + z); z1.rotation.set(0.6, r, 0.3); g.add(z1);
      const s = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.008, 4, 16), str); s.position.copy(z1.position); s.rotation.x = Math.PI / 2; g.add(s);
    }
    // 门窗边挂艾草
    const ai = std('#5a7a3a', { roughness: 0.9 });
    for (let i = 0; i < 14; i++) {
      const s = cyl(0.008, 0.02, 1.4, ai, 4); s.position.set(L.WX + L.WW / 2 + 1.3 + (rand() - 0.5) * 0.25, L.WY + 0.6 - rand() * 0.3, L.WALL_Z + 0.3); s.rotation.z = (rand() - 0.5) * 0.4; g.add(s);
    }
    const tie = cyl(0.05, 0.05, 0.1, std('#c8141c'), 8); tie.position.set(L.WX + L.WW / 2 + 1.3, L.WY + 1.3, L.WALL_Z + 0.3); g.add(tie);
    // 壁炉上一只小龙舟
    const hull = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 1.4, 4, 10), std('#b8301c', { roughness: 0.5 }));
    hull.rotation.z = Math.PI / 2; hull.scale.set(1, 1, 0.6); hull.position.set(L.FX, L.mantelY + 0.42, L.WALL_Z + L.FD); g.add(hull);
    const head = sphere(0.12, std('#e8b84a', { metalness: 0.4 }), 10); head.position.set(L.FX + 0.85, L.mantelY + 0.62, L.WALL_Z + L.FD); g.add(head);
    bunting(g, -L.SIDE_X + 1, L.SIDE_X - 1, L.CEIL - 0.6, L.WALL_Z + 0.3, ['#c8141c', '#3a8a3a', '#e8b84a', '#2a5aa8', '#f4f0e8'], 1.0);
  },
  qixi(g, pb, L) {
    stringLights(g, pb, heartPts(L.FX, L.mantelY + 2.1, L.WALL_Z + 0.25, 1.3, 60), ['#ff6a8a', '#ffd0e0'], 2, 0.06);
    const t = L.tableTop, v = vase(0.6, '#e8e4f0'); v.position.copy(t); g.add(v);
    const rose = std('#c0102a', { roughness: 0.5 }), stem = std('#2a5a2a');
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * 6.28, x = t.x + Math.cos(a) * 0.12, z = t.z + Math.sin(a) * 0.12, y = t.y + 0.9 + (i % 3) * 0.08;
      const s = cyl(0.01, 0.01, 0.5, stem, 4); s.position.set(x, y - 0.25, z); g.add(s);
      const r = sphere(0.08, rose, 10); r.scale.y = 0.8; r.position.set(x + Math.cos(a) * 0.05, y, z + Math.sin(a) * 0.05); g.add(r);
    }
    for (let i = 0; i < 7; i++) g.add(candle(pb, L.FX - L.FW * 0.45 + i * L.FW * 0.15, L.mantelY + 0.28, L.WALL_Z + L.FD - 0.1, 0.3 + (i % 3) * 0.15));
    for (let i = 0; i < 6; i++) g.add(candle(pb, 2.2 + Math.cos(i) * 1.2, FLOOR, 3.2 + Math.sin(i * 1.7) * 0.6, 0.25 + (i % 2) * 0.2));
  },
  autumnHarvest(g, pb, L, chrys) {
    const t = L.tableTop;
    if (chrys) {
      for (const [x, z] of [[L.FX - L.FW / 2 - 0.9, L.WALL_Z + 1.2], [L.FX + L.FW / 2 + 0.9, L.WALL_Z + 1.2], [L.TX + 1.4, L.TZ - 1.4]]) {
        const pot = cyl(0.35, 0.25, 0.55, std('#9a4a2a', { roughness: 0.8 }), 16); pot.position.set(x, FLOOR + 0.28, z); g.add(pot);
        const fm = std('#ffc020', { roughness: 0.6, emissive: C('#ffa000'), emissiveIntensity: 0.12 });
        for (let i = 0; i < 40; i++) { const a = rand() * 6.28, r = Math.sqrt(rand()) * 0.45, f = sphere(0.07, fm, 6); f.position.set(x + Math.cos(a) * r, FLOOR + 0.7 + (0.45 - r) * 0.5 + rand() * 0.1, z + Math.sin(a) * r); g.add(f); }
      }
      const tp = teapot('#3a5a4a'); tp.position.copy(t); g.add(tp);
      for (const dx of [0.4, -0.4]) { const c = cup('#3a5a4a'); c.position.set(t.x + dx, t.y, t.z + 0.3); g.add(c); }
      return;
    }
    for (const [x, z, r, c] of [[2.4, 3.0, 0.42, '#d9701a'], [3.1, 2.4, 0.3, '#e8a030'], [-2.6, 2.8, 0.36, '#c8601a'], [-1.9, 3.6, 0.22, '#e8d0a0']]) { const p = pumpkin(r, c); p.position.set(x, FLOOR, z); g.add(p); }
    const basket = cyl(0.34, 0.26, 0.24, std('#8a6a3a', { roughness: 0.9 }), 16); basket.position.set(t.x, t.y + 0.12, t.z); g.add(basket);
    fruitPile(g, new THREE.Vector3(t.x, t.y + 0.15, t.z), 6, 0.1, '#b81c1c', true);
    const mY = L.mantelY + 0.28, mZ = L.WALL_Z + L.FD + 0.3, half = L.FW / 2 + 0.3, pts = catenary(L.FX - half, mY, mZ, L.FX + half, mY, mZ, 0.4, 30);
    const cols = ['#c8401a', '#e8801a', '#b8201a', '#e8b030'];
    for (let i = 0; i < 90; i++) {
      const p = pts[Math.floor(rand() * pts.length)], l = new THREE.Mesh(new THREE.CircleGeometry(0.1, 5), std(cols[i % 4], { roughness: 0.7, side: THREE.DoubleSide }));
      l.position.set(p.x + (rand() - 0.5) * 0.15, p.y + (rand() - 0.5) * 0.15, p.z + 0.05); l.rotation.set(rand() * 2, rand() * 2, rand() * 6); g.add(l);
    }
    for (let i = 0; i < 12; i++) { const p = pts[i * 2 + 3]; bulb(pb, p.x, p.y, p.z + 0.15, '#ffc060', 0.12, 0.5); }
  },
  spring(g, pb, L, willow) {
    const t = L.tableTop, v = vase(0.75, willow ? '#5a7a6a' : '#e8e0f0'); v.position.copy(t); g.add(v);
    if (willow) {
      const wm = std('#7aa84a', { roughness: 0.7 });
      for (let i = 0; i < 16; i++) {
        const a = rand() * 6.28, pts = [];
        for (let k = 0; k <= 8; k++) { const s = k / 8; pts.push(new THREE.Vector3(t.x + Math.cos(a) * s * 0.6, t.y + 0.75 + Math.sin(s * Math.PI) * 0.6 - s * s * 0.9, t.z + Math.sin(a) * s * 0.6)); }
        g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.012, 4), wm));
      }
      const tp = teapot('#e8ecf0'); tp.position.set(t.x + 0.45, t.y, t.z + 0.25); g.add(tp);
    } else branch(g, t.x, t.y + 0.7, t.z, 1.2, '#ffb8d0', 140);
    const pot = cyl(0.3, 0.22, 0.45, std('#c87a4a', { roughness: 0.8 }), 14); pot.position.set(L.FX + L.FW / 2 + 1.0, FLOOR + 0.23, L.WALL_Z + 1.3); g.add(pot);
    branch(g, L.FX + L.FW / 2 + 1.0, FLOOR + 0.45, L.WALL_Z + 1.3, 1.6, willow ? '#9ad06a' : '#fff0f4', 120);
  },
  summer(g, pb, L) {
    const t = L.tableTop, pl = plate(0.45); pl.position.copy(t); g.add(pl);
    for (let i = 0; i < 4; i++) {
      const w = new THREE.Group(), a = i * 0.9 - 1.3;
      const flesh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 16, 1, false, 0, 0.9), [std('#2a7a3a'), std('#e8304a', { roughness: 0.4 }), std('#e8304a')]);
      flesh.rotation.x = Math.PI / 2; w.add(flesh);
      w.position.set(t.x + Math.cos(a) * 0.12, t.y + 0.1, t.z + Math.sin(a) * 0.12); w.rotation.y = a; g.add(w);
    }
    const fan = picture(0.9, 0.5, 'fan', (c, w, h) => {
      c.fillStyle = '#f4ead8'; c.beginPath(); c.moveTo(w / 2, h); c.arc(w / 2, h, h, Math.PI, 0); c.fill();
      c.strokeStyle = '#c8a070'; c.lineWidth = 0.01; for (let i = 0; i <= 10; i++) { const a = Math.PI + i * Math.PI / 10; c.beginPath(); c.moveTo(w / 2, h); c.lineTo(w / 2 + Math.cos(a) * h, h + Math.sin(a) * h); c.stroke(); }
      c.fillStyle = '#3a8a6a'; c.beginPath(); c.arc(w * 0.62, h * 0.45, h * 0.12, 0, 7); c.fill();
    }, { side: THREE.DoubleSide });
    fan.rotation.x = -Math.PI / 2 + 0.05; fan.position.set(t.x - 0.4, t.y + 0.02, t.z + 0.35); g.add(fan);
    const pot = cyl(0.4, 0.3, 0.6, std('#2a4a6a', { roughness: 0.5 }), 16); pot.position.set(L.FX + L.FW / 2 + 1.1, FLOOR + 0.3, L.WALL_Z + 1.3); g.add(pot);
    const lm = std('#2a7a3a', { roughness: 0.6, side: THREE.DoubleSide });
    for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.35, 8), lm); l.scale.set(0.45, 1.3, 1); const a = i / 9 * 6.28; l.position.set(L.FX + L.FW / 2 + 1.1 + Math.cos(a) * 0.25, FLOOR + 1.2 + rand() * 0.4, L.WALL_Z + 1.3 + Math.sin(a) * 0.25); l.rotation.set(Math.sin(a) * 0.6, -a, Math.cos(a) * 0.6); g.add(l); }
  },
  newYear(g, pb, L) {
    SETS.lightsTop(g, pb, L, ['#ffd76b', '#ffffff', '#c9b8ff']);
    bunting(g, L.FX - L.FW / 2 - 0.5, L.FX + L.FW / 2 + 0.5, L.mantelY + 3.6, L.WALL_Z + 0.2, ['#e8c45a', '#c9c9d9', '#2a2a4a'], 0.5);
    const bal = [['#e8c45a', -9.5, 4.2], ['#d9d9e8', -10.3, 4.6], ['#e8c45a', -10.0, 5.4], ['#a090e8', -9.2, 5.0]];
    for (const [c, x, y] of bal) {
      const b = sphere(0.45, std(c, { metalness: 0.85, roughness: 0.2 }), 20); b.scale.y = 1.15; b.position.set(L.portrait ? x + 4 : x, FLOOR + y, 0.5); g.add(b);
      const s = cyl(0.006, 0.006, y - 0.4, std('#ffffff'), 3); s.position.set(b.position.x, FLOOR + (y - 0.4) / 2, 0.5); g.add(s);
    }
    const t = L.tableTop;
    for (const dx of [-0.15, 0.15]) {
      const pts = [new THREE.Vector2(0.12, 0), new THREE.Vector2(0.12, 0.01), new THREE.Vector2(0.01, 0.03), new THREE.Vector2(0.01, 0.3), new THREE.Vector2(0.06, 0.34), new THREE.Vector2(0.07, 0.6)];
      const glass = new THREE.Mesh(new THREE.LatheGeometry(pts, 18), std('#ffffff', { transparent: true, opacity: 0.35, roughness: 0.05, side: THREE.DoubleSide }));
      glass.position.set(t.x + dx, t.y, t.z); g.add(glass);
      const wine = cyl(0.06, 0.05, 0.18, std('#f0c860', { transparent: true, opacity: 0.8, emissive: C('#806020'), emissiveIntensity: 0.3 }), 12); wine.position.set(t.x + dx, t.y + 0.42, t.z); g.add(wine);
    }
    for (const [x, z, w, h, ry] of [[-2.4, 2.8, 0.9, 0.7, 0.3], [1.9, 3.1, 1.0, 0.6, -0.3]]) { const b = gift(w, h, w, '#2a2a4a', '#e8c45a', 3); b.position.set(x, FLOOR, z); b.rotation.y = ry; g.add(b); }
  },
  dongzhi(g, pb, L) {
    SETS.christmas(g, pb, L, false);
    const t = L.tableTop, b = bowl(0.32); b.position.copy(t); g.add(b);
    const dm = std('#f6f0e4', { roughness: 0.5 });
    for (let i = 0; i < 8; i++) { const d = sphere(0.09, dm, 10); d.scale.set(1.5, 0.7, 0.9); d.position.set(t.x + (rand() - 0.5) * 0.3, t.y + 0.14 + rand() * 0.04, t.z + (rand() - 0.5) * 0.3); d.rotation.y = rand() * 3; g.add(d); }
    steam(pb, t.x, t.y + 0.3, t.z);
  },
  winter(g, pb, L) {
    SETS.christmas(g, pb, L, false);
    SETS.lightsTop(g, pb, L, ['#ffe0a8', '#fff4dc']);
    const t = L.tableTop, m = mug(); m.position.set(t.x - 0.2, t.y, t.z); g.add(m); steam(pb, t.x - 0.2, t.y + 0.3, t.z, 20);
    const book = roundBox(0.6, 0.08, 0.45, 0.02, std('#2a3a6a', { roughness: 0.7 })); book.position.set(t.x + 0.3, t.y + 0.04, t.z + 0.15); book.rotation.y = 0.4; g.add(book);
  },
};

// 主题 → 摆设，火要不要烧（夏天不点壁炉）
const PLAN = {
  shengdan: [(g, pb, L) => { SETS.christmas(g, pb, L, true); SETS.lightsTop(g, pb, L, ['#ff4a4a', '#ffd27a', '#4ad07a', '#5a9aff', '#ffffff']); }, 1],
  winter: [SETS.winter, 1],
  yuandan: [SETS.newYear, 1],
  dongzhi: [SETS.dongzhi, 1],
  chunjie: [SETS.chunjie, 1],
  yuanxiao: [SETS.yuanxiao, 1],
  zhongqiu: [SETS.zhongqiu, 0.6],
  chongyang: [(g, pb, L) => SETS.autumnHarvest(g, pb, L, true), 0.6],
  guoqing: [(g, pb, L) => { SETS.lanterns(g, pb, L, 4); SETS.lightsTop(g, pb, L, ['#ffcf5a', '#ff3a3a']); SETS.autumnHarvest(g, pb, L, true); }, 0.4],
  autumn: [(g, pb, L) => SETS.autumnHarvest(g, pb, L, false), 0.7],
  qixi: [SETS.qixi, 0],
  duanwu: [SETS.duanwu, 0],
  qingming: [(g, pb, L) => SETS.spring(g, pb, L, true), 0],
  spring: [(g, pb, L) => SETS.spring(g, pb, L, false), 0.3],
  summer: [SETS.summer, 0],
};

export function buildDecor(id, L, u) {
  const [fn, fireAmt] = PLAN[id] || PLAN.winter;
  const g = new THREE.Group(), pb = new PB();
  fn(g, pb, L);
  // 每件节日摆设都能点
  for (const o of [...g.children]) if ((o.isGroup || o.isMesh) && !o.isPoints) makeTappable(o, FLOOR);
  if (pb.size) g.add(pb.build(envUniforms(u)));
  g.userData.fire = fireAmt;
  return g;
}
// 主题里要用到的字（字体精简时扫描这个文件）：福满人间万户欢 春回大地千山秀 万象更新 月
