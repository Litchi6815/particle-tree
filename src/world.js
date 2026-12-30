// 搭场景的公共零件：天空和天色、远山、水面、树木、飘雪、火焰、极光……每个节日的场景都用它们拼出来。
// 防闪烁的约定：不在着色器里用 fract(sin()) 随机数和硬边 step；细小的东西做成真实几何体或带 mipmap 的贴图；
// 发光小点在屏幕上至少两个像素大。以前窗外像屏幕故障一样闪，就是一像素大的硬边亮点在跳。
import * as THREE from 'three';
import { FLOOR, C } from './scenekit.js';
import { follow, yieldDepth, photoTex, wanted } from './models.js';
import { layout, grow, needleMat, snowMat } from './boughs.js';
import { look, skyTexture, skyMap, SKY_GLSL, conifer, needleTex, bothSides, peaksTexture, picTexture } from './anime.js';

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
export function noiseTexture() {        // 可平铺的平滑噪声贴图，给火焰、极光、水面用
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

// ---------- 天色：天空是画好的全景，光色按场景的 LOOK（anime.js）来 ----------
export function atmosphere(g, u, over = {}, { fog = 0.008, shadow = 0, small = false } = {}) {
  void over;   // 各场景以前的昼夜颜色，动漫版不用
  const L = look(), D = new THREE.Vector3(...L.dir).normalize(), cur = { hor: C(L.hor), mid: C(L.mid), glow: C(L.lit), top: C(L.up), sun: C(L.lit), hemi: C(L.up), gnd: C(L.dn) };
  const uni = { ...skyU(), uPeaks: { value: L.peaks ? peaksTexture(wanted) : null }, cZen: { value: C(L.zen) }, uMoon: { value: L.moon ? picTexture('moon') : null }, uMn: { value: new THREE.Vector3(L.at[0], L.at[1], L.moon || 1) }, uTime: u.uTime, uProg: u.uProg, uFade: u.uFade, uMeteor: { value: L.day > 0.3 ? 0 : 1 } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(170, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: uni,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `${SKY_GLSL} ${L.peaks ? 'uniform sampler2D uPeaks;' : ''} ${L.moon ? 'uniform sampler2D uMoon; uniform vec3 uMn;' : ''} uniform vec3 cZen; uniform float uProg, uFade, uTime, uMeteor; varying vec3 vD;
      void main(){ vec3 d = normalize(vD); vec2 q = skyUV(d); vec3 c = texture2D(uSky, vec2(q.x, clamp(q.y, 0.002, 0.998))).rgb; c = mix(c, cZen, smoothstep(0.80, 0.985, q.y));
        float t = fract(uTime / 11.0) * 11.0; vec2 a = vec2(-6.0 + t * 26.0, 46.0 - t * 13.0) - vec2((q.x - 0.5) * 360.0, q.y * 64.0 - 8.0), dir = normalize(vec2(26.0, -13.0));   // 流星：头亮尾淡
        float s = dot(a, dir), w = abs(a.x * dir.y - a.y * dir.x); ${L.moon ? `{ vec2 m = vec2((q.x - 0.5) * 360.0 - uMn.x, q.y * 64.0 - 8.0 - uMn.y) * vec2(cos(radians(uMn.y)), 1.0) / uMn.z; float r = length(m); vec4 k = texture2D(uMoon, clamp(m * vec2(0.476, -0.476) + 0.5, 0.0, 1.0));
          c += vec3(1.0, 0.80, 0.50) * 0.16 * exp(-max(r - 1.0, 0.0) * 5.0) + vec3(0.55, 0.62, 1.0) * 0.05 * exp(-(r - 1.62) * (r - 1.62) / 0.020) + vec3(1.0, 0.66, 0.46) * 0.05 * exp(-(r - 1.86) * (r - 1.86) / 0.016); c = mix(c, pow(k.rgb, vec3(1.42)) * 1.02, k.a); }` : ''}   // 满月和一圈月华
        c += vec3(0.9, 0.93, 1.0) * smoothstep(-0.05, 0.0, s) * exp(-max(s, 0.0) / 3.6) * exp(-w * w / 0.012) * smoothstep(0.0, 0.15, t) * (1.0 - smoothstep(0.75, 1.1, t)) * uMeteor;
        ${L.peaks ? `{ float e = (degrees(asin(clamp(d.y, -1.0, 1.0))) + 5.0) / 33.75, w = atan(d.x, -d.z) / 6.2831853 + 0.5, p = fract(w), r = fract(w + 0.5) - 0.5; vec4 m = texture2D(uPeaks, vec2(fwidth(p) <= fwidth(r) + 1e-5 ? p : r, clamp(e, 0.004, 0.996))); c = mix(c, m.rgb, m.a); }` : ''}
        gl_FragColor = vec4(c * uFade * (1.0 - uProg * 0.6), 1.0); }`,
  }));
  dome.renderOrder = -20; dome.userData.keep = true; g.add(dome);
  const sun = new THREE.DirectionalLight(C(L.lit), 1), hemi = new THREE.HemisphereLight(C(L.up), C(L.dn), 1); sun.position.copy(D).multiplyScalar(42);
  if (shadow) {
    sun.castShadow = true; const n = small ? 1536 : 3072; sun.shadow.mapSize.set(n, n); sun.shadow.bias = -0.0012; sun.shadow.normalBias = 0.05; sun.shadow.radius = 2.5;
    Object.assign(sun.shadow.camera, { left: -shadow, right: shadow, top: shadow, bottom: -shadow, near: 1, far: 90 });
  }
  g.add(sun, sun.target, hemi);
  const fogC = C(L.fog), lampMats = [];
  const update = (day, dusk, dimK) => {
    sun.intensity = hemi.intensity = dimK; fogC.set(L.fog).multiplyScalar(dimK);
    const lampK = (1 - 0.6 * day - 0.12 * dusk) * L.lamp;
    for (const [m, e] of lampMats) m.emissiveIntensity = e * lampK * (1 - u.uProg.value * 0.5);
    return lampK;
  };
  update(u.uDay.value, u.uDusk.value, 1);
  return { update, fog: [fogC, fog * L.fogK], sun, hemi, dome, lamp: (m, e = m.emissiveIntensity) => { lampMats.push([m, e]); return m; }, cur };
}
const skyU = () => { const L = look(); return { uSky: { value: skyTexture(wanted) }, uMap: { value: skyMap() }, cHor: { value: C(L.hor) }, cMid: { value: C(L.mid) } }; };

