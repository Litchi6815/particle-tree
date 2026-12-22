// 场景里的照片：几张歪着的拍立得、明信片、摊开的相册，配着那个地方本来就会有的东西（年橘、皮箱、信箱、灯牌……）。
// 规矩：不摆单独一张端端正正的大相框；旁边不放蜡烛、花盆和供品；离火远远的；也不用杆子拉绳晾着。
// 模型在 tools/blender/snap.py，这里的位置要和那边对得上。每个函数往 slots 里登记照片，SceneSet.setPhotos 会填上真的；
// 照片还不够的时候，卡片上是手画的小涂鸦。
import * as THREE from 'three';
import { C, canvasTex } from './scenekit.js';
import { seeded } from './world.js';
import { asset, papery } from './models.js';
import { tween, ease, sfx } from './interact.js';

const PI = Math.PI;
const hold = (parent, x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0) => { const g = new THREE.Group(); g.rotation.order = 'YXZ'; g.position.set(x, y, z); g.rotation.set(rx, ry, 0); g.scale.setScalar(s); g.userData.keep = g.userData.noTap = true; parent.add(g); return g; };
const piece = (g, name, tint, onLoad) => { const o = asset('snap', name, { tap: false, tint, onLoad }); g.add(o); return o; };

// ---------- 涂鸦：蜡笔画的小画，底色、图形都很淡 ----------
const HEART = 'M128 204C66 158 40 122 50 86c10-34 58-40 78 4 20-44 68-38 78-4 10 36-16 72-78 118Z', STAR = 'M0-40 11-13 40-11 17 7 25 36 0 19-25 36-17 7-40-11-11-13Z';
const DOODLES = [
  ['#fbe2df', (d) => { d.fill(HEART, '#e2596c'); d.line('M80 88c-10 12-8 28 2 40', '#fff4f0', 10); }],
  ['#d9ebf6', (d) => { d.fill('M150 60a46 46 0 1 0 .1 0Z', '#f6c544'); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI; d.line(`M${150 + Math.cos(a) * 60} ${106 + Math.sin(a) * 60}L${150 + Math.cos(a) * 80} ${106 + Math.sin(a) * 80}`, '#f0ab36', 8); } d.line('M134 100v6M166 100v6M136 120q14 14 28 0', '#9a5a24', 6); d.fill('M50 196a30 30 0 0 1 6-59 42 42 0 0 1 80-4 32 32 0 0 1 16 63Z', '#ffffff'); }],
  ['#fdf0d6', (d) => { d.fill('M60 74 78 112Q60 140 70 170 90 208 128 208t58-38q10-30-8-58l18-38-42 18q-26-8-52 0Z', '#ee9a4e'); d.line('M106 142v10M150 142v10', '#5a3420', 9); d.line('M128 164v8q-10 12-20 4M128 172q10 12 20 4M84 160l-34-6M84 172l-32 8M172 160l34-6M172 172l32 8M116 100v16M128 96v18M140 100v16', '#8a4a24', 5); d.fill('M120 158h16l-8 9Z', '#e2596c'); }],
  ['#e0f0df', (d) => { d.line('M128 128v86M128 200q-40-4-44-40M128 188q36-6 42-36', '#5a9a5c', 9); d.fill('M88 62q14 6 20 20 4-22 20-34 16 12 20 34 6-14 20-20 10 76-40 76T88 62Z', '#ee7f96'); d.line('M112 96q2 18 10 26M146 96q-2 18-10 26', '#c8506c', 5); }],
  ['#3d4a80', (d) => { d.fill('M150 50a80 80 0 1 0 50 118A70 70 0 0 1 150 50Z', '#f8dc86'); d.line('M96 132q8 8 16 0M112 164q8 6 16 0', '#a8783a', 6); for (const [x, y, k] of [[196, 78, 0.5], [52, 62, 0.34], [214, 134, 0.3]]) d.fill(STAR, '#fff0b8', x, y, k); }],
  ['#fde4cf', (d) => { d.fill('M66 122h124v90H66Z', '#fbf6ea'); d.fill('M46 128 128 60l82 68Z', '#d8604c'); d.fill('M112 160h34v52h-34Z', '#7aa8b8'); d.fill('M76 140h26v24H76ZM156 140h26v24h-26Z', '#f6c95a'); d.fill(HEART, '#e2596c', 150, 18, 0.18); d.line('M168 88V62h16v40', '#a8553a', 8); }],
  ['#eef0fa', (d) => { [['#e2596c', 88], ['#f0963e', 74], ['#f4c844', 60], ['#6ab07a', 46], ['#5a94cc', 32]].forEach(([c, r]) => d.line(`M${128 - r} 168a${r} ${r} 0 0 1 ${2 * r} 0`, c, 13)); for (const x of [30, 176]) d.fill(`M${x} 196a18 18 0 0 1 6-34 24 24 0 0 1 42 0 18 18 0 0 1 4 34Z`, '#ffffff'); }],
  ['#fff3d8', (d) => { d.fill('M114 190h28v28h-28Z', '#9a6238'); for (const [y, w] of [[104, 40], [146, 56], [194, 70]]) d.fill(`M128 ${y - 60}L${128 + w} ${y}H${128 - w}Z`, '#4f9a62'); d.fill(STAR, '#f6c544', 128, 44, 0.55); for (const [x, y, c] of [[116, 92, '#e2596c'], [142, 130, '#f6c544'], [104, 138, '#5a94cc'], [128, 172, '#e2596c'], [160, 180, '#ee9a4e'], [92, 184, '#f6c544']]) d.fill(`M${x} ${y - 7}a7 7 0 1 0 .1 0Z`, c); }],
];
const doodle = (n) => canvasTex('doodle' + n % DOODLES.length, [256, 256], (c, W) => {
  const r = seeded(31 + n), [paper, draw] = DOODLES[n % DOODLES.length], q = (k) => (r() - 0.5) * k; c.fillStyle = paper; c.fillRect(0, 0, W, W); c.lineCap = c.lineJoin = 'round';
  const at = (f, x, y, k, j) => { c.save(); c.translate(x + q(j), y + q(j)); c.scale(k, k); f(); c.restore(); };
  draw({ fill: (p, col, x = 0, y = 0, k = 1) => { const s = new Path2D(p); at(() => { c.fillStyle = col; c.fill(s); }, x, y, k, 0); for (let i = 0; i < 3; i++) at(() => { c.globalAlpha = 0.5; c.strokeStyle = col; c.lineWidth = 5; c.stroke(s); }, x, y, k, 5); }, line: (p, col, w) => { const s = new Path2D(p); for (let i = 0; i < 3; i++) at(() => { c.globalAlpha = 0.62; c.strokeStyle = col; c.lineWidth = w * (0.75 + r() * 0.3); c.stroke(s); }, 0, 0, 1, 2.4); } });
  c.fillStyle = paper; for (let i = 0; i < 2600; i++) { c.globalAlpha = r() * 0.4; c.fillRect(r() * W, r() * W, 1 + r() * 2.5, 1 + r() * 2.5); }
});

