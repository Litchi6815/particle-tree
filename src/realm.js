// 能整圈转着看的场景共用的零件：雪地、按方向分片的林子、撒点、脚印、冰面映光。圣诞的雪坡（places.js）是第一处，其余场景都照它的标准用这里的零件搭。
import * as THREE from 'three';
import { FLOOR, C } from './scenekit.js';
import { asset, scatter } from './models.js';
import { terrain, sstep, lerp, noise, mixC, seeded, glows, noiseTexture } from './world.js';
import { firs, snowMat } from './boughs.js';
import { lit } from './stage.js';

export const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
export const FREE = { free: true, viewLimit: 0, tiltMin: -0.12, tilt0: 0.02, maxZoom: 1.55 };
export const NOFADE = (t) => { t.defines = { ...t.defines, NOFADE: 1 }; t.customProgramCacheKey = () => 'snowground'; };
// 按方向分成 n 份，看不见的方向整份不画
export const pie = (l, n = 8) => { const o = Array.from({ length: n }, () => []); for (const p of l) o[Math.floor((Math.atan2(p[0], -p[1]) / PI / 2 + 0.5) * (n - 0.001))].push(p); return o.filter((q) => q.length); };
// 撒点：在 d0～d1 这一圈里随机挑 n 个地方，ok(x, z, d, a) 点头才算，彼此至少隔 gap。返回 [x, z, 0~1 的随机数, 另一个随机数]
export const sow = (n, seed, { d0 = 0, d1 = 30, pow = 1.1, a0 = -PI, a1 = PI, gap = 0, tries = 14 }, ok = () => true) => {
  const q = seeded(seed), l = [], G = gap || 1, grid = new Map(), key = (i, j) => i * 4096 + j;
  for (let i = 0; i < n * tries && l.length < n; i++) { const a = lerp(a0, a1, q()), d = d0 + Math.pow(q(), pow) * (d1 - d0), x = Math.sin(a) * d, z = -Math.cos(a) * d, u = q(), v = q(); if (!ok(x, z, d, a)) continue; const ci = Math.floor(x / G), cj = Math.floor(z / G);
    if (gap) { let bad = false; for (let e = -1; e < 2 && !bad; e++) for (let f = -1; f < 2 && !bad; f++) for (const p of grid.get(key(ci + e, cj + f)) || []) if ((p[0] - x) ** 2 + (p[1] - z) ** 2 < gap * gap) { bad = true; break; } if (bad) continue; }
    const p = [x, z, u, v]; l.push(p); const k = key(ci, cj); grid.has(k) ? grid.get(k).push(p) : grid.set(k, [p]); }
  return l; };