// 一团柔光（灯笼、路灯、窗口周围），普通精灵，叠加
let glowT = null;
export function glowTex() {
  if (glowT) return glowT;
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [t, a] of [[0, 1], [0.12, 0.62], [0.3, 0.26], [0.55, 0.08], [1, 0]]) gr.addColorStop(t, `rgba(255,255,255,${a})`);
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128); glowT = new THREE.CanvasTexture(c); return glowT;
}
// 一批柔光点：pts = [x, y, z, 颜色, 大小]。大小按世界单位，屏幕上至少 3 个像素
// 只加颜色、不动透明度：水面倒影拿透明度当“这里有没有东西”，光晕要是也算，就会在水里挖出一个黑方块
export function glows(u, pts, { sway = 0, k = 1, day = 0.25, cut = false } = {}) {
  const geo = new THREE.BufferGeometry(), p = [], c = [], s = [];
  pts.forEach(([x, y, z, col, size], i) => { p.push(x, y, z); const q = C(col); c.push(q.r * k, q.g * k, q.b * k); s.push(size, (i * 0.618) % 1); });
  geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('aC', new THREE.Float32BufferAttribute(c, 3)); geo.setAttribute('aS', new THREE.Float32BufferAttribute(s, 2));
  const m = new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: { map: { value: glowTex() }, uTime: u.uTime, uScale: u.uScale, uProg: u.uProg, uFade: u.uFade, uDay: u.uDay, uSway: { value: sway }, uDayK: { value: day } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: 'attribute vec3 aC; attribute vec2 aS; uniform float uTime, uScale, uSway; varying vec3 vC; void main(){ vec3 p = position; p.x += sin(uTime * 0.7 + aS.y * 40.0) * uSway; p.y += sin(uTime * 0.5 + aS.y * 70.0) * uSway * 0.4; vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; float s = aS.x * uScale / -mv.z; vC = aC * (0.88 + 0.12 * sin(uTime * (0.6 + aS.y) + aS.y * 50.0)) * min(1.0, s / 3.0); gl_PointSize = max(s, 3.0);' + (cut ? ' float nz = length(cameraPosition) - 6.6; vC *= smoothstep(nz - 0.9, nz + 0.6, -mv.z);' : '') + ' }',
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
  const m = new THREE.Mesh(g, mat || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, map: grain(), bumpMap: grain(), bumpScale: 5 })); m.userData.keep = m.userData.ground = true; m.frustumCulled = false;
  // 画出来的地面在 (x, z) 有多高：按同一套三角面插值，东西照着放就不会浮空或陷进去。不在这块地上返回 null
  const ring = Array.from({ length: nr + 1 }, (_, j) => r0 + (r1 - r0) * Math.pow(j / nr, pow)), Y = (j, i) => pos[(j * W + i) * 3 + 1];
  m.userData.y = (x, z) => {
    const d = Math.hypot(x, z), s = (Math.atan2(x, -z) - a0) / (a1 - a0) * na; if (d < r0 || d > r1 || s < 0 || s > na) return null;
    const j = Math.min(nr - 1, Math.floor(Math.pow((d - r0) / (r1 - r0), 1 / pow) * nr)), i = Math.min(na - 1, Math.floor(s)), v = Math.min(1, Math.max(0, (d - ring[j]) / (ring[j + 1] - ring[j]))), t = s - i;
    return t + v <= 1 ? Y(j, i) + t * (Y(j, i + 1) - Y(j, i)) + v * (Y(j + 1, i) - Y(j, i)) : Y(j + 1, i + 1) + (1 - t) * (Y(j + 1, i) - Y(j + 1, i + 1)) + (1 - v) * (Y(j, i + 1) - Y(j + 1, i + 1));
  };
  return m;
}
// 房子压着的一块地最低有多高：按最低的一角放，斜坡上也不会有一边悬空。rx、rz 是半宽和半深
export const lowest = (y, x, z, rx, rz = rx, ry = 0) => { let m = Infinity; const c = Math.cos(ry), s = Math.sin(ry); for (const a of [-1, -0.5, 0, 0.5, 1]) for (const b of [-1, -0.5, 0, 0.5, 1]) { const q = y(x + a * rx * c + b * rz * s, z - a * rx * s + b * rz * c); if (q !== null && q < m) m = q; } return m; };
// 盖房子的地方先推平：spots = [x, z, 半径]，半径以内全平，往外慢慢接上原来的坡
export const level = (h, spots) => { const l = spots.map(([x, z, r]) => [x, z, r, h(x, z)]); return (x, z) => { let y = h(x, z); for (const [px, pz, r, py] of l) { const k = sstep(r * 1.8, r, Math.hypot(x - px, z - pz)); if (k > 0) y = lerp(y, py, k); } return y; }; };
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
export function forest(geos, places, mat = vcMat(), cull = false) {
  const out = new THREE.Group(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), r = seeded(places.length);
  geos.forEach((g, k) => {
    const mine = places.filter((_, i) => i % geos.length === k), im = new THREE.InstancedMesh(g, mat, mine.length), col = new THREE.Color();
    mine.forEach(([x, y, z, h, w = 1], i) => { m.compose(new THREE.Vector3(x, y, z), q.setFromAxisAngle(up, r() * 6.28), new THREE.Vector3(h * w, h, h * w)); im.setMatrixAt(i, m); im.setColorAt(i, col.setScalar(0.82 + r() * 0.3)); });
    im.frustumCulled = cull; im.userData.keep = true; out.add(im);
  });
  out.userData.keep = true; return out;
}

