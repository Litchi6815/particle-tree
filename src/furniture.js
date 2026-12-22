// 小件家具和摆件：书架、灯、绿植、小火车、柴筐、相框……各个场景都从这里拿。
import * as THREE from 'three';
import { asset } from './models.js';
import { FLOOR, C, TEX, artTex, std, glow, box, roundBox, cyl, sphere } from './scenekit.js';

const rand = Math.random;
let blobTex = null, edgeTex = null;

export function lampShade(rt, rb, h) {
  const geo = new THREE.CylinderGeometry(rt, rb, h, 72, 1, true), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {            // 褶皱灯罩
    const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), k = 1 + 0.045 * Math.abs(Math.cos(a * 18));
    p.setX(i, x * k); p.setZ(i, z * k);
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: C('#f6e6c8'), emissive: C('#ffb860'), emissiveIntensity: 0.9, side: THREE.DoubleSide, roughness: 0.9 }));
  m.userData.keep = true;
  return m;
}

export function floorLamp() {
  const g = new THREE.Group(), brass = std('#c9a24a', { metalness: 0.3, roughness: 0.35 });
  const base = cyl(0.3, 0.34, 0.06, brass, 20); base.position.y = 0.03; g.add(base);
  const pole = cyl(0.03, 0.03, 4.4, brass, 8); pole.position.y = 2.2; g.add(pole);
  const shade = lampShade(0.42, 0.62, 0.7); shade.position.y = 4.4; g.add(shade);
  return g;
}

export function plant(kind, s = 1) {
  const g = new THREE.Group();
  const pot = cyl(0.36 * s, 0.26 * s, 0.6 * s, std(kind === 1 ? '#e8e0d4' : '#c8703a', { roughness: 0.7 }), 18); pot.position.y = 0.3 * s; g.add(pot);
  const soil = cyl(0.33 * s, 0.33 * s, 0.02, std('#3a2a1a'), 14); soil.position.y = 0.6 * s; g.add(soil);
  if (kind === 0) {                       // 琴叶榕：高高的一株，大叶子
    const trunk = cyl(0.04 * s, 0.05 * s, 2.6 * s, std('#5a4030'), 6); trunk.position.y = 1.9 * s; g.add(trunk);
    const lm = std('#3a6a3a', { roughness: 0.55, side: THREE.DoubleSide });
    for (let i = 0; i < 26; i++) {
      const l = new THREE.Mesh(new THREE.CircleGeometry(0.32 * s, 10), lm); l.scale.set(0.8, 1.15, 1);
      const a = i * 2.4, y = 1.6 + (i / 26) * 1.8;
      l.position.set(Math.cos(a) * 0.35 * s, y * s, Math.sin(a) * 0.35 * s); l.rotation.set(-0.6 + rand() * 0.3, -a + Math.PI / 2, 0.3); g.add(l);
    }
  } else if (kind === 1) {                // 一品红（圣诞花）
    const lm = std('#2a5a2a', { roughness: 0.6, side: THREE.DoubleSide }), rm = std('#c81a24', { roughness: 0.5, side: THREE.DoubleSide });
    for (let i = 0; i < 22; i++) {
      const red = i >= 8, l = new THREE.Mesh(new THREE.CircleGeometry(0.22 * s, 6), red ? rm : lm); l.scale.set(0.5, 1.2, 1);
      const a = i * 2.4, r = (red ? 0.18 : 0.32) * s;
      l.position.set(Math.cos(a) * r, (0.75 + (red ? 0.22 : 0.05)) * s, Math.sin(a) * r); l.rotation.set(-1.1, -a + Math.PI / 2, 0); g.add(l);
    }
    const c = sphere(0.05 * s, std('#ffd040'), 6); c.position.y = 1.0 * s; g.add(c);
  } else {                                // 垂下来的绿萝
    const lm = std('#4a8a3a', { roughness: 0.6, side: THREE.DoubleSide });
    for (let v = 0; v < 7; v++) {
      const a = v / 7 * 6.28;
      for (let i = 0; i < 9; i++) {
        const l = new THREE.Mesh(new THREE.CircleGeometry(0.1 * s, 6), lm);
        l.position.set(Math.cos(a) * (0.3 + i * 0.03) * s, (0.6 - i * 0.16) * s, Math.sin(a) * (0.3 + i * 0.03) * s); l.rotation.set(rand(), a, rand()); g.add(l);
      }
    }
  }
  return g;
}

