// 温暖小屋：明亮、满满当当的冬日客厅。奶油色墙纸、白色护墙板、浅色木地板，灯都开着，
// 书架、沙发、扶手椅、地毯、挂画墙、绿植、小火车、猫……炉火和树也会照亮周围。节日摆设在 props.js 里按主题换。
import * as THREE from 'three';
import { placeModel, photoTex, ONLINE } from './models.js';
import { tween, ease, sfx, hop, wiggle, makeTappable } from './interact.js';
import { FLOOR, C, PB, envUniforms, fire, bulb, TEX, artTex, std, glow, box, roundBox, cyl, sphere, picture, mergeStatic } from './scenekit.js';

const rand = Math.random;

// 房间布局。竖屏手机看到的墙窄，东西往中间收
export function roomLayout(portrait) {
  const L = {
    WALL_Z: -8, SIDE_X: 14, CEIL: FLOOR + 11,
    FX: portrait ? -4.0 : -6.6, FW: portrait ? 4.0 : 5.0, FH: 4.3, FD: 1.0,
    WX: portrait ? 4.2 : 6.4, WW: portrait ? 2.8 : 3.6, WH: portrait ? 3.8 : 4.6,
    SOFA: portrait ? [-5.6, 4.2, 1.0] : [-10.2, 2.4, 1.15],   // x, z, 朝向
    CHAIR: portrait ? [5.6, 4.4, -0.9] : [9.6, 2.0, -0.95],
    TX: portrait ? -3.6 : -6.6, TZ: portrait ? 5.4 : 4.2,      // 茶几（节日的吃的放在上面）
    portrait,
  };
  L.WY = FLOOR + 2.6 + L.WH / 2;
  L.mantelY = FLOOR + L.FH;
  L.tableTop = new THREE.Vector3(L.TX, FLOOR + 1.02, L.TZ);
  return L;
}

// ---------- 家具和小物件 ----------
function sofa(col, pillows) {
  const g = new THREE.Group(), f = std(col, { roughness: 0.9 }), leg = std('#6a4a30', { roughness: 0.5 });
  const base = roundBox(4.2, 0.7, 1.9, 0.18, f); base.position.y = 0.65; g.add(base);
  for (const x of [-1.0, 1.0]) { const c = roundBox(2.0, 0.35, 1.6, 0.16, f); c.position.set(x, 1.15, 0.12); g.add(c); }
  const back = roundBox(4.2, 1.5, 0.5, 0.2, f); back.position.set(0, 1.55, -0.72); g.add(back);
  for (const s of [-1, 1]) { const a = roundBox(0.5, 1.05, 1.9, 0.2, f); a.position.set(s * 2.05, 1.12, 0); g.add(a); }
  for (const [x, z] of [[-1.9, -0.8], [1.9, -0.8], [-1.9, 0.8], [1.9, 0.8]]) { const l = cyl(0.06, 0.04, 0.3, leg, 8); l.position.set(x, 0.15, z); g.add(l); }
  pillows.forEach(([c, x, rz, tex], i) => {
    const p = roundBox(0.85, 0.85, 0.28, 0.14, tex ? std('#ffffff', { map: tex, roughness: 0.95 }) : std(c, { roughness: 0.95 }));
    p.position.set(x, 1.68, -0.32 + (i % 2) * 0.08); p.rotation.set(-0.25, 0, rz); g.add(p);
  });
  const knit = std('#ffffff', { map: TEX.knit('#e8dcc8'), roughness: 1 });
  const throwB = roundBox(1.3, 0.08, 1.9, 0.04, knit); throwB.position.set(1.3, 1.36, 0.1); g.add(throwB);
  const drape = roundBox(1.3, 0.9, 0.08, 0.04, knit); drape.position.set(1.3, 0.95, 1.0); g.add(drape);
  return g;
}
function armchair(col) {
  const g = new THREE.Group(), f = std(col, { roughness: 0.75 }), leg = std('#5a3a24', { roughness: 0.5 });
  const seat = roundBox(1.9, 0.5, 1.7, 0.15, f); seat.position.y = 0.75; g.add(seat);
  const back = roundBox(1.9, 1.9, 0.4, 0.2, f); back.position.set(0, 1.65, -0.7); g.add(back);
  for (const s of [-1, 1]) {
    const arm = roundBox(0.38, 0.7, 1.7, 0.14, f); arm.position.set(s * 0.95, 1.15, 0); g.add(arm);
    const wing = roundBox(0.3, 1.0, 0.7, 0.12, f); wing.position.set(s * 0.85, 2.0, -0.45); g.add(wing);
  }
  for (const [x, z] of [[-0.8, -0.7], [0.8, -0.7], [-0.8, 0.7], [0.8, 0.7]]) { const l = cyl(0.06, 0.04, 0.5, leg, 8); l.position.set(x, 0.25, z); g.add(l); }
  const pil = roundBox(0.8, 0.7, 0.22, 0.12, std('#ffffff', { map: TEX.plaid('#2a5a3a', '#b8302a'), roughness: 0.95 })); pil.position.set(0, 1.35, -0.4); pil.rotation.x = -0.2; g.add(pil);
  const blanket = roundBox(1.0, 0.06, 1.5, 0.03, std('#ffffff', { map: TEX.plaid(), roughness: 1 }));
  blanket.position.set(0.55, 1.5, 0.1); blanket.rotation.z = -0.5; g.add(blanket);
  return g;
}
function lampShade(rt, rb, h) {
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
function tableLamp(pb, baseCol = '#3a6a8a') {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.LatheGeometry([0.001, 0.18, 0.26, 0.22, 0.1, 0.05].map((r, i) => new THREE.Vector2(r, i * 0.12)), 20), std(baseCol, { roughness: 0.25 }));
  g.add(base);
  const stem = cyl(0.02, 0.02, 0.35, std('#c9a24a', { metalness: 0.3, roughness: 0.35 }), 6); stem.position.y = 0.75; g.add(stem);
  const shade = lampShade(0.28, 0.42, 0.5); shade.position.y = 1.05; g.add(shade);
  return g;
}
function floorLamp() {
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
function cat() {
  const g = new THREE.Group(), fur = std('#e0903a', { roughness: 0.95 }), white = std('#f4ece0', { roughness: 0.95 });
  const body = sphere(0.45, fur, 18); body.scale.set(1.3, 0.55, 1); body.position.y = 0.25; g.add(body);
  const head = sphere(0.24, fur, 16); head.position.set(0.48, 0.25, 0.25); head.scale.y = 0.85; g.add(head);
  const muzzle = sphere(0.1, white, 10); muzzle.position.set(0.62, 0.2, 0.35); g.add(muzzle);
  for (const s of [-1, 1]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.16, 4), fur); ear.position.set(0.45 + s * 0.08, 0.45, 0.2 + s * 0.1); ear.rotation.z = -s * 0.3; g.add(ear); }
  const tail = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.07, 8, 20, Math.PI * 1.1), fur); tail.rotation.set(Math.PI / 2, 0, 1.2); tail.position.y = 0.1; g.add(tail);
  for (let i = 0; i < 4; i++) { const st = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.025, 4, 12, 1.2), std('#b8601a')); st.rotation.set(Math.PI / 2, 0, i * 0.5 - 0.6); st.position.y = 0.38; g.add(st); }
  return g;
}
function bookshelf(w, h, d, col = '#f2ece2') {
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
function frame(w, h, art, frameCol = '#c9a24a', mat = 0.12) {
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
function train(R) {
  const g = new THREE.Group(), rail = std('#7a7a84', { metalness: 0.7, roughness: 0.35 }), tie = std('#6a4a30', { roughness: 0.8 });
  for (const r of [R - 0.12, R + 0.12]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.02, 4, 120), rail); t.rotation.x = Math.PI / 2; t.position.y = FLOOR + 0.06; g.add(t); }
  for (let i = 0; i < 70; i++) { const a = i / 70 * 6.28, s = box(0.08, 0.03, 0.42, tie, Math.cos(a) * R, FLOOR + 0.03, Math.sin(a) * R); s.rotation.y = -a; g.add(s); }
  const cars = new THREE.Group(); cars.userData.keep = true;
  const black = std('#1a1a1e', { roughness: 0.5 }), gold = std('#e8c04a', { metalness: 0.6, roughness: 0.3 });
  [['#c81a24', true], ['#1f5a9a'], ['#2a7a3a'], ['#e8b830']].forEach(([col, engine], i) => {
    const car = new THREE.Group(), body = std(col, { roughness: 0.35, metalness: 0.1 });
    if (engine) {
      const boiler = cyl(0.17, 0.17, 0.6, body, 14); boiler.rotation.x = Math.PI / 2; boiler.position.set(0, 0.32, 0.1); car.add(boiler);
      car.add(box(0.4, 0.45, 0.32, body, 0, 0.38, -0.28), box(0.46, 0.06, 0.4, black, 0, 0.62, -0.28));
      const st = cyl(0.06, 0.08, 0.2, black, 10); st.position.set(0, 0.55, 0.3); car.add(st);
      const lamp = sphere(0.05, glow('#fff0b0', 0.5), 8); lamp.position.set(0, 0.36, 0.42); car.add(lamp);
      const band = cyl(0.175, 0.175, 0.04, gold, 14); band.rotation.x = Math.PI / 2; band.position.set(0, 0.32, 0.25); car.add(band);
    } else {
      car.add(box(0.4, 0.3, 0.6, body, 0, 0.32, 0), box(0.44, 0.04, 0.64, gold, 0, 0.48, 0));
      if (i === 2) for (let k = 0; k < 3; k++) car.add(box(0.12, 0.12, 0.12, std(['#ffffff', '#e8c04a', '#c81a24'][k], { roughness: 0.5 }), (k - 1) * 0.12, 0.56, (k - 1) * 0.12));
    }
    for (const s of [-1, 1]) for (const z of [-0.18, 0.18]) { const w = cyl(0.08, 0.08, 0.05, black, 10); w.rotation.z = Math.PI / 2; w.position.set(s * 0.2, 0.1, z); car.add(w); }
    car.userData.offset = -i * 0.19;
    cars.add(car);
  });
  g.add(cars);
  return { group: g, cars, R };
}


