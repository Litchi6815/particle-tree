// 圣诞：雪山里的尖顶木屋。
// 树后面是一整面顶到屋脊的大玻璃窗，窗外是雪山、松林、山谷里亮着灯的小村子和极光；
// 左边毛石砌的壁炉一直通到屋顶，右边是挂着照片的小阁楼，阁楼下面是书墙和钢琴。
import * as THREE from 'three';
import { FLOOR, C, PB, envUniforms, bulb, TEX, std, glow, box, roundBox, cyl, sphere, canvasTex, mergeStatic, picture } from './scenekit.js';
import { photoTex, sculpt, asset, placeModel, ONLINE } from './models.js';
import { tween, ease, sfx, hop, makeTappable } from './interact.js';
import { atmosphere, terrain, forest, pineGeo, ridged, fbm, noise, sstep, lerp, mixC, seeded, polar, drift, glows, flames, aurora, moonDisc, vcMat, mergeGeos, glowTex } from './world.js';
import { bookshelf, lampShade, floorLamp, plant, train, logBasket, bookStack, floorLantern, blob, edge } from './furniture.js';
import { gift, garland, catenary, stringLights, candle, candyCane, carousel, plate, mug, steam } from './props.js';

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
const BOARD = 1 / 3.4;

// ---------- 窗外：雪山、湖、松林、小村子。冬天的户外场景也用这一套 ----------
export function snowValley(g, u, small, { base = FLOOR - 1.2, near = 13, arc = 1.5 } = {}) {
  const lake = (x, z) => sstep(1.0, 0.55, Math.hypot((x + 5) / 17, (z + 40) / 11));
  const H = (a, r, x, z) => {
    const mt = sstep(50, 104, r), pk = ridged(x * 0.016 + 4.3, z * 0.016 + 2, 4) + (fbm(x * 0.13, z * 0.13, 3) - 0.5) * 0.12;
    let y = base + (fbm(x * 0.07, z * 0.07, 4) - 0.5) * 4.5 * sstep(near, near + 9, r) - sstep(near, 34, r) * 2.4;
    y = lerp(y, base - 3.6, lake(x, z));
    return y + mt * (Math.pow(Math.max(0, pk), 1.5) * 44 * (0.8 + 0.4 * Math.cos((a - 0.32) * 2.2)) + 3) + sstep(30, 60, r) * fbm(x * 0.04 + 7, z * 0.04, 4) * 7 * (1 - mt * 0.6);
  };
  const land = terrain({ r0: near - 3, r1: 122, a0: -arc, a1: arc, na: small ? 150 : 230, nr: small ? 54 : 80, pow: 1.25, h: H, col: (y, s, a, r, n) => {
    const x = Math.sin(a) * r, z = -Math.cos(a) * r; if (lake(x, z) > 0.6) return mixC('#8fb0cf', '#b9d2e6', n);
    const rock = sstep(0.36, 0.56, s + (n - 0.5) * 0.3) * sstep(44, 70, r); return mixC(mixC('#dfeaf6', '#f6fafe', n), mixC('#46505f', '#6b7482', n), rock);
  } });
  land.renderOrder = -10; g.add(land);
  // 松林：近处几棵大的，往远处越来越密
  const r = seeded(21), pines = [], big = [];
  for (let i = 0; pines.length < (small ? 260 : 460) && i < 4000; i++) {
    const a = (r() * 2 - 1) * arc * 0.95, d = lerp(near + 7, 78, Math.pow(r(), 0.8)), x = Math.sin(a) * d, z = -Math.cos(a) * d;
    if (lake(x, z) > 0.02 || noise(x * 0.09 + 3, z * 0.09) < 0.46 || Math.abs(a - 0.14) < 0.035) continue;
    pines.push([x, H(a, d, x, z) - 0.15, z, lerp(3.2, 5.6, r()), lerp(0.85, 1.15, r())]);
  }
  for (const [x, z, h] of [[-8.6, -15.5, 8.6], [-5.6, -19.5, 7.2], [8.4, -16.5, 9.4], [6.2, -21, 7.0], [11.5, -21, 8.2], [-12.5, -20, 9.2], [15.5, -17.5, 9.6], [-17, -17, 8.8], [19, -13, 8.6], [-20, -12.5, 9]]) { const d = Math.hypot(x, z); big.push([x, H(Math.atan2(x, -z), d, x, z) - 0.2, z, h, 1.05]); }
  const woods = [forest([pineGeo(1, 1), pineGeo(2, 0.9), pineGeo(3, 1.05)], pines), forest([pineGeo(4, 1, true), pineGeo(5, 1, true)], big)]; for (const w of woods) { w.traverse((o) => { o.renderOrder = -9; }); g.add(w); }
  // 山谷里的小村子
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
  return H;
}

// 双击打开网页、模型文件读不到时用的简单壁炉
function plainHearth(h, { FW, FH, FD, ow, oh, stone, dark }) {
  const fs = new THREE.Shape([[-FW / 2, 0], [-FW / 2, FH], [FW / 2, FH], [FW / 2, 0], [ow, 0], [ow, oh]].map((p) => new THREE.Vector2(...p))); fs.absarc(0, oh, ow, 0, Math.PI, false); fs.lineTo(-ow, 0);
  const st = (m) => worldUV(m, 1 / 3.6), front = st(new THREE.Mesh(new THREE.ExtrudeGeometry(fs, { depth: FD, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 20 }), stone)); front.position.z = -FD / 2; h.add(front);
  const up = st(box(FW * 0.72, 12, FD * 0.8, stone, 0, FH + 6, -0.1)); h.add(up);
  const soot = std('#2a201b', { roughness: 1 }); h.add(box(ow * 2 + 0.3, oh + ow + 0.2, 0.1, soot, 0, (oh + ow) / 2, -FD / 2 + 0.1));
  const slab = st(roundBox(FW + 1.0, 0.36, 1.9, 0.08, stone)); slab.position.set(0, 0.18, FD / 2 + 0.85); h.add(slab);
  for (let i = 0; i < 9; i++) { const a = Math.PI * (i + 0.5) / 9, k = roundBox(0.34, 0.55, 0.3, 0.05, std(['#9a8f84', '#857b72', '#aa9d8c'][i % 3], { roughness: 0.95 })); k.position.set(Math.cos(a) * (ow + 0.24), oh + Math.sin(a) * (ow + 0.24), FD / 2 + 0.02); k.rotation.z = a - Math.PI / 2; h.add(k); }
  const mant = worldUV(roundBox(FW + 0.9, 0.42, 1.15, 0.07, dark), 0.5, 1); mant.position.set(0, FH + 0.1, FD / 2 - 0.1); h.add(mant);
  for (const s of [-1, 1]) { const c = roundBox(0.4, 0.75, 0.6, 0.06, dark); c.position.set(s * (FW / 2 - 0.35), FH - 0.45, FD / 2 + 0.05); h.add(c); }
  const iron = std('#1d1b1d', { metalness: 0.6, roughness: 0.45 }); for (const s of [-1, 1]) h.add(box(0.07, 0.85, 0.07, iron, s * ow * 0.72, 0.6, 0.45), box(0.06, 0.06, 0.7, iron, s * ow * 0.72, 0.38, 0.15));
}
// 一条自然堆起来的雪：上沿高低起伏，两头收薄
function snowBank(w, h, d, mat, seed = 0) {
  const g = new THREE.PlaneGeometry(1, 1, Math.max(10, Math.round(w * 9)), 9), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i), a = (p.getY(i) + 0.5) * Math.PI, e = sstep(0.5, 0.36, Math.abs(u)), k = e * (0.55 + 0.75 * fbm(u * w * 0.9 + seed * 5.1, seed * 2.7, 3)); p.setXYZ(i, u * w, Math.sin(a) * h * k, -Math.cos(a) * d * (0.55 + 0.45 * k)); }
  g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); mat.side = THREE.DoubleSide; return m;
}
const sheenMat = () => new THREE.MeshBasicMaterial({ map: canvasTex('sheen', [256, 256], (c, W) => { for (const [x, w, k] of [[70, 34, 0.17], [116, 12, 0.13], [205, 22, 0.1]]) { const q = c.createLinearGradient(x - w, 0, x + w, 0); q.addColorStop(0, 'rgba(210,228,255,0)'); q.addColorStop(0.35, `rgba(210,228,255,${k})`); q.addColorStop(0.65, `rgba(210,228,255,${k})`); q.addColorStop(1, 'rgba(210,228,255,0)'); c.save(); c.transform(1, 0, -0.55, 1, W * 0.3, 0); c.fillStyle = q; c.fillRect(-W, 0, W * 3, W); c.restore(); } }), transparent: true, depthWrite: false, fog: false });
// 天窗：玻璃有反光、边上结霜，下沿堆着一层雪
function skylight(pl, x0, x1, z, hw, day) {
  const t = canvasTex('skylight', [512, 512], (c, W) => {
    const im = c.createImageData(W, W);
    for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) {
      const k = (y * W + x) * 4, half = Math.min(x, Math.abs(x - W / 2), W - x) / W, e = Math.min(half * 1.4, y / W, (W - y) / W), n = fbm(x * 0.028, y * 0.028, 5), v = ridged(x * 0.05, y * 0.05, 4);
      const frost = 0.8 * sstep(0.12, 0, e - (n - 0.5) * 0.2) * (0.35 + 0.8 * v), edge = 0.83 + (fbm(y * 0.017 + 4, 1.3, 4) - 0.5) * 0.26, snow = sstep(edge - 0.012, edge + 0.03, x / W), d = (x * 0.7 + y * 0.6) / W, sh = 0.13 * (sstep(0.4, 0.44, d) - sstep(0.53, 0.57, d)) + 0.09 * (sstep(0.61, 0.63, d) - sstep(0.66, 0.68, d));
      const a = Math.max(frost, snow * 0.96, sh, 0.05), w = snow > 0.5 ? 236 + 16 * n : 222; im.data[k] = w * 0.96; im.data[k + 1] = w * 0.985; im.data[k + 2] = Math.min(255, w * 1.05); im.data[k + 3] = 255 * Math.min(1, a);
    }
    c.putImageData(im, 0, 0);
  });
  const g = new THREE.PlaneGeometry(x1 - x0, hw * 2); g.rotateX(Math.PI / 2);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.onBeforeRender = () => m.material.color.setRGB(0.3 + 0.7 * day.value, 0.4 + 0.6 * day.value, 0.62 + 0.38 * day.value); m.position.set((x0 + x1) / 2, 0.2, z); m.userData.keep = true; m.userData.noShadow = true; pl.add(m);
}