export function bookshelf(w, h, d, col = '#f2ece2') {
  const g = new THREE.Group(), wood = std(col, { roughness: 0.6 });
  g.add(box(w, h, 0.1, wood, 0, h / 2, -d / 2 + 0.05));
  for (const s of [-1, 1]) g.add(box(0.14, h, d, wood, s * (w / 2 - 0.07), h / 2, 0));
  const shelves = 6, sh = (h - 0.3) / shelves;
  for (let i = 0; i <= shelves; i++) g.add(box(w, 0.1, d, wood, 0, 0.15 + i * sh, 0));
  g.add(box(w + 0.3, 0.2, d + 0.2, wood, 0, h + 0.1, 0.05));
  // 书：一格格塞满，偶尔留个空放花瓶、地球仪、小绿植、小相框
  const cols = ['#b8302a', '#1f4a6a', '#2a5a3a', '#e8c070', '#6a3a5a', '#d8d0c0', '#3a3a3a', '#c8703a', '#5a7a9a', '#8a2a2a', '#4a6a4a', '#f0e8d8'];
  const books = [];
  for (let i = 0; i < shelves; i++) {
    let x = -w / 2 + 0.2;
    const y0 = 0.2 + i * sh;
    while (x < w / 2 - 0.3) {
      if (rand() < 0.08) {
        const k = Math.floor(rand() * 4), ox = x + 0.35;
        if (k === 0) { const v = cyl(0.12, 0.16, 0.5, std(['#3a6a8a', '#e8e0d4', '#c8604a'][Math.floor(rand() * 3)], { roughness: 0.25 }), 14); v.position.set(ox, y0 + 0.25, 0); g.add(v); }
        if (k === 1) { const gl = sphere(0.2, std('#3a7aa8', { roughness: 0.4 }), 16); gl.position.set(ox, y0 + 0.32, 0); g.add(gl); const st = cyl(0.12, 0.14, 0.06, std('#c9a24a', { metalness: 0.6, roughness: 0.3 }), 10); st.position.set(ox, y0 + 0.03, 0); g.add(st); }
        if (k === 2) { const p = plant(2, 0.55); p.position.set(ox, y0, 0); g.add(p); }
        if (k === 3) { const f = frame(0.35, 0.45, Math.floor(rand() * 12), '#c9a24a', 0.04); f.position.set(ox, y0 + 0.3, -0.1); f.rotation.x = -0.12; g.add(f); }
        x += 0.75;
        continue;
      }
      const bw = 0.08 + rand() * 0.1, bh = sh * (0.62 + rand() * 0.28), lean = rand() < 0.06 ? 0.25 : 0;
      books.push([x + bw / 2, y0 + bh / 2, bw, bh, d * (0.7 + rand() * 0.2), cols[Math.floor(rand() * cols.length)], lean]);
      x += bw + 0.005 + (lean ? 0.12 : 0);
    }
  }
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), std('#ffffff', { map: TEX.spine(), roughness: 0.7 }), books.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  books.forEach(([x, y, bw, bh, bd, c, lean], i) => {
    e.set(0, 0, lean); q.setFromEuler(e);
    m.compose(new THREE.Vector3(x, y, 0.02), q, new THREE.Vector3(bw, bh, bd));
    im.setMatrixAt(i, m); im.setColorAt(i, C(c));
  });
  g.add(im);
  return g;
}

export function frame(w, h, art, frameCol = '#c9a24a', mat = 0.12) {
  const g = new THREE.Group(), fm = frameCol === '#c9a24a' ? std(frameCol, { metalness: 0.3, roughness: 0.35 }) : std(frameCol, { roughness: 0.5 });
  const t = 0.1;
  g.add(box(w + 2 * t, t, 0.08, fm, 0, h / 2 + t / 2, 0), box(w + 2 * t, t, 0.08, fm, 0, -h / 2 - t / 2, 0));
  g.add(box(t, h, 0.08, fm, -w / 2 - t / 2, 0, 0), box(t, h, 0.08, fm, w / 2 + t / 2, 0, 0));
  g.add(box(w, h, 0.02, std('#f8f4ec', { roughness: 0.9 }), 0, 0, -0.01));
  const a = new THREE.Mesh(new THREE.PlaneGeometry(w - mat * 2, h - mat * 2), std('#ffffff', { map: artTex(art), roughness: 0.8 }));
  a.position.z = 0.005; g.add(a);
  return g;
}

// 绕着树跑的小火车：一圈轨道 + 车头和三节车厢
export function train(R) {
  const g = new THREE.Group(), rail = std('#7a7a84', { metalness: 0.7, roughness: 0.35 }), tie = std('#6a4a30', { roughness: 0.8 });
  for (const r of [R - 0.215, R + 0.215]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.02, 5, 140), rail); t.rotation.x = Math.PI / 2; t.position.y = FLOOR + 0.06; g.add(t); }
  for (let i = 0; i < 84; i++) { const a = i / 84 * 6.2832, s = box(0.1, 0.03, 0.66, tie, Math.cos(a) * R, FLOOR + 0.03, Math.sin(a) * R); s.rotation.y = -a; g.add(s); }
  const cars = new THREE.Group(); cars.userData.keep = true;
  // 蒸汽车头、煤水车、亮着灯的客车厢、拉礼物的平板车
  let at = 0;
  [['loco', 0.86], ['tender', 0.56], ['coach', 0.74], ['wagon', 0.62]].forEach(([name, len], i) => { const k = 1.12; if (i) at += len * k / 2; const c = new THREE.Group(), m = asset('chalet', name, { scale: k, pos: [0, 0.045, 0], tap: false }); c.add(m); c.userData.offset = -at / R; at += len * k / 2 + 0.11; cars.add(c); });
  g.add(cars);
  return { group: g, cars, R };
}

