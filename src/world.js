// 搭场景的公共零件：天空和天色、远山、水面、树木、飘雪、火焰、极光……每个节日的场景都用它们拼出来。
// 防闪烁的约定：不在着色器里用 fract(sin()) 随机数和硬边 step；细小的东西做成真实几何体或带 mipmap 的贴图；
// 发光小点在屏幕上至少两个像素大。以前窗外像屏幕故障一样闪，就是一像素大的硬边亮点在跳。
import * as THREE from 'three';
import { FLOOR, C } from './scenekit.js';
import { follow, photoTex } from './models.js';

// ---------- 随机和噪声 ----------
export function seeded(seed) { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }
const PERM = (() => { const r = seeded(77), a = new Float32Array(4096); for (let i = 0; i < 4096; i++) a[i] = r(); return a; })();
const cell = (x, y) => PERM[(Math.imul(x, 73) ^ Math.imul(y, 1709)) & 4095];
export function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j;
  f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g);
  return (cell(i, j) * (1 - f) + cell(i + 1, j) * f) * (1 - g) + (cell(i, j + 1) * (1 - f) + cell(i + 1, j + 1) * f) * g;
}
export function fbm(x, y, o = 5) { let s = 0, a = 0.5, t = 0; for (let i = 0; i < o; i++) { s += a * noise(x, y); t += a; a *= 0.5; x = x * 2.03 + 17; y = y * 2.03 + 9; } return s / t; }
export function ridged(x, y, o = 5) { let s = 0, a = 0.5, t = 0; for (let i = 0; i < o; i++) { const n = 1 - Math.abs(noise(x, y) * 2 - 1); s += a * n * n; t += a; a *= 0.5; x = x * 2.1 + 31; y = y * 2.1 + 5; } return s / t; }
export const lerp = (a, b, t) => a + (b - a) * t;
export const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// 以树为中心的方位：a = 0 是正后方（-z），右手边为正
export const polar = (a, r, y = 0) => new THREE.Vector3(Math.sin(a) * r, y, -Math.cos(a) * r);

let noiseTex = null;
function noiseTexture() {        // 可平铺的平滑噪声贴图，给火焰、极光、水面用
  if (noiseTex) return noiseTex;
  const S = 128, d = new Uint8Array(S * S * 4), r = seeded(5), g = {};
  const layer = (n) => (g[n] ||= Float32Array.from({ length: n * n }, r));
  const at = (n, x, y) => { const a = layer(n), i = Math.floor(x) % n, j = Math.floor(y) % n; let f = x % 1, k = y % 1; f = f * f * (3 - 2 * f); k = k * k * (3 - 2 * k); const p = (u, v) => a[(v % n) * n + (u % n)]; return (p(i, j) * (1 - f) + p(i + 1, j) * f) * (1 - k) + (p(i, j + 1) * (1 - f) + p(i + 1, j + 1) * f) * k; };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let v = 0; for (const [n, w] of [[8, 0.5], [16, 0.3], [32, 0.2]]) v += w * at(n, x / S * n, y / S * n);
    const k = (y * S + x) * 4; d[k] = v * 255; d[k + 1] = at(4, x / S * 4, y / S * 4) * 255; d[k + 2] = at(32, x / S * 32, y / S * 32) * 255; d[k + 3] = 255;
  }
  noiseTex = new THREE.DataTexture(d, S, S); noiseTex.wrapS = noiseTex.wrapT = THREE.RepeatWrapping;
  noiseTex.minFilter = THREE.LinearMipmapLinearFilter; noiseTex.magFilter = THREE.LinearFilter; noiseTex.generateMipmaps = true; noiseTex.needsUpdate = true;
  return noiseTex;
}