// ---------- 木屋 ----------
export function buildChalet(u, small, portrait) {
  const g = new THREE.Group(), pb = new PB();
  const WZ = -8, SX = portrait ? 8.6 : 12.6, APEX = portrait ? 15.4 : 14.0, KNEE = portrait ? 6.4 : 5.4, S = (APEX - KNEE) / SX, DEPTH = 40;
  const roofY = (x) => FLOOR + APEX - S * Math.abs(x);
  const GW = portrait ? 2.75 : 4.7, SILL = 1.15, GT = (x) => APEX - S * Math.abs(x) - (portrait ? 1.5 : 1.15);   // 玻璃的半宽、窗台高、上沿
  const wall = woodMat('#d9c6b0'), ceil = woodMat('#e4d6c2', { rough: 0.6 }), dark = woodMat('#94705a', { bump: 0.6, rough: 0.6 }), stone = stoneMat('#e8dccb');
  const beam = (w, h, d, x, y, z, rz = 0, ry = 0) => { const m = worldUV(roundBox(w, h, d, Math.min(0.05, w * 0.3, h * 0.3), dark), 0.5, w > h ? 1 : 0); m.position.set(x, y, z); m.rotation.set(0, ry, rz); g.add(m); return m; };

  // 地板 + 地毯
  const rep = [SX * 2 / 7, DEPTH / 3.5], fm = photoTex('floor.jpg', rep);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(SX * 2, DEPTH), fm ? new THREE.MeshStandardMaterial({ color: C('#c89a74'), map: fm, bumpMap: photoTex('floor_bump.jpg', rep, { srgb: false }), bumpScale: 1.2, roughness: 0.62, depthWrite: false }) : std('#8a5a38', { roughness: 0.6, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, FLOOR, WZ + DEPTH / 2); floor.userData.keep = true; floor.renderOrder = -4; g.add(floor);
  const rugT = photoTex('rug.jpg') || TEX.rug(), RW = portrait ? 10.4 : 14.4, rug = roundBox(RW, 0.05, RW * 0.72, 0.02, new THREE.MeshStandardMaterial({ map: rugT, roughness: 1, normalMap: photoTex('boucle_n.jpg', [1, 1], { srgb: false }), normalScale: new THREE.Vector2(0.25, 0.25) }));
  { const p = rug.geometry.attributes.position, uv = rug.geometry.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / RW + 0.5, 0.5 - p.getZ(i) / (RW * 0.72)); }
  rug.position.set(0, FLOOR + 0.02, 0.9); rug.userData.keep = true; g.add(rug);

  // 山墙：竖木板，中间留出尖顶大窗
  const sh = new THREE.Shape([[-SX, 0], [SX, 0], [SX, KNEE], [0, APEX], [-SX, KNEE]].map((p) => new THREE.Vector2(...p)));
  sh.holes.push(new THREE.Path([[-GW, SILL], [-GW, GT(GW)], [0, GT(0)], [GW, GT(GW)], [GW, SILL]].map((p) => new THREE.Vector2(...p))));
  const gable = worldUV(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.45, bevelEnabled: false }), wall), BOARD); gable.position.set(0, FLOOR, WZ - 0.45); g.add(gable);
  for (const s of [-1, 1]) {
    const kw = new THREE.Mesh(new THREE.PlaneGeometry(DEPTH, KNEE), wall); kw.rotation.y = -s * Math.PI / 2; kw.position.set(s * SX, FLOOR + KNEE / 2, WZ + DEPTH / 2); g.add(kw);
    { const p = kw.geometry.attributes.position, uv = kw.geometry.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) * BOARD, p.getY(i) * BOARD); }
    const L = Math.hypot(SX, APEX - KNEE);
    // 屋顶：暖色木板，每两根椽子之间开一扇天窗。s=-1 时整片绕到另一边，所以 z 要反过来
    const ZL = 25, zc = WZ + ZL / 2 - 0.45, piv = new THREE.Group(), pl = new THREE.Group(); piv.position.set(0, FLOOR + APEX, zc); piv.rotation.y = s < 0 ? Math.PI : 0; pl.rotation.z = -Math.atan(S); piv.add(pl); g.add(piv);
    const sh = new THREE.Shape([[-0.05, -ZL / 2], [L + 0.3, -ZL / 2], [L + 0.3, ZL / 2], [-0.05, ZL / 2]].map((q) => new THREE.Vector2(...q))), x0 = L * (portrait ? 0.24 : 0.22), x1 = L * (portrait ? 0.6 : 0.62);
    for (const zb of [WZ + 2.3, WZ + 6.5, WZ + 10.7]) {
      const z = (zb - zc) * s, a = z - 1.35, b = z + 1.35; sh.holes.push(new THREE.Path([[x0, a], [x0, b], [x1, b], [x1, a]].map((q) => new THREE.Vector2(...q))));
      const fr = (w, d, x, zz) => { const m = worldUV(roundBox(w, 0.52, d, 0.05, dark), 0.5, w > d ? 1 : 0); m.position.set(x, 0.12, zz); pl.add(m); };
      fr(0.24, 2.94, x0, z); fr(0.24, 2.94, x1, z); fr(x1 - x0, 0.24, (x0 + x1) / 2, a); fr(x1 - x0, 0.24, (x0 + x1) / 2, b); fr(0.13, 2.7, (x0 + x1) / 2, z);
      skylight(pl, x0, x1, z, 1.35, u.uDay);
    }
    const rg = new THREE.ExtrudeGeometry(sh, { depth: 0.2, bevelEnabled: false }); rg.rotateX(Math.PI / 2); rg.translate(0, 0.2, 0); const roof = worldUV(new THREE.Mesh(rg, ceil), BOARD); roof.userData.noShadow = true; pl.add(roof);
    // 椽子、檩条
    const ang = Math.atan2(APEX - KNEE, SX) * -s;
    for (const z of [WZ + 0.2, WZ + 4.4, WZ + 8.6, WZ + 12.8]) beam(L + 0.2, 0.42, 0.34, s * SX / 2, FLOOR + (APEX + KNEE) / 2 - 0.2, z, ang);
    for (const t of [0.34, 0.68]) { const x = s * SX * t; const p = beam(0.3, 0.34, 17, x, roofY(x) - 0.12, WZ + 8.5, ang); p.userData.keep = false; }
    beam(0.4, KNEE, 0.4, s * (SX - 0.2), FLOOR + KNEE / 2, WZ + 0.2); for (const z of [WZ + 4.4, WZ + 8.6]) beam(0.34, KNEE, 0.34, s * (SX - 0.17), FLOOR + KNEE / 2, z);
    beam(0.12, 0.42, DEPTH, s * (SX - 0.06), FLOOR + 0.21, WZ + DEPTH / 2);
  }
  beam(0.44, 0.5, 17, 0, FLOOR + APEX - 0.35, WZ + 8.5);
  const tieY = APEX - (portrait ? 3.4 : 2.9), tieW = (APEX - tieY) / S; beam(tieW * 2, 0.4, 0.36, 0, FLOOR + tieY, WZ + 4.4); beam(0.3, APEX - tieY, 0.3, 0, FLOOR + (APEX + tieY) / 2, WZ + 4.4);

  // 窗框和窗棂
  const zf = WZ - 0.1, t = 0.34;
  for (const s of [-1, 1]) {
    beam(t, GT(GW) - SILL, 0.42, s * GW, FLOOR + (GT(GW) + SILL) / 2, zf);
    const L = Math.hypot(GW, GT(0) - GT(GW)); beam(L + 0.15, t, 0.42, s * GW / 2, FLOOR + (GT(0) + GT(GW)) / 2, zf, -s * Math.atan2(GT(0) - GT(GW), GW));
  }
  beam(GW * 2 + 0.9, 0.24, 1.05, 0, FLOOR + SILL - 0.06, WZ + 0.15); beam(GW * 2 + 0.6, 0.3, 0.2, 0, FLOOR + SILL - 0.3, WZ + 0.1);
  const xs = portrait ? [-GW / 3, GW / 3] : [-GW * 0.6, -GW * 0.2, GW * 0.2, GW * 0.6], ys = portrait ? [3.6, 6.2, 8.8] : [3.7, 6.3, 8.9];
  for (const x of xs) beam(0.17, GT(x) - SILL, 0.24, x, FLOOR + (GT(x) + SILL) / 2, WZ - 0.22);
  const snowM = std('#eef4fb', { roughness: 1 });
  for (const y of ys) {
    const w = Math.min(GW, (GT(0) - y) / S); beam(w * 2, 0.16, 0.24, 0, FLOOR + y, WZ - 0.22);
    const edges = [-GW, ...xs, GW].filter((x) => Math.abs(x) <= w + 0.01);                       // 窗棂外面积着一小条雪
    for (let i = 0; i + 1 < edges.length; i++) { const a = edges[i], b = edges[i + 1], q = snowBank(b - a - 0.12, 0.2, 0.16, snowM, i + y); q.position.set((a + b) / 2, FLOOR + y + 0.05, WZ - 0.36); g.add(q); }
  }
  { const all = [-GW, ...xs, GW]; for (let i = 0; i + 1 < all.length; i++) { const q = snowBank(all[i + 1] - all[i] - 0.1, 0.5 + (i % 2) * 0.14, 0.26, snowM, i * 3.3); q.position.set((all[i] + all[i + 1]) / 2, FLOOR + SILL, WZ - 0.42); g.add(q); } }
  // 玻璃：边角结着霜
  const frost = canvasTex('frost', [512, 512], (c, W) => {
    const im = c.createImageData(W, W);
    for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const e = Math.min(x, W - x, (W - y) * 0.8, y * 1.6) / W, n = fbm(x * 0.03, y * 0.03, 5), v = ridged(x * 0.05, y * 0.05, 4), k = (y * W + x) * 4; im.data[k] = 225; im.data[k + 1] = 238; im.data[k + 2] = 255; im.data[k + 3] = 150 * sstep(0.17, 0, e - (n - 0.5) * 0.22) * (0.35 + 0.8 * v); }
    c.putImageData(im, 0, 0);
  });
  const frostM = new THREE.MeshStandardMaterial({ map: frost, transparent: true, depthWrite: false, roughness: 0.6 });
  { const all = [-GW, ...xs, GW], yy = [SILL, ...ys]; for (let i = 0; i + 1 < all.length; i++) for (let j = 0; j < yy.length; j++) { const top = yy[j + 1] ?? 99, lim = Math.min(GT(all[i]), GT(all[i + 1])); if (top > lim) continue; const p = new THREE.Mesh(new THREE.PlaneGeometry(all[i + 1] - all[i], top - yy[j]), frostM); p.position.set((all[i] + all[i + 1]) / 2, FLOOR + (yy[j] + top) / 2, WZ - 0.24); p.userData.keep = true; p.userData.noShadow = true; g.add(p); } }

  // 整面窗的反光：几道斜斜的亮光，让人看得出这里有玻璃
  { const q = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[-GW, SILL], [GW, SILL], [GW, GT(GW)], [0, GT(0)], [-GW, GT(GW)]].map((p) => new THREE.Vector2(...p)))), sheenMat()), uv = q.geometry.attributes.uv, ps = q.geometry.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (ps.getX(i) + GW) / (GW * 2), (ps.getY(i) - SILL) / (GT(0) - SILL)); q.position.set(0, FLOOR, WZ - 0.27); q.userData.keep = true; q.userData.noShadow = true; g.add(q); }

  // 窗外
  const out = new THREE.Group(); out.userData.keep = true; out.userData.noTap = true; g.add(out);
  snowValley(out, u, small);
  const atm = atmosphere(out, u, { night: { top: '#040a1c', mid: '#0b1c42', hor: '#27497a', hemiI: 0.36, hemi: '#7c88b4', gnd: '#5a3d2a', sunI: 1.05, dir: [0.42, 0.5, -0.9] }, day: { hemiI: 0.85, gnd: '#8a6a4c', sunI: 2.3, dir: [0.5, 0.62, -0.75] }, dusk: { hemiI: 0.45, gnd: '#5a3a2c', sunI: 2.2, dir: [0.55, 0.24, -0.85] } }, { fog: 0.0075, stars: small ? 420 : 800, shadow: 17, small });
  out.add(aurora(u, { r: 135, y: portrait ? 30 : 26, h: 52, a0: -0.95, a1: 0.95, k: 0.62 }));
  const moon = moonDisc(u, { a: portrait ? 0.12 : 0.27, r: 150, y: portrait ? 58 : 47, size: 4.6, halo: 4, k: 0.95 }); out.add(moon);
  out.add(drift(u, small ? 340 : 700, { center: [0, FLOOR + 6, WZ - 9.4], box: [34, 20, 17], size: [0.05, 0.15], fall: 0.7, wind: 0.25, k: 0.85 }));

  // ---------- 左：毛石壁炉，斜着朝向树 ----------
  const FK = portrait ? 0.76 : 1, HX = portrait ? -4.2 : -8.3, HZ = portrait ? -5.9 : -5.2, HR = portrait ? 0.36 : 0.5, FW = 4.9 * FK, FH = 4.5 * FK, FD = 1.5 * FK, ow = 1.32 * FK, oh = 1.55 * FK;
  const h = new THREE.Group(); h.position.set(HX, FLOOR, HZ); h.rotation.y = HR; g.add(h); h.userData.noTap = true;
  const ember = new THREE.MeshStandardMaterial({ color: C('#3a1a0c'), emissive: C('#ff5a14'), emissiveIntensity: 1.1, roughness: 1 });
  if (ONLINE) h.add(asset('chalet', 'fireplace', { scale: FK, tap: false }));
  else plainHearth(h, { FW, FH, FD, ow, oh, stone, dark });
  for (let i = 0; i < 18; i++) { const c = new THREE.Mesh(new THREE.DodecahedronGeometry((0.08 + (i % 3) * 0.02) * FK), ember); c.position.set((i / 17 - 0.5) * ow * 1.5, 0.4 * FK, (0.1 + (i % 4) * 0.12) * FK); h.add(c); }
  const fl = flames(u, ow * 1.75, oh * 1.35, u.uFireFade); fl.position.set(0, 0.62 * FK, 0.3 * FK); h.add(fl);
  const spark = new PB(); for (let i = 0; i < 14; i++) spark.add((Math.random() - 0.5) * ow, 0.7, 0.3, C('#ffae50'), 0.05, 9); const sp = spark.build(envUniforms(u, { uFade: u.uFireFade })); h.add(sp);

  // ---------- 右：阁楼，楼梯，下面书墙和钢琴 ----------
  const LX = portrait ? 4.1 : 6.6, LY = portrait ? 5.7 : 5.2, LZ = portrait ? -3.4 : -2.6, lw = SX - LX, lx = (SX + LX) / 2, ld = LZ - WZ;
  const railY = FLOOR + LY + 1.25, lpX = LX + 1.9, lp = new THREE.Group(), bal = std('#a87850', { roughness: 0.6 });
  if (!portrait) {   // 竖屏窄，阁楼和梯子只会挡在边上，就不放了
  const deck = worldUV(box(lw, 0.22, ld, wall, lx, FLOOR + LY, (WZ + LZ) / 2), BOARD, 1); g.add(deck);
  beam(lw, 0.36, 0.3, lx, FLOOR + LY - 0.2, LZ); beam(0.3, 0.36, ld, LX, FLOOR + LY - 0.2, (WZ + LZ) / 2); beam(0.34, LY, 0.34, LX + 0.05, FLOOR + LY / 2, LZ - 0.05); { const b = beam(1.5, 0.2, 0.2, LX + 0.62, FLOOR + LY - 0.85, LZ - 0.05, 0.8); b.updateMatrix(); }
  const railH = 1.25; beam(lw, 0.14, 0.16, lx, railY, LZ); beam(0.16, 0.14, ld, LX, railY, (WZ + LZ) / 2);
  for (let x = LX; x < SX; x += 0.42) g.add(box(0.09, railH, 0.09, bal, x, FLOOR + LY + railH / 2, LZ)); for (let z = WZ + 0.4; z < LZ; z += 0.42) g.add(box(0.09, railH, 0.09, bal, LX, FLOOR + LY + railH / 2, z));
  // 梯子靠在阁楼边上
  { const lad = new THREE.Group(), ang = 0.3, len = (LY + 0.9) / Math.cos(ang); for (const s of [-1, 1]) { const r = roundBox(0.13, len, 0.16, 0.04, bal); r.position.set(0, len / 2, s * 0.42); lad.add(r); } for (let i = 1; i < 12; i++) { const r = cyl(0.045, 0.045, 0.84, bal, 8); r.rotation.x = Math.PI / 2; r.position.y = i * len / 12; lad.add(r); }
    lad.position.set(LX - Math.sin(ang) * len + 0.12, FLOOR, WZ + 1.5); lad.rotation.z = -ang; g.add(lad); }
  // 阁楼上：床垫、毯子、枕头、一盏小灯、靠墙的旧皮箱
  const quilt = new THREE.MeshStandardMaterial({ map: TEX.plaid('#8e2430', '#23463a'), roughness: 1 }), mt = roundBox(lw * 0.62, 0.5, ld * 0.62, 0.2, std('#eee3d0', { roughness: 1 })); mt.position.set(lx + 0.4, FLOOR + LY + 0.4, WZ + ld * 0.42); g.add(mt);
  const qu = roundBox(lw * 0.64, 0.3, ld * 0.48, 0.14, quilt); qu.position.set(lx + 0.4, FLOOR + LY + 0.6, WZ + ld * 0.5); g.add(qu);
  g.add(sculpt('pillow', { pos: [lx - lw * 0.1, FLOOR + LY + 1.0, WZ + ld * 0.17], scale: 1.1, tint: '#f1e7d6' }), sculpt('pillow', { pos: [lx + lw * 0.17, FLOOR + LY + 1.0, WZ + ld * 0.17], scale: 1.05, tint: '#b8862f' }));
  g.add(sculpt('teddy', { pos: [LX + 0.75, FLOOR + LY + 0.1, LZ - 0.75], rotY: -0.5, scale: 0.75, tint: '#e8d2b4' }));
  { const b = sphere(0.24, std('#3f6a5c', { roughness: 0.3 }), 18); b.position.y = 0.24; lp.add(b); const s = lampShade(0.26, 0.42, 0.44); s.position.y = 0.72; lp.add(s); } lp.position.set(lpX, FLOOR + LY + 0.11, LZ - 0.7); g.add(lp);
  }
  // 书墙
  const shw = lw - 0.3, bs = bookshelf(shw, LY - 0.55, 0.9, '#5a3a28'); bs.position.set(lx + 0.05, FLOOR, WZ + 0.5); if (!portrait) g.add(bs);
  // 立式钢琴
  const pno = new THREE.Group(), lac = std('#2b1712', { roughness: 0.22, metalness: 0.05 }), PW = portrait ? 2.7 : 3.4;
  { const add = (w, hh, d, x, y, z, m = lac, r = 0.05) => { const b = roundBox(w, hh, d, r, m); b.position.set(x, y, z); pno.add(b); return b; };
    add(PW, 2.6, 0.62, 0, 1.3, -0.35); add(PW + 0.12, 0.1, 0.78, 0, 2.63, -0.32); add(PW, 0.22, 0.85, 0, 1.38, 0.32); add(PW, 0.5, 0.1, 0, 1.75, -0.02); for (const s of [-1, 1]) { add(0.2, 1.3, 0.24, s * (PW / 2 - 0.12), 0.65, 0.6); add(0.2, 0.3, 0.85, s * (PW / 2 - 0.1), 1.58, 0.32); }
    const keys = picture(PW - 0.42, 0.5, 'piano', (c, w, hh) => { c.fillStyle = '#f6f0e2'; c.fillRect(0, 0, w, hh); const n = 28; for (let i = 1; i < n; i++) { c.fillStyle = 'rgba(60,45,35,.55)'; c.fillRect(i * w / n - 0.004, 0, 0.008, hh); if (![2, 6].includes((i - 1) % 7)) { c.fillStyle = '#171214'; c.fillRect(i * w / n - w / n * 0.3, 0, w / n * 0.6, hh * 0.6); } } }, { transparent: false, roughness: 0.25 });
    keys.rotation.x = -Math.PI / 2; keys.position.set(0, 1.505, 0.42); pno.add(keys); pno.add(box(PW - 0.4, 0.03, 0.03, std('#a02530'), 0, 1.51, 0.17));
    const sheet = picture(0.95, 0.66, 'sheet', (c, w, hh) => { c.fillStyle = '#fbf4e2'; c.fillRect(0, 0, w, hh); c.fillStyle = '#3a2d26'; c.fillRect(w / 2 - 0.004, 0, 0.008, hh); for (let k = 0; k < 2; k++) for (let j = 0; j < 4; j++) { for (let i = 0; i < 5; i++) c.fillRect(0.05 + k * w / 2, 0.08 + j * 0.145 + i * 0.016, w / 2 - 0.1, 0.0035); for (let i = 0; i < 7; i++) { const x = 0.08 + k * w / 2 + i * 0.052, y = 0.085 + j * 0.145 + ((i * 7 + j * 3) % 5) * 0.012; c.beginPath(); c.ellipse(x, y + 0.02, 0.011, 0.008, 0, 0, 7); c.fill(); c.fillRect(x + 0.008, y - 0.03, 0.0035, 0.05); } } }, { transparent: false, side: THREE.DoubleSide });
    sheet.position.set(0, 1.98, 0.09); sheet.rotation.x = -0.16; pno.add(sheet);
    const stool = cyl(0.5, 0.5, 0.18, std('#7c1f2a', { roughness: 0.8 }), 28); stool.position.set(0.1, 0.98, 1.55); pno.add(stool); for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.78, l = cyl(0.045, 0.04, 0.95, lac, 8); l.position.set(0.1 + Math.cos(a) * 0.34, 0.46, 1.55 + Math.sin(a) * 0.34); l.rotation.set(Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12); pno.add(l); } }
  pno.position.set(portrait ? 6.0 : 9.4, FLOOR, portrait ? -4.9 : -4.4); pno.rotation.y = portrait ? -0.5 : -0.42; g.add(pno);
  let playing = false; pno.userData.keep = true; pno.userData.tap = (ctx) => { if (playing) return; const len = sfx.piano?.() || 0; if (!len) return; playing = true; const p = new THREE.Vector3(0, 2.7, 0.2); pno.localToWorld(p); const n = Math.floor(len / 0.6); for (let i = 0; i < n; i++) setTimeout(() => ctx.burst.emit(p, 7, i % 2 ? '#ffe0a0' : '#ffc0a8', 0.9, 1.5), i * 600); setTimeout(() => { playing = false; }, len * 1000); };

  // ---------- 家具 ----------
  const CH = portrait ? [-5.3, 1.0, 1.05] : [-8.6, 0.9, 1.0], SO = portrait ? [5.3, 2.4, -1.15] : [9.2, 1.9, -1.05], TB = portrait ? [-4.9, 4.2] : [-6.2, 4.2];
  g.add(sculpt('armchair', { pos: [CH[0], FLOOR, CH[1]], rotY: CH[2], tint: '#7e1f2b', bump: 0.35, scale: portrait ? 0.92 : 1 }));
  g.add(sculpt('sofa', { pos: [SO[0], FLOOR, SO[1]], rotY: SO[2], tint: '#cdb998', scale: portrait ? 0.8 : 0.95 }));
  { const s = new THREE.Group(); s.position.set(SO[0], FLOOR, SO[1]); s.rotation.y = SO[2]; s.scale.setScalar(portrait ? 0.8 : 0.95); g.add(s); s.userData.keep = true; s.userData.noTap = true;
    for (const [x, tint, rz, sc] of [[-1.75, '#2f5a4b', 0.12, 1.15], [-1.05, '#a33038', -0.16, 1.0], [1.8, '#c08a34', -0.1, 1.1]]) { const p = sculpt('pillow', { pos: [x, 2.0, 0.12], scale: sc, tint }); p.rotation.set(-0.3, 0, rz); s.add(p); }
    const thr = new THREE.PlaneGeometry(1.5, 1, 18, 40), pp = thr.attributes.position, path = [[1.52, 0.5], [1.5, 0.15], [1.46, -0.4], [1.15, -1.32], [1.3, -1.36], [2.0, -1.0], [2.8, -0.42], [2.9, -0.5]];   // 搭毯：从坐垫前沿搭到靠背
    const cv = new THREE.CatmullRomCurve3([[0, 0.62, 1.42], [0, 1.2, 1.38], [0, 1.53, 1.05], [0, 1.52, 0.2], [0, 1.72, -0.12], [0, 2.4, -0.36], [0, 2.86, -0.62], [0, 2.55, -1.3]].map((q) => new THREE.Vector3(...q)));
    for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), q = cv.getPointAt(0.5 - pp.getY(i)); const rp = Math.sin(x * 9 + pp.getY(i) * 5) * 0.025; pp.setXYZ(i, 0.95 + x + Math.sin(pp.getY(i) * 7) * 0.05, q.y + 0.05 + rp, q.z + 0.03 + rp); } thr.computeVertexNormals();
    const tm = new THREE.Mesh(thr, new THREE.MeshStandardMaterial({ map: TEX.knit('#efe6d6'), roughness: 1, side: THREE.DoubleSide })); tm.userData.keep = true; s.add(tm);
    s.add(sculpt('teddy', { pos: [0.1, 1.42, 0.25], scale: 0.95, rotY: 0.1, tap: null })); }
  g.add(sculpt('pouf', { pos: portrait ? [-4.6, FLOOR, 3.0] : [-6.3, FLOOR, 1.9], scale: portrait ? 0.7 : 0.82, tint: '#c39a4e' }));
  // 茶几
  const tb = new THREE.Group(); { const top = cyl(1.15, 1.15, 0.14, dark, 40); worldUV(top, 0.5); top.position.y = 1.0; tb.add(top); const r2 = cyl(0.8, 0.8, 0.08, dark, 32); r2.position.y = 0.34; tb.add(r2); for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5, l = cyl(0.075, 0.05, 1.0, bal, 10); l.position.set(Math.cos(a) * 0.82, 0.5, Math.sin(a) * 0.82); l.rotation.set(-Math.sin(a) * 0.14, 0, Math.cos(a) * 0.14); tb.add(l); } } tb.position.set(TB[0], FLOOR, TB[1]); g.add(tb);
  const T = new THREE.Vector3(TB[0], FLOOR + 1.07, TB[1]);
  // 落地灯在扶手椅后面
  const FLP = portrait ? [-6.6, -1.2] : [-10.6, -1.2], lampF = floorLamp(); lampF.position.set(FLP[0], FLOOR, FLP[1]); g.add(lampF);
  // 猫窝在炉火边
  const CT = portrait ? [-3.55, -2.6] : [-5.75, -2.55], kitty = new THREE.Group(); kitty.position.set(CT[0], FLOOR, CT[1]); kitty.rotation.y = 0.5; kitty.scale.setScalar(portrait ? 0.86 : 1); g.add(kitty);
  kitty.add(sculpt('catbed', { tint: '#6f8272', scale: 1.02 })); const cat = sculpt('cat', { pos: [0, 0.16, 0], scale: 0.86, fuzz: 1.4, bump: 0.25 }); kitty.add(cat);
  kitty.userData.keep = true; kitty.userData.tap = () => { if (kitty.userData.busy) return; kitty.userData.busy = true; sfx.purr(); tween(1.8, (k) => { cat.scale.y = 0.86 * (1 + 0.07 * Math.sin(k * 19) * (1 - k)); cat.rotation.y = Math.sin(k * 6.3) * 0.12; }, () => { kitty.userData.busy = false; }); };
  // 摇马
  const horse = asset('chalet', 'rockinghorse', { pos: portrait ? [3.7, FLOOR, -4.4] : [5.0, FLOOR, -5.2], rotY: portrait ? 2.55 : 2.6, scale: portrait ? 0.86 : 1.0 }); g.add(horse);
  horse.userData.tap = () => { if (horse.userData.busy) return; horse.userData.busy = true; sfx.rock(2.6, 6); tween(2.6, (k) => { horse.rotation.z = Math.sin(k * 19) * 0.14 * (1 - k); }, () => { horse.rotation.z = 0; horse.userData.busy = false; }); };
  const logs = logBasket(); logs.position.set(...(portrait ? [-2.35, FLOOR, -6.4] : [-4.9, FLOOR, -5.9])); logs.scale.setScalar(1.15); g.add(logs);
  // 窗台：灯笼、松果、望远镜
  const tele = new THREE.Group(); { const brass = std('#c39a4a', { metalness: 0.65, roughness: 0.3 }), tube = new THREE.Group(); for (const [r0, r1, l, y] of [[0.13, 0.13, 0.9, 0.25], [0.1, 0.1, 0.55, -0.42], [0.15, 0.15, 0.09, 0.7], [0.07, 0.07, 0.2, -0.78]]) { const c = cyl(r0, r1, l, l > 0.5 && y > 0 ? std('#7a2028', { roughness: 0.4 }) : brass, 20); c.position.y = y; tube.add(c); } tube.rotation.x = -1.0; tube.position.y = 2.15; tele.add(tube); tele.userData.tube = tube; for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.3, l = cyl(0.045, 0.035, 2.2, bal, 8); l.position.set(Math.cos(a) * 0.36, 1.03, Math.sin(a) * 0.36); l.rotation.set(-Math.sin(a) * 0.33, 0, Math.cos(a) * 0.33); tele.add(l); } }
  tele.position.set(...(portrait ? [-1.0, FLOOR, -6.6] : [3.1, FLOOR, -6.5])); if (!portrait) g.add(tele);
  // 流星：点望远镜，窗外划过一颗
  const met = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(-0.5, 0, 0), new THREE.MeshBasicMaterial({ map: canvasTex('meteor', [256, 32], (c) => { const q = c.createLinearGradient(0, 0, 256, 0); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.9, 'rgba(255,255,255,.9)'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.beginPath(); c.moveTo(0, 16); c.lineTo(236, 6); c.quadraticCurveTo(256, 16, 236, 26); c.fill(); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); met.visible = false; met.userData.keep = true; met.userData.noShadow = true; out.add(met);
  tele.userData.keep = true; tele.userData.tap = () => { if (met.visible) return; met.visible = true; sfx.chime(); met.scale.set(26, 0.9, 1); met.rotation.z = -0.42; tween(1.5, (k) => { const e = ease.out(k); met.position.set(-34 + e * 62, 62 - e * 28, -120); met.material.opacity = Math.sin(Math.PI * k); }, () => { met.visible = false; }); };
  const pl = plant(0, 1.1); pl.position.set(...(portrait ? [3.2, FLOOR, -6.9] : [-5.3, FLOOR, -7.2])); if (!portrait && !ONLINE) g.add(pl); if (ONLINE && !portrait) placeModel(g, 'DiffuseTransmissionPlant', { pos: new THREE.Vector3(6.0, FLOOR, -7.0), size: 1.9 });
  const la = floorLantern(pb, portrait ? 1.9 : 4.2, portrait ? -6.6 : -3.9), lb = floorLantern(pb, portrait ? -1.6 : -3.3, -6.9); g.add(la, lb);
  { const b = bookStack(4); b.position.set(...(portrait ? [-5.9, FLOOR, 2.6] : [-10.2, FLOOR, 2.8])); g.add(b); }
  const R = portrait ? 3.95 : 4.5, tr = train(R); tr.group.userData.noTap = true; tr.group.position.y = 0.045; tr.group.scale.y = 1; g.add(tr.group);

  // ---------- 圣诞的打扮 ----------
  const warm = ['#ffd38a', '#ffe6b8'], mix = ['#ff5a4a', '#ffd27a', '#5fd08a', '#6aa8ff', '#ffe9c8'];
  const mg = new THREE.Group(), mpb = new PB(); h.add(mg); mg.userData.noTap = true;
  garland(mg, mpb, catenary(-FW / 2 - 0.3, FH + 0.36, FD / 2 + 0.42, FW / 2 + 0.3, FH + 0.36, FD / 2 + 0.42, 0.4, 30), warm); garland(mg, mpb, [[-FW / 2 - 0.42, FH + 0.3], [-FW / 2 - 0.5, FH - 0.7], [-FW / 2 - 0.42, FH - 1.8]].map(([x, y]) => new THREE.Vector3(x, y, FD / 2 + 0.36)), warm); garland(mg, mpb, [[FW / 2 + 0.42, FH + 0.3], [FW / 2 + 0.5, FH - 0.7], [FW / 2 + 0.42, FH - 1.8]].map(([x, y]) => new THREE.Vector3(x, y, FD / 2 + 0.36)), warm);
  [['#a51f2b', '#f6f0e6'], ['#2f5d4b', '#f6f0e6'], ['#cfc1aa', '#a51f2b'], ['#a51f2b', '#f6f0e6']].slice(0, portrait ? 3 : 4).forEach(([a, b], i, arr) => { const s = new THREE.Group(); s.position.set((i - (arr.length - 1) / 2) * FW * 0.225, FH - 0.2, FD / 2 + 0.58); s.rotation.set(0, 0.12, (i % 2 - 0.5) * 0.08); const o = { noTap: true }; const x = sculpt('stocking', { tint: a, scale: 0.98 }), y = sculpt('cuff', { tint: b, scale: 0.92 }); Object.assign(x.userData, o); Object.assign(y.userData, o); s.add(x, y); s.userData.keep = true; s.userData.tap = (ctx, p) => { if (s.userData.busy) return; s.userData.busy = true; sfx.tap(1, 'swing'); const z0 = s.rotation.z; ctx.burst.emit(p, 26, '#ffe2a0', 1.4, 1); tween(1.5, (k) => { s.rotation.z = z0 + Math.sin(k * 16) * 0.2 * (1 - k); }, () => { s.rotation.z = z0; s.userData.busy = false; }); }; mg.add(s); });
  // 烟囱上的大花环
  { const w = new THREE.Group(), wp = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.2832; wp.push(new THREE.Vector3(Math.cos(a) * 1.0, Math.sin(a) * 1.0, 0)); } for (let k = 0; k < 2; k++) garland(w, mpb0(mpb, w, [0, FH + 2.5, FD * 0.3 + 0.18]), wp, warm); const bw = sculpt('bow', { pos: [0, -1.08, 0.3], scale: 1.7, tint: '#b3202c', rough: 0.5, fuzz: 0.6 }); bw.userData.noTap = true; w.add(bw); w.position.set(0, FH + 2.5, FD * 0.3 + 0.18); mg.add(w); w.userData.keep = false; }
  for (const [x, hh] of [[-FW * 0.42, 0.75], [-FW * 0.33, 0.5], [FW * 0.42, 0.85], [FW * 0.34, 0.55]]) mg.add(candle(mpb, x, FH + 0.3, FD / 2 - 0.2, hh));
  h.add(mpb.build(envUniforms(u)));
  // 灯串沿着椽子和阁楼栏杆走
  const lights = new THREE.Group(); g.add(lights); lights.userData.noTap = true;
  for (const s of [-1, 1]) for (const [a, b] of [[0.02, 0.36], [0.36, 0.7], [0.7, 0.98]]) stringLights(lights, pb, catenary(s * SX * a, roofY(SX * a) - 0.62, WZ + 0.55, s * SX * b, roofY(SX * b) - 0.62, WZ + 0.55, 0.42, 21), mix, 3, 0.075);
  if (!portrait) { const seg = 3; for (let i = 0; i < seg; i++) stringLights(lights, pb, catenary(LX + i * lw / seg, railY + 0.02, LZ + 0.16, LX + (i + 1) * lw / seg, railY + 0.02, LZ + 0.16, 0.34, 18), warm, 3, 0.06); stringLights(lights, pb, catenary(LX - 0.14, railY, LZ, LX - 0.14, railY, WZ + 0.4, 0.4, 24), warm, 3, 0.06); }
  // 窗前挂三颗纸星星灯
  const star = (r, col) => { const p = [], id = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, q = i % 2 ? r * 0.42 : r; p.push(Math.cos(a) * q, Math.sin(a) * q, 0); } p.push(0, 0, r * 0.32, 0, 0, -r * 0.32); for (let i = 0; i < 10; i++) { const n = (i + 1) % 10; id.push(i, n, 10, n, i, 11); } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); q.setIndex(id); const f = q.toNonIndexed(); f.computeVertexNormals(); return new THREE.Mesh(f, atm.lamp(new THREE.MeshStandardMaterial({ color: C(col), emissive: C('#ffb05a'), emissiveIntensity: 0.85, roughness: 0.8 }))); };
  for (const [x, y, r, c] of portrait ? [[-2.05, 8.3, 0.5, '#ffe6bd'], [2.15, 7.6, 0.58, '#ffd9a8']] : [[-3.6, 8.1, 0.62, '#ffe6bd'], [3.7, 8.5, 0.55, '#ffd9a8'], [-5.3, 7.0, 0.42, '#ffd0a0']]) { const s = new THREE.Group(), m = star(r, c); s.add(m); const cl = cyl(0.008, 0.008, 9, std('#c8b48a'), 4); cl.position.y = 4.5 + r; s.add(cl); s.position.set(x, FLOOR + y, WZ + 1.1); s.userData.keep = true; s.userData.noTap = true; g.add(s); pb.add(x, FLOOR + y, WZ + 1.3, C('#ffb060').multiplyScalar(0.3), r * 5, 5); }
  // 礼物堆：盒子大小、花纹各不相同，围着树放，有的叠着
  const G = [[-2.5, 1.9, 1.25, 0.95, 1.05, '#9c1f2a', '#e0b85a', 1, 0.35], [-1.35, 2.95, 0.85, 0.6, 0.8, '#2b5746', '#f2e8d6', 2, -0.25], [0.15, 3.15, 0.7, 0.5, 0.7, '#e3c48a', '#9c1f2a', 1, 0.7], [1.45, 2.75, 1.2, 0.75, 0.9, '#d9ccb6', '#a51f2b', 0, 0.3], [2.7, 1.6, 0.9, 1.15, 0.9, '#2f4a78', '#e8cf8c', 3, -0.35], [-3.3, 0.35, 0.8, 0.7, 0.8, '#efe3cf', '#2b5746', 2, 0.15], [3.2, 0.25, 0.75, 0.6, 0.75, '#a51f2b', '#f6efe0', 2, 0.5], [-0.65, 2.1, 0.6, 0.9, 0.6, '#c79a4a', '#7e1f2b', 0, 0.1], [2.15, 3.35, 0.5, 0.38, 0.5, '#2b5746', '#e0b85a', 3, 0.9]];
  // 留白：竖屏五盒，横屏六盒，树前面要看得见地毯
  const keepG = portrait ? [0, 1, 3, 4, 8] : [0, 1, 2, 3, 4, 8];
  for (const [x, z, w, hh, d, p, r, pat, ry] of G.filter((_, i) => keepG.includes(i))) { const b = gift(w, hh, d, p, r, pat, pat !== 1 || w < 1); b.position.set(x, FLOOR + 0.05, z); b.rotation.y = ry; g.add(b); }
  for (const [x, y, z, w, p, r, ry] of [[-2.5, 0.99, 1.9, 0.62, '#2f4a78', '#f2e8d6', 0.9]]) { const b = gift(w, w * 0.7, w, p, r, 3); b.position.set(x, FLOOR + 0.05 + y, z); b.rotation.y = ry; g.add(b); }
  { const orn = ['#a51f2b', '#d9ae4a', '#2f6a55', '#c9d2de']; for (const [x, z, i] of [[-0.5, 3.65, 0], [0.95, 3.6, 1], [-1.95, 3.55, 2], [3.45, 1.25, 1], [-3.55, 1.5, 3], [2.95, 2.75, 0]]) { const o = new THREE.Group(), b = sphere(0.17, std(orn[i], { metalness: 0.55, roughness: 0.18 }), 24), c = cyl(0.045, 0.045, 0.06, std('#e0c070', { metalness: 0.8, roughness: 0.3 }), 10); c.position.set(0.1, 0.14, 0); c.rotation.z = -0.6; o.add(b, c); o.position.set(x, FLOOR + 0.22, z); o.userData.keep = true; o.userData.tap = () => hop(o, 0.5, 0.45); g.add(o); } }
  const sm = sculpt('snowman', { pos: portrait ? [4.7, FLOOR, 1.6] : [5.7, FLOOR, 3.4], rotY: -0.55, scale: portrait ? 0.62 : 0.8 }); sm.userData.tap = () => hop(sm, 0.4); g.add(sm);
  // 茶几上：旋转木马八音盒、热可可、饼干
  const car = carousel(pb, portrait ? 0.72 : 0.85); car.position.copy(T).add(new THREE.Vector3(-0.1, 0, -0.3)); g.add(car);
  car.userData.tap = () => { if (car.userData.busy) return; car.userData.busy = true; const len = sfx.musicBox() || 6, spin = car.userData.spin, ry = spin.rotation.y; tween(len, (k) => { spin.rotation.y = ry + k * len * 1.2; spin.children.forEach((c, i) => { if (c.userData.bob) c.position.y = c.userData.bob + Math.sin(k * len * 4 + i) * 0.05; }); }, () => { car.userData.busy = false; }); };
  { const p = plate(0.36, '#f4ede0'); p.position.copy(T).add(new THREE.Vector3(0.45, 0.02, 0.45)); g.add(p); for (let i = 0; i < 6; i++) { const s = new THREE.Shape(); for (let k = 0; k <= 10; k++) { const a = k * Math.PI / 5, q = k % 2 ? 0.06 : 0.13; s[k ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } const c = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.025, bevelSize: 0.012, bevelThickness: 0.01, bevelSegments: 2 }), std('#b87a3e', { roughness: 0.85 })); c.rotation.x = -Math.PI / 2; c.position.set(T.x + 0.45 + Math.cos(i * 1.25) * 0.16, T.y + 0.07 + i * 0.018, T.z + 0.45 + Math.sin(i * 1.25) * 0.16); g.add(c); }
    for (const [x, z, c] of [[-0.6, 0.45, '#a33038'], [-0.25, 0.68, '#e9dfcf']]) { const m = mug(c); m.scale.setScalar(1.15); m.position.set(T.x + x, T.y, T.z + z); m.rotation.y = x * 4; g.add(m); for (let k = 0; k < 4; k++) { const s = roundBox(0.07, 0.06, 0.07, 0.02, std('#fffaf0', { roughness: 1 })); s.position.set(T.x + x + Math.cos(k * 1.6) * 0.06, T.y + 0.34, T.z + z + Math.sin(k * 1.6) * 0.06); g.add(s); } steam(pb, T.x + x, T.y + 0.4, T.z + z, 10); } }

  // ---------- 你们的照片：夹在阁楼栏杆的绳子上，还有壁炉台上的两个相框 ----------
  const slots = [], paper = std('#f6f0e4', { roughness: 0.9 }), peg = std('#c79a5e', { roughness: 0.7 }), nP = portrait ? 3 : 6;
  const slot = (parent, w, x, y, z, frameM, rx = 0, rz = 0) => { const o = new THREE.Group(), polar_ = !frameM; o.add(polar_ ? box(w * 1.16, w * 1.36, 0.025, paper, 0, -w * 0.1, -0.02) : roundBox(w * 1.24, w * 1.24, 0.09, 0.03, frameM)); const pic = new THREE.Mesh(new THREE.PlaneGeometry(w, w), new THREE.MeshStandardMaterial({ color: C('#8d8478'), roughness: 0.75 })); pic.position.z = polar_ ? 0.002 : 0.056; o.add(pic); if (polar_) o.add(box(0.07, 0.2, 0.08, peg, 0, w * 0.6, 0.01)); o.position.set(x, y, z); o.rotation.set(rx, 0, rz); o.userData.keep = true; o.userData.noTap = false; o.visible = false; parent.add(o); slots.push({ o, pic }); return o; };
  { const w = portrait ? 0.82 : 0.88, X0 = portrait ? 3.05 : LX + 0.25, L = portrait ? 3.6 : lw - 0.7, y0 = FLOOR + (portrait ? 5.5 : LY - 0.55), rz = portrait ? WZ + 0.16 : LZ + 0.24; const rope = catenary(X0, y0 + 0.62, rz, X0 + L, y0 + 0.62, rz, 0.28, 24); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rope), 40, 0.012, 4), std('#d8c49a'))); for (let i = 0; i < nP; i++) { const k = (i + 0.5) / nP; slot(g, w, X0 + k * L, y0 + 0.62 - Math.sin(k * Math.PI) * 0.28 - w * 0.62, rz + 0.02, null, 0, (i % 2 - 0.5) * 0.09); }
    const gold = std('#c39a4a', { metalness: 0.55, roughness: 0.35 }); slot(h, 0.85, -0.62, FH + 0.86, FD / 2 - 0.12, gold, -0.12); slot(h, 0.7, 0.55, FH + 0.78, FD / 2 - 0.05, std('#4a2c1e', { roughness: 0.4 }), -0.12); }

  // ---------- 灯光 ----------
  const hp = new THREE.Vector3(0, 1.7, FD / 2 + 1.7).applyAxisAngle(new THREE.Vector3(0, 1, 0), HR).add(new THREE.Vector3(HX, FLOOR, HZ));
  const fire = new THREE.PointLight(C('#ff9448'), 24, 30, 1.2); fire.position.copy(hp);
  const treeL = new THREE.PointLight(C('#ffd09a'), 20, 22, 1.55); treeL.position.set(0, FLOOR + 3.4, 2.4);
  const lampA = new THREE.PointLight(C('#ffb468'), 15, 13, 1.6); lampA.position.set(FLP[0], FLOOR + 4.1, FLP[1] + 0.4);
  const lampB = new THREE.PointLight(C('#ffb468'), 5, 12, 1.5); lampB.position.set(lpX + 0.5, FLOOR + LY + 1.9, LZ - 1.5);
  const lampC = new THREE.PointLight(C('#ffbf78'), 6, 10, 1.4); lampC.position.set(lx - 0.4, FLOOR + LY - 1.3, LZ - 1.2);
  fire.castShadow = true; fire.shadow.mapSize.set(small ? 512 : 1024, small ? 512 : 1024); fire.shadow.radius = 5; fire.shadow.bias = -0.003; fire.shadow.normalBias = 0.04;
  if (!small) { treeL.castShadow = true; treeL.shadow.mapSize.set(512, 512); treeL.shadow.radius = 5; treeL.shadow.bias = -0.004; treeL.shadow.normalBias = 0.05; }
  g.add(fire, treeL, lampA, lampB, lampC);
  pb.add(FLP[0], FLOOR + 4.4, FLP[1], C('#ffb060').multiplyScalar(0.34), 3.0, 5); if (!portrait) pb.add(lpX, FLOOR + LY + 0.85, LZ - 0.7, C('#ffb060').multiplyScalar(0.3), 2.1, 5);
  for (let i = 0; i < (small ? 40 : 80); i++) pb.add((Math.random() - 0.5) * 18, FLOOR + 0.5 + Math.random() * 8, WZ + 2 + Math.random() * 9, C('#ffd8a8').multiplyScalar(0.16), 0.05, 0);

  // 接触阴影
  { const F = FLOOR + 0.012, put = (m, x, y, z) => { m.position.set(x, y, z); g.add(m); return m; };
    put(edge(SX * 2, 1.8, 0.5), 0, F, WZ + 0.9).rotation.x = -Math.PI / 2; for (const s of [-1, 1]) put(edge(DEPTH, 1.6, 0.45), s * (SX - 0.8), F, WZ + DEPTH / 2).rotation.set(-Math.PI / 2, 0, -s * Math.PI / 2);
    for (const [x, z, w, d, r, k] of [[CH[0], CH[1], 3.4, 3.2, CH[2], 0.7], [SO[0], SO[1], 6.6, 3.6, SO[2], 0.7], [TB[0], TB[1], 3, 3, 0, 0.5], [pno.position.x, pno.position.z, PW + 1.4, 2.8, pno.rotation.y, 0.7], [CT[0], CT[1], 3.2, 3.2, 0, 0.55]]) put(blob(w, d, k), x, F, z).rotation.z = r;
    put(blob(7.6, 7.6, 0.62), 0, FLOOR + 0.05, 0); }

  // ---------- 点一点 ----------
  const swK = { lampA: 1, lampB: 1 }, cur = { lampA: 1, lampB: 1 };
  const lampTap = (key, o) => { const ms = []; o.traverse((q) => { if (q.material?.emissive && q.material.emissiveIntensity > 0.1) ms.push([q.material, q.material.emissiveIntensity]); }); o.userData.keep = true; o.userData.tap = () => { swK[key] = swK[key] ? 0 : 1; sfx.switch(); for (const [m, e] of ms) m.emissiveIntensity = swK[key] ? e : 0.03; }; };
  lampTap('lampA', lampF); if (!portrait) lampTap('lampB', lp);
  const btn = new THREE.Mesh(new THREE.BoxGeometry(ow * 2.1, oh + ow, 0.5), new THREE.MeshBasicMaterial({ visible: false })); btn.position.set(0, (oh + ow) / 2, 0.6); btn.userData.keep = true; btn.userData.noPulse = true; h.add(btn);
  btn.userData.tap = (ctx) => { const on = ctx.scenes.toggleFire(); if (on) { sfx.fireOn(); for (let i = 0; i < 3; i++) setTimeout(() => ctx.burst.emit(hp, 50, '#ffa040', 2, 2.4), i * 120); } else sfx.fireOff(); };
  tr.cars.userData.noPulse = true; tr.cars.userData.tap = (ctx) => { if (ctx.scenes.toggleTrain()) sfx.whistle(); else sfx.tick(); };
  finish(g, floor, rug);
  g.add(pb.build(envUniforms(u)));

  g.userData = {
    portraitZoom: 0.25, portraitLift: 0.5, maxZoom: 1.08, tiltMin: -0.04, rotK: 1, rotMax: 0, viewLimit: 0.92, reflect: 0.16, bloom: 0.72, bright: true, realistic: true, train: tr, fog: atm.fog, trainY: FLOOR - 0.0, slots, indoor: true, fire: 1,
    body: [[0.16, 0.34, 0.2], 1.0],
    daylight: (day, dusk, k) => { atm.update(day, dusk, k); moon.userData.set(Math.max(0, 1 - day * 1.5 - dusk)); for (const q in swK) cur[q] += (swK[q] - cur[q]) * 0.2; lampA.intensity *= cur.lampA * (1 - 0.65 * day); lampB.intensity *= cur.lampB * (1 - 0.55 * day); lampC.intensity *= 1 - 0.5 * day; treeL.intensity *= 1 - 0.4 * day; ember.emissiveIntensity = 1.1 * u.uFireFade.value * k; },
    lights: { fire: [fire, 13], tree: [treeL, 17], lampA: [lampA, 9], lampB: [lampB, 5], lampC: [lampC, 6] },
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
  for (const o of noCast) o.castShadow = false;
}