// ---------- 地上的小东西 ----------
function rockingHorse() {
  const g = new THREE.Group(), wood = std('#c8b494', { roughness: 0.6 }), red = std('#b01a24', { roughness: 0.45 }), dark = std('#5a3a22', { roughness: 0.7 }), gold = std('#d8a84a', { metalness: 0.6, roughness: 0.3 });
  const horse = new THREE.Group();
  for (const s of [-1, 1]) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.05, 6, 40, 1.4), red); r.rotation.z = Math.PI + (Math.PI - 1.4) / 2 + 0.0; r.position.set(0, 1.62, s * 0.28);
    r.rotation.set(0, 0, -Math.PI / 2 - 0.7); horse.add(r);
  }
  for (const x of [-0.75, 0.75]) horse.add(box(0.08, 0.06, 0.6, red, x, 0.17, 0));
  const body = roundBox(1.05, 0.42, 0.36, 0.15, wood); body.position.set(0, 0.95, 0); horse.add(body);
  for (const [x, z] of [[-0.38, -0.12], [-0.38, 0.12], [0.38, -0.12], [0.38, 0.12]]) { const l = cyl(0.06, 0.05, 0.72, wood, 8); l.position.set(x, 0.52, z); l.rotation.z = x > 0 ? -0.18 : 0.18; horse.add(l); }
  const neck = roundBox(0.28, 0.6, 0.26, 0.1, wood); neck.position.set(0.5, 1.28, 0); neck.rotation.z = -0.45; horse.add(neck);
  const head = roundBox(0.48, 0.26, 0.24, 0.1, wood); head.position.set(0.74, 1.52, 0); head.rotation.z = -0.35; horse.add(head);
  const mane = roundBox(0.12, 0.6, 0.1, 0.04, dark); mane.position.set(0.4, 1.4, 0); mane.rotation.z = -0.45; horse.add(mane);
  const tail = cyl(0.05, 0.02, 0.45, dark, 6); tail.position.set(-0.6, 0.9, 0); tail.rotation.z = 0.9; horse.add(tail);
  const saddle = roundBox(0.4, 0.06, 0.4, 0.02, red); saddle.position.set(-0.05, 1.18, 0); horse.add(saddle);
  for (const s of [-1, 1]) { const e = sphere(0.03, std('#1a1010'), 6); e.position.set(0.82, 1.58, s * 0.12); horse.add(e); }
  const handle = cyl(0.02, 0.02, 0.5, gold, 6); handle.rotation.x = Math.PI / 2; handle.position.set(0.62, 1.55, 0); horse.add(handle);
  g.add(horse); g.userData.horse = horse;
  return g;
}
function logBasket() {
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
function blanketBasket() {
  const g = new THREE.Group(), wick = std('#c8a878', { roughness: 0.95 });
  const b = cyl(0.55, 0.48, 0.75, wick, 20); b.position.y = 0.37; g.add(b);
  const k = std('#b8303a', { roughness: 1 }), k2 = std('#efe6d6', { roughness: 1 });
  const bl = roundBox(0.9, 0.25, 0.8, 0.12, k); bl.position.set(0, 0.8, 0); bl.rotation.z = 0.2; g.add(bl);
  const fold = roundBox(0.5, 0.9, 0.12, 0.05, k); fold.position.set(0.5, 0.55, 0.1); fold.rotation.z = -0.15; g.add(fold);
  for (let i = 0; i < 3; i++) g.add(box(0.52, 0.04, 0.13, k2, 0.5, 0.25 + i * 0.25, 0.11));
  return g;
}
function slippers() {
  const g = new THREE.Group(), m = std('#d8c8b0', { roughness: 1 }), fur = std('#f4efe6', { roughness: 1 });
  for (const s of [-1, 1]) {
    const sole = roundBox(0.28, 0.08, 0.6, 0.04, m); sole.position.set(s * 0.2, 0.04, s * 0.05); sole.rotation.y = s * 0.15;
    const top = sphere(0.16, fur, 10); top.scale.set(1, 0.6, 1.2); top.position.set(s * 0.2, 0.1, s * 0.05 + 0.15);
    g.add(sole, top);
  }
  return g;
}
function bookStack(n = 5) {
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
function floorLantern(pb, x, z) {
  const g = new THREE.Group(), metal = std('#2a2420', { metalness: 0.5, roughness: 0.4 });
  const glass = new THREE.MeshPhysicalMaterial({ color: C('#fff4e0'), roughness: 0.05, transmission: 0.9, thickness: 0.05, transparent: true, opacity: 0.25 });
  g.add(box(0.5, 0.06, 0.5, metal, 0, 0.03, 0), box(0.54, 0.06, 0.54, metal, 0, 0.9, 0));
  for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) g.add(box(0.04, 0.86, 0.04, metal, a * 0.23, 0.46, b * 0.23));
  const gl = box(0.44, 0.82, 0.44, glass, 0, 0.46, 0); g.add(gl);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.25, 4), metal); roof.position.y = 1.05; roof.rotation.y = Math.PI / 4; g.add(roof);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.015, 6, 12), metal); ring.position.y = 1.24; g.add(ring);
  const cnd = cyl(0.08, 0.08, 0.32, std('#f4ead8', { roughness: 0.6 }), 12); cnd.position.y = 0.22; g.add(cnd);
  g.position.set(x, FLOOR, z);
  for (let i = 0; i < 22; i++) pb.add(x + (Math.random() - 0.5) * 0.04, FLOOR + 0.43 + Math.random() * 0.08, z, C(Math.random() < 0.5 ? '#fff0b0' : '#ffb040'), 0.07, 2);
  pb.add(x, FLOOR + 0.5, z, C('#ffa040').multiplyScalar(0.3), 1.6, 5);
  return g;
}
function sleepingCat() {
  const c = cat(); c.scale.setScalar(1.15);
  const g = new THREE.Group(); g.add(c);
  const bed = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.2, 10, 28), std('#7a8a6a', { roughness: 1 })); bed.rotation.x = Math.PI / 2; bed.position.y = 0.12; g.add(bed);
  const cush = cyl(0.6, 0.6, 0.12, std('#d8ccb0', { roughness: 1 }), 24); cush.position.y = 0.06; g.add(cush);
  c.position.set(-0.15, 0.08, -0.1);
  return g;
}