// ---------- 天色：夜 / 白天 / 黄昏三套颜色，跟着看的人的钟点慢慢过渡 ----------
export const SKY = {
  night: { top: '#050b1e', mid: '#0e2146', hor: '#2c4a78', glow: '#7fa4e0', glowK: 0.25, sun: '#8fb0ff', sunI: 0.9, hemi: '#4a66a8', gnd: '#1a2030', hemiI: 0.55, dir: [-0.45, 0.62, -0.5] },
  day: { top: '#2f6cab', mid: '#6ea3cf', hor: '#c3d6e2', glow: '#fff0d0', glowK: 0.35, sun: '#fff0d8', sunI: 2.0, hemi: '#b8d0ea', gnd: '#8a8478', hemiI: 0.95, dir: [0.55, 0.6, 0.45] },
  dusk: { top: '#2b3468', mid: '#8a5a86', hor: '#f0a070', glow: '#ffc078', glowK: 0.9, sun: '#ffa868', sunI: 1.7, hemi: '#a088b0', gnd: '#5a4048', hemiI: 0.6, dir: [0.75, 0.16, -0.62] },
};
export function atmosphere(g, u, over = {}, { fog = 0.008, stars = 900, shadow = 0, small = false, glowDir } = {}) {
  const P = {}; for (const k of ['night', 'day', 'dusk']) P[k] = { ...SKY[k], ...over.all, ...over[k] };
  const cols = ['top', 'mid', 'hor', 'glow', 'sun', 'hemi', 'gnd'], cur = {}, pal = {};
  for (const c of cols) { cur[c] = C(P.night[c]); pal[c] = { night: C(P.night[c]), day: C(P.day[c]), dusk: C(P.dusk[c]) }; }
  const dirs = { night: new THREE.Vector3(...P.night.dir).normalize(), day: new THREE.Vector3(...P.day.dir).normalize(), dusk: new THREE.Vector3(...P.dusk.dir).normalize() };
  const uni = { cTop: { value: cur.top }, cMid: { value: cur.mid }, cHor: { value: cur.hor }, cGlow: { value: cur.glow }, uGlowK: { value: 0 }, uDir: { value: new THREE.Vector3() }, uProg: u.uProg, uFade: u.uFade };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(170, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: uni,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 cTop, cMid, cHor, cGlow, uDir; uniform float uGlowK, uProg, uFade; varying vec3 vD;
      void main(){ vec3 d = normalize(vD); float h = d.y;
        vec3 c = mix(cHor, cMid, smoothstep(-0.02, 0.2, h)); c = mix(c, cTop, smoothstep(0.12, 0.62, h));
        float s = max(dot(d, uDir), 0.0); c += cGlow * uGlowK * (0.5 * pow(s, 6.0) + 0.55 * pow(s, 60.0));
        float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;   // 消除色带的固定抖动，不随时间变
        gl_FragColor = vec4(max(c + n / 255.0, 0.0) * uFade * (1.0 - uProg * 0.6), 1.0); }`,
  }));
  dome.renderOrder = -20; dome.userData.keep = true; g.add(dome);
  let starPts = null;
  if (stars) { starPts = starField(u, small ? stars * 0.6 : stars); g.add(starPts); }
  const sun = new THREE.DirectionalLight(C('#fff'), 1), hemi = new THREE.HemisphereLight(C('#fff'), C('#000'), 1);
  if (shadow) {
    sun.castShadow = true; const n = small ? 1024 : 2048; sun.shadow.mapSize.set(n, n); sun.shadow.bias = -0.0012; sun.shadow.normalBias = 0.05; sun.shadow.radius = 4;
    Object.assign(sun.shadow.camera, { left: -shadow, right: shadow, top: shadow, bottom: -shadow, near: 1, far: 90 });
  }
  g.add(sun, sun.target, hemi);
  const fogC = C(P.night.hor), lampMats = [];
  const tmp = new THREE.Vector3();
  const update = (day, dusk, dimK) => {
    const mix = (k) => lerp(lerp(P.night[k], P.day[k], day), P.dusk[k], dusk);
    for (const c of cols) cur[c].copy(pal[c].night).lerp(pal[c].day, day).lerp(pal[c].dusk, dusk);
    uni.uGlowK.value = mix('glowK');
    tmp.copy(dirs.night).lerp(dirs.day, day).lerp(dirs.dusk, dusk).normalize(); uni.uDir.value.copy(glowDir || tmp);
    sun.color.copy(cur.sun); sun.intensity = mix('sunI') * dimK; sun.position.copy(tmp).multiplyScalar(42);
    hemi.color.copy(cur.hemi); hemi.groundColor.copy(cur.gnd); hemi.intensity = mix('hemiI') * dimK;
    fogC.copy(cur.hor).lerp(cur.mid, 0.35).multiplyScalar(dimK);
    const lampK = 1 - 0.75 * day - 0.15 * dusk;
    for (const [m, e] of lampMats) m.emissiveIntensity = e * lampK * (1 - u.uProg.value * 0.5);
    if (starPts) starPts.material.uniforms.uK.value = Math.max(0, 1 - day * 1.6 - dusk * 0.8);
    return lampK;
  };
  update(u.uDay.value, u.uDusk.value, 1);
  return { update, fog: [fogC, fog], sun, hemi, dome, lamp: (m, e = m.emissiveIntensity) => { lampMats.push([m, e]); return m; }, cur };
}
function starField(u, n) {
  const p = [], s = [], c = [], r = seeded(8);
  for (let i = 0; i < n; i++) { const a = r() * 6.283, y = 0.04 + Math.pow(r(), 0.8) * 0.94, k = Math.sqrt(1 - y * y); p.push(Math.cos(a) * k * 160, y * 160, Math.sin(a) * k * 160); s.push(2.0 + Math.pow(r(), 5) * 3.2, r()); const w = r(); c.push(0.75 + 0.25 * w, 0.85, 1.0 - 0.2 * w); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('aS', new THREE.Float32BufferAttribute(s, 2)); geo.setAttribute('aC', new THREE.Float32BufferAttribute(c, 3));
  const m = new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: { uK: { value: 1 }, uTime: u.uTime, uProg: u.uProg, uFade: u.uFade, uPx: { value: Math.min(devicePixelRatio, 2) } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'attribute vec2 aS; attribute vec3 aC; uniform float uTime, uPx; varying vec3 vC; void main(){ vC = aC * (0.62 + 0.18 * sin(uTime * (0.25 + aS.y * 0.5) + aS.y * 40.0)); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = aS.x * uPx; }',
    fragmentShader: 'uniform float uK, uProg, uFade; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vC * smoothstep(0.5, 0.0, d) * uK * uFade * (1.0 - uProg * 0.6), 1.0); }' }));
  m.frustumCulled = false; m.renderOrder = -19; return m;
}

// 一团柔光（灯笼、路灯、窗口周围），普通精灵，叠加
let glowT = null;
export function glowTex() {
  if (glowT) return glowT;
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [t, a] of [[0, 1], [0.12, 0.62], [0.3, 0.26], [0.55, 0.08], [1, 0]]) gr.addColorStop(t, `rgba(255,255,255,${a})`);
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128); glowT = new THREE.CanvasTexture(c); return glowT;
}
// 一批柔光点：pts = [x, y, z, 颜色, 大小]。大小按世界单位，屏幕上至少 3 个像素
export function glows(u, pts, { sway = 0, k = 1, day = 0.25 } = {}) {
  const geo = new THREE.BufferGeometry(), p = [], c = [], s = [];
  pts.forEach(([x, y, z, col, size], i) => { p.push(x, y, z); const q = C(col); c.push(q.r * k, q.g * k, q.b * k); s.push(size, (i * 0.618) % 1); });
  geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('aC', new THREE.Float32BufferAttribute(c, 3)); geo.setAttribute('aS', new THREE.Float32BufferAttribute(s, 2));
  const m = new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: { map: { value: glowTex() }, uTime: u.uTime, uScale: u.uScale, uProg: u.uProg, uFade: u.uFade, uDay: u.uDay, uSway: { value: sway }, uDayK: { value: day } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'attribute vec3 aC; attribute vec2 aS; uniform float uTime, uScale, uSway; varying vec3 vC; void main(){ vec3 p = position; p.x += sin(uTime * 0.7 + aS.y * 40.0) * uSway; p.y += sin(uTime * 0.5 + aS.y * 70.0) * uSway * 0.4; vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; float s = aS.x * uScale / -mv.z; vC = aC * (0.88 + 0.12 * sin(uTime * (0.6 + aS.y) + aS.y * 50.0)) * min(1.0, s / 3.0); gl_PointSize = max(s, 3.0); }',
    fragmentShader: 'uniform sampler2D map; uniform float uProg, uFade, uDay, uDayK; varying vec3 vC; void main(){ gl_FragColor = vec4(vC * texture2D(map, gl_PointCoord).a * uFade * (1.0 - uProg * 0.6) * mix(1.0, uDayK, uDay), 1.0); }' }));
  m.frustumCulled = false; m.renderOrder = 3; m.userData.keep = true; return m;
}

// ---------- 飘落的东西：雪、雨、花瓣、落叶。box = [宽, 高, 深]，围着 center ----------
export function drift(u, n, { center = [0, 4, 0], box = [40, 20, 40], cols = ['#ffffff'], size = [0.06, 0.12], fall = 0.6, wind = 0.3, petal = 0, k = 0.8, hole = 0, day = 1 } = {}) {
  const p = [], c = [], s = [], r = seeded(n + 3);
  for (let i = 0; i < n; i++) {
    let x, z; do { x = (r() - 0.5) * box[0]; z = (r() - 0.5) * box[2]; } while (hole && Math.hypot(x + center[0], z + center[2]) < hole);
    p.push(x, r() * box[1], z); const q = C(cols[i % cols.length]); c.push(q.r * k, q.g * k, q.b * k); s.push(lerp(size[0], size[1], r()), r());
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('aC', new THREE.Float32BufferAttribute(c, 3)); geo.setAttribute('aS', new THREE.Float32BufferAttribute(s, 2));
  const m = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms: { uTime: u.uTime, uScale: u.uScale, uProg: u.uProg, uFade: u.uFade, uDay: u.uDay, uH: { value: box[1] }, uF: { value: fall }, uW: { value: wind }, uPetal: { value: petal }, uDayK: { value: day } }, transparent: true, depthWrite: false,
    vertexShader: `attribute vec3 aC; attribute vec2 aS; uniform float uTime, uScale, uH, uF, uW; varying vec3 vC; varying float vA, vR;
      void main(){ vec3 p = position; float t = uTime * uF * (0.7 + aS.y * 0.6); p.y = mod(position.y - t, uH) - uH * 0.5;
        p.x += sin(uTime * 0.5 + aS.y * 40.0) * uW + sin(uTime * 0.23 + aS.y * 90.0) * uW; p.z += cos(uTime * 0.41 + aS.y * 60.0) * uW;
        vA = smoothstep(0.0, 0.12, p.y / uH + 0.5) * smoothstep(1.0, 0.88, p.y / uH + 0.5); vR = uTime * (0.6 + aS.y * 1.6) + aS.y * 30.0; vC = aC;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; float s = aS.x * uScale / -mv.z; vA *= min(1.0, s / 2.5) * smoothstep(1.5, 5.0, -mv.z); gl_PointSize = max(s, 2.5); }`,
    fragmentShader: `uniform float uProg, uFade, uPetal, uDay, uDayK; varying vec3 vC; varying float vA, vR;
      void main(){ vec2 q = gl_PointCoord - 0.5; float a;
        if (uPetal > 0.5) { float c = cos(vR), s = sin(vR); q = mat2(c, -s, s, c) * q; q.y *= 1.5 + 0.9 * sin(vR * 1.7); q.x += q.y * q.y * 0.8; a = smoothstep(0.44, 0.34, length(q)); }
        else a = smoothstep(0.5, 0.08, length(q));
        gl_FragColor = vec4(vC * mix(1.0, uDayK, uDay), a * vA * uFade * (1.0 - uProg * 0.6)); }`,
  }));
  m.position.set(...center); m.frustumCulled = false; m.renderOrder = 4; m.userData.keep = true; return m;
}
export function rain(u, n, { center = [0, 5, 0], box = [44, 22, 44], col = '#c8d8e4', k = 0.32, len = 0.7 } = {}) {
  const p = [], e = [], r = seeded(4);
  for (let i = 0; i < n; i++) { const x = (r() - 0.5) * box[0], y = r() * box[1], z = (r() - 0.5) * box[2], s = r(); p.push(x, y, z, x, y, z); e.push(0, s, 1, s); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('aE', new THREE.Float32BufferAttribute(e, 2));
  const m = new THREE.LineSegments(geo, new THREE.ShaderMaterial({ uniforms: { uTime: u.uTime, uProg: u.uProg, uFade: u.uFade, uC: { value: C(col) }, uH: { value: box[1] }, uK: { value: k }, uL: { value: len } }, transparent: true, depthWrite: false,
    vertexShader: 'attribute vec2 aE; uniform float uTime, uH, uL; varying float vA; void main(){ vec3 p = position; p.y = mod(position.y - uTime * (8.0 + aE.y * 4.0), uH) - uH * 0.5 + aE.x * uL; p.x += p.y * 0.07; vA = aE.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }',
    fragmentShader: 'uniform vec3 uC; uniform float uK, uProg, uFade; varying float vA; void main(){ gl_FragColor = vec4(uC, vA * uK * uFade * (1.0 - uProg * 0.6)); }' }));
  m.position.set(...center); m.frustumCulled = false; m.renderOrder = 4; m.userData.keep = true; return m;
}

// ---------- 地形：以树为圆心的扇形高度图，真的有明暗面 ----------
// h(a, r, x, z) → 高度；col(y, 坡度 0~1, a, r, 噪声) → 颜色
// 山坡、草地上细碎的明暗，免得大块地面像塑料
let grainTex = null;
export function grain() {
  if (grainTex) return grainTex; const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), d = x.createImageData(S, S);
  const w = (i, j, f, o) => { const a = i / S, b = j / S, n = (p, q) => noise(p * f + o, q * f + o); return lerp(lerp(n(a, b), n(a - 1, b), a), lerp(n(a, b - 1), n(a - 1, b - 1), a), b); };
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const v = w(i, j, 7, 20) * 0.4 + w(i, j, 19, 50) * 0.35 + w(i, j, 53, 90) * 0.4, g = Math.max(0, Math.min(255, 255 * (0.62 + (v - 0.57) * 1.5 + 0.2))), k = (j * S + i) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = g; d.data[k + 3] = 255; }
  x.putImageData(d, 0, 0); grainTex = new THREE.CanvasTexture(c); grainTex.wrapS = grainTex.wrapT = THREE.RepeatWrapping; grainTex.anisotropy = 4; return grainTex;
}
export function terrain({ r0 = 20, r1 = 120, a0 = -1.9, a1 = 1.9, na = 170, nr = 46, pow = 1.4, h, col, mat }) {
  const pos = [], idx = [];
  for (let j = 0; j <= nr; j++) { const r = r0 + (r1 - r0) * Math.pow(j / nr, pow); for (let i = 0; i <= na; i++) { const a = a0 + (a1 - a0) * i / na, x = Math.sin(a) * r, z = -Math.cos(a) * r; pos.push(x, h(a, r, x, z), z); } }
  const W = na + 1; for (let j = 0; j < nr; j++) for (let i = 0; i < na; i++) { const p = j * W + i; idx.push(p, p + 1, p + W, p + 1, p + W + 1, p + W); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const n = g.attributes.normal, c = new Float32Array(pos.length), q = new THREE.Color();
  for (let k = 0; k < n.count; k++) { const x = pos[k * 3], y = pos[k * 3 + 1], z = pos[k * 3 + 2]; q.set(col(y, 1 - Math.abs(n.getY(k)), Math.atan2(x, -z), Math.hypot(x, z), fbm(x * 0.35 + 90, z * 0.35, 3))); q.toArray(c, k * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  if (!mat) { const uv = new Float32Array(n.count * 2); for (let k = 0; k < n.count; k++) { uv[k * 2] = pos[k * 3] * 0.07; uv[k * 2 + 1] = (pos[k * 3 + 2] + pos[k * 3 + 1] * 0.8) * 0.07; } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); }
  const m = new THREE.Mesh(g, mat || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, map: grain(), bumpMap: grain(), bumpScale: 5 })); m.userData.keep = true; m.frustumCulled = false; return m;
}
export const mixC = (a, b, t) => C(a).lerp(C(b), Math.min(1, Math.max(0, t)));

// ---------- 树木 ----------
export function mergeGeos(list) {       // [几何体, 颜色或 (x,y,z,ny)=>颜色, 矩阵?] 合成一个带顶点色的几何体
  const P = [], N = [], K = [], q = new THREE.Color();
  for (const [g0, col, m] of list) {
    const g = g0.index ? g0.toNonIndexed() : g0.clone(); if (m) g.applyMatrix4(m);
    const p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); q.set(typeof col === 'function' ? col(p.getX(i), p.getY(i), p.getZ(i), n.getY(i)) : col); K.push(q.r, q.g, q.b); }
  }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); o.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); return o;
}
export const vcMat = (o = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, ...o });
// 高 1 的雪松：层层枝条参差下垂，雪压在枝头
export function pineGeo(seed = 1, snow = 1, hi = false, green = ['#17352c', '#2b5a44']) {
  const r = seeded(seed), list = [[new THREE.CylinderGeometry(0.018, 0.03, 0.2, 6).translate(0, 0.08, 0), '#3a2a20']], T = hi ? 12 : 7, S = hi ? 40 : 16;
  for (let i = 0; i < T; i++) {
    const t = i / T, y0 = 0.12 + t * 0.8, R = (0.27 * (1 - t) + 0.035) * (0.9 + r() * 0.2), H = 0.26 * (1 - t * 0.45), pos = [], idx = [], off = r() * 6;
    pos.push(0, y0 + H, 0);
    for (const [k, rr] of [[0, 0.5], [1, 1]]) for (let s = 0; s < S; s++) { const a = s / S * 6.2832 + off, z = k ? (s % 2 ? 1.1 : 0.72) * (0.85 + r() * 0.3) : 0.9 + r() * 0.2; const q = R * rr * z; pos.push(Math.cos(a) * q, y0 + H * (k ? 0.02 - (s % 2) * 0.13 : 0.5) + (r() - 0.5) * 0.012, Math.sin(a) * q); }
    for (let s = 0; s < S; s++) { const n = (s + 1) % S; idx.push(0, 1 + n, 1 + s, 1 + s, 1 + n, 1 + S + s, 1 + n, 1 + S + n, 1 + S + s); }
    for (let s = 1; s < S - 1; s++) idx.push(1 + S, 1 + S + s, 1 + S + s + 1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); const f = g.toNonIndexed(); f.computeVertexNormals();
    list.push([f, (x, y, z, ny) => { const q = Math.hypot(x, z) / R, sn = ny < 0 ? 0 : snow * sstep(0.35, 0.62, noise(x * 22 + seed * 7 + 50, z * 22 + y * 30) * 0.55 + (1 - q) * 0.18 + ny * 0.35); return mixC(mixC(green[0], green[1], q * 0.9), '#eaf2fb', sn); }]);
  }
  return mergeGeos(list);
}
// 一片林子：places = [x, y, z, 高, 粗细?]
// 一团有疙瘩的树冠：比光滑的球更像远处的树
export function crown(x, y, z, s, seed = 1, d = 2) {
  const g = new THREE.IcosahedronGeometry(1, d), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), c = p.getZ(i), k = 0.72 + 0.55 * noise(a * 2.6 + seed * 3.1 + 9, b * 2.6 + c * 3.4 + seed); p.setXYZ(i, x + a * s * k, y + b * s * k * 0.92, z + c * s * k); }
  g.computeVertexNormals(); const n = g.attributes.normal, v = new THREE.Vector3(), o = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.set(p.getX(i) - x, p.getY(i) - y, p.getZ(i) - z).normalize().multiplyScalar(1.6).add(o.fromBufferAttribute(n, i)).normalize(); n.setXYZ(i, v.x, v.y, v.z); } return g;
}
export function forest(geos, places, mat = vcMat()) {
  const out = new THREE.Group(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), r = seeded(places.length);
  geos.forEach((g, k) => {
    const mine = places.filter((_, i) => i % geos.length === k), im = new THREE.InstancedMesh(g, mat, mine.length), col = new THREE.Color();
    mine.forEach(([x, y, z, h, w = 1], i) => { m.compose(new THREE.Vector3(x, y, z), q.setFromAxisAngle(up, r() * 6.28), new THREE.Vector3(h * w, h, h * w)); im.setMatrixAt(i, m); im.setColorAt(i, col.setScalar(0.82 + r() * 0.3)); });
    im.frustumCulled = false; im.userData.keep = true; out.add(im);
  });
  out.userData.keep = true; return out;
}
// 阔叶树：枝干 + 一片片叶子/花（真几何体，不是贴图）。kind: blossom 花树、maple 秋叶、willow 垂柳、round 绿树
export function leafTree({ seed = 1, h = 6, cols = ['#ffd2e0', '#ffb3cb', '#fff0f4'], n = 1500, leaf = 0.16, spread = 1, willow = 0, bark = '#4a3528', snow = 0 } = {}) {
  const r = seeded(seed), g = new THREE.Group(), woods = [], tips = [];
  const grow = (p, d, len, rad, lv) => {
    const pts = [p.clone()], q = p.clone(), v = d.clone();
    for (let i = 0; i < 4; i++) { v.x += (r() - 0.5) * 0.35; v.z += (r() - 0.5) * 0.35; v.y += lv ? 0.05 : 0.1; v.normalize(); q.addScaledVector(v, len / 4); pts.push(q.clone()); if (lv >= 2 || (lv === 1 && i > 1)) tips.push(q.clone()); }
    const cv = new THREE.CatmullRomCurve3(pts), t = new THREE.TubeGeometry(cv, 6, rad, lv > 1 ? 4 : 7), a = t.attributes.position;
    for (let i = 0; i <= 6; i++) { const c = cv.getPointAt(i / 6), k = lerp(1, 0.55, i / 6), w = (lv > 1 ? 4 : 7) + 1; for (let j = 0; j < w; j++) { const o = i * w + j; a.setXYZ(o, c.x + (a.getX(o) - c.x) * k, c.y + (a.getY(o) - c.y) * k, c.z + (a.getZ(o) - c.z) * k); } }
    t.computeVertexNormals(); woods.push([t, snow ? (x, y, z, ny) => mixC(bark, '#eef4fb', ny > 0.45 ? snow : 0) : bark]);
    if (lv < 3) { const m = lv === 0 ? 5 : 3 + (r() > 0.5 ? 1 : 0); for (let i = 0; i < m; i++) { const s = cv.getPointAt(lerp(lv ? 0.35 : 0.55, 1, (i + r() * 0.6) / m)), a2 = i / m * 6.283 + r() * 1.2, u = new THREE.Vector3(Math.cos(a2) * spread, lerp(0.35, 0.95, r()), Math.sin(a2) * spread).normalize(); grow(s, u.lerp(v, 0.25).normalize(), len * lerp(0.55, 0.75, r()), rad * 0.52, lv + 1); } }
  };
  grow(new THREE.Vector3(), new THREE.Vector3(0.06, 1, 0.03).normalize(), h * 0.42, h * 0.035, 0);
  if (n > 1200 && !willow) { const top = Math.max(...tips.map((t) => t.y)), low = Math.min(...tips.map((t) => t.y)); tips.forEach((t, i) => { const s = h * (0.022 + r() * 0.022); woods.push([crown(t.x + (r() - 0.5) * s, t.y, t.z + (r() - 0.5) * s, s * 1.15, i, 1), C(cols[i % 2]).multiplyScalar(lerp(0.42, 0.7, (t.y - low) / (top - low + 0.1)))]); }); }   // 叶团里衬一层暗色，树冠才有体积
  const wood = new THREE.Mesh(mergeGeos(woods), vcMat()); g.add(wood);
  if (n && tips.length) {
    const lg = willow ? new THREE.PlaneGeometry(leaf * 0.3, leaf * 2.4) : new THREE.BufferGeometry();
    if (!willow) { lg.setAttribute('position', new THREE.Float32BufferAttribute([0, -0.5, 0, 0.42, 0, 0.13, 0, 0.5, 0, -0.42, 0, 0.13], 3)); lg.setIndex([0, 1, 2, 0, 2, 3]); lg.computeVertexNormals(); lg.scale(leaf, leaf, leaf); }
    const im = new THREE.InstancedMesh(lg, new THREE.MeshStandardMaterial({ roughness: 0.8, side: THREE.DoubleSide }), n), m = new THREE.Matrix4(), e = new THREE.Euler(), q = new THREE.Quaternion(), col = new THREE.Color(), one = new THREE.Vector3(1, 1, 1), P = new THREE.Vector3();
    const top = Math.max(...tips.map((t) => t.y)), low = Math.min(...tips.map((t) => t.y));
    for (let i = 0; i < n; i++) {
      const t = tips[Math.floor(r() * tips.length)];
      if (willow) { const s = r(), a = Math.floor(r() * 5); P.set(t.x + Math.sin(a * 2 + t.x * 9) * 0.35 + s * 0.12, t.y + 0.45 * Math.sin(Math.min(1, s * 5) * 2.2) - s * willow * (0.6 + 0.4 * Math.abs(Math.sin(t.z * 7 + a))), t.z + Math.cos(a * 2 + t.z * 9) * 0.35); e.set((r() - 0.5) * 0.4, r() * 6, (r() - 0.5) * 0.5); }
      else { const R = h * 0.095, a = r() * 6.283, b = Math.acos(r() * 2 - 1), k = Math.cbrt(r()) * R; P.set(t.x + Math.sin(b) * Math.cos(a) * k, t.y + Math.cos(b) * k * 0.8, t.z + Math.sin(b) * Math.sin(a) * k); e.set(r() * 6, r() * 6, r() * 6); }
      m.compose(P, q.setFromEuler(e), one.setScalar(0.75 + r() * 0.6)); im.setMatrixAt(i, m);
      im.setColorAt(i, col.set(cols[Math.floor(r() * cols.length)]).multiplyScalar(lerp(0.62, 1.05, (P.y - low) / (top - low + 0.1)) * (0.9 + r() * 0.2)));
    }
    im.frustumCulled = false; g.add(im); g.userData.leaves = im;
  }
  g.userData.keep = true; return g;
}

// ---------- 水面：把岸上的东西倒着再摆一份，上面盖一层会起波纹的半透明水 ----------
export function mirror(src, y) { const m = src.clone(true), walk = (a, b) => { follow(a, b); a.children.forEach((c, i) => b.children[i] && walk(c, b.children[i])); }; walk(src, m); const g = new THREE.Group(); g.add(m); g.scale.y = -1; g.position.y = 2 * y; g.userData.keep = true; g.traverse((o) => { o.userData = { ...o.userData, tap: undefined, noTap: true }; o.castShadow = false; }); return g; }
export function water(u, atm, { y, r0 = 0, r1 = 150, tint = '#0e2436', opacity = 0.55, wave = 1, a0 = -Math.PI, a1 = Math.PI } = {}) {
  const geo = new THREE.RingGeometry(Math.max(0.01, r0), r1, 96, 1, a0 + Math.PI / 2, a1 - a0); geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { map: { value: noiseTexture() }, uTime: u.uTime, uProg: u.uProg, uFade: u.uFade, cTint: { value: C(tint) }, cHor: { value: atm.cur.hor }, cTop: { value: atm.cur.mid }, cSun: { value: atm.cur.glow }, uO: { value: opacity }, uW: { value: wave } },
    vertexShader: 'varying vec3 vP, vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz - cameraPosition; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform sampler2D map; uniform vec3 cTint, cHor, cTop, cSun; uniform float uTime, uProg, uFade, uO, uW; varying vec3 vP, vW;
      void main(){ float dist = length(vW); vec2 p = vP.xz * vec2(0.035, 0.09);
        float t = uTime * 0.012, a = texture2D(map, p + vec2(t, t * 0.7)).r, b = texture2D(map, p * 2.3 - vec2(t * 1.4, t)).r;
        float w = (a + b - 1.0) * uW, f = pow(1.0 - clamp(-vW.y / dist, 0.0, 1.0), 3.0);
        vec3 c = mix(cTint, mix(cTop, cHor, 0.5), f * 0.55); c += cHor * smoothstep(0.06, 0.3, w) * 0.28 * exp(-dist * 0.012); c += cSun * smoothstep(0.22, 0.42, w) * 0.10;
        float far = smoothstep(60.0, 145.0, length(vP.xz)); c = mix(c, cHor, far * 0.8);
        gl_FragColor = vec4(c * uFade * (1.0 - uProg * 0.6), mix(clamp(uO - w * 0.35, 0.0, 1.0), 1.0, far)); }` }));
  m.position.y = y; m.renderOrder = -2; m.userData.keep = true; m.frustumCulled = false; return m;
}