// ---------- 一张照片 ----------
// 晚上的场景里照片自己带一点点光，不然会糊成一块黑
function print(slots, o, geo) {
  const spare = doodle(slots.length), pic = new THREE.Mesh(geo, papery(new THREE.MeshStandardMaterial({ map: spare, emissiveMap: spare, emissive: C('#ffffff'), emissiveIntensity: 0.16, roughness: 0.6 })));
  pic.userData.noShadow = true; o.add(pic); o.userData.keep = true; slots.push({ o, pic, spare }); return pic;
}
// 相纸是微微卷起来的，照片跟着一起弯
const curl = (y) => 0.045 * ((0.6 - y) / 1.2) ** 2;
let bent;
const bentGeo = () => { if (!bent) { bent = new THREE.PlaneGeometry(0.86, 0.86, 1, 8).translate(0, 0.08, 0); const p = bent.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, curl(p.getY(i)) + 0.0145); bent.computeVertexNormals(); } return bent; };
// 拍立得：w 宽（高是宽的 1.2 倍）。kind：0 平放、插着；1 黄、2 粉、3 绿胶带贴着；4 图钉；5 红绳挂着
export function snap(slots, parent, [x, y, z = 0, w = 0.5, rz = 0, kind = 0, ry = 0, rx = 0]) {
  const o = new THREE.Group(); o.rotation.order = 'YXZ'; o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.setScalar(w);
  o.add(asset('snap', 'snap' + kind, { tap: false, shadow: false })); print(slots, o, bentGeo()); parent.add(o); return o;
}
const snaps = (slots, g, list) => list.map((a) => snap(slots, g, a));
// 墙上的小相框
export function wallFrame(slots, parent, x, y, z, w = 1, tint = '#7a4a2c', ry = 0) {
  const o = new THREE.Group(); o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(w); o.add(asset('memo', 'frame', { tap: false, shadow: false, tint: { frame: tint } }));
  print(slots, o, new THREE.PlaneGeometry(0.985, 0.985)).position.z = 0.052; parent.add(o); return o;
}