// 假的环境光遮蔽：家具下面一团柔和的影子、墙角一道渐暗
let blobTex = null, edgeTex = null;
function softTex(radial) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  const gr = radial ? x.createRadialGradient(64, 64, 0, 64, 64, 64) : x.createLinearGradient(0, 128, 0, 0);
  gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(radial ? 0.5 : 0.25, 'rgba(0,0,0,0.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}
function blob(w, d, k = 0.55) {
  blobTex ||= softTex(true);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: k, depthWrite: false, color: 0x000000 }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = 1; m.userData.keep = true;
  return m;
}
function edge(w, h, k = 0.35) {     // 黑边在 -y 一侧
  edgeTex ||= softTex(false);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: edgeTex, transparent: true, opacity: k, depthWrite: false, color: 0x000000 }));
  m.userData.keep = true; m.renderOrder = 1;
  return m;
}
// 毛绒泰迪熊
export function teddy(col = '#8a5a32') {
  const bear = new THREE.Group(), fur = std(col, { roughness: 1 }), pad = std('#d8b890', { roughness: 1 });
  const b = sphere(0.32, fur, 18); b.scale.set(1, 1.1, 0.9); b.position.y = 0.36; bear.add(b);
  const belly = sphere(0.2, pad, 14); belly.scale.set(1, 1.1, 0.5); belly.position.set(0, 0.34, 0.2); bear.add(belly);
  const h = sphere(0.26, fur, 18); h.position.y = 0.88; bear.add(h);
  const sn = sphere(0.1, pad, 12); sn.scale.set(1.1, 0.8, 1); sn.position.set(0, 0.84, 0.22); bear.add(sn);
  const nose = sphere(0.035, std('#1a1010', { roughness: 0.3 }), 8); nose.position.set(0, 0.88, 0.31); bear.add(nose);
  for (const s of [-1, 1]) {
    const e = sphere(0.09, fur, 10); e.position.set(s * 0.19, 1.08, -0.02); bear.add(e);
    const ei = sphere(0.05, pad, 8); ei.position.set(s * 0.19, 1.08, 0.04); bear.add(ei);
    const eye = sphere(0.028, std('#0a0808', { roughness: 0.2 }), 8); eye.position.set(s * 0.09, 0.95, 0.22); bear.add(eye);
    const a = sphere(0.11, fur, 10); a.scale.set(0.9, 1.6, 0.9); a.position.set(s * 0.33, 0.45, 0.08); a.rotation.z = s * 0.4; bear.add(a);
    const l = sphere(0.13, fur, 10); l.scale.set(0.9, 0.9, 1.5); l.position.set(s * 0.17, 0.1, 0.22); bear.add(l);
    const lp = sphere(0.08, pad, 8); lp.scale.z = 0.3; lp.position.set(s * 0.17, 0.1, 0.41); bear.add(lp);
  }
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.03, 6, 12), std('#a8141c', { roughness: 0.5 })); bow.position.set(0, 0.66, 0.2); bear.add(bow);
  return bear;
}
// 拱形窗外：雪夜、极光、雪松林、远处小镇的灯
function nightSky(u, w, h) {
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({
    uniforms: { uTime: u.uTime, uProg: u.uProg, uWinter: u.uWinter, uDay: u.uDay, uDusk: u.uDusk },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */`
      uniform float uTime, uProg, uWinter, uDay, uDusk;
      varying vec2 vUv;
      float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n1(float x){ float i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f); return mix(hh(vec2(i, 0.0)), hh(vec2(i + 1.0, 0.0)), f); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hh(i), hh(i+vec2(1,0)), f.x), mix(hh(i+vec2(0,1)), hh(i+vec2(1,1)), f.x), f.y); }
      void main(){
        vec2 p = vUv;
        vec3 col = mix(vec3(0.02, 0.04, 0.12), vec3(0.01, 0.015, 0.05), smoothstep(0.3, 1.0, p.y));
        vec2 sg = floor(p * vec2(220.0, 160.0));
        float st = step(0.993, hh(sg)) * (0.6 + 0.4 * sin(uTime * 2.0 + hh(sg + 3.0) * 30.0));
        float night = (1.0 - uDay) * (1.0 - uDusk);
        // 白天：晴空，靠近地平线发白；黄昏：橙粉色晚霞、太阳贴着远山
        vec3 dayC = mix(vec3(0.4, 0.47, 0.56), vec3(0.14, 0.28, 0.52), smoothstep(0.3, 1.0, p.y));
        vec3 duskC = mix(vec3(0.8, 0.36, 0.14), vec3(0.26, 0.18, 0.4), smoothstep(0.3, 0.95, p.y));
        duskC += vec3(1.0, 0.75, 0.4) * 0.7 * exp(-length((p - vec2(0.72, 0.38)) * vec2(1.0, 1.6)) * 9.0);
        col = mix(col, dayC, uDay); col = mix(col, duskC, uDusk);
        // 白天的薄云
        float cl = n2(vec2(p.x * 4.0 + uTime * 0.01, p.y * 9.0)) * n2(vec2(p.x * 9.0 - uTime * 0.006, p.y * 20.0));
        col = mix(col, mix(vec3(0.72), vec3(0.8, 0.6, 0.5), uDusk), smoothstep(0.25, 0.6, cl) * smoothstep(0.45, 0.8, p.y) * 0.7 * (1.0 - night));
        col += vec3(0.9, 0.95, 1.0) * st * smoothstep(0.35, 0.6, p.y) * night;
        // 极光：几条飘动的光带
        float t = uTime * 0.05;
        for (int i = 0; i < 3; i++) {
          float fi = float(i);
          float cy = 0.62 + 0.08 * fi + 0.06 * sin(p.x * 3.0 + t * 3.0 + fi * 2.0) + 0.04 * (n1(p.x * 6.0 + t * 4.0 + fi * 10.0) - 0.5);
          float d = p.y - cy;
          float band = exp(-max(d, 0.0) * 9.0) * smoothstep(-0.02, 0.0, d) * (0.5 + 0.5 * n2(vec2(p.x * 18.0 + fi * 7.0, t * 6.0)));
          float rays = 0.6 + 0.4 * n1(p.x * 60.0 + fi * 13.0 + t * 8.0);
          col += mix(vec3(0.1, 0.9, 0.5), vec3(0.4, 0.3, 0.9), smoothstep(0.0, 0.25, d)) * band * rays * (0.55 - fi * 0.12) * night;
        }
        // 远山、雪地、雪松
        float hz = 0.33 + 0.05 * n1(p.x * 5.0) + 0.02 * n1(p.x * 17.0);
        vec3 snow = mix(vec3(0.16, 0.2, 0.32), vec3(0.3, 0.36, 0.5), uWinter);
        snow = mix(snow, mix(vec3(0.26, 0.33, 0.24), vec3(0.46, 0.5, 0.56), uWinter), uDay);
        snow = mix(snow, vec3(0.6, 0.42, 0.4), uDusk * 0.8);
        col = mix(col, snow * (0.6 + 0.6 * p.y), smoothstep(hz + 0.004, hz - 0.004, p.y));
        float tx = fract(p.x * 30.0), ti = floor(p.x * 30.0), th = 0.05 + 0.1 * hh(vec2(ti, 7.0)), tb = hz - 0.03 * hh(vec2(ti, 3.0));
        float tree = step(abs(tx - 0.5) * 2.0 * th, (tb + th) - p.y) * step(tb - 0.05, p.y) * step(0.3, hh(vec2(ti, 9.0)));
        col = mix(col, mix(vec3(0.01, 0.03, 0.04), vec3(0.1, 0.2, 0.16), uDay), tree);
        vec2 lg = floor(p * vec2(90.0, 120.0));
        col += vec3(1.0, 0.7, 0.35) * step(0.985, hh(lg + 11.0)) * step(p.y, hz - 0.02) * step(hz - 0.12, p.y) * 0.8 * (1.0 - uDay);
        gl_FragColor = vec4(col * (1.0 - uProg * 0.4), 1.0);
      }`,
  }));
}