export function logBasket() {
  const g = new THREE.Group(), wick = std('#8a6238', { roughness: 0.95 });
  const b = cyl(0.62, 0.5, 0.7, wick, 20); b.position.y = 0.35; g.add(b);
  for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.5 + i * 0.035, 0.025, 4, 24), std('#6a4826', { roughness: 1 })); r.rotation.x = Math.PI / 2; r.position.y = 0.1 + i * 0.18; g.add(r); }
  const bark = std('#5a3c28', { roughness: 1 }), cut = std('#c8a070', { roughness: 0.9 });
  for (let i = 0; i < 7; i++) {
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 1.0, 8), [bark, cut, cut]);
    l.position.set((i % 3 - 1) * 0.2 + (Math.random() - 0.5) * 0.06, 0.75 + Math.floor(i / 3) * 0.16, (Math.random() - 0.5) * 0.3); l.rotation.set(Math.PI / 2 + (Math.random() - 0.5) * 0.3, 0, (Math.random() - 0.5) * 0.4 + Math.PI / 2 * (i % 2)); g.add(l);
  }
  const cone = std('#6a4428', { roughness: 0.9 });
  for (const [x, z] of [[0.85, 0.2], [0.95, -0.2], [0.7, 0.45]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 8), cone); c.position.set(x, 0.08, z); c.rotation.z = Math.PI / 2; g.add(c); }
  return g;
}

export function slippers() {
  const g = new THREE.Group(), m = std('#d8c8b0', { roughness: 1 }), fur = std('#f4efe6', { roughness: 1 });
  for (const s of [-1, 1]) {
    const sole = roundBox(0.28, 0.08, 0.6, 0.04, m); sole.position.set(s * 0.2, 0.04, s * 0.05); sole.rotation.y = s * 0.15;
    const top = sphere(0.16, fur, 10); top.scale.set(1, 0.6, 1.2); top.position.set(s * 0.2, 0.1, s * 0.05 + 0.15);
    g.add(sole, top);
  }
  return g;
}

export function bookStack(n = 5) {
  const g = new THREE.Group(); let y = 0;
  const cols = ['#6a1418', '#1f3a2a', '#d8ccb0', '#2a3a5a', '#8a5a2a', '#4a2a4a'];
  for (let i = 0; i < n; i++) {
    const h = 0.1 + Math.random() * 0.06, w = 0.7 + Math.random() * 0.25, d = 0.5 + Math.random() * 0.15;
    const b = box(w, h, d, std(cols[i % cols.length], { roughness: 0.8 })); b.position.y = y + h / 2; b.rotation.y = (Math.random() - 0.5) * 0.5; g.add(b);
    const pg = box(w - 0.04, h * 0.8, d - 0.06, std('#efe4cc', { roughness: 0.9 })); pg.position.set(0.02, y + h / 2, 0); pg.rotation.y = b.rotation.y; g.add(pg);
    y += h;
  }
  return g;
}

export function floorLantern(pb, x, z) {
  const g = new THREE.Group(); g.position.set(x, FLOOR, z);
  const glass = new THREE.MeshStandardMaterial({ color: C('#ffd9a0'), emissive: C('#ff9a3c'), emissiveIntensity: 0.25, roughness: 0.08, transparent: true, opacity: 0.16, depthWrite: false }), gl = box(0.4, 0.78, 0.4, glass, 0, 0.5, 0); gl.userData.noShadow = true;
  g.add(asset('chalet', 'lantern', { tap: false }), gl);
  for (let i = 0; i < 22; i++) pb.add(x + (Math.random() - 0.5) * 0.04, FLOOR + 0.52 + Math.random() * 0.08, z, C(Math.random() < 0.5 ? '#fff0b0' : '#ffb040'), 0.07, 2);
  pb.add(x, FLOOR + 0.55, z, C('#ffa040').multiplyScalar(0.3), 1.6, 5);
  return g;
}

export function blob(w, d, k = 0.55) {
  blobTex ||= softTex(true);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: k, depthWrite: false, color: 0x000000 }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = 1; m.userData.keep = true;
  return m;
}

export function edge(w, h, k = 0.35) {     // 黑边在 -y 一侧
  edgeTex ||= softTex(false);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: edgeTex, transparent: true, opacity: k, depthWrite: false, color: 0x000000 }));
  m.userData.keep = true; m.renderOrder = 1;
  return m;
}

export function softTex(radial) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  const gr = radial ? x.createRadialGradient(64, 64, 0, 64, 64, 64) : x.createLinearGradient(0, 128, 0, 0);
  gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(radial ? 0.5 : 0.25, 'rgba(0,0,0,0.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}