// ---------- 摆照片的东西。都收 { ry 朝向, s 大小, tint 换颜色, onLoad } ----------
// 拍立得相机：照片正从顶上吐出来，点一下机身再拍一张
export function bigCam(slots, parent, x, y, z, { ry = 0, s = 1, tint, around = [] } = {}) {
  const g = hold(parent, x, y, z, ry, s); piece(g, 'bigcam', tint); const p = snap(slots, g, [0, 1.86, -0.02, 1.0, 0, 0, 0, -0.03]); snaps(slots, g, around);
  g.userData.tap = (ctx) => { if (g.userData.busy) return; g.userData.busy = true; sfx.tick(); ctx.burst.emit(g.localToWorld(new THREE.Vector3(0.66, 1.17, 0.5)), 26, '#ffffff', 1.6, 0.7); tween(1.9, (t) => { p.position.y = 1.86 - 0.92 * (t < 0.12 ? ease.inOut(t / 0.12) : 1 - ease.inOut((t - 0.12) / 0.88)); }, () => { p.position.y = 1.86; g.userData.busy = false; sfx.chime?.(); }); };
  return g;
}
// 明信片架：三层，点一下转一圈。turn 是平时停住的角度
export function postcards(slots, parent, x, y, z, { ry = 0, s = 1, tint = '#c8402f', turn = -0.42 } = {}) {
  const g = hold(parent, x, y, z, ry, s), spin = new THREE.Group(); spin.rotation.y = turn; g.add(spin); piece(g, 'spinfoot'); piece(spin, 'spinrack', { rackpaint: tint });
  for (const [t, k, rz] of [[1, 0, 0.03], [2, 0, -0.04], [1, 1, -0.03], [0, 0, 0.05], [2, 1, 0.04], [0, 1, -0.05]]) { const a = k * PI / 2; snap(slots, hold(spin, Math.sin(a) * 0.5, [1.0, 1.86, 2.72][t], Math.cos(a) * 0.5, a, 1, -0.12), [0, 0, -0.016, 0.62, rz]); }
  g.userData.tap = () => { if (g.userData.busy) return; g.userData.busy = true; sfx.tick(); tween(2.4, (t) => { spin.rotation.y = turn - ease.out(t) * 2 * PI; }, () => { spin.rotation.y = turn; g.userData.busy = false; }); };
  return g;
}
// 摊开的手工相册，每页两张，空处画着小图案。rx 往后靠
const pageArt = (k) => canvasTex('page' + k, [512, 608], (c, W, H) => {
  const p = (d, col, x, y, s, w) => { c.save(); c.translate(x, y); c.scale(s, s); const q = new Path2D(d); if (w) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke(q); } else { c.fillStyle = col; c.fill(q); } c.restore(); };
  if (k) { p(HEART, '#f2e8d8', 40, 440, 0.42); p(HEART, '#e2596c', 122, 398, 0.26); p('M0 0q30-26 60 0t60 0 60 0', '#f2e8d8', 300, 96, 0.9, 9); p('M0 0q30-26 60 0t60 0', '#f2e8d8', 318, 134, 0.9, 9); p(STAR, '#f6c544', 442, 196, 0.8); }
  else { p(STAR, '#f6c544', 384, 90, 1.1); p(STAR, '#f2e8d8', 446, 160, 0.6); p('M0 0q30-26 60 0t60 0 60 0', '#f2e8d8', 50, 470, 0.9, 9); p('M0 0q30-26 60 0t60 0', '#f2e8d8', 62, 508, 0.9, 9); p(HEART, '#e2596c', 60, 376, 0.26); }
});
export function album(slots, parent, x, y, z, { ry = 0, rx = 0, s = 1, tint } = {}) {
  const g = hold(parent, x, y, z, ry, s, rx); piece(g, 'album', tint);
  const page = [-1, 1].map((d) => { const q = hold(g, 0, 0, 0, -d * 0.2), art = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 1.14), new THREE.MeshStandardMaterial({ map: pageArt(d > 0 ? 1 : 0), transparent: true, depthWrite: false, roughness: 0.9 })); art.position.set(d * 0.505, 0, 0.036); q.add(art); return q; });
  snap(slots, page[0], [-0.68, 0.24, 0.042, 0.5, 0.07, 1]); snap(slots, page[1], [0.66, -0.2, 0.042, 0.52, -0.06, 3]); snap(slots, page[1], [0.27, 0.27, 0.048, 0.44, 0.08, 2]); snap(slots, page[0], [-0.3, -0.27, 0.048, 0.46, -0.09, 2]); return g;
}
// 年橘：红绳挂着的拍立得，像挂红包那样挂在枝头
export function kumquat(slots, parent, x, y, z, { ry = 0, s = 1, tint } = {}) {
  const g = hold(parent, x, y, z, ry, s); piece(g, 'kumquat', tint);
  for (const [a, h, rz] of [[-0.42, 0.24, 0.07], [0.5, 0.06, -0.08], [-0.08, -0.34, 0.03], [1.25, 0.42, 0.06], [-1.2, -0.2, -0.06]]) { const r = Math.sqrt(Math.max(0.2, 1 - h * h)) * 0.95; snap(slots, g, [Math.sin(a) * r, 1.9 + h, Math.cos(a) * r, 0.42, rz, 5, a * 0.75, -0.05]); }
  return g;
}
// 挂在真的树枝上：list = [枝头的位置 x, y, z, 大小, 歪多少]，face 是照片朝哪边
export function hang(slots, parent, x, y, z, { ry = 0, s = 1, list, face = 0 } = {}) {
  const g = hold(parent, x, y, z, ry, s); for (const [a, b, c, w, rz] of list) snap(slots, g, [a, b - 0.95 * w, c + 0.02, w, rz, 5, face]); return g;
}
// 竹格架：香囊中间夹着照片
export function sachets(slots, parent, x, y, z, { ry = 0, s = 1 } = {}) {
  const g = hold(parent, x, y, z, ry, s); piece(g, 'sachetrack'); snaps(slots, hold(g, 0, 0, 0, 0, 1, -0.13), [[0.02, 1.96, 0.06, 0.6, -0.05, 1], [-0.31, 1.33, 0.066, 0.48, 0.07, 3], [0.35, 1.36, 0.06, 0.48, -0.08, 2]]); return g;
}
// 爱心灯牌：七张拼成一颗心
export function heartSign(slots, parent, x, y, z, { ry = 0, s = 1, tint, onLoad } = {}) {
  const g = hold(parent, x, y, z, ry, s); piece(g, 'heartsign', tint, onLoad);
  snaps(slots, g, [[0, 1.8, 0.118, 0.5, -0.03, 2], [-0.54, 2.2, 0.1, 0.47, 0.09, 1], [0.54, 2.2, 0.1, 0.47, -0.08, 3], [-0.6, 1.71, 0.12, 0.45, -0.07, 3], [0.6, 1.71, 0.12, 0.45, 0.08, 1], [-0.24, 1.29, 0.14, 0.43, 0.06, 1], [0.27, 1.3, 0.146, 0.43, -0.07, 2]]); return g;
}
// 弯弯的月亮：布兔子坐在月牙里，抱着一张，月亮上和云上还有几张
export function moonSeat(slots, parent, x, y, z, { ry = 0, s = 1 } = {}) {
  const g = hold(parent, x, y, z, ry, s); piece(g, 'moonseat'); piece(hold(g, 0.42, 0.62, 0.06, -0.1, 1.15), 'bunny');
  snaps(slots, g, [[0.38, 0.98, 0.46, 0.46, -0.1, 0, -0.1, -0.12], [0.3, 2.62, 0.04, 0.5, 0.05, 5], [-0.62, 2.72, 0.25, 0.46, -0.16, 1], [-0.62, 1.0, 0.31, 0.46, 0.14, 2]]); return g;
}
// 人字牌：上面一行字，下面四张合影
export function signBoard(slots, parent, x, y, z, { ry = 0, s = 1, tint, title = '' } = {}) {
  const g = hold(parent, x, y, z, ry, s); piece(g, 'aboard', tint); const f = hold(g, 0, 0, 0.36, 0, 1, -0.17);
  if (title) { const t = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 0.32), new THREE.MeshStandardMaterial({ map: canvasTex('sign' + title, [768, 192], (c, W, H) => { c.fillStyle = '#ffe2a0'; c.textAlign = 'center'; c.textBaseline = 'middle'; const n = title.length, px = 128; c.font = `700 ${px}px "Tree Serif","Noto Serif SC","Songti SC","SimSun",serif`; [...title].forEach((ch, i) => c.fillText(ch, W / 2 + (i - (n - 1) / 2) * px * 1.16, H / 2 + 4)); for (const d of [-1, 1]) { c.save(); c.translate(W / 2 + d * (n / 2 * px * 1.16 + 28), H / 2); c.scale(0.5, 0.5); c.fill(new Path2D(STAR)); c.restore(); } }), transparent: true, depthWrite: false, roughness: 0.6 })); t.position.set(0, 1.955, 0.03); f.add(t); }
  snaps(slots, f, [[-0.33, 1.44, 0.03, 0.55, 0.05, 1], [0.33, 1.46, 0.03, 0.55, -0.04, 3], [0.32, 0.83, 0.036, 0.55, 0.05, 2], [-0.33, 0.8, 0.036, 0.55, -0.06, 4]]); return g;
}
// 旧皮箱：盖子里别着五张
export function suitcase(slots, parent, x, y, z, { ry = 0, s = 1, tint } = {}) {
  const g = hold(parent, x, y, z, ry, s); piece(g, 'suitcase', tint);
  snaps(slots, hold(g, 0, 0.46, -0.57, 0, 1, -0.3), [[-0.02, 0.8, -0.1, 0.48, 0.04, 4], [-0.56, 0.76, -0.112, 0.46, 0.09, 1], [0.55, 0.78, -0.112, 0.46, -0.07, 2], [-0.3, 0.4, -0.085, 0.44, -0.08, 3], [0.3, 0.4, -0.085, 0.44, 0.1, 1]]); return g;
}
// 信箱：寄来的照片塞得满满的，从箱口探出来
export function mailbox(slots, parent, x, y, z, { ry = 0, s = 1 } = {}) {
  const g = hold(parent, x, y, z, ry, s); piece(g, 'mailbox'); snaps(slots, g, [[0.0, 1.98, 0.76, 0.56, 0.02, 0, 0, -0.3], [-0.31, 1.9, 0.71, 0.5, 0.36, 0, 0, -0.3], [0.32, 1.9, 0.7, 0.5, -0.38, 0, 0, -0.3]]); return g;
}
// 春天的单车：照片插在车筐的花后面。face 是照片朝哪边
export function bicycle(slots, parent, x, y, z, { ry = 0, s = 1, face = -ry, tint } = {}) {
  const g = hold(parent, x, y, z, ry, s); piece(g, 'bicycle', tint); snaps(slots, hold(g, 0.86, 1.49, 0, face), [[0.02, 0.44, -0.06, 0.54, 0.02], [-0.3, 0.36, -0.11, 0.48, 0.3], [0.34, 0.37, -0.1, 0.48, -0.3]]);
  g.userData.tap = () => { if (g.userData.busy) return; g.userData.busy = true; sfx.chime(); tween(0.9, (t) => { g.rotation.z = Math.sin(t * PI * 5) * 0.03 * (1 - t); }, () => { g.rotation.z = 0; g.userData.busy = false; }); }; return g;
}
// 单独的小物件：小相机、登山包、长椅、老相机……和照片摆在一起
export const thing = (parent, name, x, y, z, { ry = 0, s = 1, rx = 0, tint } = {}) => { const g = hold(parent, x, y, z, ry, s, rx); g.userData.noTap = false; g.add(asset('snap', name, { tint })); return g; };