// 一整圈的雪地。h 是比院子高多少；roots = [x, z, 半径] 树脚下的雪暗一点；warm = [x, z, 半径, 颜色, 多浓] 灯光落在雪上
export function snowGround(S, h, { r1 = 140, pow = 1.75, roots = [], warm = [], lo = '#dcdcf8', hi = '#ffffff', dark = '#a8a8e8', tint = null } = {}) {
  const m = terrain({ r0: 0.01, r1, a0: -PI, a1: PI, na: S.small ? 220 : 340, nr: S.small ? 110 : 170, pow, h: (a, d, x, z) => FLOOR + h(x, z), mat: (() => { const t = snowMat(); NOFADE(t); return t; })(), col: (y, s, a, d, n) => {
    const x = Math.sin(a) * d, z = -Math.cos(a) * d, c = mixC(lo, hi, n * 1.1 + 0.15 + 0.35 * noise(x * 0.35 + z * 0.12, z * 1.1 - x * 0.3)); if (d < 48) { let k = 1; for (const [px, pz, r] of roots) { const q = (x - px) ** 2 + (z - pz) ** 2; if (q < r * r * 2.56) k *= 0.80 + 0.20 * sstep(r * 0.4, r * 1.6, Math.sqrt(q)); } if (k < 1) c.lerp(C(dark), (1 - k) * 2.2); }
    for (const [hx, hz, r = 7, w = '#ffd2a8', k = 0.42] of warm) { const q = (x - hx) ** 2 + (z - hz) ** 2; if (q < r * r) c.lerp(C(w), k * sstep(r, r * 0.35, Math.sqrt(q))); }
    return tint ? tint(c, x, z, y - FLOOR, d, n) : c; } });
  m.renderOrder = -4; m.userData.noTap = true; S.g.add(m); S.lands.push(m.userData.y); S.laid = true; return m;
}
// 近、中、远三层松林。每棵按离院子多远挑一档：30 以内枝叶细，62 以外最省
export function woodland(S, G, near, mid, far, o = {}) {
  if (near.length) S.add(firs(near.map(([x, z, t]) => [x, G(x, z) - 0.12, z, t]), o));
  const B = [[], [], []]; for (const [i, l] of [mid, far].entries()) for (const e of l) { const d = Math.hypot(e[0], e[1]); B[d < 30 && !i ? 0 : d < (S.small ? 46 : 62) ? 1 : 2].push([e[0], e[1], e[2], i ? 1.12 : 1]); }
  B.forEach((l, k) => { for (const q of pie(l, k ? 6 : 5)) S.far(firs(q.map(([x, z, t, w]) => [x, G(x, z) - 0.2, z, t, w]), { low: k + 1, cull: true, ...o })); });
}
// 一片地方里最低的一处：斜坡上的房子按它落地
export const foot = (G, x, z, r) => { let m = G(x, z); for (let i = 0; i < 8; i++) m = Math.min(m, G(x + Math.cos(i * 0.785) * r, z + Math.sin(i * 0.785) * r)); return m; };
// 雪地上的脚印：walks = [[点…], 步数]
export function steps(S, G, walks) {
  const l = []; for (const [pts, n] of walks) { const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => V(x, 0, z))); for (let i = 1; i < n; i++) { const p = c.getPointAt(i / n), t = c.getTangentAt(i / n), s = i % 2 ? 0.17 : -0.17; l.push([p.x - t.z * s, p.z + t.x * s, Math.atan2(t.x, t.z)]); } }
  S.add(scatter('xmas', 'boot', l.length, (i, M) => { const [x, z, a] = l[i]; M.makeRotationY(a).setPosition(x, G(x, z) + 0.036, z); }, { mat: NOFADE }));
}
// 一串路灯：同一种灯摆很多盏，每盏配一团光
export function lamps(S, pack, name, list, { h = 3.1, col = '#ffb050', size = 4, s = 1, k = 0.34, shadow = true } = {}) {
  S.add(scatter(pack, name, list.length, (i, M) => { const [x, y, z, ry = i, e = 1] = list[i]; M.makeRotationY(ry).scale(V(s * e, s * e, s * e)).setPosition(x, y, z); }, { shadow, mat: (t, n) => { if (n === 'paper' || n === 'lampglass') S.atm.lamp(t); } }));
  S.far(glows(S.u, list.map(([x, y, z, , e = 1]) => [x, y + h * s * e, z, col, size * s * e]), { k, day: 0.3, cut: true }));
}
// 单独摆的一件带灯的模型
export const place = (S, G, pack, name, x, z, ry = 0, s = 1, { dy = 0, ...o } = {}) => { const g = lit(S, pack, name, o); g.position.set(x, G(x, z) + dy, z); g.rotation.y = ry; g.scale.setScalar(s); S.g.add(g); return g; };
// 沿一条线铺的带子：马路、人行道、堤岸、栏杆的横条。line = [[x, z]…]，走的方向右手边是正；list = [离线多远 a, b, a 处的高, b 处的高, 颜色, 一段实线多长, 隔多长]
export function ribbons(line, list, { y = 0, step = 1.6, closed = false } = {}) {
  const c = new THREE.CatmullRomCurve3(line.map(([x, z]) => V(x, 0, z)), closed, 'centripetal'), len = c.getLength(), n = Math.max(2, Math.round(len / step)), P = [], T = []; for (let i = 0; i <= n; i++) { P.push(c.getPointAt(i / n)); T.push(c.getTangentAt(i / n)); }
  const pos = [], col = [], idx = [], q = new THREE.Color(); for (const [a, b, ya, yb, k, on = 0, gap = 0] of list) { q.set(k); const cut = on ? Math.floor(len / (on + gap)) : 1;
    for (let e = 0; e < cut; e++) { const t0 = on ? e * (on + gap) / len : 0, t1 = on ? t0 + on / len : 1, m = on ? 1 : n, base = pos.length / 3; for (let i = 0; i <= m; i++) { const t = on ? t0 + (t1 - t0) * i / m : i / n, p = on ? c.getPointAt(t) : P[i], h = on ? c.getTangentAt(t) : T[i]; pos.push(p.x - h.z * a, y + ya, p.z + h.x * a, p.x - h.z * b, y + yb, p.z + h.x * b); for (let j = 0; j < 2; j++) col.push(q.r, q.g, q.b); if (i) { const s = base + i * 2; idx.push(s - 2, s - 1, s, s, s - 1, s + 1); } } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); const nn = g.attributes.normal; for (let i = 0; i < nn.count; i++) if (nn.getY(i) < -0.2) nn.setXYZ(i, -nn.getX(i), -nn.getY(i), -nn.getZ(i));
  const mt = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }); mt.defines = { ...mt.defines, NOFADE: 1 }; mt.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); }; mt.customProgramCacheKey = () => 'ribbon';
  const o = new THREE.Mesh(g, mt); o.receiveShadow = true; o.frustumCulled = false; o.userData.keep = o.userData.noTap = true; o.userData.curve = c; o.userData.len = len; return o;
}
// 线上离起点 s 远、往右手边偏 off 的地方：[x, z, 朝右手边的转角]
export const onLine = (o, s, off = 0) => { const c = o.isMesh ? o.userData.curve : o, t = Math.min(0.9999, Math.max(0.0001, s / (o.isMesh ? o.userData.len : c.getLength()))), p = c.getPointAt(t), h = c.getTangentAt(t); return [p.x - h.z * off, p.z + h.x * off, Math.atan2(-h.z, h.x)]; };
// 一块平地：外形是 [[x, z]…]，颜色在着色器里按位置铺出深浅
export function slab(pts, y, col, { holes = [], top = null } = {}) {
  const s = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))); for (const h of holes) s.holes.push(new THREE.Path(h.map(([x, z]) => new THREE.Vector2(x, -z)))); const g = new THREE.ShapeGeometry(s).rotateX(-PI / 2).translate(0, y, 0), m = new THREE.MeshStandardMaterial({ color: col, roughness: 0.95 }); m.defines = { ...m.defines, NOFADE: 1 }; if (top) m.onBeforeCompile = (e) => { e.fragmentShader = e.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + top); }; m.customProgramCacheKey = () => 'slab' + (top || ''); const o = new THREE.Mesh(g, m); o.receiveShadow = true; o.renderOrder = -4; o.userData.keep = o.userData.noTap = o.userData.ground = true; return o;
}
// 石板地：一块块大小不一的石板，缝里积着雪；踩过的地方湿漉漉的，映着灯光。lights = [x, y, z, 颜色, 多亮, 光柱多宽]；snow 是一句 GLSL，算出 q 处雪有多厚（0~1）
export function flagstones(S, pts, y, { lights = [], cols = ['#7d7898', '#a49cb8'], snow = '0.0', row = 0.92, wet = 1, hi = '#eef0ff', holes = [], turn = 0 } = {}) {
  const o = slab(pts, y, '#ffffff', { holes }), m = o.material, n = Math.max(1, lights.length), Z = lights.length ? lights : [[0, -9, 0, '#000000', 0]];
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { uFA: { value: C(cols[0]) }, uFB: { value: C(cols[1]) }, uFS: { value: C(hi) }, uFN: { value: noiseTexture() }, uFade: S.u.uFade, uFL: { value: Z.map(([a, b, c]) => V(a, 2 * y - b, c)) }, uFC: { value: Z.map(([, , , c, k = 1]) => { const q = C(c); return V(q.r * k, q.g * k, q.b * k); }) }, uFW: { value: Z.map((l) => l[5] || 0.05) } });
    s.vertexShader = 'varying vec3 vFL, vFP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vFP = position; vFL = transpose(mat3(modelMatrix)) * ((modelMatrix * vec4(position, 1.0)).xyz - cameraPosition);');
    s.fragmentShader = `varying vec3 vFL, vFP; uniform vec3 uFA, uFB, uFS, uFL[${n}], uFC[${n}]; uniform float uFW[${n}], uFade; uniform sampler2D uFN; float fJ, fS, fId;\n` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        { vec2 q = mat2(${Math.cos(turn).toFixed(4)}, ${Math.sin(turn).toFixed(4)}, ${(-Math.sin(turn)).toFixed(4)}, ${Math.cos(turn).toFixed(4)}) * vFP.xz; float r = floor(q.y / ${row.toFixed(2)}), k = hA(vec3(r, 3.0, 1.0)), w = ${row.toFixed(2)} * (1.15 + k * 0.9), x = q.x + k * 7.0, c = floor(x / w); fId = hA(vec3(r, c, 7.0));
          vec2 f = vec2(fract(x / w) * w, fract(q.y / ${row.toFixed(2)}) * ${row.toFixed(2)}), e = min(f, vec2(w, ${row.toFixed(2)}) - f); float aa = max(fwidth(vFP.x), fwidth(vFP.z)) * 0.7; fJ = 1.0 - smoothstep(0.012, 0.030 + aa, min(e.x, e.y) + (texture2D(uFN, vFP.xz * 0.9).r - 0.5) * 0.018); fJ *= smoothstep(0.55, 0.12, aa);
          float n1 = texture2D(uFN, vFP.xz * 0.045).r, n2 = texture2D(uFN, vFP.xz * 0.21 + 0.3).r, n3 = texture2D(uFN, vFP.xz * 0.8).r; q = vFP.xz; float sn = ${snow}; fS = smoothstep(0.47, 0.60, sn + (n1 - 0.5) * 0.34 + (n2 - 0.5) * 0.26 + (n3 - 0.5) * 0.10 + fJ * 0.12);
          vec3 st = mix(uFA, uFB, fId * 0.75 + n2 * 0.25) * (0.86 + 0.24 * n3); st = mix(st, st * 0.52, fJ); st *= mix(1.0, 0.80 + 0.2 * n1, ${wet.toFixed(2)}); diffuseColor.rgb = mix(st, uFS, fS); }`)
        .replace('#include <opaque_fragment>', `{ float dist = length(vFL); vec3 v = vFL / dist; float n2 = texture2D(uFN, vFP.xz * 0.34).r; vec3 g = vec3(0.0);
          for (int i = 0; i < ${n}; i++) { vec3 l = uFL[i] - (vFP - vFL); float ld = length(l); l /= ld; float da = length(l.xz / max(length(l.xz), 0.001) - v.xz / max(length(v.xz), 0.001)) + (fId - 0.5) * 0.05, de = l.y - v.y + (fId - 0.5) * 0.10, w = uFW[i] + 0.010; g += uFC[i] * exp(-da * da / (w * w)) * exp(-de * de / (de < 0.0 ? 0.004 + 0.010 * abs(l.y) : 0.05 + 0.12 * abs(l.y))); }
          float fr = pow(1.0 - clamp(-v.y, 0.0, 1.0), 2.0); outgoingLight += g * (1.0 - fS) * (1.0 - 0.8 * fJ) * (0.35 + 0.75 * n2) * (0.45 + 0.75 * fr) * ${wet.toFixed(2)} * uFade; }\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'flag' + n + snow + row + wet + turn; return o;
}
// 远处飞的一群鸟：细长的翅膀慢慢扇，绕着圈飞
export function birds(S, n, { center = [0, 14, -40], r = 16, size = 0.5, col = '#ffffff', speed = 0.10, seed = 5, spread = 6 } = {}) {
  const g = new THREE.BufferGeometry(), P = [0, 0, -0.62, 0.075, 0.02, -0.05, 0, 0, 0.55, -0.075, 0.02, -0.05, 0.07, 0.02, -0.18, 0.95, 0.10, -0.02, 0.07, 0.02, 0.12, 1.70, 0.04, 0.20, 0.95, 0.10, 0.10, -0.07, 0.02, -0.18, -0.95, 0.10, -0.02, -0.07, 0.02, 0.12, -1.70, 0.04, 0.20, -0.95, 0.10, 0.10]; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex([0, 1, 3, 1, 2, 3, 4, 5, 8, 4, 8, 6, 5, 7, 8, 9, 13, 10, 9, 11, 13, 10, 13, 12]);
  const q = seeded(seed), A = new Float32Array(n * 4), B = new Float32Array(n * 2), I = new THREE.InstancedBufferGeometry(); I.index = g.index; I.setAttribute('position', g.attributes.position); for (let i = 0; i < n; i++) { A.set([q() * 6.28, (q() - 0.5) * spread, r + (q() - 0.5) * spread * 1.6, size * (0.8 + q() * 0.4)], i * 4); B.set([q() * 6.28, 0.8 + q() * 0.5], i * 2); } I.setAttribute('aA', new THREE.InstancedBufferAttribute(A, 4)); I.setAttribute('aB', new THREE.InstancedBufferAttribute(B, 2)); I.instanceCount = n;
  const m = new THREE.Mesh(I, new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uTime: S.u.uTime, uFade: S.u.uFade, uProg: S.u.uProg, uC: { value: C(col) }, uP: { value: V(...center) }, uS: { value: speed } }, vertexShader: `attribute vec4 aA; attribute vec2 aB; uniform float uTime, uS; uniform vec3 uP; varying float vK;
      #include <fog_pars_vertex>
      void main(){ float a = aA.x * 0.35 + uTime * uS * aB.y, gl = smoothstep(-0.2, 0.5, sin(uTime * 0.31 + aB.x)), fl = sin(uTime * (6.0 + aB.y) + aB.x) * gl * 0.62 + 0.10; vec3 p = position; float w = abs(p.x); p.y += w * fl * 0.55 * (0.4 + 0.6 * w); p.x *= 1.0 - 0.16 * abs(fl); p *= aA.w; vK = 0.78 + 0.22 * clamp(p.y * 3.0 + 0.5, 0.0, 1.0);
        float c = cos(a), s = sin(a), bank = 0.28; p.xy = mat2(cos(bank), sin(bank), -sin(bank), cos(bank)) * p.xy; vec3 o = vec3(c * aA.z, aA.y + sin(uTime * 0.4 + aB.x) * 0.7, s * aA.z * 0.62), d = normalize(vec3(-s, 0.0, c * 0.62)); vec3 wp = uP + o + vec3(-d.z, 0.0, d.x) * -p.x + d * -p.z + vec3(0.0, p.y, 0.0); vec4 mvPosition = viewMatrix * vec4(wp, 1.0); gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
      }`, fragmentShader: `uniform vec3 uC; uniform float uFade, uProg; varying float vK;
      #include <common>
      #include <fog_pars_fragment>
      void main(){ gl_FragColor = vec4(uC * vK * uFade * (1.0 - uProg * 0.6), 1.0);
      #include <fog_fragment>
      }` })); m.frustumCulled = false; m.userData.keep = m.userData.noTap = true; return S.far(m);
}
// ---------- 花草坡：地面、花毯、一阵阵的风 ----------
// 风从左前往右后一阵阵扫过去，草地和花用同一个式子，亮起来、弯下去的是同一道
export const GUST = 'float gust(vec2 p, float t){ float a = dot(p, vec2(0.098, -0.060)) - t * 0.62 + 1.5 * sin(p.y * 0.05 + p.x * 0.021 + t * 0.10); return smoothstep(0.50, 1.0, sin(a) * 0.5 + 0.5); }\n';
// 草地。col(x, z, d, n) 给草色；bloom(x, z, d) 给花有多密（0~1），远处的花靠它在地面上点出来；row 是一垄垄的花田：[[颜色…], 方向, 一垄多宽, (x, z) => 0~1]
export function lea(S, h, { r1 = 140, pow = 1.7, col, bloom = null, cols = ['#5c90f0', '#8cbcff'], row = null, wind = 1, na = S.small ? 240 : 360, nr = S.small ? 120 : 190 } = {}) {
  const t = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), rows = row ? row[0].length : 1; t.defines = { ...t.defines, NOFADE: 1 }; t.onBeforeCompile = (s) => { Object.assign(s.uniforms, { uLN: { value: noiseTexture() }, uLA: { value: C(cols[0]) }, uLB: { value: C(cols[1]) }, uLT: S.u.uTime, uLR: { value: row ? row[0].map((c) => C(c)) : [C('#fff')] } });
    s.vertexShader = 'attribute vec2 aB; varying vec2 vB; varying vec3 vLP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vB = aB; vLP = position;');
    s.fragmentShader = `varying vec2 vB; varying vec3 vLP; uniform sampler2D uLN; uniform vec3 uLA, uLB, uLR[${rows}]; uniform float uLT;\n${GUST}` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      { vec2 p = vLP.xz; float aa = max(fwidth(p.x), fwidth(p.y)), n1 = texture2D(uLN, p * 0.61).r, n2 = texture2D(uLN, p * 0.153 + 0.3).b, n3 = texture2D(uLN, p * 0.047 + 0.7).r, fine = smoothstep(1.6, 0.2, aa);
        diffuseColor.rgb *= 0.90 + 0.20 * mix(0.5, n1, fine) + 0.10 * (n3 - 0.5);
        float d = vB.x, m = mix(0.5, n1 * 0.6 + n2 * 0.4, max(fine, 0.35)), f = smoothstep(0.70 - 0.42 * d, 0.80 - 0.42 * d, m) * step(0.02, d); diffuseColor.rgb = mix(diffuseColor.rgb, mix(uLA, uLB, clamp(n2 * 1.3 - 0.1, 0.0, 1.0)), f * 0.92);
        ${row ? `if (vB.y > 0.01) { vec2 q = vec2(p.x * ${Math.cos(row[1]).toFixed(4)} + p.y * ${Math.sin(row[1]).toFixed(4)}, 0.0); float x = q.x / ${row[2].toFixed(2)} + 40.0, w = fract(x), e = smoothstep(0.02, 0.10 + aa * 0.3, w) * smoothstep(0.80 + aa * 0.3, 0.72, w); int k = int(mod(floor(x), ${rows}.0)); vec3 c = uLR[0]; for (int i = 0; i < ${rows}; i++) if (i == k) c = uLR[i]; diffuseColor.rgb = mix(diffuseColor.rgb, c * (0.86 + 0.28 * n1), e * smoothstep(0.35, 0.60, vB.y) * (0.72 + 0.28 * smoothstep(0.30, 0.50, n1))); }` : ''}
        diffuseColor.rgb *= 1.0 + ${(0.17 * wind).toFixed(3)} * gust(p, uLT); }`); }; t.customProgramCacheKey = () => 'lea' + wind + (row ? row.slice(1, 3) : '') + rows;
  const m = terrain({ r0: 0.01, r1, a0: -PI, a1: PI, na, nr, pow, h: (a, d, x, z) => FLOOR + h(x, z), mat: t, col: (y, s, a, d, n) => col(Math.sin(a) * d, -Math.cos(a) * d, d, n, s) }), p = m.geometry.attributes.position, b = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); b[i * 2] = bloom ? bloom(x, z, Math.hypot(x, z)) : 0; b[i * 2 + 1] = row ? row[3](x, z) : 0; } m.geometry.setAttribute('aB', new THREE.BufferAttribute(b, 2));
  m.receiveShadow = true; m.renderOrder = -4; m.userData.noTap = true; S.g.add(m); S.lands.push(m.userData.y); S.laid = true; return m;
}
// 贴着地面铺的带子：马路、白线、步道。line = [[x, z]…]，走的方向右手边是正；list = [离线多远 a, b, 颜色, 抬多高, 一段多长, 隔多长]
export function drape(S, G, line, list, { step = 0.8, closed = false } = {}) {
  const c = new THREE.CatmullRomCurve3(line.map(([x, z]) => V(x, 0, z)), closed, 'centripetal'), len = c.getLength(), P = [], N = [], K = [], I = []; for (const [a, b, col, up = 0.03, on = 0, gap = 0] of list) { const q = on ? 0.2 : step, n = Math.ceil(len / q), m = Math.max(1, Math.round(Math.abs(b - a) / 1.4)); let last = -1; for (let i = 0; i <= n; i++) { if (on && (i * q) % (on + gap) >= on) { last = -1; continue; } const t = Math.min(1, i / n), p = c.getPointAt(t), d = c.getTangentAt(t), r = P.length / 3; for (let j = 0; j <= m; j++) { const o = lerp(a, b, j / m), x = p.x - d.z * o, z = p.z + d.x * o, k = C(col).multiplyScalar(0.94 + 0.12 * noise(x * 0.8, z * 0.8)); P.push(x, G(x, z) + up, z); N.push(0, 1, 0); K.push(k.r, k.g, k.b); } if (last >= 0) for (let j = 0; j < m; j++) I.push(last + j, last + j + 1, r + j, last + j + 1, r + j + 1, r + j); last = r; } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.material.defines = { ...m.material.defines, NOFADE: 1 }; m.receiveShadow = true; m.renderOrder = -3; m.frustumCulled = false; m.userData.keep = m.userData.noTap = m.userData.ground = true; S.g.add(m); return m;
}
// 沿一条曲线拉出来的长条：铁轨、栏杆、电线。list = [离线多远, 底下多高, 宽, 高, 颜色]
export function sweep(S, G, curve, list, { n = 200, a = 0, b = 1, day = false } = {}) {
  const P = [], N = [], K = [], I = []; for (const [o, y, w, h, col] of list) { const k = C(col), k2 = C(col).multiplyScalar(0.72); for (let i = 0; i <= n; i++) { const t = lerp(a, b, i / n), p = curve.getPointAt(t), d = curve.getTangentAt(t), Y = (typeof G === 'function' ? G(p.x - d.z * o, p.z + d.x * o) : G) + y, r = P.length / 3; for (const [e, f, nx, ny, c] of [[-1, 0, -1, 0, k2], [-1, 1, -1, 0, k], [-1, 1, 0, 1, k], [1, 1, 0, 1, k], [1, 1, 1, 0, k], [1, 0, 1, 0, k2]]) { const q = o + e * w / 2; P.push(p.x - d.z * q, Y + f * h, p.z + d.x * q); N.push(-d.z * nx, ny, d.x * nx); K.push(c.r, c.g, c.b); } if (i) for (const j of [0, 2, 4]) I.push(r - 6 + j, r - 5 + j, r + j, r - 5 + j, r + 1 + j, r + j); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide })); m.material.defines = { ...m.material.defines, NOFADE: 1 }; m.castShadow = !day; m.frustumCulled = false; m.userData.keep = m.userData.noTap = true; S.g.add(m); return m;
}
// 一格一格稍微打乱着铺满：[x, z, 随机, 随机]
export function carpet(step, seed, d0, d1, ok) { const q = seeded(seed), o = [], n = Math.ceil(d1 / step); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const x = (i + q() * 0.9 - 0.45 + (j % 2) * 0.5) * step, z = (j + q() * 0.9 - 0.45) * step, a = q(), b = q(), d = Math.hypot(x, z); if (d >= d0 && d < d1 && ok(x, z, d)) o.push([x, z, a, b]); } return o; }
// 贴着坡面铺：一片片花毯顺着地面斜过去，不会一边悬空。l = [[x, z, 转角, 大小, 颜色]…]
export function lay(S, G, pack, name, l, { slices = 6, near = false, dy = -0.03, e = 0.6, ...o } = {}) { const up = V(0, 1, 0), n = V(0, 1, 0), Q = new THREE.Quaternion(), R = new THREE.Matrix4(); return pie(l.map((a) => [a[0], a[1], a]), slices).map((s) => { const q = s.map((a) => a[2]), g = scatter(pack, name, q.length, (i, M, c) => { const [x, z, ry = 0, k = 1, t = '#ffffff'] = q[i], y = G(x, z); n.set(G(x - e, z) - G(x + e, z), 2 * e, G(x, z - e) - G(x, z + e)).normalize(); M.makeRotationFromQuaternion(Q.setFromUnitVectors(up, n)).multiply(R.makeRotationY(ry)).scale(V(k, k, k)).setPosition(x, y + dy, z); c.set(t); }, o); near ? S.add(g) : S.far(g); return g; }); }
// 跟着风走的花草：弯得比平常多，一亮一亮的
export const windy = (S, k = 1) => (m) => { const old = m.onBeforeCompile, key = m.customProgramCacheKey?.() || ''; m.onBeforeCompile = (s, R) => { old?.call(m, s, R); s.uniforms.uGT = S.u.uTime; s.vertexShader = `uniform float uGT; varying float vGU;\n${GUST}` + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    { vec3 gp = instanceMatrix[3].xyz; vGU = gust(gp.xz, uGT); float gh = max(0.0, position.y); transformed += transpose(mat3(instanceMatrix)) * vec3(0.8, -0.25, -0.5) / max(0.001, dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz)) * vGU * gh * ${(0.42 * k).toFixed(3)}; }`); s.fragmentShader = 'varying float vGU;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\n  diffuseColor.rgb *= 1.0 + ${(0.17).toFixed(2)} * vGU;`); }; m.customProgramCacheKey = () => key + 'windy' + k; m.defines = { ...m.defines, NOFADE: 1 }; };
// 风的样子：几道细细的白线，跟着风飘过来，中间打个圈再散掉
export function breeze(S, n, { c = [0, 2, -6], box = [30, 8, 26], len = 9, k = 0.5, every = 7, seed = 4 } = {}) {
  const q = seeded(seed), P = [], T = [], U = [], O = [], I = [], N = 150; for (let e = 0; e < n; e++) { const x0 = c[0] + (q() - 0.5) * box[0], y0 = c[1] + (q() - 0.5) * box[1], z0 = c[2] + (q() - 0.5) * box[2], L = len * (0.7 + q() * 0.7), curl = q() < 0.38 ? 0.34 + q() * 0.30 : 0, w = 0.018 + q() * 0.022, ph = q(), at = (t) => { const a = curl ? sstep(0.42, 0.72, t) * PI * 2 : 0, s = (t - 0.5) * L - (curl ? sstep(0.42, 0.72, t) * 1.2 : 0); return V(x0 + s * 0.85 + Math.sin(a) * curl, y0 + Math.sin(t * 5 + ph * 6) * 0.35 + (1 - Math.cos(a)) * curl, z0 - s * 0.5 + Math.sin(t * 3 + ph * 9) * 0.4); };
    for (let i = 0; i <= N; i++) { const t = i / N, p = at(t), b = P.length / 3, h = w * Math.sin(PI * t); P.push(p.x, p.y - h, p.z, p.x, p.y + h, p.z); T.push(t, t); O.push(ph, ph); if (i) I.push(b - 2, b, b - 1, b - 1, b, b + 1); } }
  void U; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aT', new THREE.Float32BufferAttribute(T, 1)); g.setAttribute('aP', new THREE.Float32BufferAttribute(O, 1)); g.setIndex(I);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: S.u.uTime, uFade: S.u.uFade, uProg: S.u.uProg }, vertexShader: `attribute float aT, aP; uniform float uTime; varying float vA; void main(){ float t = fract(uTime / ${every.toFixed(1)} + aP), h = t * 2.2 - 0.3; vA = smoothstep(h - 0.45, h - 0.12, aT) * smoothstep(h, h - 0.05, aT) * smoothstep(0.0, 0.08, aT) * smoothstep(1.0, 0.9, aT); vec4 mv = modelViewMatrix * vec4(position, 1.0); vA *= smoothstep(7.0, 10.0, -mv.z); gl_Position = projectionMatrix * mv; }`, fragmentShader: `uniform float uFade, uProg; varying float vA; void main(){ gl_FragColor = vec4(vec3(1.0), vA * ${k.toFixed(2)} * uFade * (1.0 - uProg)); }` })); m.frustumCulled = false; m.renderOrder = 4; m.userData.keep = m.userData.noTap = true; S.out.add(m); return m;
}
// 蝴蝶：两对翅膀一开一合，绕着自己那片花飞
export function butterflies(S, spots, { cols = ['#ffffff', '#ffe27a', '#ffb0c8', '#a8d0ff'], size = 0.16, seed = 9 } = {}) {
  const q = seeded(seed), I = new THREE.InstancedBufferGeometry(), P = [], X = []; for (const e of [-1, 1]) { const f = [[0.03, 0.02], [0.62, 0.58], [0.98, 0.52], [0.92, 0.12], [0.50, -0.06], [0.03, -0.02], [0.50, -0.06], [0.74, -0.30], [0.52, -0.66], [0.22, -0.52], [0.03, -0.06]]; for (const [a, b] of [[1, 2], [2, 3], [3, 4], [4, 5], [6, 7], [7, 8], [8, 9], [9, 10]]) for (const k of [0, a, b]) { P.push(f[k][0] * e, 0, -f[k][1]); X.push(k === 0 ? 0.55 : 1); } } const n = spots.length, A = new Float32Array(n * 4), B = new Float32Array(n * 3);
  spots.forEach(([x, y, z], i) => { A.set([x, y, z, q() * 6.28], i * 4); const c = C(cols[i % cols.length]); B.set([c.r, c.g, c.b], i * 3); }); I.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); I.setAttribute('aX', new THREE.Float32BufferAttribute(X, 1)); I.setAttribute('aA', new THREE.InstancedBufferAttribute(A, 4)); I.setAttribute('aB', new THREE.InstancedBufferAttribute(B, 3)); I.instanceCount = n;
  const m = new THREE.Mesh(I, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uTime: S.u.uTime, uFade: S.u.uFade, uProg: S.u.uProg }, vertexShader: `attribute vec4 aA; attribute vec3 aB; attribute float aX; uniform float uTime; varying vec3 vC; vec3 at(float t){ float p = aA.w; return aA.xyz + vec3(sin(t * 0.43 + p) * 1.3 + sin(t * 1.1 + p * 2.0) * 0.35, sin(t * 0.9 + p * 3.0) * 0.28 + sin(t * 2.7 + p) * 0.08, cos(t * 0.37 + p * 1.7) * 1.3 + cos(t * 1.3 + p) * 0.3); }
      void main(){ float t = uTime, f = 0.15 + 1.15 * abs(sin(t * 7.5 + aA.w * 5.0)); vec3 p = position; float w = abs(p.x); p = vec3(sign(p.x) * w * cos(f), w * sin(f), p.z) * ${size.toFixed(3)}; vec3 o = at(t), d = normalize(at(t + 0.12) - o); d.y *= 0.4; d = normalize(d); vec3 s = normalize(vec3(-d.z, 0.0, d.x)), u = cross(s, d); vec3 wp = o + s * p.x + u * p.y - d * p.z; vC = aB * aX; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(wp, 1.0); }`, fragmentShader: 'varying vec3 vC; uniform float uFade, uProg; void main(){ gl_FragColor = vec4(vC * uFade * (1.0 - uProg * 0.6), 1.0); }' })); m.frustumCulled = false; m.userData.keep = m.userData.noTap = true; S.g.add(m); return m;
}
export { asset, scatter, firs, glows };
