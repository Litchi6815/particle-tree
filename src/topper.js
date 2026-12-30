// 树顶的装饰：星星、花、爱心、圆月、灯笼、年份、“福”“粽”。始终正对镜头，树散开时由光点代替。
import * as THREE from 'three';
import { mergeGeos as merge } from './world.js';

const outline = (n, r) => { const s = new THREE.Shape(); for (let i = 0; i < n; i++) { const [x, y] = r(i / n); i ? s.lineTo(x, y) : s.moveTo(x, y); } s.closePath(); return s; };
const heart = (t, k) => { const a = t * Math.PI * 2; return [16 * Math.sin(a) ** 3 * k, (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * k + 0.05]; };
const petal = (t, k) => { const a = t * Math.PI * 2, r = k * (0.62 + 0.38 * Math.cos(5 * a)); return [Math.sin(a) * r, Math.cos(a) * r]; };
const puffy = (shape, d = 0.1, b = 0.07) => { const g = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b * 0.8, bevelSegments: 4, curveSegments: 24 }); g.translate(0, 0, -d / 2); return g; };
const mat = (col, em = 0.12) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: em, roughness: 0.3, transparent: true });
// 五角星：每个角中间有一道棱，一半亮一半暗
function star(R = 0.62, z = 0.2) {
  const p = [], c = [], at = (k) => { const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? R * 0.45 : R; return [Math.cos(a) * r, Math.sin(a) * r, 0]; };
  for (let k = 0; k < 10; k++) { p.push(0, 0, z, ...at(k), ...at(k + 1)); p.push(0, 0, -z, ...at(k + 1), ...at(k)); for (const q of [k % 2, 1 - k % 2]) for (let i = 0; i < 3; i++) c.push(...(q ? [1, 0.72, 0.42] : [1, 1, 1])); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); return g;
}
function glyph(str, wide) {
  const W = wide ? 640 : 256, H = 256, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = `700 ${wide ? 218 : 176}px "Tree Serif","Noto Serif SC","Songti SC","SimSun",serif`;
  if (wide) { g.strokeStyle = '#b8443a'; g.lineWidth = 34; g.strokeText(str, W / 2, H / 2 + 8, W - 60); }
  g.fillStyle = wide ? '#ffe08a' : '#ffdf8c'; g.fillText(str, W / 2, H / 2 + 8, W - 60);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return new THREE.Mesh(new THREE.PlaneGeometry(wide ? 2.1 : 0.94, wide ? 0.84 : 0.94), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide }));
}
const add = (g, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };

export function buildTopper(theme) {
  const g = new THREE.Group(), t = theme.topper || { kind: 'star' }, gold = '#ffce54';
  if (t.kind === 'none') return g;
  if (t.kind === 'heart') add(g, puffy(outline(64, (q) => heart(q, 0.034))), mat('#ff6fae'));
  else if (t.kind === 'flower' && theme.id === 'chongyang') { const L = [[17, 0.40, 0, '#ff9c1c', 0], [14, 0.32, 0.07, '#ffb82c', 0.2], [11, 0.23, 0.14, '#ffcf48', 0.5], [7, 0.13, 0.20, '#ffe47c', 0.1]]; for (const [n, d, z, c, o] of L) for (const s of [1, -1]) add(g, merge(Array.from({ length: n }, (_, i) => [new THREE.SphereGeometry(1, 10, 7).scale(0.058, 0.20 + d * 0.16, 0.042).rotateX(-s * (0.12 + z * 2.2)).translate(0, d, s * z).rotateZ(i / n * Math.PI * 2 + o), '#ffffff'])), mat(c)); }
  else if (t.kind === 'flower') { const c = theme.id === 'spring' ? '#ff9cc4' : '#ffb82e'; add(g, puffy(outline(80, (q) => petal(q, 0.62)), 0.06), mat(c)); add(g, new THREE.SphereGeometry(0.17, 20, 14).scale(1, 1, 0.8), mat(theme.id === 'spring' ? '#ffe27a' : '#e8702c'), 0, 0, 0.09); }
  else if (t.kind === 'moon') { add(g, new THREE.SphereGeometry(0.5, 32, 22).scale(1, 1, 0.5), mat('#ffe19a', 0.2)); for (const [x, y, r] of [[-0.16, 0.14, 0.12], [0.14, -0.02, 0.09], [-0.06, -0.2, 0.1]]) add(g, new THREE.SphereGeometry(r, 16, 10).scale(1, 1, 0.2), mat('#f0c878', 0.1), x, y, 0.225); }
  else if (t.kind === 'lantern') {
    const y = mat(gold, 0.2); add(g, new THREE.SphereGeometry(0.5, 32, 22).scale(1, 0.78, 1), mat('#f2402e', 0.2));
    for (const s of [1, -1]) add(g, new THREE.CylinderGeometry(0.22, 0.22, 0.1, 20), y, 0, s * 0.39); add(g, new THREE.TorusGeometry(0.5, 0.018, 6, 36).scale(1, 0.78, 1), y); add(g, new THREE.TorusGeometry(0.5, 0.018, 6, 36).scale(1, 0.78, 1).rotateY(1.05), y); add(g, new THREE.TorusGeometry(0.5, 0.018, 6, 36).scale(1, 0.78, 1).rotateY(-1.05), y);
  } else if (t.kind === 'year') add(g, new THREE.CylinderGeometry(0.03, 0.03, 0.4, 8), mat(gold, 0.1), 0, -0.5), g.add(glyph(String(theme.year || new Date().getFullYear()), true));
  else if (t.kind === 'text') { const c = t.text === '粽' ? '#3f9a54' : '#dc2f2c'; add(g, new THREE.CylinderGeometry(0.6, 0.6, 0.1, 40).rotateX(Math.PI / 2), mat(c, 0.25)); add(g, new THREE.TorusGeometry(0.6, 0.06, 10, 48), mat(gold, 0.25)); const s = glyph(t.text); s.position.z = 0.07; g.add(s); const b = s.clone(); b.position.z = -0.07; b.rotation.y = Math.PI; g.add(b); g.position.y = 0.16; }
  else { const m = mat(theme.id === 'winter' ? '#cfe8ff' : gold, 0.04); m.vertexColors = true; add(g, star(), m); }
  return g;
}
