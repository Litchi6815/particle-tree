// 圣诞：雪山里的客厅。
// 正墙左边是嵌在墙里的壁炉，上方挂着照片；右边是带窗边卧榻的大拱窗，窗外是雪山、松林和亮着灯的小村子；
// 两侧靠墙是书柜和钢琴。墙是方正的，左右转动时画面不会变形。
import * as THREE from 'three';
import { FLOOR, C, PB, envUniforms, TEX, std, glow, box, roundBox, cyl, sphere, canvasTex, mergeStatic, picture } from './scenekit.js';
import { photoTex, asset, woods as makeWoods, ONLINE } from './models.js';
import { tween, ease, sfx, hop, makeTappable } from './interact.js';
import { atmosphere, terrain, forest, pineGeo, ridged, fbm, noise, sstep, lerp, level, mixC, seeded, drift, glows, flames, aurora, moonDisc, vcMat, mergeGeos } from './world.js';
import { bookshelf, lampShade, floorLamp, train, bookStack, floorLantern, blob, edge } from './furniture.js';
import { wallFrame } from './memo.js';
import { gift, garland, catenary, stringLights, carousel, mug, steam } from './props.js';

// 贴图坐标按真实尺寸来：木板、石头在大小不同的墙上比例一致
export function worldUV(mesh, k, rot = 0) {
  const g = mesh.geometry, p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = Math.abs(n.getX(i)), y = Math.abs(n.getY(i)), z = Math.abs(n.getZ(i));
    let a, b; if (z >= x && z >= y) { a = p.getX(i); b = p.getY(i); } else if (x >= y) { a = p.getZ(i); b = p.getY(i); } else { a = p.getX(i); b = p.getZ(i); }
    if (rot) [a, b] = [b, a]; uv.setXY(i, a * k, b * k);
  }
  return mesh;
}
export function woodMat(tint, { bump = 0.8, rough = 0.72 } = {}) {
  const m = photoTex('planks.jpg'); if (!m) return std(tint, { roughness: rough });
  return new THREE.MeshStandardMaterial({ color: C(tint), map: m, normalMap: photoTex('planks_n.jpg', [1, 1], { srgb: false }), normalScale: new THREE.Vector2(bump, bump), roughness: rough });
}
export function stoneMat(tint = '#ffffff') {
  const m = photoTex('stone.jpg'); if (!m) return std('#8a8078', { roughness: 0.95 });
  return new THREE.MeshStandardMaterial({ color: C(tint), map: m, normalMap: photoTex('stone_n.jpg', [1, 1], { srgb: false }), normalScale: new THREE.Vector2(1.3, 1.3), roughness: 0.95 });
}

// ---------- 窗外：雪山、湖、松林、小村子。冬天的户外场景也用这一套 ----------
export function snowValley(g, u, small, { base = FLOOR - 1.2, near = 13, arc = 1.5, homes = null } = {}) {
  const lake = (x, z) => sstep(1.0, 0.55, Math.hypot((x + 5) / 17, (z + 40) / 11));
  const rise = (x, z) => {
    const r = Math.hypot(x, z), a = Math.atan2(x, -z), mt = sstep(50, 104, r), pk = ridged(x * 0.016 + 4.3, z * 0.016 + 2, 4) + (fbm(x * 0.13, z * 0.13, 3) - 0.5) * 0.12;
    let y = base + (fbm(x * 0.07, z * 0.07, 4) - 0.5) * 4.5 * sstep(near, near + 9, r) - sstep(near, 34, r) * 2.4;
    y = lerp(y, base - 3.6, lake(x, z));
    return y + mt * (Math.pow(Math.max(0, pk), 1.5) * 44 * (0.8 + 0.4 * Math.cos((a - 0.32) * 2.2)) + 3) + sstep(30, 60, r) * fbm(x * 0.04 + 7, z * 0.04, 4) * 7 * (1 - mt * 0.6);
  }, flat = level(rise, homes || []), H = (a, r, x, z) => flat(x, z);
  const land = terrain({ r0: near - 3, r1: 122, a0: -arc, a1: arc, na: small ? 150 : 230, nr: small ? 54 : 80, pow: 1.25, h: H, col: (y, s, a, r, n) => {
    const x = Math.sin(a) * r, z = -Math.cos(a) * r; if (lake(x, z) > 0.6) return mixC('#8fb0cf', '#b9d2e6', n);
    const rock = sstep(0.36, 0.56, s + (n - 0.5) * 0.3) * sstep(44, 70, r); return mixC(mixC('#dfeaf6', '#f6fafe', n), mixC('#46505f', '#6b7482', n), rock);
  } });
  land.renderOrder = -10; g.add(land);
  // 松林：近处几棵大的，往远处越来越密
  const r = seeded(21), pines = [], big = [];
  for (let i = 0; pines.length < (small ? 260 : 460) && i < 4000; i++) {
    const a = (r() * 2 - 1) * arc * 0.95, d = lerp(near + 7, 78, Math.pow(r(), 0.8)), x = Math.sin(a) * d, z = -Math.cos(a) * d;
    if (lake(x, z) > 0.02 || noise(x * 0.09 + 3, z * 0.09) < 0.46 || Math.abs(a - 0.14) < 0.035 || homes?.some(([hx, hz, hr]) => Math.hypot(x - hx, z - hz) < hr + 1.6)) continue;
    pines.push([x, H(a, d, x, z) - 0.15, z, lerp(3.2, 5.6, r()), lerp(0.85, 1.15, r())]);
  }
  for (const [x, z, h] of [[-8.6, -15.5, 8.6], [-5.6, -19.5, 7.2], [8.4, -16.5, 9.4], [6.2, -21, 7.0], [11.5, -21, 8.2], [-12.5, -20, 9.2], [15.5, -17.5, 9.6], [-17, -17, 8.8], [19, -13, 8.6], [-20, -12.5, 9]]) { const d = Math.hypot(x, z); big.push([x, H(Math.atan2(x, -z), d, x, z) - 0.2, z, h, 1.05]); }
  const woods = [forest([pineGeo(1, 1), pineGeo(2, 0.9), pineGeo(3, 1.05)], pines), makeWoods(['snowfir'], big)]; for (const w of woods) { w.traverse((o) => { o.renderOrder = -9; }); g.add(w); }
  if (homes) return land;   // 冬天的山谷由 places.js 放 Blender 做的木屋
  // 窗外远处的小村子
  const lights = [], houses = [], snow = '#f1f6fc';
  for (let i = 0; i < 13; i++) {
    const x = lerp(-3, 17, r()) + (i % 3), z = -lerp(27, 47, r()), d = Math.hypot(x, z); if (lake(x, z) > 0.02) continue;
    const y = H(Math.atan2(x, -z), d, x, z), w = lerp(1.7, 2.5, r()), h = lerp(1.1, 1.5, r()), t = w * 0.85, ry = (r() - 0.5) * 1.1, m = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z), roof = new THREE.CylinderGeometry(0.01, w * 0.78, t * 0.75, 4, 1).rotateY(Math.PI / 4).scale(1, 1, 0.9).translate(0, h + t * 0.36, 0);
    houses.push([new THREE.BoxGeometry(w, h + 0.6, t).translate(0, h / 2 - 0.3, 0), ['#6b4430', '#7d5238', '#59392c'][i % 3], m], [roof, snow, m], [new THREE.BoxGeometry(0.24, 0.9, 0.24).translate(w * 0.24, h + t * 0.55, 0), '#5b5048', m]);
    for (const sx of [-0.26, 0.26]) { const p = new THREE.Vector3(w * sx, h * 0.52, t / 2 + 0.02).applyMatrix4(m); lights.push([p.x, p.y, p.z, ry]); }
  }
  const hs = new THREE.Mesh(mergeGeos(houses), vcMat()); hs.userData.keep = true; hs.renderOrder = -9; g.add(hs);
  const pane = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.42, 0.52), new THREE.MeshBasicMaterial({ color: C('#ffb458').multiplyScalar(1.25) }), lights.length), mm = new THREE.Matrix4();
  lights.forEach(([x, y, z, ry], i) => pane.setMatrixAt(i, mm.makeRotationY(ry).setPosition(x, y, z))); pane.userData.keep = true; pane.frustumCulled = false; pane.renderOrder = -8; g.add(pane);
  g.add(glows(u, lights.map(([x, y, z]) => [x, y, z + 0.1, '#ff9a3c', 3.4]), { k: 0.55, day: 0.1 }));
  return land;
}