// ---------- 火焰：平滑噪声往上滚的几片火苗 ----------
export function flames(u, w, h, fade) {
  const g = new THREE.Group(), mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { map: { value: noiseTexture() }, uTime: u.uTime, uK: fade, uProg: u.uProg },
    vertexShader: 'varying vec2 vUv; varying float vS; void main(){ vUv = uv; vS = modelMatrix[3][0] + modelMatrix[3][2]; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D map; uniform float uTime, uK, uProg; varying vec2 vUv; varying float vS;
      void main(){ vec2 p = vUv; float n = texture2D(map, vec2(p.x * 0.55 + vS, p.y * 0.32 - uTime * 0.42)).r, m = texture2D(map, vec2(p.x * 1.3 - vS, p.y * 0.6 - uTime * 0.7)).r;
        float x = (p.x - 0.5) * 2.0 + (n - 0.5) * 0.9 * p.y; float tongues = 0.62 + 0.38 * texture2D(map, vec2(p.x * 0.35 + vS * 0.3, uTime * 0.09)).g * 1.6;
        float body = (1.0 - p.y / tongues) * 1.25 - abs(x) * abs(x) * 1.15 + (n * 0.75 + m * 0.45 - 0.68) * (0.4 + p.y * 1.5);
        float a = smoothstep(0.06, 0.62, body) * smoothstep(0.0, 0.06, p.y); vec3 c = mix(vec3(0.95, 0.16, 0.02), vec3(1.0, 0.52, 0.10), smoothstep(0.1, 0.55, body)); c = mix(c, vec3(1.0, 0.86, 0.45), smoothstep(0.5, 1.05, body));
        gl_FragColor = vec4(c * a * 0.5 * uK * (1.0 - uProg * 0.5), 1.0); }` });
  for (const [x, z, s, ry] of [[0, 0, 1, 0], [-w * 0.2, 0.16, 0.72, 0.35], [w * 0.22, 0.1, 0.78, -0.35]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w * s, h * s), mat); m.position.set(x, h * s / 2, z); m.rotation.y = ry; m.renderOrder = 3; g.add(m); }
  g.userData.keep = true; g.traverse((o) => { o.userData.keep = true; }); return g;
}

// ---------- 极光：几条挂在天上的光幕 ----------
export function aurora(u, { r = 130, y = 34, h = 46, a0 = -1.3, a1 = 1.3, k = 0.55, cols = ['#2ff0a0', '#5a7cff'] } = {}) {
  const g = new THREE.Group(); g.userData.keep = true;
  for (let i = 0; i < 2; i++) {
    const R = r + i * 12, geo = new THREE.PlaneGeometry(1, 1, 90, 1), p = geo.attributes.position;
    for (let j = 0; j < p.count; j++) { const t = p.getX(j) + 0.5, a = lerp(a0, a1, t) + i * 0.15, up = p.getY(j) + 0.5, rr = R + Math.sin(t * 9 + i * 2) * 11; p.setXYZ(j, Math.sin(a) * rr, y + i * 9 + Math.sin(t * 5 + i * 3) * 7 + up * h, -Math.cos(a) * rr); }
    const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { map: { value: noiseTexture() }, uTime: u.uTime, uDay: u.uDay, uDusk: u.uDusk, uProg: u.uProg, uFade: u.uFade, uK: { value: k * (i ? 0.6 : 1) }, cA: { value: C(cols[0]) }, cB: { value: C(cols[1]) }, uS: { value: i * 0.37 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform sampler2D map; uniform float uTime, uDay, uDusk, uProg, uFade, uK, uS; uniform vec3 cA, cB; varying vec2 vUv;
        void main(){ float t = uTime * 0.006; float big = texture2D(map, vec2(vUv.x * 0.9 + t + uS, 0.3 + t)).g, ray = texture2D(map, vec2(vUv.x * 2.2 - t * 1.6 + uS, 0.7 + t * 0.6)).r;
          float lift = big * 0.22; float y = vUv.y - lift * 0.6; float a = smoothstep(0.0, 0.10, y) * exp(-max(y, 0.0) * 3.4) * smoothstep(0.28, 0.72, big + ray * 0.25) * (0.45 + 0.9 * ray);
          a *= smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x) * smoothstep(1.0, 0.7, vUv.y);
          gl_FragColor = vec4(mix(cA, cB, smoothstep(0.05, 0.6, y)) * a * uK * uFade * (1.0 - uProg * 0.6) * max(0.0, 1.0 - uDay * 1.4 - uDusk * 0.7), 1.0); }` }));
    m.renderOrder = -15; m.frustumCulled = false; m.userData.keep = true; g.add(m);
  }
  return g;
}
// 月亮：画着淡淡月海的圆盘 + 一圈月晕
export function moonDisc(u, { a = -0.4, r = 150, y = 62, size = 9, halo = 4.2, col = '#fff4d8', k = 1.15 } = {}) {
  const g = new THREE.Group(), c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), rr = seeded(3);
  x.fillStyle = '#fff'; x.beginPath(); x.arc(256, 256, 250, 0, 7); x.fill(); x.globalCompositeOperation = 'source-atop';
  for (const [px, py, s, o] of [[190, 170, 80, 0.2], [270, 150, 60, 0.16], [330, 210, 66, 0.2], [170, 270, 70, 0.17], [240, 330, 40, 0.1], [360, 300, 44, 0.12]]) { const gr = x.createRadialGradient(px, py, 0, px, py, s * 1.3); gr.addColorStop(0, `rgba(120,110,130,${o * 1.5})`); gr.addColorStop(0.6, `rgba(120,110,130,${o})`); gr.addColorStop(1, 'rgba(120,110,130,0)'); x.fillStyle = gr; x.fillRect(0, 0, 512, 512); }
  for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(255,255,255,${0.1 + rr() * 0.15})`; x.beginPath(); x.arc(rr() * 512, rr() * 512, 3 + rr() * 9, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const p = polar(a, r, y), disc = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color: C(col).multiplyScalar(k * 0.66), transparent: true, depthWrite: false, fog: false })); disc.position.copy(p); disc.scale.setScalar(size * 2);
  const hal = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: C(col).multiplyScalar(0.2 * k), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); hal.position.copy(p); hal.scale.setScalar(size * 2 * halo);
  disc.renderOrder = -16; hal.renderOrder = -17; g.add(hal, disc); g.userData = { keep: true, set: (v) => { disc.material.opacity = v; hal.material.opacity = v; } }; return g;
}
// ---------- 远处天上的烟花 ----------
// box = [方位角中心, 方位角半宽, 距离, 最低, 最高]；R 是炸开的半径；every 平均几秒一发
export function pyro(u, { box = [0, 0.7, 70, 16, 36], R = 11, cols = ['#ffd27a', '#ff6a5a', '#9fd0ff', '#ffffff'], every = 1.1, small = false, day = 0.35 } = {}) {
  const B = 8, K = small ? 170 : 300, r = seeded(31), dir = [], at = [];
  for (let b = 0; b < B; b++) for (let k = 0; k < K; k++) { const y = r() * 2 - 1, a = r() * 6.2832, s = Math.sqrt(1 - y * y), q = 0.86 + r() * 0.14, tr = k % 3; dir.push(Math.cos(a) * s * q, y * q, Math.sin(a) * s * q); at.push(b, r(), tr * 0.075); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(dir, 3)); geo.setAttribute('aB', new THREE.Float32BufferAttribute(at, 3));
  const O = Array.from({ length: B }, () => new THREE.Vector4(0, -99, 0, 1)), T = new Array(B).fill(-99), C1 = Array.from({ length: B }, () => new THREE.Color()), C2 = Array.from({ length: B }, () => new THREE.Color());
  const m = new THREE.Points(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: u.uTime, uScale: u.uScale, uProg: u.uProg, uFade: u.uFade, uDay: u.uDay, uO: { value: O }, uT: { value: T }, uA: { value: C1 }, uB: { value: C2 }, uR: { value: R }, uDK: { value: day } },
    vertexShader: `attribute vec3 aB; uniform float uTime, uScale, uR, uT[${B}]; uniform vec4 uO[${B}]; uniform vec3 uA[${B}], uB[${B}]; varying vec3 vC;
      void main(){ int b = int(aB.x + 0.5); float age = uTime - uT[b], t = age - 1.0 - aB.z; vec3 o = uO[b].xyz; float R = uR * uO[b].w; vec3 p; float a;
        if (t < 0.0) { float k = clamp(age - aB.y * 0.22, 0.0, 1.0); p = vec3(o.x, o.y - 16.0 * (1.0 - k) * (1.0 - k), o.z); a = step(0.0, age) * step(aB.y, 0.12) * (1.0 - k) * step(age, 1.0); }
        else { p = o + position * R * (1.0 - exp(-2.4 * t)) - vec3(0.0, R * 0.045 * t * t, 0.0); a = smoothstep(2.9, 0.5, t) * (0.86 + 0.14 * sin(t * 7.0 + aB.y * 60.0)) * (1.0 - aB.z * 3.6); }
        vC = mix(mix(uA[b], uB[b], step(0.55, aB.y)), vec3(1.0, 0.95, 0.85), 0.55 * exp(-max(t, 0.0) * 3.5)) * a;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = max(R * 0.032 * uScale / -mv.z, 3.0); }`,
    fragmentShader: 'uniform float uProg, uFade, uDay, uDK; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vC * smoothstep(0.5, 0.05, d) * uFade * (1.0 - uProg * 0.6) * mix(1.0, uDK, uDay), 1.0); }' }));
  m.frustumCulled = false; m.renderOrder = -12; m.userData.keep = true; let next = -1, i = 0;
  m.userData.tick = () => { const t = u.uTime.value; if (t < next) return; const n = Math.random() < 0.25 ? 2 : 1; for (let q = 0; q < n; q++) { const b = i++ % B, a = box[0] + (Math.random() * 2 - 1) * box[1], d = box[2] * (0.9 + Math.random() * 0.3); O[b].set(Math.sin(a) * d, lerp(box[3], box[4], Math.random()), -Math.cos(a) * d, 0.7 + Math.random() * 0.6); T[b] = t + q * 0.25; C1[b].set(cols[Math.floor(Math.random() * cols.length)]); C2[b].set(cols[Math.floor(Math.random() * cols.length)]); } next = t + every * (0.6 + Math.random() * 0.9); };
  return m;
}
// 天上慢慢升起的孔明灯
export function skyLanterns(u, n, { center = [0, 14, -46], box = [80, 40, 50], size = 1.3, k = 1 } = {}) {
  const geo = new THREE.CylinderGeometry(0.42, 0.3, 0.8, 10, 3, true), c = [], p0 = geo.attributes.position; for (let i = 0; i < p0.count; i++) { const v = p0.getY(i) + 0.4; c.push(1, 0.42 + 0.3 * (1 - v), 0.1 + 0.16 * (1 - v)); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); const off = new THREE.InstancedBufferGeometry(); off.index = geo.index; off.attributes = geo.attributes; const o = [], r = seeded(n);
  for (let i = 0; i < n; i++) o.push((r() - 0.5) * box[0], r() * box[1], (r() - 0.5) * box[2], r()); off.setAttribute('aO', new THREE.InstancedBufferAttribute(new Float32Array(o), 4)); off.instanceCount = n;
  const m = new THREE.Mesh(off, new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, uniforms: { uTime: u.uTime, uProg: u.uProg, uFade: u.uFade, uDay: u.uDay, uH: { value: box[1] }, uS: { value: size }, uK: { value: k } },
    vertexShader: 'attribute vec4 aO; attribute vec3 color; uniform float uTime, uH, uS; varying vec3 vC; varying float vA; void main(){ float y = mod(aO.y + uTime * (0.22 + aO.w * 0.25), uH); vA = smoothstep(0.0, 0.15, y / uH) * smoothstep(1.0, 0.8, y / uH); vC = color * (0.85 + 0.15 * sin(uTime * (1.0 + aO.w) + aO.w * 40.0)); vec3 p = position * uS * (0.7 + aO.w * 0.6) + vec3(aO.x + sin(uTime * 0.12 + aO.w * 30.0) * 1.5, y - uH * 0.5, aO.z); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }',
    fragmentShader: 'uniform float uProg, uFade, uDay, uK; varying vec3 vC; varying float vA; void main(){ gl_FragColor = vec4(vC * uK * mix(1.0, 0.6, uDay) * (1.0 - uProg * 0.6), vA * uFade); }' }));
  m.position.set(...center); m.frustumCulled = false; m.renderOrder = -11; m.userData.keep = true; return m;
}

// 树芯：发光粒子里面藏一棵深色的实心树，树不再是透明的，窗棂、远山不会从树里透出来
// 一枝松针：一根微微下垂的小枝，两侧和上面长满针叶（朝 +x）
export function sprigGeo() {
  const s = [], tri = (ax, ay, az, bx, by, bz, w) => { const dx = bx - ax, dz = bz - az, l = Math.hypot(dx, dz) || 1, px = -dz / l * w, pz = dx / l * w; s.push(ax - px, ay, az - pz, ax + px, ay, az + pz, bx, by, bz); };
  for (let i = 0; i < 13; i++) { const x = i / 13, y = -0.24 * x * x, L = 0.36 * (1 - x * 0.55); for (const e of [-1, 1]) tri(x, y, 0, x + 0.22, y + 0.02 + (i % 2) * 0.07, e * L, 0.028); if (i % 2) tri(x, y, 0, x + 0.24, y + 0.2, 0.03, 0.024); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(s, 3)); g.computeVertexNormals(); return g;
}
// 冷杉枝：Blender 里一根根松针长出来的枝子（tools/blender/fir.py），贴在顺着主梗弯下去的小叶片上。
// 离线直接双击打开时读不到贴图，退回纯几何的 sprigGeo
export function firBranch(rough = 0.8) {
  const map = photoTex('fir.webp'); if (!map) return { geo: sprigGeo(), mat: null };
  const geo = new THREE.PlaneGeometry(1.04, 0.78, 4, 2).rotateX(-Math.PI / 2).translate(0.5, 0, 0), p = geo.attributes.position, nn = geo.attributes.normal;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, -0.24 * x * x - Math.abs(z) * 0.3 + 0.03); const v = new THREE.Vector3(0.45, 1, z * 0.9).normalize(); nn.setXYZ(i, v.x, v.y, v.z); }
  const mat = new THREE.MeshStandardMaterial({ map, roughness: rough, side: THREE.DoubleSide, alphaTest: 0.42, alphaToCoverage: true });
  mat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); };   // 背面也按朝外受光，不会出现黑片
  return { geo, mat };
}
export function treeCore(envelope, H, BASE) {
  const pos = [], idx = [], N = 84, M = 72, r = seeded(9), ph = Array.from({ length: 8 }, () => r() * 6.28);
  for (let j = 0; j <= N; j++) { const t = j / N, tier = Math.min(6, Math.floor(t * 7)); for (let i = 0; i <= M; i++) { const a = i / M * 6.2832, R = envelope(Math.min(0.999, t)) * (0.58 + 0.06 * Math.sin(a * 9 + ph[tier]) + 0.05 * Math.sin(a * 17 + ph[tier + 1])); pos.push(Math.cos(a) * R, BASE + 0.12 + t * H * 0.97, Math.sin(a) * R); } }
  const W = M + 1; for (let j = 0; j < N; j++) for (let i = 0; i < M; i++) { const p = j * W + i; idx.push(p, p + W, p + 1, p + 1, p + W, p + W + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#10281a', roughness: 1, transparent: true })); m.castShadow = true; m.renderOrder = -1.5;
  // 一枝枝松针铺满表面
  const { geo: bg, mat: fm } = firBranch(), big = fm ? 1.42 : 1; if (fm) fm.transparent = true;
  const n = fm ? 1900 : 2300, im = new THREE.InstancedMesh(bg, fm || m.material, n), M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YXZ'), v = new THREE.Vector3(), sc = new THREE.Vector3(), c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const t = 1 - Math.pow(1 - r() * 0.985, 0.62), a = i * 2.39996 + r() * 0.5, R = envelope(Math.min(0.97, t)), L = (0.3 + R * 0.15) * (0.8 + r() * 0.4) * big;
    v.set(Math.cos(a) * Math.max(0.02, R * 0.96 - L), BASE + 0.16 + t * H * 0.97, Math.sin(a) * Math.max(0.02, R * 0.96 - L));
    m.updateMatrix(); q.setFromEuler(e.set((r() - 0.5) * 0.7, -a + (r() - 0.5) * 0.5, -0.12 - r() * 0.3 + t * 0.5)); im.setMatrixAt(i, M4.compose(v, q, sc.setScalar(L))); im.setColorAt(i, c.setScalar(fm ? 0.62 + r() * 0.5 : 0.9 + r() * 1.5));
  }
  m.material.side = THREE.DoubleSide; im.castShadow = true; im.frustumCulled = false; im.renderOrder = -1.4; m.add(im); return m;
}
export { FLOOR };
