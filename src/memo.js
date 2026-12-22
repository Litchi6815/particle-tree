// 摆照片的家具：相框、立式相框、画架、屏风、宫灯、展示栏。照片都镶在框里，放在它该在的地方。
// 每个函数往 slots 里登记照片的位置，SceneSet.setPhotos 会填上真的照片；没有照片的格子先藏着。
import * as THREE from 'three';
import { C } from './scenekit.js';
import { asset } from './models.js';

const hold = (parent, x, y, z, ry = 0, s = 1) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); g.userData.keep = g.userData.noTap = true; parent.add(g); return g; };
// 一张照片：w 见方，可以带框。lit 是灯里透光的画屏
function slot(slots, parent, { w = 1, x = 0, y = 0, z = 0, ry = 0, rx = 0, model = null, tint, dz = 0, glow = 0, shadow = true }) {
  const o = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: C('#8d8478'), roughness: 0.7 }), pic = new THREE.Mesh(new THREE.PlaneGeometry(0.985, 0.985), m);
  if (model) o.add(asset('memo', model, { tap: false, shadow, tint: tint ? { frame: tint } : {} }));
  pic.position.z = dz; o.add(pic); o.position.set(x, y, z); o.rotation.set(rx, ry, 0); o.scale.setScalar(w); o.userData.keep = true; o.visible = false; parent.add(o);
  if (glow) { m.emissive = C('#ffffff'); m.emissiveIntensity = glow; pic.onBeforeRender = () => { if (m.emissiveMap !== m.map) { m.emissiveMap = m.map; m.needsUpdate = true; } }; }
  slots.push({ o, pic }); return o;
}
export const wallFrame = (slots, parent, x, y, z, w = 1, ry = 0, tint = '#7a4a2c') => slot(slots, parent, { w, x, y, z, ry, model: 'frame', tint, dz: 0.052, shadow: false });
// 桌上的立式相框
export function standFrame(slots, parent, x, y, z, ry = 0, w = 0.7, tint = '#7a4a2c') {
  const g = hold(parent, x, y, z, ry, w), o = slot(slots, g, { model: null }); o.add(asset('memo', 'standframe', { tap: false, shadow: false, tint: { frame: tint } }));
  const pic = slots.at(-1).pic; pic.position.set(0, 0.73, 0.052); const t = new THREE.Group(); t.rotation.x = -0.17; o.remove(pic); t.add(pic); o.add(t); return g;
}
// 画架上搁一幅带框的照片
export function easel(slots, parent, x, y, z, ry = 0, s = 1, tint = '#8a5a36') {
  const g = hold(parent, x, y, z, ry, s); g.add(asset('memo', 'easel', { tap: false })); slot(slots, g, { w: 1.25, y: 1.86, z: 0.12, rx: -0.18, model: 'frame', tint, dz: 0.052 }); return g;
}
// 折屏：n 扇，一折一折立着，每扇两幅
export function screen(slots, parent, x, y, z, ry = 0, n = 3, s = 1, tint = {}, bend = 0.32) {
  const g = hold(parent, x, y, z, ry, s), W = 1.4; let px = -W * Math.cos(bend) * n / 2, pz = 0; const up = [], low = [];
  for (let i = 0; i < n; i++) { const a = i % 2 ? -bend : bend, dx = Math.cos(a) * W, dz = -Math.sin(a) * W, p = hold(g, px + dx / 2, 0, pz + dz / 2, a); px += dx; pz += dz; p.add(asset('memo', 'screenpanel', { tap: false, tint })); up.push([p, 2.62]); low.push([p, 1.42]); }
  for (const [p, h] of [...up, ...low]) slot(slots, p, { y: h, dz: 0.066, w: 1 }); return g;
}
// 宫灯：四面画屏里透出暖光
export function palaceLamp(slots, parent, x, y, z, ry = 0, s = 1, onLoad) {
  const g = hold(parent, x, y, z, ry, s); g.add(asset('memo', 'palacelamp', { tap: false, onLoad })); for (const a of [0, Math.PI / 2, -Math.PI / 2, Math.PI]) slot(slots, g, { w: 0.97, x: Math.sin(a) * 0.565, z: Math.cos(a) * 0.565, y: 2.55, ry: a, glow: 0.42 }); return g;
}
export function board(slots, parent, x, y, z, ry = 0, s = 1) {
  const g = hold(parent, x, y, z, ry, s); g.add(asset('memo', 'board', { tap: false })); [[0, 2.78], [-1.15, 2.78], [1.15, 2.78], [0, 1.62], [-1.15, 1.62], [1.15, 1.62]].forEach(([a, b], i) => slot(slots, g, { w: 0.98, x: a, y: b, dz: 0.075 }).rotation.set(0, 0, [0.02, -0.035, 0.03, -0.02, 0.025, -0.03][i])); return g;
}