export function buildRoom(u, small, portrait) {
  const L = roomLayout(portrait), g = new THREE.Group(), pb = new PB();
  const { WALL_Z, SIDE_X, CEIL, FX, FW, FH, FD, WX, WW, WH, WY } = L;
  const H = CEIL - FLOOR, DEPTH = 44, WAIN = 2.6;   // 房间往镜头这边做得很深：拉远镜头时镜头始终在屋里，看不到屋外
  const darkWood = (rep = [1, 1]) => { const m = photoTex('floor.jpg', rep); return m ? new THREE.MeshStandardMaterial({ color: C('#5a3a2a'), map: m, roughness: 0.55 }) : std('#4a2e20', { roughness: 0.55 }); };

  // ---------- 地板：深色木地板 + 深红波斯地毯 ----------
  const fRep = [SIDE_X * 2 / 7, DEPTH / 3.5], fMap = photoTex('floor.jpg', fRep);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(SIDE_X * 2, DEPTH), fMap
    ? new THREE.MeshStandardMaterial({ color: C('#9a7458'), map: fMap, bumpMap: photoTex('floor_bump.jpg', fRep, { srgb: false }), bumpScale: 1.5,
      roughness: 0.78, metalness: 0, depthWrite: false })
    : std('#ffffff', { map: TEX.wood([SIDE_X / 3, DEPTH / 3]), roughness: 0.5, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, FLOOR, WALL_Z + DEPTH / 2); floor.userData.keep = true; floor.receiveShadow = true;
  g.add(floor);
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(portrait ? 11 : 16, portrait ? 8 : 10), new THREE.MeshStandardMaterial({ color: C('#b89c90'), map: TEX.rug(), roughness: 1, depthWrite: false }));
  rug.rotation.x = -Math.PI / 2; rug.position.set(portrait ? -1 : -1.5, FLOOR + 0.01, 2.2); rug.userData.keep = true; rug.receiveShadow = true;
  g.add(rug);

  // ---------- 墙：上面墨绿花纹墙纸，下面深色木护墙板 ----------
  const wb = WY - WH / 2 - FLOOR, wt = WY + WH / 2 - FLOOR, ar = WW / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-SIDE_X, WAIN); shape.lineTo(SIDE_X, WAIN); shape.lineTo(SIDE_X, H); shape.lineTo(-SIDE_X, H); shape.lineTo(-SIDE_X, WAIN);
  const hole = new THREE.Path();
  hole.moveTo(WX - ar, wb); hole.lineTo(WX + ar, wb); hole.lineTo(WX + ar, wt - ar); hole.absarc(WX, wt - ar, ar, 0, Math.PI, false); hole.lineTo(WX - ar, wb);
  shape.holes.push(hole);
  const wallGeo = new THREE.ShapeGeometry(shape, 24), uv = wallGeo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) + SIDE_X) / (SIDE_X * 2), uv.getY(i) / H);
  const paper = (rx, ry) => std('#ffffff', { map: TEX.wallpaper([rx, ry], '#16291f', '#1a3024', '#7a6a3a'), roughness: 0.85 });
  const wall = new THREE.Mesh(wallGeo, paper(SIDE_X * 2 / 2.4, H / 4.8)); wall.position.set(0, FLOOR, WALL_Z); g.add(wall);
  const panelWood = darkWood([2, 1]), trim = std('#3a2418', { roughness: 0.45 });
  const wainscot = (len, place) => {
    place(box(len, WAIN, 0.08, panelWood, 0, WAIN / 2, 0.04));
    const pw = 1.9, n = Math.floor(len / pw), x0 = -n * pw / 2;
    for (let i = 0; i < n; i++) {
      const cx = x0 + (i + 0.5) * pw, w = pw - 0.45, h = WAIN - 0.9, y = 0.5 + h / 2;
      place(box(w, 0.07, 0.06, trim, cx, y + h / 2, 0.1), box(w, 0.07, 0.06, trim, cx, y - h / 2, 0.1),
        box(0.07, h, 0.06, trim, cx - w / 2, y, 0.1), box(0.07, h, 0.06, trim, cx + w / 2, y, 0.1));
    }
    place(box(len, 0.16, 0.16, trim, 0, WAIN, 0.1), box(len, 0.32, 0.12, trim, 0, 0.16, 0.1));
  };
  wainscot(SIDE_X * 2, (...ms) => ms.forEach((m) => { m.position.y += FLOOR; m.position.z += WALL_Z; g.add(m); }));
  for (const s of [-1, 1]) {
    const side = new THREE.Mesh(new THREE.PlaneGeometry(DEPTH, H - WAIN), paper(DEPTH / 2.4, (H - WAIN) / 4.8));
    side.rotation.y = -s * Math.PI / 2; side.position.set(s * SIDE_X, FLOOR + WAIN + (H - WAIN) / 2, WALL_Z + DEPTH / 2); g.add(side);
    const sw = new THREE.Group(); sw.position.set(s * SIDE_X, FLOOR, WALL_Z + DEPTH / 2); sw.rotation.y = -s * Math.PI / 2; g.add(sw);
    wainscot(DEPTH, (...ms) => sw.add(...ms));
  }
  g.add(box(SIDE_X * 2, 0.4, 0.3, trim, 0, CEIL - 0.2, WALL_Z + 0.15));
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(SIDE_X * 2, DEPTH), std('#2a221c', { roughness: 0.9 }));
  ceil.rotation.x = Math.PI / 2; ceil.position.set(0, CEIL, WALL_Z + DEPTH / 2); g.add(ceil);
  const beam = darkWood([0.25, 4]);
  for (let x = -SIDE_X + 3; x < SIDE_X; x += 5.5) g.add(box(0.5, 0.5, DEPTH, beam, x, CEIL - 0.25, WALL_Z + DEPTH / 2));

  // ---------- 拱形窗：白色窗框、窗外极光雪夜、深红丝绒窗帘 ----------
  const D = 0.5, frameM = std('#e8e0d0', { roughness: 0.5 });
  const sill = box(WW + 0.6, 0.16, D + 0.4, frameM, WX, WY - WH / 2 - 0.08, WALL_Z - D / 2 + 0.2); g.add(sill);
  for (const s of [-1, 1]) g.add(box(0.14, WH - ar, D, frameM, WX + s * (ar + 0.07), FLOOR + wb + (WH - ar) / 2, WALL_Z - D / 2));
  const arch = new THREE.Mesh(new THREE.TorusGeometry(ar + 0.07, 0.07, 8, 40, Math.PI), frameM); arch.position.set(WX, FLOOR + wt - ar, WALL_Z - 0.05); g.add(arch);
  const archB = new THREE.Mesh(new THREE.CylinderGeometry(ar + 0.14, ar + 0.14, D, 40, 1, true, -Math.PI / 2, Math.PI), std('#d8d0c0', { roughness: 0.6, side: THREE.BackSide }));
  archB.rotation.x = Math.PI / 2; archB.position.set(WX, FLOOR + wt - ar, WALL_Z - D / 2); g.add(archB);
  const mull = std('#e8e0d0', { roughness: 0.5 });
  const springY = FLOOR + wt - ar;
  g.add(box(0.07, WH, 0.08, mull, WX, FLOOR + wb + WH / 2, WALL_Z - D + 0.1));
  g.add(box(WW, 0.07, 0.08, mull, WX, springY, WALL_Z - D + 0.1));
  g.add(box(WW, 0.06, 0.08, mull, WX, FLOOR + wb + (WH - ar) * 0.5, WALL_Z - D + 0.1));
  for (const a of [Math.PI / 4, Math.PI * 3 / 4]) { const r = box(0.06, ar, 0.08, mull, WX + Math.cos(a) * ar / 2, springY + Math.sin(a) * ar / 2, WALL_Z - D + 0.1); r.rotation.z = a - Math.PI / 2; g.add(r); }
  const sky = nightSky(u, WW * 3.4, WH * 2.4); sky.position.set(WX, WY + WH * 0.15, WALL_Z - 4); g.add(sky);
  for (let i = 0; i < (small ? 160 : 300); i++) pb.add(WX + (rand() - 0.5) * WW * 1.4, rand() * WH * 1.5, WALL_Z - 1.2 - rand() * 2, C('#ffffff').multiplyScalar(0.5 + rand() * 0.4), 0.05 + rand() * 0.05, 4);
  const snowBox = new THREE.Vector4(WX - WW * 0.75, WX + WW * 0.75, WY + WH * 0.8, WH * 1.5);
  const velvet = new THREE.MeshPhysicalMaterial({ color: C('#6a0c14'), roughness: 0.75, sheen: 1, sheenColor: C('#ff4a5a'), sheenRoughness: 0.4, side: THREE.DoubleSide });
  const curtains = [];
  for (const s of [-1, 1]) {
    const cw = 1.6, ch = WH + 2.2, geo = new THREE.PlaneGeometry(cw, ch, 40, 16), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), t = (y + ch / 2) / ch;
      const gather = 1 - 0.5 * Math.exp(-Math.pow((t - 0.35) / 0.12, 2));
      p.setX(i, x * gather + s * (1 - gather) * cw * 0.3);
      p.setZ(i, Math.sin((x / cw) * Math.PI * 9 + s) * 0.1);
    }
    geo.computeVertexNormals();
    const c = new THREE.Mesh(geo, velvet); c.position.set(WX + s * (ar + 1.0), WY + 0.5, WALL_Z + 0.3); g.add(c);
    c.userData.keep = true; c.userData.noPulse = true; curtains.push([c, s]);
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 6, 16), std('#c9a24a', { metalness: 0.5, roughness: 0.35 }));
    tie.position.set(WX + s * (ar + 1.0) + s * 0.1, WY + 0.5 - ch / 2 + ch * 0.35, WALL_Z + 0.42); tie.rotation.x = Math.PI / 2; g.add(tie);
  }
  const rod = cyl(0.045, 0.045, WW + 4, std('#c9a24a', { metalness: 0.5, roughness: 0.35 }), 8); rod.rotation.z = Math.PI / 2; rod.position.set(WX, WY + WH / 2 + 1.2, WALL_Z + 0.3); g.add(rod);
  for (const s of [-1, 1]) { const f = sphere(0.1, std('#c9a24a', { metalness: 0.5, roughness: 0.35 }), 10); f.position.set(WX + s * (WW / 2 + 2.05), WY + WH / 2 + 1.2, WALL_Z + 0.3); g.add(f); }

  // ---------- 壁炉：奶白色木作、砖砌炉膛、炉火 ----------
  const paint = std('#857766', { roughness: 0.6 }), brickMap = photoTex('brick.jpg', [1.2, 1.2]);
  const brick = brickMap ? new THREE.MeshStandardMaterial({ color: C('#a08070'), map: brickMap, bumpMap: photoTex('brick_bump.jpg', [1.2, 1.2], { srgb: false }), bumpScale: 3, roughness: 0.95 })
    : std('#ffffff', { map: TEX.brick([1.5, 1.5]), roughness: 0.9 });
  const fz = WALL_Z + FD / 2, ow = FW * 0.52, oh = FH * 0.55;
  g.add(box((FW - ow) / 2, FH, FD, paint, FX - (FW + ow) / 4, FLOOR + FH / 2, fz));
  g.add(box((FW - ow) / 2, FH, FD, paint, FX + (FW + ow) / 4, FLOOR + FH / 2, fz));
  g.add(box(ow, FH - oh, FD, paint, FX, FLOOR + oh + (FH - oh) / 2, fz));
  for (const s of [-1, 1]) for (let k = -1; k <= 1; k++) g.add(box(0.06, FH - 0.5, 0.1, paint, FX + s * (FW / 2 - 0.35) + k * 0.12, FLOOR + FH / 2 - 0.1, fz + FD / 2 + 0.05));
  g.add(box(ow + 0.3, 0.12, 0.1, paint, FX, FLOOR + oh + 0.06, fz + FD / 2 + 0.04));
  g.add(box(ow, oh, 0.1, brick, FX, FLOOR + oh / 2, WALL_Z + 0.06));
  for (const s of [-1, 1]) g.add(box(0.08, oh, FD, brick, FX + s * ow / 2, FLOOR + oh / 2, fz));
  g.add(box(FW + 0.8, 0.1, 1.2, brick, FX, FLOOR + 0.05, fz + FD / 2 + 0.5));
  const mantel = roundBox(FW + 0.8, 0.24, FD + 0.4, 0.05, paint); mantel.position.set(FX, FLOOR + FH + 0.12, fz + 0.1); g.add(mantel);
  const logMat = std('#3a2418', { roughness: 0.95 });
  for (const [dx, dy, ry] of [[-0.35, 0.18, 0.25], [0.35, 0.18, -0.2], [0, 0.42, 0.05]]) { const lg = cyl(0.15, 0.17, ow * 0.7, logMat, 10); lg.rotation.set(0, ry, Math.PI / 2); lg.position.set(FX + dx * 0.4, FLOOR + dy, fz); g.add(lg); }
  const pbFire = new PB();
  fire(pbFire, FX, FLOOR + 0.35, fz + 0.05, ow * 0.6, small ? 900 : 1600);
  const iron = std('#1a1a1e', { metalness: 0.6, roughness: 0.4 });
  for (let i = 0; i < 3; i++) { const t = cyl(0.025, 0.025, 1.4, iron, 6); t.position.set(FX - FW / 2 - 0.5 + i * 0.1, FLOOR + 0.75, fz + 0.5); t.rotation.z = (i - 1) * 0.08; g.add(t); }
  const basket = cyl(0.45, 0.38, 0.6, std('#7a5a3a', { roughness: 0.95 }), 16); basket.position.set(FX + FW / 2 + 0.75, FLOOR + 0.3, fz + 0.6); g.add(basket);
  for (let i = 0; i < 6; i++) { const lg = cyl(0.08, 0.09, 0.9, logMat, 7); lg.rotation.set(Math.PI / 2, 0, rand() * 0.6 - 0.3); lg.position.set(FX + FW / 2 + 0.75 + (i % 3 - 1) * 0.18, FLOOR + 0.62 + Math.floor(i / 3) * 0.14, fz + 0.6); g.add(lg); }
  // 壁炉上：座钟
  { const clk = new THREE.Group(), wd = std('#4a2a1a', { roughness: 0.35 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.28, 24, 1, false, 0, Math.PI), wd); body.rotation.set(Math.PI / 2, 0, Math.PI / 2); body.position.y = 0.32; clk.add(body);
    clk.add(box(1.0, 0.34, 0.3, wd, 0, 0.17, 0));
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), std('#f4ead0', { roughness: 0.4 })); face.position.set(0, 0.42, 0.15); clk.add(face);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 6, 24), std('#c9a24a', { metalness: 0.6, roughness: 0.3 })); rim.position.copy(face.position); clk.add(rim);
    for (const [len, a] of [[0.14, -0.9], [0.19, 0.5]]) { const hnd = box(0.015, len, 0.01, std('#1a1a1a'), Math.sin(-a) * len / 2, 0.42 + Math.cos(a) * len / 2, 0.16); hnd.rotation.z = a; clk.add(hnd); }
    clk.position.set(FX, FLOOR + FH + 0.24, fz + 0.15); g.add(clk); }
  // 壁炉上方：金框油画《雪中猎人》（老勃鲁盖尔，公有领域）
  const oil = photoTex('painting.jpg');
  { const pw = FW * 0.78, ph = pw * 729 / 1024, gold = std('#b8923a', { metalness: 0.55, roughness: 0.35 }), t = 0.22;
    const pg = new THREE.Group(); pg.position.set(FX, FLOOR + FH + 0.6 + ph / 2 + t, WALL_Z + 0.12);
    pg.add(box(pw + 2 * t, t, 0.16, gold, 0, ph / 2 + t / 2, 0), box(pw + 2 * t, t, 0.16, gold, 0, -ph / 2 - t / 2, 0),
      box(t, ph, 0.16, gold, -pw / 2 - t / 2, 0, 0), box(t, ph, 0.16, gold, pw / 2 + t / 2, 0, 0));
    const cv = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), oil ? new THREE.MeshStandardMaterial({ map: oil, roughness: 0.6 }) : std('#ffffff', { map: artTex(6), roughness: 0.6 }));
    cv.position.z = 0.01; pg.add(cv);
    const lampBar = cyl(0.04, 0.04, pw * 0.6, std('#c9a24a', { metalness: 0.5, roughness: 0.3 }), 8); lampBar.rotation.z = Math.PI / 2; lampBar.position.set(0, ph / 2 + t + 0.25, 0.3); pg.add(lampBar);
    g.add(pg);
    pb.add(FX, pg.position.y + ph / 2 + t + 0.2, WALL_Z + 0.5, C('#ffd090').multiplyScalar(0.25), 1.6, 5);
    L.paintingTop = pg.position.y + ph / 2;
  }

  // ---------- 书架：深色木头 ----------
  const shelfCol = '#3a2418';
  if (!portrait) {
    const left = bookshelf(3.6, 8.6, 1.0, shelfCol); left.position.set(-SIDE_X + 2.0, FLOOR, WALL_Z + 0.5); g.add(left);
    const right = bookshelf(3.2, 8.6, 1.0, shelfCol); right.position.set(SIDE_X - 1.8, FLOOR, WALL_Z + 0.5); g.add(right);
  } else {
    const left = bookshelf(2.4, 8.6, 1.0, shelfCol); left.position.set(-SIDE_X + 4.4, FLOOR, WALL_Z + 0.5); g.add(left);
  }
  // 侧墙上的画
  const fcols = ['#c9a24a', '#2a1a10', '#c9a24a', '#5a3a20'];
  if (!portrait) for (const s of [-1, 1]) {
    [[1.4, 1.0, 6, 0, 6.2], [0.8, 1.0, 8, -1.4, 6.0], [0.7, 0.7, 2, 1.2, 6.4]].forEach(([w, h, art, dz, y], i) => {
      const f = frame(w, h, art + (s > 0 ? 1 : 0), fcols[(i + 1) % 4]); f.position.set(s * (SIDE_X - 0.06), FLOOR + y, -1.5 + dz); f.rotation.y = -s * Math.PI / 2; g.add(f);
    });
  }

  // ---------- 沙发、扶手椅、茶几、灯 ----------
  const [sx, sz, sr] = L.SOFA, [cx, cz, cr] = L.CHAIR;
  if (ONLINE) placeModel(g, 'GlamVelvetSofa', { pos: new THREE.Vector3(sx, FLOOR, sz), rotY: sr, size: 4.6, by: 'w', tint: '#a0a8b8' });
  else { const so = sofa('#3a4a6a', [['#b8302a', -1.5, 0.15], ['#2a5a3a', -0.7, -0.1], ['#e8c070', 1.4, -0.15]]); so.position.set(sx, FLOOR, sz); so.rotation.y = sr; g.add(so); }
  if (ONLINE) placeModel(g, 'SheenChair', { pos: new THREE.Vector3(cx, FLOOR, cz), rotY: cr, size: 2.1, tint: '#d06060' });
  else { const ch = armchair('#8a1a22'); ch.position.set(cx, FLOOR, cz); ch.rotation.y = cr; ch.scale.setScalar(1.1); g.add(ch); }
  const ct = new THREE.Group(), tw = darkWood();
  const top = roundBox(2.4, 0.14, 1.3, 0.06, tw); top.position.y = 0.95; ct.add(top);
  const shelf = roundBox(2.2, 0.08, 1.1, 0.03, tw); shelf.position.y = 0.3; ct.add(shelf);
  for (const [x, z] of [[-1.05, -0.5], [1.05, -0.5], [-1.05, 0.5], [1.05, 0.5]]) ct.add(box(0.1, 0.95, 0.1, tw, x, 0.47, z));
  for (let k = 0; k < 3; k++) { const b = box(0.8 - k * 0.08, 0.1, 0.6, std(['#1f3a2a', '#6a1418', '#d8ccb0'][k], { roughness: 0.7 }), -0.7, 1.07 + k * 0.1, 0.1); b.rotation.y = k * 0.12; ct.add(b); }
  ct.position.set(L.TX, FLOOR, L.TZ); ct.rotation.y = portrait ? 0.4 : 0.3; g.add(ct);
  if (ONLINE) placeModel(ct, 'DiffuseTransmissionTeacup', { pos: new THREE.Vector3(0.85, 1.02, 0.35), rotY: 0.6, size: 0.55, by: 'w' });
  L.tableTop = new THREE.Vector3(L.TX + 0.35, FLOOR + 1.02, L.TZ);
  const side = new THREE.Group(), sm = darkWood();
  const st = cyl(0.55, 0.55, 0.08, sm, 24); st.position.y = 1.3; side.add(st);
  const sp = cyl(0.06, 0.08, 1.3, sm, 8); sp.position.y = 0.65; side.add(sp);
  const sb2 = cyl(0.35, 0.4, 0.06, sm, 16); sb2.position.y = 0.03; side.add(sb2);
  if (ONLINE) placeModel(side, 'LightsPunctualLamp', { pos: new THREE.Vector3(0, 1.34, 0), size: 1.5 });
  else { const sl = tableLamp(pb); sl.position.y = 1.34; side.add(sl); }
  const sideX = cx + (portrait ? 1.3 : 1.7), sideZ = cz - (portrait ? 1.5 : 1.6);
  side.position.set(sideX, FLOOR, sideZ); g.add(side);
  const pbLampA = new PB(); pbLampA.add(sideX, FLOOR + 2.5, sideZ, C('#ffb060').multiplyScalar(0.3), 2.0, 5);
  // 落地灯：书架旁，褶皱灯罩
  const flX = portrait ? -SIDE_X + 6.2 : -SIDE_X + 4.4, flZ = WALL_Z + 2.0;
  const fl = floorLamp(); fl.position.set(flX, FLOOR, flZ); g.add(fl);
  const pbLampB = new PB(); pbLampB.add(flX, FLOOR + 4.4, flZ, C('#ffb060').multiplyScalar(0.4), 3.0, 5);

  // ---------- 绿植、泰迪熊、脚凳 ----------
  const figPos = new THREE.Vector3(portrait ? 6.5 : WX + WW / 2 + 2.8, FLOOR, WALL_Z + 1.6);
  if (ONLINE) placeModel(g, 'DiffuseTransmissionPlant', { pos: figPos, size: 2.6 });
  else { const fig = plant(0, 1.2); fig.position.copy(figPos); g.add(fig); }
  const bear1 = teddy(); bear1.position.set(3.6, FLOOR, 4.6); bear1.rotation.y = -0.5; bear1.scale.setScalar(1.3); g.add(bear1);
  const bear2 = teddy('#c89a62'); bear2.position.set(WX + 1.1, FLOOR + wb + 0.05, WALL_Z + 0.25); bear2.rotation.y = -0.3; bear2.scale.setScalar(0.9); g.add(bear2);
  if (ONLINE) placeModel(g, 'SpecularSilkPouf', { pos: new THREE.Vector3(cx - 1.6, FLOOR, cz + 1.4), size: 1.3, by: 'w' });
  const tr = train(4.7); g.add(tr.group); tr.group.userData.noTap = true;
  // ---------- 地上补的东西：柴筐、摇马、睡觉的猫、毯篮、拖鞋、书、地灯 ----------
  const px = (x) => (portrait ? x * 0.62 : x);
  const logs = logBasket(); logs.position.set(FX + FW / 2 + 0.35, FLOOR, WALL_Z + 2.4); logs.rotation.y = 0.4; g.add(logs);
  const horse = rockingHorse(); horse.position.set(px(5.4), FLOOR, -2.6); horse.rotation.y = -0.35; g.add(horse);
  const kitty = sleepingCat(); kitty.position.set(px(6.4), FLOOR, 3.7); kitty.rotation.y = 2.6; g.add(kitty);
  const bb = blanketBasket(); bb.position.set(portrait ? sx + 1.6 : sx + 1.5, FLOOR, portrait ? sz - 1.6 : sz - 1.9); g.add(bb);
  const sl = slippers(); sl.position.set(portrait ? -3.2 : -4.4, FLOOR, portrait ? 6.0 : 5.6); sl.rotation.y = 0.5; g.add(sl);
  const books = bookStack(6); books.position.set(px(7.6), FLOOR, -1.0); g.add(books);
  const books2 = bookStack(3); books2.position.set(px(7.9), FLOOR, -0.2); books2.rotation.y = 0.8; g.add(books2);
  const lantA = floorLantern(pb, px(4.2), -4.8), lantB = floorLantern(pb, FX + FW / 2 + 1.4, WALL_Z + 3.6); g.add(lantA, lantB);
  for (const o of [logs, horse, kitty, bb, sl, books, books2, lantA, lantB]) o.userData.keep = true;
  for (let i = 0; i < (small ? 100 : 200); i++) pb.add((rand() - 0.5) * 22, FLOOR + rand() * 9, WALL_Z + 1 + rand() * 12, C('#ffd0a0').multiplyScalar(0.18), 0.035, 1);

  // ---------- 灯光：夜里，炉火、落地灯、台灯、树各照亮一圈 ----------
  const fireLight = new THREE.PointLight(C('#ff8a3a'), 30, 26, 1.5); fireLight.position.set(FX, FLOOR + 1.5, fz + 1.0);
  const treeLight = new THREE.PointLight(C('#ffcf90'), 16, 20, 1.6); treeLight.position.set(0, FLOOR + 3.2, 1.8);
  const lampA = new THREE.PointLight(C('#ffb060'), 10, 12, 1.6); lampA.position.set(sideX, FLOOR + 2.6, sideZ);
  const lampB = new THREE.PointLight(C('#ffb060'), 16, 16, 1.6); lampB.position.set(flX, FLOOR + 4.1, flZ + 0.3);
  const picLight = new THREE.SpotLight(C('#ffd8a0'), 10, 8, 0.7, 0.8, 1.5); picLight.position.set(FX, (L.paintingTop || FLOOR + 8) + 0.6, WALL_Z + 1.2); picLight.target.position.set(FX, (L.paintingTop || FLOOR + 8) - 1.2, WALL_Z);
  const hemi = new THREE.HemisphereLight(C('#41507a'), C('#2a1a10'), 0.22);
  const moon = new THREE.DirectionalLight(C('#7a9aff'), 0.5); moon.position.set(WX, WY + 3, WALL_Z - 8); moon.target.position.set(WX - 3, FLOOR, 4);
  for (const [l, n] of [[fireLight, 1024], [treeLight, 512], [lampB, 512]]) {
    if (small && l !== fireLight) continue;
    l.castShadow = true; l.shadow.mapSize.set(small ? 512 : n, small ? 512 : n); l.shadow.radius = 5; l.shadow.bias = -0.003;
  }
  // 窗外的月光/阳光：白天会投影，窗框的影子和一块亮斑落在地上
  moon.castShadow = true; moon.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); moon.shadow.bias = -0.002; moon.shadow.radius = 3;
  Object.assign(moon.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 50 }); moon.shadow.camera.updateProjectionMatrix();
  g.add(fireLight, treeLight, lampA, lampB, picLight, picLight.target, hemi, moon, moon.target);
  // 阳光从窗户斜照进来的光柱（白天和黄昏才看得见）
  const sunFrom = new THREE.Vector3(WX + 3.5, WY + 4.5, WALL_Z - 10), sunTo = new THREE.Vector3(WX - 2.5, FLOOR, WALL_Z + 9);
  const duskFrom = new THREE.Vector3(WX + 7, WY + 0.8, WALL_Z - 10), duskTo = new THREE.Vector3(WX - 5, FLOOR, WALL_Z + 13);
  const beamU = { uDay: u.uDay, uDusk: u.uDusk, uProg: u.uProg, uTime: u.uTime };
  const beamMat = new THREE.ShaderMaterial({
    uniforms: beamU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uDay, uDusk, uProg, uTime; varying vec2 vUv;
      float hh(float x){ return fract(sin(x * 127.1) * 43758.5); }
      void main(){
        float across = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x);
        float along = smoothstep(1.0, 0.85, vUv.y) * smoothstep(0.0, 0.5, vUv.y);
        float streak = 0.75 + 0.25 * sin(vUv.x * 23.0 + 1.3) * sin(vUv.x * 7.0);
        vec3 col = mix(vec3(1.0, 0.92, 0.75), vec3(1.0, 0.6, 0.3), uDusk);
        float a = across * along * streak * (0.035 * uDay + 0.07 * uDusk) * (1.0 - uProg * 0.7);
        gl_FragColor = vec4(col * a, 1.0);
      }`,
  });
  const beams = [];
  for (const k of [0, 1]) {
    const b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), beamMat); b.castShadow = b.receiveShadow = false; b.userData.keep = true; b.renderOrder = 5;
    beams.push(b); g.add(b);
  }
  const placeBeams = (from, to) => {
    const dir = to.clone().sub(from).normalize(), start = new THREE.Vector3(WX, WY, WALL_Z - D);
    const t = (FLOOR - start.y) / dir.y, end = start.clone().addScaledVector(dir, t), len = start.distanceTo(end);
    beams.forEach((b, k) => {
      b.scale.set(WW * 0.95, len, 1); b.position.copy(start).add(end).multiplyScalar(0.5);
      b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().negate());
      b.rotateY(k ? Math.PI / 2 : 0);
    });
  };
  const nightCol = C('#7a9aff'), dayCol = C('#fff2dc'), duskCol = C('#ff9a55'), hemiSkyN = C('#41507a'), hemiSkyD = C('#d8e2f0'), hemiGrD = C('#7a5a40'), hemiGrN = C('#2a1a10');
  const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3(), lastK = [-1, -1];
  const daylight = (day, dusk, dimK) => {
    const lit = Math.max(day, dusk);
    moon.color.copy(nightCol).lerp(dayCol, day).lerp(duskCol, dusk);
    moon.intensity = (0.5 + day * 0.9 + dusk * 1.6) * dimK;
    hemi.color.copy(hemiSkyN).lerp(hemiSkyD, day); hemi.groundColor.copy(hemiGrN).lerp(hemiGrD, day);
    hemi.intensity = (0.22 + day * 0.6 + dusk * 0.3) * dimK;
    for (const l of [lampA, lampB, picLight]) l.intensity *= 1 - 0.7 * day;
    for (const k in sw) swCur[k] += (sw[k] - swCur[k]) * 0.2;
    lampA.intensity *= swCur.lampA; lampB.intensity *= swCur.lampB;
    treeLight.intensity *= 1 - 0.4 * day;
    if (Math.abs(day - lastK[0]) + Math.abs(dusk - lastK[1]) > 0.01) {
      lastK[0] = day; lastK[1] = dusk;
      const w = dusk / Math.max(0.001, dusk + day);
      tmp.lerpVectors(sunFrom, duskFrom, w); tmp2.lerpVectors(sunTo, duskTo, w);
      if (lit < 0.05) { tmp.set(WX, WY + 3, WALL_Z - 8); tmp2.set(WX - 3, FLOOR, 4); }
      moon.position.copy(tmp); moon.target.position.copy(tmp2); moon.target.updateMatrixWorld();
      placeBeams(tmp, tmp2);
      beams.forEach((b) => { b.visible = lit > 0.02; });
    }
  };

  // 假环境光遮蔽：墙脚、墙角、家具下面
  { const put = (m, x, y, z) => { m.position.set(x, y, z); g.add(m); return m; };
    const F = FLOOR + 0.025;
    put(edge(SIDE_X * 2, 1.6, 0.4), 0, F, WALL_Z + 0.8).rotation.x = -Math.PI / 2;
    const ce = put(edge(SIDE_X * 2, 2.0, 0.35), 0, CEIL - 1.0, WALL_Z + 0.32); ce.rotation.z = Math.PI;
    for (const s of [-1, 1]) {
      const v = put(edge(H, 1.6, 0.35), s * (SIDE_X - 0.8), FLOOR + H / 2, WALL_Z + 0.1); v.rotation.z = s * Math.PI / 2;
      const sf = put(edge(DEPTH, 1.4, 0.35), s * (SIDE_X - 0.7), F, WALL_Z + DEPTH / 2); sf.rotation.set(-Math.PI / 2, 0, -s * Math.PI / 2);
    }
    put(blob(5.6, 2.8, 0.6), sx, F, sz).rotation.z = sr;
    put(blob(2.6, 2.6, 0.6), cx, F, cz);
    put(blob(3.2, 2.0, 0.5), L.TX, F, L.TZ).rotation.z = portrait ? 0.4 : 0.3;
    put(blob(1.8, 1.8, 0.5), sideX, F, sideZ);
    put(blob(7, 7, 0.45), 0, F, 0);
    put(blob(1.8, 1.8, 0.5), figPos.x, F, figPos.z);
    put(blob(1.4, 1.4, 0.5), 3.6, F, 4.6);
  }

  // ---------- 能点的东西 ----------
  const sw = { lampA: 1, lampB: 1 }, swCur = { lampA: 1, lampB: 1 };
  const haloA = pbLampA.build(envUniforms(u)), haloB = pbLampB.build(envUniforms(u)); g.add(haloA, haloB);
  const shadeMats = []; fl.traverse((o) => { if (o.material?.emissive) shadeMats.push([o.material, o.material.emissiveIntensity]); });
  const lampTap = (key, halo, mats) => () => {
    sw[key] = sw[key] ? 0 : 1; sfx.switch();
    halo.visible = !!sw[key];
    for (const [m, e] of mats) m.emissiveIntensity = sw[key] ? e : 0.02;
  };
  side.userData.keep = true; side.userData.tap = lampTap('lampA', haloA, []);
  fl.userData.keep = true; fl.userData.tap = lampTap('lampB', haloB, shadeMats);
  // 壁炉：炉口前放一个看不见的“按钮”
  const fireBtn = new THREE.Mesh(new THREE.BoxGeometry(ow, oh, 0.6), new THREE.MeshBasicMaterial({ visible: false }));
  fireBtn.position.set(FX, FLOOR + oh / 2, fz + 0.4); fireBtn.userData.keep = true; fireBtn.userData.noPulse = true;
  fireBtn.userData.tap = (ctx) => {
    const on = ctx.scenes.toggleFire();
    if (on) { sfx.fireOn(); for (let i = 0; i < 3; i++) setTimeout(() => ctx.burst.emit(new THREE.Vector3(FX, FLOOR + 0.6, fz + 0.5), 60, '#ffa040', 2.2, 2.5), i * 120); }
    else sfx.fireOff();
  };
  g.add(fireBtn);
  // 窗帘：拉上 / 拉开（白天拉上，阳光也会被挡住）
  let closed = false;
  for (const [c] of curtains) c.userData.tap = () => {
    closed = !closed; sfx.curtain();
    for (const [cc, s] of curtains) {
      const x0 = cc.position.x, x1 = WX + s * (closed ? ar * 0.5 : ar + 1.0), k0 = cc.scale.x, k1 = closed ? 1.3 : 1;
      tween(0.9, (t) => { const e = ease.inOut(t); cc.position.x = x0 + (x1 - x0) * e; cc.scale.x = k0 + (k1 - k0) * e; });
    }
  };
  // 熊、猫、摇马：蹦一下、摇一摇
  for (const b of [bear1, bear2]) { b.userData.keep = true; b.userData.tap = () => hop(b, 0.35); }
  kitty.userData.tap = () => {
    if (kitty.userData.busy) return;
    kitty.userData.busy = true; sfx.purr();
    const c = kitty.children[0], s0 = c.scale.y;
    tween(1.2, (t) => { c.scale.y = s0 * (1 + 0.12 * Math.sin(t * Math.PI * 4) * (1 - t)); c.rotation.y = Math.sin(t * Math.PI * 2) * 0.15; }, () => { c.scale.y = s0; c.rotation.y = 0; kitty.userData.busy = false; });
  };
  horse.userData.tap = () => {
    const hz = horse.userData.horse;
    if (horse.userData.busy) return;
    horse.userData.busy = true; sfx.rock(2.4, 6);
    tween(2.4, (t) => { hz.rotation.z = Math.sin(t * Math.PI * 6) * 0.18 * (1 - t); }, () => { hz.rotation.z = 0; horse.userData.busy = false; });
  };
  // 小火车：点一下停 / 开，开动时鸣笛
  tr.cars.userData.noPulse = true;
  tr.cars.userData.tap = (ctx) => { const go = ctx.scenes.toggleTrain(); if (go) sfx.whistle(); else sfx.tick(); };
  // 其余每一件家具、摆件也都能点：各自合并成一组网格（保持渲染开销低），整件一起动
  for (const o of [...g.children]) {
    if (!o.isGroup || o.userData.tap) continue;
    if (makeTappable(o, FLOOR)) mergeStatic(o);
  }
  mergeStatic(g);
  g.traverse((o) => { if (o.isMesh && !o.material.transparent && !o.material.isShaderMaterial) { o.castShadow = true; o.receiveShadow = true; } });
  floor.castShadow = false; rug.castShadow = false; sky.castShadow = false;
  g.add(pb.build(envUniforms(u, { uSnowBox: { value: snowBox } })), pbFire.build(envUniforms(u, { uFade: u.uFireFade })));
  g.userData = {
    L, portraitZoom: 0.25, portraitLift: 0.4, maxZoom: 1.1, tiltMin: -0.05, rotK: 1, rotMax: 0, viewLimit: 1.15, reflect: 0.2, bloom: 0.62, bright: true, realistic: ONLINE, train: tr,
    // maxZoom/tiltMin：屋里只能稍微拉远、不能从地板下往上看
    body: [[0.22, 0.4, 0.24], 1.0],                        // 树身：深绿、更实，像一棵真树
    daylight,
    lights: { fire: [fireLight, 30], tree: [treeLight, 16], lampA: [lampA, 10], lampB: [lampB, 16], pic: [picLight, 10], hemi: [hemi, 0.22], moon: [moon, 0.5] },
  };
  return g;
}
