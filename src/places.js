// 圣诞的雪坡：树立在坡上，坡下是亮着灯的山谷。其余 14 处在 vistas.js。
import * as THREE from 'three';
import { FLOOR, C, std, box, cyl } from './scenekit.js';
import { asset } from './models.js';
import { pines, sstep, level, mixC, seeded, drift, glows } from './world.js';
import { Stage, yard, cabinSpot, cabinSill, lit } from './stage.js';
const PI = Math.PI;

// ========== 圣诞：黄昏的雪坡，坡下是亮着灯的山谷 ==========
export function shengdan(u, small, portrait) {
  const S = new Stage(u, small, portrait); S.sky({}, { fog: 0.0036 }); const CB = S.p([4.7, -8.4, -0.5, 0.86], [8.0, -5.8, -0.42, 0.96]), LP = S.p([-3.2, -3.2], [-5.6, -1.4]);
  // 坡：树下是平的，两侧微微抬高，坡顶往后落下去，露出山谷
  const h = level((x, z) => { const flat = sstep(4, 13, Math.hypot(x, z)); return (Math.sin(x * 0.23 + 1.3) * Math.cos(z * 0.19) * 0.55 + Math.sin(x * 0.5 + z * 0.37) * 0.16) * flat + Math.pow(Math.max(0, Math.abs(x) - 13), 1.25) * 0.085 - Math.pow(Math.max(0, -z - 11), 1.7) * 0.055; }, [cabinSpot(CB[0], CB[1], CB[3], CB[2]), [LP[0], LP[1], 1.2], [S.p(-3.4, -7.6), S.p(-1.2, -0.6), 2]]);
  yard(S, { r: 46, na: small ? 150 : 210, nr: small ? 70 : 100, pow: 1.5, h, col: (x, z, d, n) => mixC('#eceafb', '#ffffff', n + 0.3) });
  const H = (x, z) => S.up(x, z);
  // 木屋、路灯、长椅
  { const [x, z, ry, k] = CB, c = lit(S, 'outdoor', 'cabinsnow', { tap: false }); c.userData.noTap = true; S.at(c, x, 0, z, ry, k); c.position.y = cabinSill(S.ground.bind(S), x, z, k, ry); const q = new THREE.Vector3(1.75, 0, -3.4).multiplyScalar(k).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry); for (let i = 0; i < 26; i++) S.pb.add(x + q.x, c.position.y + 5.9 * k, z + q.z, C('#c8b0c8').multiplyScalar(0.2), 0.8, 3); S.light('cabin', '#ffa850', 8, 8, x - 1.6 * k, 1.8, z + 2.6 * k); }
  { const [x, z] = LP; S.at(asset('outdoor', 'logseat', { tap: false }), S.p(4.9, 11.6), 0, S.p(1.6, 1.6), -0.7, 1.1); streetLamp(S, x, z); S.thing('parkbench', S.p(-3.4, -7.6), 0, S.p(-1.2, -0.6), { ry: S.p(0.5, 0.45), s: S.p(0.9, 1.15), shade: 3 }); }
  // 松树：近处几棵，山坡两侧一片
  { const near = S.p([[-7.4, -7.5, 5.4], [-10.5, -4.5, 7.2], [2.2, -13.2, 3.6], [8.8, -13, 6.4], [10.6, -5.5, 7.4], [-4.6, -13.2, 3.2]], [[-14, -6, 5.6], [-16.8, -3.2, 7], [-11.4, -9.8, 4.2], [-20, -8, 7.8], [15.8, -8.6, 7.4], [18.6, -4.2, 8.2], [13.4, -12.4, 5], [3.4, -13, 3.6], [5.2, -14, 4.6], [-8.4, -13.4, 3.2], [22, 1, 8]]); S.add(pines(near.map(([x, z, t]) => [x, FLOOR + H(x, z) - 0.1, z, t]), S)); }
  // 雪地上的脚印：从镜头前走到木屋门口，另一行拐去长椅
  { const l = [], walk = (pts, n) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z))); for (let i = 1; i < n; i++) { const p = c.getPointAt(i / n), t = c.getTangentAt(i / n), s = i % 2 ? 0.16 : -0.16; l.push([p.x - t.z * s, p.z + t.x * s, Math.atan2(t.x, t.z)]); } }; const door = [CB[0] + Math.sin(CB[2]) * 1.6, CB[1] + Math.cos(CB[2]) * 1.6];
    walk([[S.p(1.2, 2), 13], [S.p(2.6, 3.2), 8], [S.p(3.9, 4.6), 3.8], [S.p(4.2, 6.2), -0.6], door], 40); walk([[S.p(0.4, 1), 12.4], [S.p(-1.8, -2), 8], [S.p(-3.8, -5), 4.6], [S.p(-3.6, -7.2), 1]], 26);
    const g = new THREE.CircleGeometry(1, 14).rotateX(-PI / 2).scale(0.1, 1, 0.19), im = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: C('#8f98e6'), transparent: true, opacity: 0.55, depthWrite: false }), l.length), m = new THREE.Matrix4(); l.forEach(([x, z, a], i) => im.setMatrixAt(i, m.makeRotationY(a).setPosition(x, FLOOR + H(x, z) + 0.035, z))); im.userData.keep = im.userData.noTap = true; im.frustumCulled = false; im.renderOrder = -3; S.g.add(im); }
  S.add(asset('cozy', 'snowman', { pos: [S.p(3.1, 6.3), FLOOR + 0.0 + H(S.p(3.1, 6.3), S.p(2.0, 2.4)), S.p(2.0, 2.4)], rotY: -0.35, scale: S.p(0.8, 0.95) })); S.shade(S.p(3.1, 6.3), S.p(2.0, 2.4), 2.4, 0.4);
  S.at(asset('outdoor', 'sled'), S.p(-3.5, -4.6), 0.02, S.p(4.1, 3.4), 0.55, S.p(0.72, 0.9), true); S.shade(S.p(-3.1, -4.6), S.p(3.6, 3.4), 2.6, 0.35);
  S.gifts([[-1.75, 2.7, 0.95, 0.72, '#d8394c', '#ffe3a0', 1, 0.3], [-0.6, 3.3, 0.66, 0.52, '#f4ecdf', '#d8394c', 0, -0.35], [0.75, 3.1, 0.86, 0.86, '#2f6fae', '#ffe9b8', 3, 0.2], [1.95, 2.5, 0.74, 0.5, '#2f8a6c', '#ffd27a', 2, -0.4]]);
  S.show('mailbox', S.p(3.3, 3.9), S.p(-2.2, -0.9), { ry: S.p(-0.4, -0.2), s: S.p(1.15, 1.15) });
  S.far(drift(u, small ? 420 : 800, { center: [0, 4, -2], box: [44, 22, 36], size: [0.07, 0.17], fall: 0.45, k: 0.95, cols: ['#ffffff', '#ffe4ea', '#e4e8ff'], hole: 4 }));
  { const f = [], r = seeded(8); for (let i = 0; i < 60; i++) { const a = r() * 6.28, d = 2.2 + r() * 2.4; f.push([Math.cos(a) * d, FLOOR + r() * 8.5, Math.sin(a) * d, ['#ffb347', '#ffd98a'][i % 2], 0.22 + r() * 0.16]); } S.far(glows(u, f, { sway: 0.5, k: 0.8, day: 1 })); }
  return S.end();
}
// 老式路灯：六角灯罩，顶上一点积雪
const streetLamp = (S, x, z, h = 3) => { const g = new THREE.Group(), m = std('#3a3a5c', { roughness: 0.4 }); g.add(cyl(0.055, 0.075, h, m, 10), cyl(0.15, 0.2, 0.28, m, 12), cyl(0.12, 0.07, 0.1, m, 12)); g.children[0].position.y = h / 2; g.children[1].position.y = 0.14; g.children[2].position.y = h; const b = cyl(0.2, 0.13, 0.42, S.atm.lamp(new THREE.MeshStandardMaterial({ color: '#ffd27a', emissive: C('#ffb050'), emissiveIntensity: 0.8 })), 6); b.position.y = h + 0.25; g.add(b);
  for (let i = 0; i < 6; i++) { const a = i * PI / 3, q = cyl(0.014, 0.014, 0.44, m, 5); q.position.set(Math.sin(a) * 0.17, h + 0.25, Math.cos(a) * 0.17); q.rotation.set(Math.cos(a) * 0.16, 0, -Math.sin(a) * 0.16); g.add(q); } const t = new THREE.Mesh(new THREE.ConeGeometry(0.29, 0.22, 6), m), s = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 8, 0, 6.3, 0, 1.5).scale(1, 0.75, 1), std('#fbfaff')); t.position.y = h + 0.57; s.position.y = h + 0.54; g.add(t, s); S.at(g, x, 0, z); S.shade(x, z, 1.2, 0.4); S.lan.push([x, FLOOR + h + 0.25 + S.up(x, z), z, '#ffb050', 4]); S.light('lamp', '#ffbe6a', 9, 6.5, x, h, z); };