const sheenMat = () => new THREE.MeshBasicMaterial({ map: canvasTex('sheen', [256, 256], (c, W) => { for (const [x, w, k] of [[70, 34, 0.17], [116, 12, 0.13], [205, 22, 0.1]]) { const q = c.createLinearGradient(x - w, 0, x + w, 0); q.addColorStop(0, 'rgba(210,228,255,0)'); q.addColorStop(0.35, `rgba(210,228,255,${k})`); q.addColorStop(0.65, `rgba(210,228,255,${k})`); q.addColorStop(1, 'rgba(210,228,255,0)'); c.save(); c.transform(1, 0, -0.55, 1, W * 0.3, 0); c.fillStyle = q; c.fillRect(-W, 0, W * 3, W); c.restore(); } }), transparent: true, depthWrite: false, fog: false });
// ---------- 客厅 ----------
export function buildChalet(u, small, portrait) {
  const g = new THREE.Group(), pb = new PB();
  // 方正的客厅：正墙左边壁炉，右边拱窗，两侧靠墙是书柜和钢琴。墙宽、不用斜顶，左右转动时画面不变形
  const WZ = -8, SX = portrait ? 12.6 : 14.4, H = portrait ? 12.4 : 11.2, DEPTH = 40, MX = portrait ? -3.35 : -4.7, WX = portrait ? 3.35 : 4.7, BX = portrait ? -9.25 : -11.0, PX = portrait ? 8.9 : 10.7;
  const wall = std('#2f4d40', { roughness: 0.82 }), trim = std('#37594a', { roughness: 0.6 }), cream = std('#e6dcc8', { roughness: 0.75 }), dark = woodMat('#94705a', { bump: 0.6, rough: 0.6 }), stone = stoneMat('#e8dccb');

  // 地板 + 地毯
  const rep = [SX * 2 / 7, DEPTH / 3.5], fm = photoTex('floor.jpg', rep);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(SX * 2, DEPTH), fm ? new THREE.MeshStandardMaterial({ color: C('#c89a74'), map: fm, bumpMap: photoTex('floor_bump.jpg', rep, { srgb: false }), bumpScale: 1.2, roughness: 0.62, depthWrite: false }) : std('#8a5a38', { roughness: 0.6, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, FLOOR, WZ + DEPTH / 2); floor.userData.keep = true; floor.renderOrder = -4; g.add(floor);
  const rugT = photoTex('rug.jpg') || TEX.rug(), RW = portrait ? 10.4 : 14.4, rug = roundBox(RW, 0.05, RW * 0.72, 0.02, new THREE.MeshStandardMaterial({ map: rugT, roughness: 1, normalMap: photoTex('boucle_n.jpg', [1, 1], { srgb: false }), normalScale: new THREE.Vector2(0.25, 0.25) }));
  { const p = rug.geometry.attributes.position, uv = rug.geometry.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / RW + 0.5, 0.5 - p.getZ(i) / (RW * 0.72)); }
  rug.position.set(0, FLOOR + 0.02, 0.9); rug.userData.keep = true; g.add(rug);

  // 正墙：给拱窗和炉膛留洞；护墙板、腰线、画框线、顶角线一层层
  const AW = 2.02, AS = 1.42, AP = 5.0, sh = new THREE.Shape([[-SX, 0], [SX, 0], [SX, H], [-SX, H]].map((p) => new THREE.Vector2(...p))), arch = new THREE.Path(); arch.moveTo(WX - AW, AS); arch.lineTo(WX + AW, AS); arch.lineTo(WX + AW, AP); arch.absarc(WX, AP, AW, 0, Math.PI, false); arch.lineTo(WX - AW, AS); sh.holes.push(arch, new THREE.Path([[MX - 1.4, 0.02], [MX - 1.4, 2.5], [MX + 1.4, 2.5], [MX + 1.4, 0.02]].map((p) => new THREE.Vector2(...p))));
  const back = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.3, bevelEnabled: false, curveSegments: 28 }), wall); back.position.set(0, FLOOR, WZ - 0.3); g.add(back);
  // 一面墙的线脚：parent 里 x 横着走，z 朝屋里
  const panel = (q, x0, x1, y0, y1, t = 0.085) => { const w = x1 - x0, hh = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; for (const [a, b, x, y] of [[w, t, cx, y0], [w, t, cx, y1], [t, hh, x0, cy], [t, hh, x1, cy]]) { const m = box(a, b, 0.08, trim, x, y, 0.04); q.add(m); } };
  const dress = (q, x0, x1, cols, skip = []) => { const w = x1 - x0, cx = (x0 + x1) / 2, runs = []; let a = x0; for (const [p0, p1] of skip) { runs.push([a, p0]); a = p1; } runs.push([a, x1]);
    q.add(box(w, 0.34, 0.24, cream, cx, H - 0.17, 0.12), box(w, 0.16, 0.42, cream, cx, H - 0.08, 0.2), box(w, 0.1, 0.12, cream, cx, H - 0.46, 0.06)); for (const [p, r] of runs) { const ww = r - p, c = (p + r) / 2; q.add(box(ww, 0.46, 0.1, trim, c, 0.23, 0.05), box(ww, 0.07, 0.14, trim, c, 0.48, 0.07), box(ww, 0.12, 0.16, trim, c, 2.95, 0.08), box(ww, 0.05, 0.2, trim, c, 3.02, 0.1)); }
    for (const [p, r, up = 3.4] of cols) { if (up < 3.5) panel(q, p + 0.22, r - 0.22, 0.78, 2.66); panel(q, p + 0.22, r - 0.22, up, H - 0.95); } };
  { const q = new THREE.Group(); q.position.set(0, FLOOR, WZ); g.add(q); const mL = MX - 2.75, mR = MX + 2.75, wL = WX - 2.7, wR = WX + 2.7, mid = (-SX + mL) / 2, midR = (wR + SX) / 2; dress(q, -SX, SX, [[-SX, mid], [mid, mL], [mL, mR, 4.7], ...(wL - mR > 1.0 ? [[mR, wL]] : []), [wR, midR], [midR, SX]], [[mL + 0.15, mR - 0.15], [WX - 2.2, WX + 2.2]]); }
  for (const s of [-1, 1]) {
    const kw = new THREE.Mesh(new THREE.PlaneGeometry(DEPTH, H), wall); kw.rotation.y = -s * Math.PI / 2; kw.position.set(s * SX, FLOOR + H / 2, WZ + DEPTH / 2); g.add(kw);
    const q = new THREE.Group(); q.rotation.y = -s * Math.PI / 2; q.position.set(s * SX, FLOOR, WZ + DEPTH / 2); g.add(q); const n = 10; dress(q, -DEPTH / 2, DEPTH / 2, Array.from({ length: n }, (_, i) => [-DEPTH / 2 + i * DEPTH / n, -DEPTH / 2 + (i + 1) * DEPTH / n]));
  }
  // 天花：米白的方格藻井
  { const c = new THREE.Mesh(new THREE.PlaneGeometry(SX * 2, DEPTH), std('#d8cdb8', { roughness: 0.95 })); c.rotation.x = Math.PI / 2; c.position.set(0, FLOOR + H, WZ + DEPTH / 2); c.userData.noShadow = true; g.add(c); const q = new THREE.Group(); g.add(q); for (let z = WZ + 3.6; z < WZ + 24; z += 3.6) { const b = box(SX * 2, 0.36, 0.42, cream, 0, FLOOR + H - 0.18, z); b.userData.noShadow = true; q.add(b); } for (let i = -3; i <= 3; i++) { const b = box(0.42, 0.32, 24, cream, i * SX / 3.5, FLOOR + H - 0.16, WZ + 12); b.userData.noShadow = true; q.add(b); } }
  // 拱窗、窗边卧榻、丝绒窗帘
  g.add(asset('parlor', 'archwin', { pos: [WX, FLOOR, WZ], tap: false, shadow: false }), asset('parlor', 'windowseat', { pos: [WX, FLOOR, WZ + 0.02], shadow: false, tint: { cloth: '#8e2430' } }));
  { const gs = new THREE.Shape(); gs.moveTo(-1.9, 1.5); gs.lineTo(1.9, 1.5); gs.lineTo(1.9, 5); gs.absarc(0, 5, 1.9, 0, Math.PI, false); const q = new THREE.Mesh(new THREE.ShapeGeometry(gs, 24), sheenMat()), uv = q.geometry.attributes.uv, ps = q.geometry.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (ps.getX(i) + 1.9) / 3.8, (ps.getY(i) - 1.5) / 5.4); q.position.set(WX, FLOOR, WZ - 0.2); q.userData.keep = true; q.userData.noShadow = true; g.add(q); }
  const drapes = new THREE.Group(); g.add(drapes); { const brass = std('#c39a4a', { metalness: 0.6, roughness: 0.32 }), rod = cyl(0.06, 0.06, 6.0, brass, 14); rod.rotation.z = Math.PI / 2; rod.position.set(WX, FLOOR + 7.95, WZ + 0.5); drapes.add(rod); for (const s of [-1, 1]) { const b = sphere(0.14, brass, 16); b.position.set(WX + s * 3.05, FLOOR + 7.95, WZ + 0.5); const br = box(0.08, 0.08, 0.5, brass, WX + s * 2.75, FLOOR + 7.95, WZ + 0.25); drapes.add(b, br); const c = asset('parlor', 'curtain', { tap: false, shadow: false, tint: { velvet: '#8c1c28' } }); c.position.set(WX + s * -2.78, FLOOR + 0.06, WZ + 0.5); if (s < 0) c.scale.x = -1; drapes.add(c); } }
  for (const [x, t, r] of [[-1.2, '#c08a34', 0.12], [-0.5, '#2f5a4b', -0.1], [1.42, '#efe4cf', -0.14]]) { const p = asset('home', 'pillow', { pos: [WX + x, FLOOR + 1.55, WZ + 0.42], shadow: false, scale: 0.86, tint: { cloth: t } }); p.rotation.set(-0.25, 0, r); g.add(p); }

  // 窗外
  const out = new THREE.Group(); out.userData.keep = true; out.userData.noTap = true; g.add(out);
  snowValley(out, u, small);
  const atm = atmosphere(out, u, { night: { top: '#040a1c', mid: '#0b1c42', hor: '#27497a', hemiI: 0.36, hemi: '#7c88b4', gnd: '#5a3d2a', sunI: 1.05, dir: [0.42, 0.5, -0.9] }, day: { hemiI: 0.85, gnd: '#8a6a4c', sunI: 2.3, dir: [0.5, 0.62, -0.75] }, dusk: { hemiI: 0.45, gnd: '#5a3a2c', sunI: 2.2, dir: [0.55, 0.24, -0.85] } }, { fog: 0.0075, stars: small ? 420 : 800, shadow: 17, small });
  out.add(aurora(u, { r: 135, y: portrait ? 30 : 26, h: 52, a0: -0.95, a1: 0.95, k: 0.62 }));
  const moon = moonDisc(u, { a: portrait ? 0.12 : 0.27, r: 150, y: portrait ? 58 : 47, size: 4.6, halo: 4, k: 0.95 }); out.add(moon);
  out.add(drift(u, small ? 340 : 700, { center: [0, FLOOR + 6, WZ - 9.4], box: [34, 20, 17], size: [0.05, 0.15], fall: 0.7, wind: 0.25, k: 0.85 }));

  // ---------- 左：嵌在墙里的壁炉 ----------
  const HX = MX, HZ = WZ, HR = 0, FW = 5.2, FH = 4.05, FD = 0, ow = 1.12, oh = 1.3, SZ = 0.95;     // SZ：炉台前沿离墙多远
  const h = new THREE.Group(); h.position.set(HX, FLOOR, HZ); g.add(h); h.userData.noTap = true;
  const ember = new THREE.MeshStandardMaterial({ color: C('#3a1a0c'), emissive: C('#ff5a14'), emissiveIntensity: 1.1, roughness: 1 });
  if (ONLINE) h.add(asset('parlor', 'mantel', { tap: false, shadow: false }));
  else { h.add(box(FW, 0.3, 1, cream, 0, FH - 0.15, 0.5), box(1.2, FH - 0.3, 0.7, cream, -1.9, (FH - 0.3) / 2, 0.35), box(1.2, FH - 0.3, 0.7, cream, 1.9, (FH - 0.3) / 2, 0.35), box(2.6, 1.3, 0.7, cream, 0, 3.1, 0.35), box(2.8, 2.6, 0.1, std('#2a201b', { roughness: 1 }), 0, 1.3, -0.95)); }
  for (let i = 0; i < 18; i++) { const c = new THREE.Mesh(new THREE.DodecahedronGeometry(0.07 + (i % 3) * 0.02), ember); c.position.set((i / 17 - 0.5) * 1.5, 0.24, -0.55 + (i % 4) * 0.12); h.add(c); }
  const fl = flames(u, ow * 1.75, oh * 1.35, u.uFireFade); fl.position.set(0, 0.55, -0.35); h.add(fl);
  const spark = new PB(); for (let i = 0; i < 14; i++) spark.add((Math.random() - 0.5) * ow, 0.7, -0.2, C('#ffae50'), 0.05, 9); const sp = spark.build(envUniforms(u, { uFade: u.uFireFade })); h.add(sp);

  // ---------- 左墙书柜，右墙钢琴 ----------
  const lp = new THREE.Group();
  const bs = ONLINE ? asset('home', 'bookcase', { shadow: false }) : bookshelf(5.6, 4.6, 0.9, '#5a3a28'); bs.position.set(BX, FLOOR, WZ + 0.72); g.add(bs);
  // 立式钢琴
  const pno = new THREE.Group(), lac = std('#2b1712', { roughness: 0.22, metalness: 0.05 }), PW = 3.4;
  { const add = (w, hh, d, x, y, z, m = lac, r = 0.05) => { const b = roundBox(w, hh, d, r, m); b.position.set(x, y, z); pno.add(b); return b; };
    add(PW, 2.6, 0.62, 0, 1.3, -0.35); add(PW + 0.12, 0.1, 0.78, 0, 2.63, -0.32); add(PW, 0.22, 0.85, 0, 1.38, 0.32); add(PW, 0.5, 0.1, 0, 1.75, -0.02); for (const s of [-1, 1]) { add(0.2, 1.3, 0.24, s * (PW / 2 - 0.12), 0.65, 0.6); add(0.2, 0.3, 0.85, s * (PW / 2 - 0.1), 1.58, 0.32); }
    const keys = picture(PW - 0.42, 0.5, 'piano', (c, w, hh) => { c.fillStyle = '#f6f0e2'; c.fillRect(0, 0, w, hh); const n = 28; for (let i = 1; i < n; i++) { c.fillStyle = 'rgba(60,45,35,.55)'; c.fillRect(i * w / n - 0.004, 0, 0.008, hh); if (![2, 6].includes((i - 1) % 7)) { c.fillStyle = '#171214'; c.fillRect(i * w / n - w / n * 0.3, 0, w / n * 0.6, hh * 0.6); } } }, { transparent: false, roughness: 0.25 });
    keys.rotation.x = -Math.PI / 2; keys.position.set(0, 1.505, 0.42); pno.add(keys); pno.add(box(PW - 0.4, 0.03, 0.03, std('#a02530'), 0, 1.51, 0.17));
    const sheet = picture(0.95, 0.66, 'sheet', (c, w, hh) => { c.fillStyle = '#fbf4e2'; c.fillRect(0, 0, w, hh); c.fillStyle = '#3a2d26'; c.fillRect(w / 2 - 0.004, 0, 0.008, hh); for (let k = 0; k < 2; k++) for (let j = 0; j < 4; j++) { for (let i = 0; i < 5; i++) c.fillRect(0.05 + k * w / 2, 0.08 + j * 0.145 + i * 0.016, w / 2 - 0.1, 0.0035); for (let i = 0; i < 7; i++) { const x = 0.08 + k * w / 2 + i * 0.052, y = 0.085 + j * 0.145 + ((i * 7 + j * 3) % 5) * 0.012; c.beginPath(); c.ellipse(x, y + 0.02, 0.011, 0.008, 0, 0, 7); c.fill(); c.fillRect(x + 0.008, y - 0.03, 0.0035, 0.05); } } }, { transparent: false, side: THREE.DoubleSide });
    if (ONLINE) { pno.clear(); pno.add(asset('home', 'piano', { tap: false, shadow: false, scale: PW / 3.4 })); for (const s of [-1, 1]) pno.add(sphere(0.03, glow('#ffd890', 1.5), 8).translateX(s * 1.16 * PW / 3.4).translateY(2.42 * PW / 3.4).translateZ(0.16)); }
    sheet.position.set(0, 1.98, 0.09); sheet.rotation.x = -0.16; pno.add(sheet);
    if (!ONLINE) { const stool = cyl(0.5, 0.5, 0.18, std('#7c1f2a', { roughness: 0.8 }), 28); stool.position.set(0.1, 0.98, 1.55); pno.add(stool); for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.78, l = cyl(0.045, 0.04, 0.95, lac, 8); l.position.set(0.1 + Math.cos(a) * 0.34, 0.46, 1.55 + Math.sin(a) * 0.34); l.rotation.set(Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12); pno.add(l); } } }
  pno.position.set(PX, FLOOR, WZ + 0.95); g.add(pno);
  { const b = sphere(0.24, std('#3f6a5c', { roughness: 0.3 }), 18); b.position.y = 0.24; lp.add(b); const s = lampShade(0.26, 0.42, 0.44); s.position.y = 0.72; lp.add(s); } lp.position.set(PX + 1.15, FLOOR + 2.68, WZ + 0.62); g.add(lp);
  let playing = false; pno.userData.keep = true; pno.userData.tap = (ctx) => { if (playing) return; const len = sfx.piano?.() || 0; if (!len) return; playing = true; const p = new THREE.Vector3(0, 2.7, 0.2); pno.localToWorld(p); const n = Math.floor(len / 0.6); for (let i = 0; i < n; i++) setTimeout(() => ctx.burst.emit(p, 7, i % 2 ? '#ffe0a0' : '#ffc0a8', 0.9, 1.5), i * 600); setTimeout(() => { playing = false; }, len * 1000); };

  // ---------- 家具 ----------
  const CH = portrait ? [-6.1, -2.0, 1.2] : [-8.4, -1.2, 1.15], SO = portrait ? [6.0, 1.4, -1.2] : [8.9, 1.4, -1.15], TB = portrait ? [-5.15, 2.0] : [-7.0, 2.6];
  g.add(asset('home', 'armchair', { pos: [CH[0], FLOOR, CH[1]], rotY: CH[2], tint: { cloth: '#7e1f2b' }, scale: portrait ? 0.92 : 1 }));
  g.add(asset('home', 'sofa', { pos: [SO[0], FLOOR, SO[1]], rotY: SO[2], tint: { cloth: '#cdb998' }, scale: portrait ? 0.8 : 0.95 }));
  { const s = new THREE.Group(); s.position.set(SO[0], FLOOR, SO[1]); s.rotation.y = SO[2]; s.scale.setScalar(portrait ? 0.8 : 0.95); g.add(s); s.userData.keep = true; s.userData.noTap = true;
    for (const [x, tint, rz, sc] of [[-1.75, '#2f5a4b', 0.12, 1.15], [-1.05, '#a33038', -0.16, 1.0], [1.8, '#c08a34', -0.1, 1.1]]) { const p = asset('home', 'pillow', { pos: [x, 2.0, 0.12], scale: sc, tint: { cloth: tint } }); p.rotation.set(-0.3, 0, rz); s.add(p); }
    const thr = new THREE.PlaneGeometry(1.5, 1, 18, 40), pp = thr.attributes.position, path = [[1.52, 0.5], [1.5, 0.15], [1.46, -0.4], [1.15, -1.32], [1.3, -1.36], [2.0, -1.0], [2.8, -0.42], [2.9, -0.5]];   // 搭毯：从坐垫前沿搭到靠背
    const cv = new THREE.CatmullRomCurve3([[0, 0.62, 1.42], [0, 1.2, 1.38], [0, 1.53, 1.05], [0, 1.52, 0.2], [0, 1.72, -0.12], [0, 2.4, -0.36], [0, 2.86, -0.62], [0, 2.55, -1.3]].map((q) => new THREE.Vector3(...q)));
    for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), q = cv.getPointAt(0.5 - pp.getY(i)); const rp = Math.sin(x * 9 + pp.getY(i) * 5) * 0.025; pp.setXYZ(i, 0.95 + x + Math.sin(pp.getY(i) * 7) * 0.05, q.y + 0.05 + rp, q.z + 0.03 + rp); } thr.computeVertexNormals();
    const tm = new THREE.Mesh(thr, new THREE.MeshStandardMaterial({ map: TEX.knit('#efe6d6'), roughness: 1, side: THREE.DoubleSide })); tm.userData.keep = true; s.add(tm);
    s.add(asset('home', 'teddy', { pos: [0.1, 1.42, 0.25], scale: 0.95, rotY: 0.1, tap: null })); }
  g.add(asset('home', 'pouf', { pos: portrait ? [-7.6, FLOOR, 2.6] : [-9.8, FLOOR, 3.4], scale: 0.82, tint: { cloth: '#c39a4e' } }));
  // 茶几
  const bal = std('#a87850', { roughness: 0.6 }), tb = new THREE.Group(); { const top = cyl(1.15, 1.15, 0.14, dark, 40); worldUV(top, 0.5); top.position.y = 1.0; tb.add(top); const r2 = cyl(0.8, 0.8, 0.08, dark, 32); r2.position.y = 0.34; tb.add(r2); for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5, l = cyl(0.075, 0.05, 1.0, bal, 10); l.position.set(Math.cos(a) * 0.82, 0.5, Math.sin(a) * 0.82); l.rotation.set(-Math.sin(a) * 0.14, 0, Math.cos(a) * 0.14); tb.add(l); } } tb.position.set(TB[0], FLOOR, TB[1]); g.add(tb);
  const T = new THREE.Vector3(TB[0], FLOOR + 1.07, TB[1]);
  // 落地灯在扶手椅后面
  const FLP = portrait ? [-6.9, -4.9] : [-8.6, -4.4], lampF = floorLamp(); lampF.position.set(FLP[0], FLOOR, FLP[1]); g.add(lampF);
  // 猫窝在炉火边
  const CT = portrait ? [-3.6, -4.35] : [-4.65, -4.1], kitty = new THREE.Group(); kitty.position.set(CT[0], FLOOR, CT[1]); kitty.rotation.y = 0.5; kitty.scale.setScalar(portrait ? 0.86 : 1); g.add(kitty);
  kitty.add(asset('home', 'catbed', { tint: { cloth: '#6f8272', trim: '#a89c88' }, scale: 1.02 })); const cat = asset('home', 'cat', { pos: [0, 0.16, 0], rotY: -0.75, scale: 0.86 }); kitty.add(cat);
  kitty.userData.keep = true; kitty.userData.tap = () => { if (kitty.userData.busy) return; kitty.userData.busy = true; sfx.purr(); tween(1.8, (k) => { cat.scale.y = 0.86 * (1 + 0.07 * Math.sin(k * 19) * (1 - k)); cat.rotation.y = Math.sin(k * 6.3) * 0.12; }, () => { kitty.userData.busy = false; }); };
  // 摇马
  const horse = asset('chalet', 'rockinghorse', { pos: portrait ? [3.75, FLOOR, -4.1] : [5.6, FLOOR, -3.9], rotY: portrait ? 2.55 : 2.6, scale: portrait ? 0.86 : 1.0 }); g.add(horse);
  horse.userData.tap = () => { if (horse.userData.busy) return; horse.userData.busy = true; sfx.rock(2.6, 6); tween(2.6, (k) => { horse.rotation.z = Math.sin(k * 19) * 0.14 * (1 - k); }, () => { horse.rotation.z = 0; horse.userData.busy = false; }); };
  const logs = asset('cozy', 'logbasket'); logs.position.set(portrait ? 0 : -0.7, FLOOR, WZ + 1.0); logs.scale.setScalar(1.05); g.add(logs);
  // 窗台：灯笼、松果、望远镜
  const tele = new THREE.Group(); { const brass = std('#c39a4a', { metalness: 0.65, roughness: 0.3 }), tube = new THREE.Group(); for (const [r0, r1, l, y] of [[0.13, 0.13, 0.9, 0.25], [0.1, 0.1, 0.55, -0.42], [0.15, 0.15, 0.09, 0.7], [0.07, 0.07, 0.2, -0.78]]) { const c = cyl(r0, r1, l, l > 0.5 && y > 0 ? std('#7a2028', { roughness: 0.4 }) : brass, 20); c.position.y = y; tube.add(c); } tube.rotation.x = -1.0; tube.position.y = 2.15; tele.add(tube); tele.userData.tube = tube; for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.3, l = cyl(0.045, 0.035, 2.2, bal, 8); l.position.set(Math.cos(a) * 0.36, 1.03, Math.sin(a) * 0.36); l.rotation.set(-Math.sin(a) * 0.33, 0, Math.cos(a) * 0.33); tele.add(l); } }
  if (ONLINE) { tele.clear(); tele.add(asset('cozy', 'telescope', { tap: false })); }
  tele.position.set(...(portrait ? [6.8, FLOOR, -5.4] : [8.0, FLOOR, -5.2])); g.add(tele);
  // 流星：点望远镜，窗外划过一颗
  const met = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(-0.5, 0, 0), new THREE.MeshBasicMaterial({ map: canvasTex('meteor', [256, 32], (c) => { const q = c.createLinearGradient(0, 0, 256, 0); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.9, 'rgba(255,255,255,.9)'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.beginPath(); c.moveTo(0, 16); c.lineTo(236, 6); c.quadraticCurveTo(256, 16, 236, 26); c.fill(); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); met.visible = false; met.userData.keep = true; met.userData.noShadow = true; out.add(met);
  tele.userData.keep = true; tele.userData.tap = () => { if (met.visible) return; met.visible = true; sfx.chime(); met.scale.set(26, 0.9, 1); met.rotation.z = -0.42; tween(1.5, (k) => { const e = ease.out(k); met.position.set(-34 + e * 62, 62 - e * 28, -120); met.material.opacity = Math.sin(Math.PI * k); }, () => { met.visible = false; }); };
  g.add(asset('treats', 'poinsettia', { pos: [MX - 1.95, FLOOR + 0.12, WZ + 1.25], scale: 0.85, tint: { ceramic: '#e8dcc8' } }), asset('treats', 'poinsettia', { pos: [WX + 2.75, FLOOR, WZ + 1.7], rotY: 1.3, scale: 1.1, tint: { ceramic: '#4a6a5c' } }));
  const la = floorLantern(pb, WX - 2.45, WZ + 1.9), lb = floorLantern(pb, WX - 1.75, WZ + 2.2); g.add(la, lb);
  { const b = bookStack(4); b.position.set(...[CH[0] - 1.5, FLOOR, CH[1] + 1.5]); g.add(b); }
  const R = portrait ? 3.95 : 4.5, tr = train(R); tr.group.userData.noTap = true; tr.group.position.y = 0.045; tr.group.scale.y = 1; g.add(tr.group);

  // ---------- 圣诞的打扮 ----------
  const warm = ['#ffd38a', '#ffe6b8'], mix = ['#ff5a4a', '#ffd27a', '#5fd08a', '#6aa8ff', '#ffe9c8'];
  const mg = new THREE.Group(), mpb = new PB(); h.add(mg); mg.userData.noTap = true;
  garland(mg, mpb, catenary(-FW / 2 + 0.05, FH + 0.12, SZ - 0.12, 0, FH + 0.12, SZ - 0.12, 0.34, 20), warm); garland(mg, mpb, catenary(0, FH + 0.12, SZ - 0.12, FW / 2 - 0.05, FH + 0.12, SZ - 0.12, 0.34, 20), warm); for (const s of [-1, 1]) garland(mg, mpb, [[2.55, FH + 0.1], [2.68, FH - 0.7], [2.6, FH - 1.7]].map(([x, y]) => new THREE.Vector3(s * x, y, SZ - 0.1)), warm);
  [['#a51f2b', '#cfc6b6'], ['#2f5d4b', '#cfc6b6'], ['#cfc1aa', '#a51f2b'], ['#a51f2b', '#cfc6b6']].forEach(([a, b], i, arr) => { const s = new THREE.Group(); s.position.set((i - (arr.length - 1) / 2) * 0.72, FH - 0.24, SZ + 0.08); s.rotation.set(0, 0.12, (i % 2 - 0.5) * 0.08); const o = { noTap: true }; const x = asset('cozy', 'stocking', { tint: { yarn: a, trim: b }, tap: false }); Object.assign(x.userData, o); s.add(x); s.userData.keep = true; s.userData.tap = (ctx, p) => { if (s.userData.busy) return; s.userData.busy = true; sfx.tap(1, 'swing'); const z0 = s.rotation.z; ctx.burst.emit(p, 26, '#ffe2a0', 1.4, 1); tween(1.5, (k) => { s.rotation.z = z0 + Math.sin(k * 16) * 0.2 * (1 - k); }, () => { s.rotation.z = z0; s.userData.busy = false; }); }; mg.add(s); });
  // 拱窗正中挂一只大花环
  { const w = new THREE.Group(), wp = [], X = WX - HX; for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.2832; wp.push(new THREE.Vector3(Math.cos(a) * 0.78, Math.sin(a) * 0.78, 0)); } for (let k = 0; k < 2; k++) garland(w, mpb0(mpb, w, [X, 5.3, 0.3]), wp, warm); w.add(asset('treats', 'bow', { pos: [0, -0.78, 0.26], scale: 1.05, tint: { satin: '#b3202c' }, tap: false })); w.position.set(X, 5.3, 0.3); mg.add(w); w.userData.keep = false; }
  h.add(mpb.build(envUniforms(u)));
  // 灯串沿着顶角线，一段一段垂下来
  const lights = new THREE.Group(); g.add(lights); lights.userData.noTap = true;
  { const n = portrait ? 8 : 9; for (let i = 0; i < n; i++) stringLights(lights, pb, catenary(-SX + i * 2 * SX / n, FLOOR + H - 0.55, WZ + 0.34, -SX + (i + 1) * 2 * SX / n, FLOOR + H - 0.55, WZ + 0.34, 0.55, 21), warm, 3, 0.075); }
  // 礼物堆：盒子大小、花纹各不相同，围着树放，有的叠着
  const G = [[-2.5, 1.9, 1.25, 0.95, 1.05, '#9c1f2a', '#e0b85a', 1, 0.35], [-1.35, 2.95, 0.85, 0.6, 0.8, '#2b5746', '#f2e8d6', 2, -0.25], [0.15, 3.15, 0.7, 0.5, 0.7, '#e3c48a', '#9c1f2a', 1, 0.7], [1.45, 2.75, 1.2, 0.75, 0.9, '#d9ccb6', '#a51f2b', 0, 0.3], [2.7, 1.6, 0.9, 1.15, 0.9, '#2f4a78', '#e8cf8c', 3, -0.35], [-3.3, 0.35, 0.8, 0.7, 0.8, '#efe3cf', '#2b5746', 2, 0.15], [3.2, 0.25, 0.75, 0.6, 0.75, '#a51f2b', '#f6efe0', 2, 0.5], [-0.65, 2.1, 0.6, 0.9, 0.6, '#c79a4a', '#7e1f2b', 0, 0.1], [2.15, 3.35, 0.5, 0.38, 0.5, '#2b5746', '#e0b85a', 3, 0.9]];
  // 留白：竖屏五盒，横屏六盒，树前面要看得见地毯
  const keepG = portrait ? [0, 1, 2, 3, 4] : [0, 1, 2, 3, 4, 8];
  // 小火车绕着外圈开，盒子的角不能伸到轨道上：伸出去的往树这边收一点
  for (const q of G) { const [x, z, w, , d, , , , ry] = q, c = Math.cos(ry), s = Math.sin(ry), far = (k) => Math.max(...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => Math.hypot(x * k + a * w / 2 * c + b * d / 2 * s, z * k - a * w / 2 * s + b * d / 2 * c))); let k = 1; while (k > 0.7 && far(k) > R - 0.4) k -= 0.01; q[0] *= k; q[1] *= k; }
  for (const [x, z, w, hh, d, p, r, pat, ry] of G.filter((_, i) => keepG.includes(i))) { const b = gift(w, hh, d, p, r, pat, pat !== 1 || w < 1); b.position.set(x, FLOOR + 0.05, z); b.rotation.y = ry; g.add(b); }
  for (const [x, y, z, w, p, r, ry] of [[G[0][0], 0.99, G[0][1], 0.62, '#2f4a78', '#f2e8d6', 0.9]]) { const b = gift(w, w * 0.7, w, p, r, 3); b.position.set(x, FLOOR + 0.05 + y, z); b.rotation.y = ry; g.add(b); }
  { const orn = ['#a51f2b', '#d9ae4a', '#2f6a55', '#c9d2de']; for (const [x, z, i] of portrait ? [[-0.7, 4.5, 0], [1.1, 4.45, 1], [-2.3, 3.95, 2], [4.35, 1.6, 1], [-3.6, 3.0, 3], [3.35, 3.2, 0]] : [[-0.5, 3.65, 0], [0.95, 3.6, 1], [-1.8, 3.35, 2], [3.45, 1.25, 1], [-3.5, 1.45, 3], [2.8, 2.6, 0]]) { const o = new THREE.Group(), b = sphere(0.17, std(orn[i], { metalness: 0.55, roughness: 0.18 }), 24), c = cyl(0.045, 0.045, 0.06, std('#e0c070', { metalness: 0.8, roughness: 0.3 }), 10); c.position.set(0.1, 0.14, 0); c.rotation.z = -0.6; o.add(b, c); o.position.set(x, FLOOR + 0.22, z); o.userData.keep = true; o.userData.tap = () => hop(o, 0.5, 0.45); g.add(o); } }
  const sm = asset('cozy', 'snowman', { pos: portrait ? [4.95, FLOOR, -1.3] : [5.8, FLOOR, 0.05], rotY: -0.55, scale: portrait ? 0.62 : 0.8 }); sm.userData.tap = () => hop(sm, 0.4); g.add(sm);
  // 茶几上：旋转木马八音盒、热可可、饼干
  const car = carousel(pb, portrait ? 0.72 : 0.85); car.position.copy(T).add(new THREE.Vector3(-0.1, 0, -0.3)); g.add(car);
  car.userData.tap = () => { if (car.userData.busy) return; car.userData.busy = true; const len = sfx.musicBox() || 6, spin = car.userData.spin, ry = spin.rotation.y; tween(len, (k) => { spin.rotation.y = ry + k * len * 1.2; spin.children.forEach((c, i) => { if (c.userData.bob) c.position.y = c.userData.bob + Math.sin(k * len * 4 + i) * 0.05; }); }, () => { car.userData.busy = false; }); };
  g.add(asset('cozy', 'cookies', { pos: [T.x + 0.45, T.y, T.z + 0.42], rotY: 0.2, scale: 1.05 }));
  {    for (const [x, z, c] of [[-0.6, 0.45, '#a33038'], [-0.25, 0.68, '#e9dfcf']]) { const m = asset('cozy', 'mug', { tint: { glaze: c }, scale: 1.15 }); m.position.set(T.x + x, T.y, T.z + z); m.rotation.y = x * 4; g.add(m); steam(pb, T.x + x, T.y + 0.4, T.z + z, 10); } }

  // ---------- 墙上：壁炉上方一幅雪山小屋的油画，两边是你们的照片，钢琴上方也有一小片。炉台上是一座小小的圣诞村 ----------
  const slots = [], fr = (x, y, w, t) => wallFrame(slots, g, x, FLOOR + y, WZ + 0.06, w, t);
  fr(MX - 1.92, 7.28, 0.86, '#8a5a34'); fr(MX + 1.92, 7.2, 0.94, '#c89a4a'); fr(MX + 1.9, 6.02, 0.8, '#5a3a26'); fr(MX - 1.88, 6.04, 0.98, '#d8ccb4');
  { const oil = asset('snap', 'oilframe', { pos: [MX, FLOOR + 6.62, WZ + 0.05], shadow: false }); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.98, 1.28), std('#ffffff', { map: photoTex('painting.jpg'), roughness: 0.62 })); m.position.z = 0.05; m.userData.noShadow = true; oil.add(m); g.add(oil); }
  h.add(asset('snap', 'village', { pos: [0, FH + 0.01, 0.42], scale: 0.92, tap: false }), asset('snap', 'brushtrees', { pos: [-2.02, FH + 0.02, 0.4], rotY: 0.2, scale: 1.12, tap: false }));
  { const b = asset('snap', 'snowglobe', { pos: [2.02, FH + 0.02, 0.4], rotY: -0.25, scale: 1.0 }); b.userData.keep = true; b.userData.tap = (ctx, p) => { sfx.chime(); hop(b, 0.16); ctx.burst.emit(p, 40, '#ffffff', 0.9, 1); }; h.add(b); }
  fr(PX - 1.0, 5.2, 0.96, '#8a5a34'); fr(PX + 0.02, 5.42, 0.8, '#d8ccb4'); fr(PX + 0.98, 5.14, 0.92, '#5a3a26'); fr(PX - 0.02, 4.5, 0.74, '#c89a4a');

  // ---------- 灯光 ----------
  const hp = new THREE.Vector3(0, 1.7, 2.5).applyAxisAngle(new THREE.Vector3(0, 1, 0), HR).add(new THREE.Vector3(HX, FLOOR, HZ));
  const fire = new THREE.PointLight(C('#ff9448'), 24, 30, 1.2); fire.position.copy(hp);
  const treeL = new THREE.PointLight(C('#ffd09a'), 20, 22, 1.55); treeL.position.set(0, FLOOR + 3.4, 2.4);
  const lampA = new THREE.PointLight(C('#ffb468'), 15, 13, 1.6); lampA.position.set(FLP[0], FLOOR + 4.1, FLP[1] + 0.4);
  const lampB = new THREE.PointLight(C('#ffb468'), 5, 12, 1.5); lampB.position.set(PX + 1.1, FLOOR + 3.9, WZ + 1.8);
  const lampC = new THREE.PointLight(C('#ffbf78'), 6, 10, 1.4); lampC.position.set(MX, FLOOR + 8.4, WZ + 3.0);
  fire.castShadow = true; fire.shadow.mapSize.set(small ? 512 : 1024, small ? 512 : 1024); fire.shadow.radius = 5; fire.shadow.bias = -0.003; fire.shadow.normalBias = 0.04;
  if (!small) { treeL.castShadow = true; treeL.shadow.mapSize.set(512, 512); treeL.shadow.radius = 5; treeL.shadow.bias = -0.004; treeL.shadow.normalBias = 0.05; }
  g.add(fire, treeL, lampA, lampB, lampC);
  pb.add(FLP[0], FLOOR + 4.4, FLP[1], C('#ffb060').multiplyScalar(0.34), 3.0, 5); pb.add(PX + 1.15, FLOOR + 3.4, WZ + 0.62, C('#ffb060').multiplyScalar(0.3), 2.1, 5);
  for (let i = 0; i < (small ? 40 : 80); i++) pb.add((Math.random() - 0.5) * 18, FLOOR + 0.5 + Math.random() * 8, WZ + 2 + Math.random() * 9, C('#ffd8a8').multiplyScalar(0.16), 0.05, 0);

  // 接触阴影
  { const F = FLOOR + 0.012, put = (m, x, y, z) => { m.position.set(x, y, z); g.add(m); return m; };
    put(edge(SX * 2, 1.8, 0.5), 0, F, WZ + 0.9).rotation.x = -Math.PI / 2; for (const s of [-1, 1]) put(edge(DEPTH, 1.6, 0.45), s * (SX - 0.8), F, WZ + DEPTH / 2).rotation.set(-Math.PI / 2, 0, -s * Math.PI / 2);
    for (const [x, z, w, d, r, k] of [[CH[0], CH[1], 3.4, 3.2, CH[2], 0.7], [SO[0], SO[1], 6.6, 3.6, SO[2], 0.7], [TB[0], TB[1], 3, 3, 0, 0.5], [pno.position.x, pno.position.z, PW + 1.4, 2.8, pno.rotation.y, 0.7], [CT[0], CT[1], 3.2, 3.2, 0, 0.55]]) put(blob(w, d, k), x, F, z).rotation.z = r;
    put(blob(7.6, 7.6, 0.62), 0, FLOOR + 0.05, 0); }

  // ---------- 点一点 ----------
  const swK = { lampA: 1, lampB: 1 }, cur = { lampA: 1, lampB: 1 };
  const lampTap = (key, o) => { const ms = []; o.traverse((q) => { if (q.material?.emissive && q.material.emissiveIntensity > 0.1) ms.push([q.material, q.material.emissiveIntensity]); }); o.userData.keep = true; o.userData.tap = () => { swK[key] = swK[key] ? 0 : 1; sfx.switch(); for (const [m, e] of ms) m.emissiveIntensity = swK[key] ? e : 0.03; }; };
  lampTap('lampA', lampF); lampTap('lampB', lp);
  const btn = new THREE.Mesh(new THREE.BoxGeometry(ow * 2.1, oh + ow, 0.5), new THREE.MeshBasicMaterial({ visible: false })); btn.position.set(0, (oh + ow) / 2, 0); btn.userData.keep = true; btn.userData.noPulse = true; h.add(btn);
  btn.userData.tap = (ctx) => { const on = ctx.scenes.toggleFire(); if (on) { sfx.fireOn(); for (let i = 0; i < 3; i++) setTimeout(() => ctx.burst.emit(hp, 50, '#ffa040', 2, 2.4), i * 120); } else sfx.fireOff(); };
  tr.cars.userData.noPulse = true; tr.cars.userData.tap = (ctx) => { if (ctx.scenes.toggleTrain()) sfx.whistle(); else sfx.tick(); };
  mergeStatic(mg); mg.userData.keep = true;      // 贴墙的壁炉、窗帘、花环不用投影：看不出来，手机上却要多画六遍
  finish(g, floor, rug, mg, lights, out);
  g.add(pb.build(envUniforms(u)));

  g.userData = {
    portraitZoom: 0.25, portraitLift: 0.5, maxZoom: 1.08, tiltMin: -0.04, rotK: 1, rotMax: 0, viewLimit: 0.52, reflect: 0.16, bloom: 0.72, bright: true, realistic: true, train: tr, fog: atm.fog, trainY: FLOOR - 0.0, slots, indoor: true, fire: 1,
    body: [[0.16, 0.34, 0.2], 1.0],
    daylight: (day, dusk, k) => { atm.update(day, dusk, k); moon.userData.set(Math.max(0, 1 - day * 1.5 - dusk)); for (const q in swK) cur[q] += (swK[q] - cur[q]) * 0.2; lampA.intensity *= cur.lampA * (1 - 0.65 * day); lampB.intensity *= cur.lampB * (1 - 0.55 * day); lampC.intensity *= 1 - 0.5 * day; treeL.intensity *= 1 - 0.4 * day; ember.emissiveIntensity = 1.1 * u.uFireFade.value * k; },
    lights: { fire: [fire, portrait ? 8.5 : 13], tree: [treeL, 17], lampA: [lampA, 9], lampB: [lampB, 5], lampC: [lampC, 6] },
  };
  return g;
}
// 花环上的小灯要跟着花环的位置走：把点加到壁炉组的粒子里时补上偏移
function mpb0(pb, w, off) { return { add: (x, y, z, ...a) => pb.add(x + off[0], y + off[1], z + off[2], ...a) }; }
// 收尾：每件东西能点；不动的合并成一批；投影
export function finish(g, ...noCast) {
  g.updateMatrixWorld(true);
  const each = (root) => { for (const o of [...root.children]) { if (!o.isGroup || o.userData.tap) continue; if (o.userData.noTap) { if (!o.userData.keep) each(o); continue; } if (!o.userData.keep && makeTappable(o, FLOOR)) mergeStatic(o); } };
  each(g); mergeStatic(g);
  g.traverse((o) => { if (o.isMesh && !o.material.transparent && !o.material.isShaderMaterial && !o.material.isMeshBasicMaterial && !o.userData.noShadow) { if (o.userData.far) return; o.castShadow = true; o.receiveShadow = true; } });
  for (const o of noCast) o.traverse((q) => { q.castShadow = false; });
}
