// 温暖小屋：明亮、满满当当的冬日客厅。奶油色墙纸、白色护墙板、浅色木地板，灯都开着，
// 书架、沙发、扶手椅、地毯、挂画墙、绿植、小火车、猫……炉火和树也会照亮周围。节日摆设在 props.js 里按主题换。
import * as THREE from 'three';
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
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 24, 1, true), new THREE.MeshStandardMaterial({ color: C('#f6ead0'), emissive: C('#ffd090'), emissiveIntensity: 0.6, side: THREE.DoubleSide, roughness: 0.9 }));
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
function bookshelf(w, h, d) {
  const g = new THREE.Group(), wood = std('#f2ece2', { roughness: 0.6 });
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
      const lamp = sphere(0.05, glow('#fff0b0', 1.5), 8); lamp.position.set(0, 0.36, 0.42); car.add(lamp);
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

export function buildRoom(u, small, portrait) {
  const L = roomLayout(portrait), g = new THREE.Group(), pb = new PB();
  const { WALL_Z, SIDE_X, CEIL, FX, FW, FH, FD, WX, WW, WH, WY } = L;
  const H = CEIL - FLOOR, DEPTH = 28;

  // ---------- 地板：浅色橡木 + 大地毯 ----------
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(SIDE_X * 2, DEPTH), std('#ffffff', { map: TEX.lightWood([SIDE_X / 3, DEPTH / 3]), roughness: 0.55, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, FLOOR, WALL_Z + DEPTH / 2); floor.userData.keep = true;
  g.add(floor);
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(portrait ? 11 : 16, portrait ? 8 : 10), std('#ffffff', { map: TEX.rug(), roughness: 1, depthWrite: false }));
  rug.rotation.x = -Math.PI / 2; rug.position.set(portrait ? -1 : -1.5, FLOOR + 0.01, 2.2); rug.userData.keep = true;
  g.add(rug);

  // ---------- 墙：上半截碎花墙纸，下半截白色护墙板 ----------
  const WAIN = 2.4;
  const shape = new THREE.Shape();
  shape.moveTo(-SIDE_X, WAIN); shape.lineTo(SIDE_X, WAIN); shape.lineTo(SIDE_X, H); shape.lineTo(-SIDE_X, H); shape.lineTo(-SIDE_X, WAIN);
  const wb = WY - WH / 2 - FLOOR, wt = WY + WH / 2 - FLOOR;
  const hole = new THREE.Path();
  hole.moveTo(WX - WW / 2, wb); hole.lineTo(WX - WW / 2, wt); hole.lineTo(WX + WW / 2, wt); hole.lineTo(WX + WW / 2, wb); hole.lineTo(WX - WW / 2, wb);
  shape.holes.push(hole);
  const wallGeo = new THREE.ShapeGeometry(shape), uv = wallGeo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) + SIDE_X) / (SIDE_X * 2), uv.getY(i) / H);
  const wall = new THREE.Mesh(wallGeo, std('#ffffff', { map: TEX.sprig([SIDE_X * 2 / 2.2, H / 2.2]), roughness: 0.92 }));
  wall.position.set(0, FLOOR, WALL_Z); g.add(wall);
  g.add(box(SIDE_X * 2, WAIN, 0.06, std('#ffffff', { map: TEX.beadboard([SIDE_X * 2 / 1.2, 1]), roughness: 0.7 }), 0, FLOOR + WAIN / 2, WALL_Z + 0.03));
  const white = std('#f8f4ec', { roughness: 0.5 });
  g.add(box(SIDE_X * 2, 0.14, 0.16, white, 0, FLOOR + WAIN, WALL_Z + 0.08));
  g.add(box(SIDE_X * 2, 0.36, 0.1, white, 0, FLOOR + 0.18, WALL_Z + 0.08));
  g.add(box(SIDE_X * 2, 0.3, 0.3, white, 0, CEIL - 0.15, WALL_Z + 0.15));
  for (const s of [-1, 1]) {
    const side = new THREE.Mesh(new THREE.PlaneGeometry(DEPTH, H - WAIN), std('#ffffff', { map: TEX.sprig([DEPTH / 2.2, (H - WAIN) / 2.2]), roughness: 0.92 }));
    side.rotation.y = -s * Math.PI / 2; side.position.set(s * SIDE_X, FLOOR + WAIN + (H - WAIN) / 2, WALL_Z + DEPTH / 2); g.add(side);
    g.add(box(0.06, WAIN, DEPTH, std('#ffffff', { map: TEX.beadboard([DEPTH / 1.2, 1]), roughness: 0.7 }), s * (SIDE_X - 0.03), FLOOR + WAIN / 2, WALL_Z + DEPTH / 2));
    g.add(box(0.16, 0.14, DEPTH, white, s * (SIDE_X - 0.08), FLOOR + WAIN, WALL_Z + DEPTH / 2));
  }
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(SIDE_X * 2, DEPTH), std('#f4ede2', { roughness: 0.9 }));
  ceil.rotation.x = Math.PI / 2; ceil.position.set(0, CEIL, WALL_Z + DEPTH / 2); g.add(ceil);
  const beam = std('#ffffff', { map: TEX.lightWood([1, 6]), roughness: 0.7 });
  for (let x = -SIDE_X + 3; x < SIDE_X; x += 5.5) g.add(box(0.5, 0.5, DEPTH, beam, x, CEIL - 0.25, WALL_Z + DEPTH / 2));

  // ---------- 窗：白色窗框、窗台座位、窗外是蓝调傍晚的雪景 ----------
  const D = 0.5;
  g.add(box(WW + 0.3, 0.15, D, white, WX, WY - WH / 2 - 0.075, WALL_Z - D / 2), box(WW + 0.3, 0.15, D, white, WX, WY + WH / 2 + 0.075, WALL_Z - D / 2));
  for (const s of [-1, 1]) g.add(box(0.15, WH, D, white, WX + s * (WW / 2 + 0.075), WY, WALL_Z - D / 2));
  g.add(box(0.08, WH, 0.1, white, WX, WY, WALL_Z - D + 0.08), box(WW, 0.08, 0.1, white, WX, WY + WH * 0.15, WALL_Z - D + 0.08));
  for (const s of [-1, 1]) g.add(box(0.2, WH + 0.5, 0.12, white, WX + s * (WW / 2 + 0.3), WY, WALL_Z + 0.06));
  g.add(box(WW + 0.8, 0.22, 0.14, white, WX, WY + WH / 2 + 0.3, WALL_Z + 0.06));
  const seatW = WW + 1.6;
  g.add(box(seatW, 2.0, 1.2, white, WX, FLOOR + 1.0, WALL_Z + 0.6));
  for (let i = 0; i < 3; i++) g.add(box(seatW / 3 - 0.2, 1.2, 0.04, std('#efe8dc', { roughness: 0.6 }), WX + (i - 1) * seatW / 3, FLOOR + 0.9, WALL_Z + 1.22));
  const cushion = roundBox(seatW - 0.1, 0.28, 1.15, 0.12, std('#ffffff', { map: TEX.plaid('#b8302a', '#f0e0c0'), roughness: 0.95 })); cushion.position.set(WX, FLOOR + 2.14, WALL_Z + 0.62); g.add(cushion);
  [['#2a5a3a', -seatW / 2 + 0.5, 0.3], ['#e8c070', -seatW / 2 + 1.1, -0.2], ['#f4ece0', seatW / 2 - 0.55, -0.3]].forEach(([c, x, rz]) => {
    const p = roundBox(0.7, 0.7, 0.24, 0.12, std(c, { roughness: 0.95 })); p.position.set(WX + x, FLOOR + 2.6, WALL_Z + 0.35); p.rotation.set(-0.2, 0, rz); g.add(p);
  });
  { // 窗台上的小熊
    const bear = new THREE.Group(), fur = std('#b8844a', { roughness: 1 });
    const b = sphere(0.26, fur, 14); b.scale.y = 1.15; b.position.y = 0.3; bear.add(b);
    const h = sphere(0.2, fur, 14); h.position.y = 0.72; bear.add(h);
    for (const s of [-1, 1]) {
      const e = sphere(0.08, fur, 8); e.position.set(s * 0.15, 0.88, 0); bear.add(e);
      const a = sphere(0.09, fur, 8); a.scale.y = 1.5; a.position.set(s * 0.26, 0.38, 0.06); bear.add(a);
      const l = sphere(0.1, fur, 8); l.position.set(s * 0.13, 0.08, 0.18); bear.add(l);
    }
    const sn = sphere(0.08, std('#e8d0a8'), 8); sn.position.set(0, 0.68, 0.17); bear.add(sn);
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.03, 6, 10), std('#c81a24')); bow.position.set(0, 0.52, 0.18); bear.add(bow);
    bear.position.set(WX + seatW / 2 - 1.3, FLOOR + 2.28, WALL_Z + 0.55); bear.rotation.y = -0.2; g.add(bear);
  }
  const night = new THREE.Mesh(new THREE.PlaneGeometry(WW * 3.2, WH * 2.6), new THREE.ShaderMaterial({
    uniforms: { uTime: u.uTime, uProg: u.uProg, uWinter: u.uWinter, uMoon: u.uMoon },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */`
      uniform float uTime, uProg, uWinter, uMoon;
      varying vec2 vUv;
      float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float nn(float x){ float i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f); return mix(hh(vec2(i, 0.0)), hh(vec2(i + 1.0, 0.0)), f); }
      void main(){
        vec2 p = vUv;
        vec3 col = mix(vec3(0.55, 0.35, 0.45), vec3(0.08, 0.14, 0.38), smoothstep(0.25, 0.85, p.y));
        col = mix(col, vec3(0.95, 0.6, 0.45), smoothstep(0.45, 0.25, p.y) * 0.5);
        vec2 sg = floor(p * vec2(140.0, 110.0));
        col += vec3(0.9) * step(0.99, hh(sg)) * smoothstep(0.6, 0.8, p.y) * 0.6;
        vec2 m = (p - vec2(0.62, 0.6)) * vec2(1.23, 1.0);
        float mr = mix(0.03, 0.065, uMoon);
        col += vec3(1.0, 0.96, 0.85) * (smoothstep(mr, mr - 0.004, length(m)) * 0.9 + exp(-length(m) * 10.0) * 0.2);
        float h1 = 0.38 + 0.05 * sin(p.x * 9.0 + 1.0) + 0.03 * nn(p.x * 20.0);
        float h2 = 0.28 + 0.04 * sin(p.x * 5.0 + 3.0) + 0.02 * nn(p.x * 31.0);
        vec3 far = mix(vec3(0.2, 0.25, 0.3), vec3(0.55, 0.6, 0.78), uWinter);
        vec3 near = mix(vec3(0.15, 0.3, 0.15), vec3(0.8, 0.85, 0.95), uWinter);
        col = mix(col, far, smoothstep(h1 + 0.003, h1 - 0.003, p.y));
        col = mix(col, near * (0.75 + 0.25 * p.y / h2), smoothstep(h2 + 0.003, h2 - 0.003, p.y));
        float tx = fract(p.x * 26.0), ti = floor(p.x * 26.0), th = 0.03 + 0.05 * hh(vec2(ti, 7.0));
        float tree = step(abs(tx - 0.5) * 2.0 * th, (h2 + th) - p.y) * step(h2 - 0.01, p.y) * step(0.45, hh(vec2(ti, 9.0)));
        col = mix(col, vec3(0.08, 0.16, 0.14), tree * 0.9);
        vec2 lg = floor(p * vec2(60.0, 80.0));
        col += vec3(1.0, 0.75, 0.35) * step(0.99, hh(lg + 11.0)) * smoothstep(h1 + 0.01, h1 - 0.04, p.y) * step(h2 + 0.01, p.y);
        gl_FragColor = vec4(col * (1.0 - uProg * 0.4), 1.0);
      }`,
  }));
  night.position.set(WX, WY + WH * 0.2, WALL_Z - 4);
  g.add(night);
  const flakeMat = picture(0.5, 0.5, 'flake', (c, w, h) => {
    c.strokeStyle = '#ffffff'; c.lineWidth = 0.04; c.lineCap = 'round'; c.translate(w / 2, h / 2);
    for (let i = 0; i < 6; i++) { c.rotate(Math.PI / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -0.22); c.moveTo(0, -0.12); c.lineTo(0.06, -0.17); c.moveTo(0, -0.12); c.lineTo(-0.06, -0.17); c.stroke(); }
  }, { roughness: 0.9 }).material;
  for (const [dx, dy, s] of [[-0.28, 0.32, 1], [0.3, 0.18, 0.7], [-0.18, -0.2, 0.8], [0.25, -0.33, 1.1], [0.05, 0.4, 0.6]]) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.5 * s, 0.5 * s), flakeMat); f.position.set(WX + dx * WW, WY + dy * WH, WALL_Z - D + 0.04); f.rotation.z = rand(); g.add(f);
  }
  for (let i = 0; i < (small ? 160 : 300); i++) pb.add(WX + (rand() - 0.5) * WW * 1.4, rand() * WH * 1.5, WALL_Z - 1.2 - rand() * 2, C('#ffffff').multiplyScalar(0.6 + rand() * 0.4), 0.05 + rand() * 0.06, 4);
  const snowBox = new THREE.Vector4(WX - WW * 0.75, WX + WW * 0.75, WY + WH * 0.8, WH * 1.5);
  const curtainMat = std('#8aa88a', { roughness: 0.85, side: THREE.DoubleSide });
  for (const s of [-1, 1]) {
    const cw = 1.4, ch = WH + 1.8, geo = new THREE.PlaneGeometry(cw, ch, 40, 12), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), t = (y + ch / 2) / ch;
      const gather = 1 - 0.5 * Math.exp(-Math.pow((t - 0.4) / 0.12, 2));
      p.setX(i, x * gather + s * (1 - gather) * cw * 0.3);
      p.setZ(i, Math.sin((x / cw) * Math.PI * 8 + s) * 0.08);
    }
    geo.computeVertexNormals();
    const c = new THREE.Mesh(geo, curtainMat); c.position.set(WX + s * (WW / 2 + 0.95), WY + 0.35, WALL_Z + 0.3); g.add(c);
  }
  const rod = cyl(0.04, 0.04, WW + 3.4, std('#c9a24a', { metalness: 0.3, roughness: 0.35 }), 8); rod.rotation.z = Math.PI / 2; rod.position.set(WX, WY + WH / 2 + 1.2, WALL_Z + 0.3); g.add(rod);

  // ---------- 壁炉：奶白色木作外框，里面是砖 ----------
  const paint = std('#f2ebe0', { roughness: 0.5 }), brick = std('#ffffff', { map: TEX.brick([1.5, 1.5]), roughness: 0.9 });
  const fz = WALL_Z + FD / 2, ow = FW * 0.52, oh = FH * 0.55;
  g.add(box((FW - ow) / 2, FH, FD, paint, FX - (FW + ow) / 4, FLOOR + FH / 2, fz));
  g.add(box((FW - ow) / 2, FH, FD, paint, FX + (FW + ow) / 4, FLOOR + FH / 2, fz));
  g.add(box(ow, FH - oh, FD, paint, FX, FLOOR + oh + (FH - oh) / 2, fz));
  for (const s of [-1, 1]) g.add(box(0.22, FH - 0.2, 0.16, paint, FX + s * (FW / 2 - 0.35), FLOOR + FH / 2, fz + FD / 2 + 0.06));
  g.add(box(ow + 0.3, 0.12, 0.1, paint, FX, FLOOR + oh + 0.06, fz + FD / 2 + 0.04));
  g.add(box(ow, oh, 0.1, brick, FX, FLOOR + oh / 2, WALL_Z + 0.06));
  for (const s of [-1, 1]) g.add(box(0.08, oh, FD, brick, FX + s * ow / 2, FLOOR + oh / 2, fz));
  g.add(box(FW + 0.8, 0.1, 1.2, std('#ffffff', { map: TEX.tile(), roughness: 0.3 }), FX, FLOOR + 0.05, fz + FD / 2 + 0.5));
  const mantel = roundBox(FW + 0.8, 0.22, FD + 0.4, 0.05, std('#ffffff', { map: TEX.lightWood([1, 1]), roughness: 0.45 }));
  mantel.position.set(FX, FLOOR + FH + 0.11, fz + 0.1); g.add(mantel);
  const logMat = std('#5a3a24', { roughness: 0.95 });
  for (const [dx, dy, ry] of [[-0.35, 0.18, 0.25], [0.35, 0.18, -0.2], [0, 0.42, 0.05]]) { const lg = cyl(0.15, 0.17, ow * 0.7, logMat, 10); lg.rotation.set(0, ry, Math.PI / 2); lg.position.set(FX + dx * 0.4, FLOOR + dy, fz); g.add(lg); }
  const pbFire = new PB();
  fire(pbFire, FX, FLOOR + 0.35, fz + 0.05, ow * 0.6, small ? 900 : 1600);
  const basket = cyl(0.45, 0.38, 0.6, std('#a07a4a', { roughness: 0.95 }), 16); basket.position.set(FX + FW / 2 + 0.75, FLOOR + 0.3, fz + 0.6); g.add(basket);
  for (let i = 0; i < 6; i++) { const lg = cyl(0.08, 0.09, 0.9, logMat, 7); lg.rotation.set(Math.PI / 2, 0, rand() * 0.6 - 0.3); lg.position.set(FX + FW / 2 + 0.75 + (i % 3 - 1) * 0.18, FLOOR + 0.62 + Math.floor(i / 3) * 0.14, fz + 0.6); g.add(lg); }
  const iron = std('#2a2a2e', { metalness: 0.6, roughness: 0.4 });
  for (let i = 0; i < 3; i++) { const t = cyl(0.025, 0.025, 1.4, iron, 6); t.position.set(FX - FW / 2 - 0.5 + i * 0.1, FLOOR + 0.75, fz + 0.5); t.rotation.z = (i - 1) * 0.08; g.add(t); }
  const mirror = new THREE.Mesh(new THREE.CircleGeometry(FW * 0.28, 40), std('#dfe6ec', { metalness: 0, roughness: 0.15 }));
  mirror.position.set(FX, FLOOR + FH + 2.0, WALL_Z + 0.08); g.add(mirror);
  const mr = new THREE.Mesh(new THREE.TorusGeometry(FW * 0.28, 0.1, 10, 48), std('#c9a24a', { metalness: 0.3, roughness: 0.35 })); mr.position.copy(mirror.position); g.add(mr);
  for (const s of [-1, 1]) { const f = frame(0.8, 1.0, s < 0 ? 2 : 4); f.position.set(FX + s * (FW * 0.28 + 1.0), FLOOR + FH + 2.1, WALL_Z + 0.08); g.add(f); }

  // ---------- 书架 ----------
  if (!portrait) {
    const left = bookshelf(3.6, 8.6, 1.0); left.position.set(-SIDE_X + 2.0, FLOOR, WALL_Z + 0.5); g.add(left);
    const right = bookshelf(3.2, 8.6, 1.0); right.position.set(SIDE_X - 1.8, FLOOR, WALL_Z + 0.5); g.add(right);
  } else {
    const left = bookshelf(2.4, 8.6, 1.0); left.position.set(-SIDE_X + 4.4, FLOOR, WALL_Z + 0.5); g.add(left);
  }

  // ---------- 挂画墙 ----------
  const gallery = portrait
    ? [[0.7, 0.9, 1, -1.8, 6.6], [0.9, 0.7, 3, -1.5, 5.4], [0.6, 0.6, 5, 1.4, 6.8]]
    : [[0.9, 1.2, 0, -2.8, 6.0], [0.7, 0.9, 3, -1.6, 7.1], [1.1, 0.8, 1, -1.6, 5.6], [0.6, 0.6, 5, -0.4, 6.4], [0.8, 1.0, 7, 0.8, 6.9], [0.9, 0.7, 9, 0.9, 5.6], [0.6, 0.8, 10, 2.2, 6.4], [0.5, 0.5, 11, 3.6, 7.3]];
  const fcols = ['#c9a24a', '#2a2a2a', '#f8f4ec', '#8a5a3a'];
  gallery.forEach(([w, h, art, x, y], i) => { const f = frame(w, h, art, fcols[i % 4]); f.position.set(x, FLOOR + y, WALL_Z + 0.06); g.add(f); });
  if (!portrait) for (const s of [-1, 1]) {
    [[1.4, 1.0, 6, 0, 6.2], [0.8, 1.0, 8, -1.4, 6.0], [0.7, 0.7, 2, 1.2, 6.4], [0.9, 0.6, 4, 0.2, 4.9]].forEach(([w, h, art, dz, y], i) => {
      const f = frame(w, h, art + (s > 0 ? 1 : 0), fcols[(i + 1) % 4]); f.position.set(s * (SIDE_X - 0.06), FLOOR + y, -1.5 + dz); f.rotation.y = -s * Math.PI / 2; g.add(f);
    });
  }
  { // 挂钟
    const clk = new THREE.Group(), hand = std('#1a1a1a');
    clk.add(new THREE.Mesh(new THREE.CircleGeometry(0.45, 32), std('#fbf6ec', { roughness: 0.6 })));
    clk.add(new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.06, 8, 32), std('#3a2a20')));
    const h1 = box(0.03, 0.28, 0.01, hand, 0.06, 0.1, 0.02); h1.rotation.z = -0.9;
    const h2 = box(0.025, 0.38, 0.01, hand, -0.05, 0.16, 0.02); h2.rotation.z = 0.5;
    clk.add(h1, h2);
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; clk.add(box(0.03, 0.08, 0.01, hand, Math.sin(a) * 0.37, Math.cos(a) * 0.37, 0.01)); }
    clk.position.set(portrait ? 1.4 : 3.6, FLOOR + (portrait ? 5.4 : 5.6), WALL_Z + 0.06); g.add(clk);
  }

  // ---------- 沙发、扶手椅、茶几、灯 ----------
  const [sx, sz, sr] = L.SOFA;
  const so = sofa('#efe4d0', [['#b8302a', -1.5, 0.15], ['#2a5a3a', -0.7, -0.1], ['', 0.6, 0.1, TEX.plaid('#b8302a', '#1f4a34')], ['#e8c070', 1.4, -0.15]]);
  so.position.set(sx, FLOOR, sz); so.rotation.y = sr; g.add(so);
  const [cx, cz, cr] = L.CHAIR;
  const ch = armchair('#a8323a'); ch.position.set(cx, FLOOR, cz); ch.rotation.y = cr; ch.scale.setScalar(1.1); g.add(ch);
  const ct = new THREE.Group(), tw = std('#ffffff', { map: TEX.lightWood([1, 1]), roughness: 0.4 });
  const top = roundBox(2.4, 0.14, 1.3, 0.06, tw); top.position.y = 0.95; ct.add(top);
  const shelf = roundBox(2.2, 0.08, 1.1, 0.03, tw); shelf.position.y = 0.3; ct.add(shelf);
  for (const [x, z] of [[-1.05, -0.5], [1.05, -0.5], [-1.05, 0.5], [1.05, 0.5]]) ct.add(box(0.1, 0.95, 0.1, tw, x, 0.47, z));
  for (let k = 0; k < 3; k++) { const b = box(0.8 - k * 0.08, 0.1, 0.6, std(['#1f4a6a', '#b8302a', '#e8dcc0'][k], { roughness: 0.7 }), -0.7, 1.07 + k * 0.1, 0.1); b.rotation.y = k * 0.12; ct.add(b); }
  for (let k = 0; k < 4; k++) ct.add(box(0.25, 0.5, 0.6, std(['#3a3a3a', '#c8703a', '#5a7a9a', '#f0e8d8'][k], { roughness: 0.7 }), -0.8 + k * 0.27, 0.6, 0));
  ct.position.set(L.TX, FLOOR, L.TZ); ct.rotation.y = portrait ? 0.4 : 0.3; g.add(ct);
  L.tableTop = new THREE.Vector3(L.TX + 0.35, FLOOR + 1.02, L.TZ);
  const side = new THREE.Group(), sm = std('#ffffff', { map: TEX.lightWood([1, 1]), roughness: 0.4 });
  const st = cyl(0.55, 0.55, 0.08, sm, 24); st.position.y = 1.3; side.add(st);
  const sp = cyl(0.06, 0.08, 1.3, sm, 8); sp.position.y = 0.65; side.add(sp);
  const sb2 = cyl(0.35, 0.4, 0.06, sm, 16); sb2.position.y = 0.03; side.add(sb2);
  const sl = tableLamp('#3a6a8a'); sl.position.y = 1.34; side.add(sl);
  const sideX = cx + (portrait ? 1.3 : 1.7), sideZ = cz - (portrait ? 1.5 : 1.6);
  side.position.set(sideX, FLOOR, sideZ); g.add(side);
  pb.add(sideX, FLOOR + 2.4, sideZ, C('#ffc070').multiplyScalar(0.25), 2.4, 5);
  const fl = floorLamp(); const flX = sx - (portrait ? 0.6 : 1.4), flZ = sz - (portrait ? 2.6 : 2.2); fl.position.set(flX, FLOOR, flZ); g.add(fl);
  pb.add(flX, FLOOR + 4.3, flZ, C('#ffc070').multiplyScalar(0.3), 3.4, 5);
  const wl = tableLamp('#c8703a'); wl.position.set(WX - seatW / 2 + 0.4, FLOOR + 2.28, WALL_Z + 0.55); wl.scale.setScalar(0.8); g.add(wl);
  pb.add(WX - seatW / 2 + 0.4, FLOOR + 3.1, WALL_Z + 0.6, C('#ffc070').multiplyScalar(0.25), 2.0, 5);
  const pend = new THREE.Group();
  const cord = cyl(0.015, 0.015, 2.2, std('#2a2a2a'), 4); cord.position.y = 1.1; pend.add(cord);
  pend.add(new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), std('#c9a24a', { metalness: 0.3, roughness: 0.4, side: THREE.DoubleSide })));
  const bulbM = sphere(0.22, glow('#fff0c8', 1.3), 12); bulbM.position.y = -0.05; pend.add(bulbM);
  pend.position.set(0, CEIL - 2.2, 4.5);
  // 竖屏时吊灯离镜头太近会把标题糊成一片白光，只留灯光不画灯
  if (!portrait) { g.add(pend); pb.add(0, CEIL - 2.3, 4.5, C('#ffd8a0').multiplyScalar(0.3), 4, 5); }

  // ---------- 绿植、猫、毛线篮、脚凳、一摞书 ----------
  const fig = plant(0, 1.2); fig.position.set(portrait ? 6.5 : WX + WW / 2 + 2.6, FLOOR, WALL_Z + 1.6); g.add(fig);
  const kitty = cat(); kitty.position.set(FX + 1.4, FLOOR + 0.02, fz + FD / 2 + 2.0); kitty.rotation.y = 0.6; kitty.scale.setScalar(1.3); g.add(kitty);
  const yarn = new THREE.Group(); const yb = cyl(0.4, 0.32, 0.45, std('#c8a070', { roughness: 0.95 }), 16); yb.position.y = 0.22; yarn.add(yb);
  [['#c8302a', 0.1, 0.1], ['#e8dcc8', -0.12, 0.05], ['#3a6a8a', 0.02, -0.14]].forEach(([c, x, z]) => { const b = sphere(0.18, std(c, { roughness: 1 }), 12); b.position.set(x, 0.5, z); yarn.add(b); });
  yarn.position.set(sx + (portrait ? 1.6 : 2.2), FLOOR, sz + (portrait ? 1.4 : 1.6)); g.add(yarn);
  const pouf = roundBox(1.0, 0.6, 1.0, 0.25, std('#ffffff', { map: TEX.knit('#d8c8a8'), roughness: 1 })); pouf.position.set(cx - 1.6, FLOOR + 0.3, cz + 1.4); g.add(pouf);
  for (let k = 0; k < 4; k++) { const b = box(0.7 - k * 0.05, 0.12, 0.5, std(['#2a5a3a', '#e8c070', '#b8302a', '#1f4a6a'][k], { roughness: 0.7 }), cx + 1.2, FLOOR + 0.06 + k * 0.12, cz + 1.8); b.rotation.y = k * 0.2; g.add(b); }

  const tr = train(4.7); g.add(tr.group);

  // ---------- 天花板上的暖色灯串 ----------
  const warm = ['#ffd890', '#fff0c8', '#ffc870'];
  for (let k = 0; k < 4; k++) {
    const x1 = -SIDE_X + 1 + k * 7, z1 = WALL_Z + 0.5, x2 = x1 + 4, z2 = 10, n = 30;
    for (let i = 0; i <= n; i++) {
      const t = i / n, y = CEIL - 0.4 - Math.sin(t * Math.PI) * 1.2;
      bulb(pb, x1 + (x2 - x1) * t, y, z1 + (z2 - z1) * t, warm[i % 3], 0.16, 0.7);
    }
  }
  for (let i = 0; i < (small ? 100 : 200); i++) pb.add((rand() - 0.5) * 22, FLOOR + rand() * 9, WALL_Z + 1 + rand() * 12, C('#ffe0b0').multiplyScalar(0.25), 0.035, 1);

  // ---------- 灯光：明亮温暖 ----------
  const fireLight = new THREE.PointLight(C('#ff9a4a'), 18, 30, 1.6); fireLight.position.set(FX, FLOOR + 1.0, fz + 1.2);
  const treeLight = new THREE.PointLight(C('#ffe2b8'), 12, 24, 1.6); treeLight.position.set(0, FLOOR + 3, 2);
  const pendLight = new THREE.PointLight(C('#ffe6c0'), 34, 40, 1.4); pendLight.position.set(0, portrait ? CEIL - 5 : CEIL - 2.6, 4.5);
  const lampA = new THREE.PointLight(C('#ffcf90'), 9, 14, 1.6); lampA.position.set(sideX, FLOOR + 2.4, sideZ);
  const lampB = new THREE.PointLight(C('#ffcf90'), 11, 16, 1.6); lampB.position.set(flX, FLOOR + 4.2, flZ);
  const hemi = new THREE.HemisphereLight(C('#fff0dc'), C('#b89070'), 0.7);
  const win = new THREE.DirectionalLight(C('#a8c0ff'), 0.25); win.position.set(WX, WY + 4, WALL_Z - 10); win.target.position.set(WX - 4, FLOOR, 4);
  g.add(fireLight, treeLight, pendLight, lampA, lampB, hemi, win, win.target);

  mergeStatic(g);
  g.add(pb.build(envUniforms(u, { uSnowBox: { value: snowBox } })), pbFire.build(envUniforms(u, { uFade: u.uFireFade })));
  g.userData = {
    L, rotK: 0.3, rotMax: 0.3, reflect: 0.16, bloom: 0.82, bright: true, train: tr,
    lights: { fire: [fireLight, 18], tree: [treeLight, 12], pend: [pendLight, portrait ? 10 : 34], lampA: [lampA, 9], lampB: [lampB, 11], hemi: [hemi, 0.7], win: [win, 0.25] },
  };
  return g;
}