// ---------- 水面：把岸上的东西倒着再摆一份，上面盖一层会起波纹的半透明水 ----------
export function mirror(src, y) { const m = src.clone(true), walk = (a, b) => { follow(a, b); a.children.forEach((c, i) => b.children[i] && walk(c, b.children[i])); }; walk(src, m); const g = new THREE.Group(); g.add(m); g.scale.y = -1; g.position.y = 2 * y; g.userData.keep = true; g.traverse((o) => { o.userData = { ...o.userData, tap: undefined, noTap: true }; o.castShadow = false; yieldDepth(o); }); return g; }
export function water(u, atm, { y, r0 = 0, r1 = 150, tint = '#0e2436', opacity = 0.55, wave = 1, a0 = -Math.PI, a1 = Math.PI } = {}) {
  const geo = new THREE.RingGeometry(Math.max(0.01, r0), r1, 96, 1, a0 + Math.PI / 2, a1 - a0); geo.rotateX(-Math.PI / 2);
  // 水面映着画好的天空：波纹把倒影横向揉开，迎光处有一道道亮线
  void atm; const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...skyU(), map: { value: noiseTexture() }, uTime: u.uTime, uProg: u.uProg, uFade: u.uFade, cTint: { value: C(tint) }, cSun: { value: C(look().lit) }, uO: { value: opacity }, uW: { value: wave }, uSun: { value: new THREE.Vector3(...look().dir).normalize() } },
    vertexShader: 'varying vec3 vP, vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = transpose(mat3(modelMatrix)) * (w.xyz - cameraPosition); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `${SKY_GLSL} uniform sampler2D map; uniform vec3 cTint, cSun, uSun; uniform float uTime, uProg, uFade, uO, uW; varying vec3 vP, vW;
      void main(){ float dist = length(vW), t = uTime * 0.012; vec2 p = vP.xz * vec2(0.035, 0.12);
        float a = texture2D(map, p + vec2(t, t * 0.7)).r, b = texture2D(map, p * 2.3 - vec2(t * 1.4, t)).r, w = (a + b - 1.0) * uW, calm = exp(-dist * 0.010);
        vec3 r = normalize(vec3(vW.x + (a - 0.5) * 0.22 * dist * uW, abs(vW.y) + (b - 0.4) * 0.16 * dist * uW * calm + 0.02 * dist, vW.z));
        float f = pow(1.0 - clamp(-vW.y / dist, 0.0, 1.0), 2.0);
        vec3 c = mix(mix(cTint, cMid, 0.35), skyAt(r, 1.5), 0.35 + 0.55 * f);
        float glint = smoothstep(0.16, 0.22, w) * calm; c += mix(cHor, cSun, 0.5) * glint * 0.30;
        c = mix(c, cTint * 0.8 + cMid * 0.1, smoothstep(-0.12, -0.20, w) * 0.30 * calm);
        float far = smoothstep(60.0, 145.0, length(vP.xz)); c = mix(c, cHor, far * 0.6);
        gl_FragColor = vec4(c * uFade * (1.0 - uProg * 0.6), mix(clamp(uO + 0.12 - w * 0.35, 0.0, 1.0), 1.0, far)); }` }));
  m.position.y = y; m.renderOrder = -2; m.userData.keep = true; m.frustumCulled = false; return m;
}

// ---------- 小溪：岸边结着冰，中间一道活水映着天光，往下游流 ----------
// P 中线上的点，T 方向，wide(i) 半宽，y(i) 水面高度
export function river(u, P, T, wide, y, atm) {
  const pos = [], uv = [], hw = [], idx = [], n = P.length, W = 5; let L = 0;
  for (let i = 0; i < n; i++) { if (i) L += P[i].distanceTo(P[i - 1]); const w = wide(i) + 0.15; for (let j = 0; j < W; j++) { const e = (j / (W - 1) - 0.5) * 2 * w; pos.push(P[i].x - T[i].z * e, y(i), P[i].z + T[i].x * e); uv.push(L, e); hw.push(w); } }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < W - 1; j++) { const k = i * W + j; idx.push(k, k + 1, k + W, k + 1, k + W + 1, k + W); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aW', new THREE.Float32BufferAttribute(hw, 1)); g.setIndex(idx); void atm;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: true, uniforms: { ...skyU(), ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), map: { value: noiseTexture() }, uTime: u.uTime, uProg: u.uProg, uFade: u.uFade },
    vertexShader: `attribute float aW; varying vec3 vW; varying vec2 vS; varying float vH;
      #include <fog_pars_vertex>
      void main(){ vS = uv; vH = aW; vec4 w = modelMatrix * vec4(position, 1.0); vW = transpose(mat3(modelMatrix)) * (w.xyz - cameraPosition); vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
      }`,
    fragmentShader: `${SKY_GLSL} uniform sampler2D map; uniform float uTime, uProg, uFade; varying vec3 vW; varying vec2 vS; varying float vH;
      #include <fog_pars_fragment>
      vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
      float n(vec2 p){ return texture2D(map, p).r; }
      void main(){ float dist = length(vW), e = vH - abs(vS.y), sd = sign(vS.y), calm = exp(-dist * 0.028);
        // 冰沿：宽窄不一，像从岸上慢慢长出来的；几处连成一片冰桥
        float shelf = 0.12 + 1.10 * n(vec2(vS.x * 0.021 + sd * 0.31, sd * 0.2 + 0.4)) * n(vec2(vS.x * 0.083, sd * 0.37)) * 2.0 + 0.30 * (n(vec2(vS.x, vS.y) * 0.19) - 0.5); shelf = min(shelf, vH * 0.80);
        float d = e - shelf, aa = max(fwidth(d), 0.02), ice = 1.0 - smoothstep(-aa, aa, d);
        // 活水：波纹顺着水流拉长，迎光映着天，低头看是深青蓝
        float t = uTime; vec2 q = vec2(vS.x * 0.055 - t * 0.030, vS.y * 0.26); float a = n(q), b = n(q * vec2(2.7, 2.1) + vec2(-t * 0.043, 0.3)), w = a + b - 1.0;
        vec3 r = normalize(vec3(vW.x + (a - 0.5) * 0.30 * dist * (0.35 + calm), abs(vW.y) + (b - 0.35) * 0.20 * dist * calm + 0.03 * dist, vW.z + (b - 0.5) * 0.18 * dist * calm));
        float f = pow(1.0 - clamp(-vW.y / dist, 0.0, 1.0), 1.6); vec3 deep = mix(lin(vec3(0.10, 0.27, 0.47)), lin(vec3(0.20, 0.46, 0.62)), smoothstep(0.9, 0.1, d));
        vec3 c = mix(deep, skyAt(r, 2.0), 0.26 + 0.58 * f); c *= 1.0 - 0.24 * smoothstep(0.55, 0.0, d);                                     // 冰沿投在水上的暗边
        c += lin(vec3(1.0, 0.90, 0.92)) * smoothstep(0.10, 0.20, w) * 0.40 * calm; c = mix(c, deep, smoothstep(-0.06, -0.20, w) * 0.35 * calm);
        // 冰：靠水的薄，发青；往岸边越来越白，里面有几缕白絮，浅浅映着天
        float th = smoothstep(0.0, 0.75, -d), v = n(vec2(vS.x, vS.y) * 0.11 + 0.2), hair = 1.0 - smoothstep(0.0, 0.035 + fwidth(v) * 1.5, abs(v - 0.52)); vec3 ic = mix(lin(vec3(0.60, 0.80, 0.94)), lin(vec3(0.93, 0.95, 1.0)), th * 0.8 + (v - 0.5) * 0.7);
        ic = mix(ic, skyAt(normalize(vec3(vW.x, abs(vW.y) + 0.05 * dist, vW.z)), 3.0), 0.18 + 0.24 * f); ic += hair * 0.16 * calm * (1.0 - th * 0.6);
        ic += lin(vec3(1.0, 0.98, 0.98)) * smoothstep(0.075 + aa, 0.0, -d) * 0.55;                                                       // 冰沿的亮边
        gl_FragColor = vec4(min(mix(c, ic, ice), vec3(1.0)) * uFade * (1.0 - uProg * 0.6), 1.0);
        #include <fog_fragment>
      }` }));
  m.renderOrder = -3; m.userData.keep = m.userData.noTap = true; m.frustumCulled = false; return m;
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
  for (const [px, py, s, o] of [[190, 170, 80, 0.2], [270, 150, 60, 0.16], [330, 210, 66, 0.2], [170, 270, 70, 0.17], [240, 330, 40, 0.1], [360, 300, 44, 0.12]]) { const gr = x.createRadialGradient(px, py, 0, px, py, s * 1.3); gr.addColorStop(0, `rgba(150,130,170,${o * 1.25})`); gr.addColorStop(0.6, `rgba(150,130,170,${o * 0.9})`); gr.addColorStop(1, 'rgba(150,130,170,0)'); x.fillStyle = gr; x.fillRect(0, 0, 512, 512); }
  for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(255,255,255,${0.1 + rr() * 0.15})`; x.beginPath(); x.arc(rr() * 512, rr() * 512, 3 + rr() * 9, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const p = polar(a, r, y), disc = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color: C(col).multiplyScalar(Math.min(1, k * 1.02)), transparent: true, depthWrite: false, fog: false })); disc.position.copy(p); disc.scale.setScalar(size * 2);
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
// 圣诞树：枝叶和积雪是 Blender 里做的（boughs.js 拼起来）；模型没到、离线打开时先用画的针叶
const small = typeof matchMedia !== 'undefined' && (matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 600);
export function treeCore(envelope, H, BASE) {
  void envelope; const T = conifer({ top: BASE + H * 1.0, bottom: BASE + 0.35, tiers: 9, reach: (t) => 3.1 * Math.pow(t, 0.95) * 0.98, snow: 0.85 }), F = layout({ top: BASE + H * 1.005, bottom: BASE + 0.30, tiers: 9, R: 3.15, snow: small ? 0.42 : 0.52, seed: 11 });
  const cones = [[new THREE.ConeGeometry(1.62, H * 0.78, 28).translate(0, BASE + H * 0.46, 0), '#ffffff'], [new THREE.CylinderGeometry(0.035, 0.42, H * 0.62, 12).translate(0, BASE + H * 0.67, 0), '#ffffff'], [new THREE.CylinderGeometry(0.22, 0.34, 1.6, 12).translate(0, BASE + 0.45, 0), '#ffffff']];
  const m = new THREE.Mesh(mergeGeos(cones), new THREE.MeshStandardMaterial({ color: '#10281a', roughness: 1, transparent: true })); m.castShadow = true; m.renderOrder = -1.5;
  const mat = () => bothSides(new THREE.MeshStandardMaterial({ map: needleTex(), vertexColors: true, roughness: 1, side: THREE.DoubleSide, alphaTest: 0.42, alphaToCoverage: true, transparent: true }));
  const leaf = new THREE.Mesh(T.leaf, mat()), cap = new THREE.Mesh(T.cap, mat()); cap.material.color.set('#f8f6ff'); leaf.receiveShadow = cap.receiveShadow = true; leaf.renderOrder = -1.4; cap.renderOrder = -1.3;
  grow(F, 0).then((g) => { leaf.geometry.dispose(); cap.geometry.dispose(); leaf.geometry = g.leaf; cap.geometry = g.cap; needleMat(leaf.material); snowMat(cap.material); }).catch(() => {});
  // 彩球：挂在枝条尖上，一个金帽一个小环。颜色由主题定（main.js 的 applyTheme）
  const N = 96, balls = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshStandardMaterial({ roughness: 0.12, transparent: true }), N), hook = mergeGeos([[new THREE.CylinderGeometry(0.26, 0.30, 0.26, 12).translate(0, 1.06, 0), '#ffffff'], [new THREE.TorusGeometry(0.15, 0.045, 6, 14).translate(0, 1.32, 0), '#ffffff']]);
  const caps = new THREE.InstancedMesh(hook, new THREE.MeshStandardMaterial({ color: '#f2bc50', roughness: 0.2, transparent: true }), N), M4 = new THREE.Matrix4(), pool = F.tips.filter((t) => t[2] > 0); let last = [];
  for (let i = 0; i < N; i++) {
    let best = null, bd = -1; for (let q = 0; q < 26; q++) { const t = pool[(i * 131 + q * 977 + 7) % pool.length], d = Math.min(9, ...last.map((o) => o.distanceTo(t[0]))) / (0.5 + t[2] * 0.09); if (d > bd) { bd = d; best = t; } } last.push(best[0]);   // 每次挑离已有彩球最远的枝尖，挂得匀
    const s = (0.135 + 0.07 * ((i * 0.618) % 1)) * (0.72 + best[2] * 0.045), p = best[0].clone(); p.x += Math.cos(best[1]) * s * 0.9; p.z += Math.sin(best[1]) * s * 0.9; M4.makeScale(s, s, s).setPosition(p.x, p.y - s * 1.1, p.z); balls.setMatrixAt(i, M4); caps.setMatrixAt(i, M4); balls.setColorAt(i, new THREE.Color('#ffffff'));
  }
  balls.frustumCulled = caps.frustumCulled = false; balls.renderOrder = caps.renderOrder = -1.2; m.add(leaf, cap, balls, caps); return m;
}
// 近处的雪松：places = [x, y, z, 高]。两种形状轮着用，和圣诞树是同一种画法
const pineT = [];
export function pines(places, { snow = 1, col = '#3f8f88' } = {}) {
  const out = new THREE.Group(), M = new THREE.Matrix4(), mat = (c) => bothSides(new THREE.MeshStandardMaterial({ map: needleTex(), vertexColors: true, color: C(c), roughness: 1, side: THREE.DoubleSide, alphaTest: 0.42, alphaToCoverage: true })), lm = mat(col), cm = mat('#f8f6ff'), im0 = new THREE.MeshStandardMaterial({ vertexColors: true });
  for (const v of [0, 1]) {
    const T = pineT[v] ||= (() => { const t = conifer({ top: 1, bottom: 0.1, tiers: 7 + v, reach: (q) => (0.32 - v * 0.04) * Math.pow(q, 0.95), k0: 0.18, dens: 30, snow: 0.95, seed: 5 + v }); const c = t.cones.map(([r, h, y]) => [new THREE.ConeGeometry(r, h, 10).translate(0, y, 0), '#1b4458']); c.push([new THREE.CylinderGeometry(0.02, 0.03, 0.24, 7).translate(0, 0.08, 0), '#6a4238'], [new THREE.ConeGeometry(0.035, 0.12, 6).translate(0, 0.98, 0), '#28606a']); return { ...t, core: mergeGeos(c) }; })();
    const l = places.filter((_, i) => i % 2 === v); if (!l.length) continue;
    for (const [g, m] of [[T.leaf, lm], [T.cap, cm], [T.core, im0]]) { if (g === T.cap && !snow) continue; const im = new THREE.InstancedMesh(g, m, l.length); l.forEach(([x, y, z, h], i) => im.setMatrixAt(i, M.makeRotationY(i * 2.1 + v).scale(new THREE.Vector3(h, h, h)).setPosition(x, y, z))); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; im.userData.keep = im.userData.shared = true; out.add(im); }
  }
  out.userData.keep = true; return out;
}
export { FLOOR };
