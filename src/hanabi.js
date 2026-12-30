// 烟花：每颗星都是一条会拖尾的细带子，升空、炸开、下坠、熄灭全在显卡里算。炸开的时候把雪地和屋顶照亮一下。
// 十一种花样：菊、垂柳、土星环、椰子树、千轮（炸开的每颗再开一朵小花）、爱心、五角星、「福」字、满天星、江面扇形喷花、双色菊。
import * as THREE from 'three';
import { C } from './scenekit.js';
import { seeded } from './world.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
// 花样：[拖尾几秒, 亮几秒, 往下掉多快, 散开多快, 星星多粗]
const KIND = [[0.42, 2.1, 0.050, 2.7, 1.0], [1.25, 3.7, 0.105, 2.2, 0.85], [0.34, 1.9, 0.040, 2.9, 1.15], [0.95, 2.6, 0.095, 2.4, 1.9],
  [0.30, 2.7, 0.070, 5.0, 1.15], [0.24, 2.9, 0.030, 2.6, 1.55], [0.24, 2.8, 0.030, 2.6, 1.55], [0.10, 3.8, 0.014, 2.6, 1.70], [0.12, 3.9, 0.030, 3.4, 1.35], [0.46, 2.3, 0.0, 0.0, 1.5], [0.42, 2.3, 0.050, 2.7, 1.1]];
export const FLOWER = { ju: 0, liu: 1, huan: 2, ye: 3, qian: 4, xin: 5, xing: 6, fu: 7, tian: 8, shan: 9, shuang: 10 };
const PAL = [['#ffb84a', '#ffe6a0'], ['#ff4a4a', '#ffb060'], ['#ff6aa8', '#ffd0e0'], ['#ffd070', '#fff4d0'], ['#7ab8ff', '#e0f0ff'], ['#c08aff', '#ffc0f0'], ['#6ae8b8', '#e0ffe8'], ['#ff5a5a', '#7ad0ff'], ['#ffcc50', '#ff70c0']];
const SHAPES = 3;
// 爱心、五角星、「福」字：每颗星飞到哪儿。W 是一个图案分给两发来放（福字笔画多，一发的星不够）
function shapes(K, r) {
  const W = K * 2, A = new Float32Array(W * SHAPES * 4), put = (row, i, x, y) => { const k = (row * W + i) * 4; A[k] = x; A[k + 1] = y; A[k + 2] = r(); };
  const walk = (row, P) => { let L = 0; const D = P.map((p, i) => { const q = P[(i + 1) % P.length], d = Math.hypot(q[0] - p[0], q[1] - p[1]); L += d; return d; }); for (let i = 0; i < W; i++) { let t = i / W * L, j = 0; while (t > D[j]) t -= D[j++]; const p = P[j], q = P[(j + 1) % P.length], k = t / D[j]; put(row, i, p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k); } };
  walk(0, Array.from({ length: 90 }, (_, i) => { const t = i / 90 * Math.PI * 2, s = Math.sin(t); return [s * s * s * 0.98, (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16.5 + 0.10]; }));
  walk(1, Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2, d = i % 2 ? 0.46 : 1.06; return [Math.sin(a) * d, Math.cos(a) * d]; }));
  // 福：照着笔画走，不用字体
  const F = [[[-0.62, 0.98], [-0.48, 0.80]], [[-0.92, 0.60], [-0.22, 0.60], [-0.44, 0.24], [-0.98, -0.18]], [[-0.55, 0.20], [-0.55, -0.98]], [[-0.44, 0.10], [-0.20, -0.12]], [[0.00, 0.90], [0.98, 0.90]], [[0.14, 0.62], [0.86, 0.62], [0.86, 0.22], [0.14, 0.22], [0.14, 0.62]], [[0.06, -0.06], [0.94, -0.06], [0.94, -0.94], [0.06, -0.94], [0.06, -0.06]], [[0.06, -0.50], [0.94, -0.50]], [[0.50, -0.06], [0.50, -0.94]]];
  const S = []; let L = 0; for (const s of F) for (let i = 0; i + 1 < s.length; i++) { const d = Math.hypot(s[i + 1][0] - s[i][0], s[i + 1][1] - s[i][1]); S.push([s[i], s[i + 1], d]); L += d; }
  for (let i = 0; i < W; i++) { let t = (i + 0.5) / W * L, j = 0; while (j < S.length - 1 && t > S[j][2]) t -= S[j++][2]; const [p, q, d] = S[j], k = t / d; put(2, i, (p[0] + (q[0] - p[0]) * k) * 1.02, (p[1] + (q[1] - p[1]) * k) * 1.02); }
  const T = new THREE.DataTexture(A, W, SHAPES, THREE.RGBAFormat, THREE.FloatType); T.minFilter = T.magFilter = THREE.NearestFilter; T.needsUpdate = true; return T;
}
// ground(x, z) 从哪么高升起来；where() 随机挑一个炸开的地方 [x, y, z, 半径]；light 是一盏半球光（stage 的 boom），炸开时跟着变色；fan() 给出喷花的地方 [x, y, z, 高]
export function hanabi(u, { small = false, where, fan = null, ground = () => -6, pal = PAL, every = 1.5, light = null, kinds = [0, 0, 1, 1, 2, 3], show = null, showEvery = 22 } = {}) {
  const B = small ? 10 : 16, K = small ? 130 : 210, M = small ? 5 : 7, r = seeded(47), g = new THREE.InstancedBufferGeometry(), P = [], I = [];
  for (let i = 0; i <= M; i++) { P.push(-1, i / M, 0, 1, i / M, 0); if (i) { const k = i * 2; I.push(k - 2, k - 1, k, k, k - 1, k + 1); } }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const D = [], Q = [], N = [];
  for (let b = 0; b < B; b++) { for (let k = 0; k < K; k++) { const y = 1 - 2 * (k + 0.5) / K, a = k * 2.39996 + b, s = Math.sqrt(1 - y * y), e = 0.10; D.push(Math.cos(a) * s + (r() - 0.5) * e, y + (r() - 0.5) * e, Math.sin(a) * s + (r() - 0.5) * e); Q.push(r(), k % 6 === 0 ? 1 : 0, b, r()); N.push(k); } D.push(0, 0, 0, 0, 0, 0); Q.push(r(), 2, b, r(), r(), 3, b, r()); N.push(0, 0); }
  g.setAttribute('aD', new THREE.InstancedBufferAttribute(new Float32Array(D), 3)); g.setAttribute('aQ', new THREE.InstancedBufferAttribute(new Float32Array(Q), 4)); g.setAttribute('aN', new THREE.InstancedBufferAttribute(new Float32Array(N), 1)); g.instanceCount = N.length;
  const arr = (f) => Array.from({ length: B }, f), O = arr(() => new THREE.Vector4(0, -999, 0, 1)), T = new Array(B).fill(-99), A = arr(() => new THREE.Color()), E = arr(() => new THREE.Color()), KK = arr(() => new THREE.Vector4(0.4, 2, 0.05, 2.6)), G = arr(() => V(0, -20, 0)), TY = arr(() => new THREE.Vector4());
  const RISE = 1.25, m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false, uniforms: { uTime: u.uTime, uProg: u.uProg, uFade: u.uFade, uShape: { value: shapes(K, r) }, uO: { value: O }, uT: { value: T }, uA: { value: A }, uE: { value: E }, uK: { value: KK }, uG: { value: G }, uY: { value: TY } },
    vertexShader: `attribute vec3 aD; attribute vec4 aQ; attribute float aN; uniform sampler2D uShape; uniform float uTime, uT[${B}]; uniform vec4 uO[${B}], uK[${B}], uY[${B}]; uniform vec3 uA[${B}], uE[${B}], uG[${B}]; varying vec3 vC; varying vec2 vQ; varying float vF;
      vec3 fib(float n, float c, float w){ float y = 1.0 - 2.0 * (n + 0.5) / c, f = n * 2.39996 + w, s = sqrt(1.0 - y * y); return vec3(cos(f) * s, y, sin(f) * s); }
      vec3 star(int b, vec3 d, float sp, float t){ return uO[b].xyz + (d * sp * (1.0 - exp(-uK[b].w * t)) - vec3(0.0, uK[b].z * t * t * (0.8 + 0.5 * aQ.w), 0.0)) * uO[b].w; }
      // 千轮：先飞出去十几颗，过一会儿各自再炸开一朵小花
      vec3 multi(int b, vec3 c, vec3 d, float t1, float t){ float a = min(t, t1); vec3 p = c * (1.0 - exp(-2.2 * a)) * 0.92 - vec3(0.0, 0.045 * t * t, 0.0); float e = max(t - t1, 0.0); return uO[b].xyz + (p + d * 0.36 * (1.0 - exp(-uK[b].w * e))) * uO[b].w; }
      // 喷花：从江面一扇一扇地射上去
      vec3 fan(int b, vec2 d, float t){ vec3 o = uG[b], r = normalize(vec3(-o.z, 0.0, o.x)); return o + (r * d.x + vec3(0.0, d.y, 0.0)) * uO[b].w * t * (1.9 - 0.42 * t); }
      vec3 rise(int b, float t){ float k = clamp(t / ${RISE.toFixed(2)}, 0.0, 1.0); return mix(uG[b], uO[b].xyz, 1.0 - (1.0 - k) * (1.0 - k)) + vec3(sin(t * 13.0) * 0.10, 0.0, cos(t * 11.0) * 0.10); }
      const vec4 OFF = vec4(2.0, 2.0, 2.0, 1.0);
      void main(){ int b = int(aQ.z + 0.5), kind = int(uY[b].x + 0.5); float age = uTime - uT[b], t = kind == 9 ? age : age - ${RISE.toFixed(2)}, s = position.y, wide = 0.0, a = 0.0; vec3 p = vec3(0.0), q = p, c = uA[b]; vF = 0.0; vQ = vec2(position.x, s);
        float R = uO[b].w, asp = projectionMatrix[1][1] / projectionMatrix[0][0];
        if (aQ.y > 2.5) {      // 炸开那一下的闪光
          float f = t < 0.0 ? 0.0 : exp(-t * 6.0); vec4 mv = modelViewMatrix * vec4(kind == 9 ? uG[b] : uO[b].xyz, 1.0); mv.xy += vec2(position.x, s * 2.0 - 1.0) * R * (kind == 9 ? 0.4 : 0.95); gl_Position = f > 0.01 ? projectionMatrix * mv : OFF; vF = 1.0; vC = mix(uA[b], vec3(1.0, 0.94, 0.84), 0.5) * f * 0.55; return; }
        if (aQ.y > 1.5) { if (age < 0.0 || t > 0.0 || kind == 9 || uY[b].y > 90.0) { gl_Position = OFF; return; } float w = age - s * min(0.42, age); p = rise(b, w); q = rise(b, max(w - 0.03, 0.0)); if (w < 0.03) q = p - vec3(0.0, 0.2, 0.0); a = (1.0 - s) * (1.0 - s) * smoothstep(0.0, -0.25, t) * 1.1; c = vec3(1.0, 0.78, 0.46); wide = R * 0.012; }
        else { vec3 d = aD, d2 = aD; float sp = 0.84 + 0.22 * aQ.x, L = uK[b].y * (0.74 + 0.34 * aQ.w), t0 = t - aQ.x * 0.05, t1 = 0.0, tail = uK[b].x, glint = 0.0; vec2 fd = vec2(0.0);
          if (kind == 2) { if (aQ.y < 0.5) { float f = aQ.x * 6.2832; d = vec3(cos(f), sin(f), 0.0); d.yz = mat2(cos(uY[b].y), sin(uY[b].y), -sin(uY[b].y), cos(uY[b].y)) * d.yz; d.xz = mat2(cos(uY[b].z), sin(uY[b].z), -sin(uY[b].z), cos(uY[b].z)) * d.xz; sp = 0.98 + 0.05 * aQ.w; } else sp *= 0.55; }
          else if (kind == 3) { float n = floor(aQ.x * 15.0); d = fib(n, 15.0, uY[b].y); d.y = d.y * 0.8 + 0.25; d = normalize(d + aD * 0.045); sp = 0.42 + 0.62 * aQ.w; L *= 0.95; }
          else if (kind == 4) { float n = floor(aQ.x * 13.0), h = fract(n * 0.618 + uY[b].z); d = normalize(fib(n, 13.0, uY[b].y) + vec3(0.0, 0.12, 0.0)); t1 = 0.62 + 0.42 * h; d2 = aD * (0.80 + 0.24 * aQ.w); c = h < 0.34 ? uA[b] : h < 0.67 ? uE[b] : vec3(1.0, 0.82, 0.42); L = t1 + 1.10 + 0.5 * aQ.w; tail = t < t1 ? 0.40 : 0.24; t0 = t; }
          else if (kind >= 5 && kind <= 7) { vec4 f = texelFetch(uShape, ivec2(int(aN * 2.0 + 0.5) + (uY[b].y > 90.0 ? 1 : 0), kind - 5), 0); vec3 o = uO[b].xyz, x = normalize(vec3(-o.z, 0.0, o.x)); d = x * f.x + vec3(0.0, f.y, 0.0) + aD * 0.016; sp = kind == 7 ? 0.88 : 1.0; t0 = t; L = uK[b].y * (0.86 + 0.18 * aQ.w); if (kind < 7 && uY[b].y > 90.0) { sp = 0.56; c = uE[b]; } }
          else if (kind == 8) { sp = 0.30 + 0.78 * sqrt(aQ.x); glint = 1.0; }
          else if (kind == 9) { float n = floor(aQ.x * 11.0), f = (n / 10.0 - 0.5) * 1.55; t0 = t - (abs(n - 5.0) * 0.10 + aQ.w * 0.42); fd = vec2(sin(f) * 0.92, cos(f)) * (0.86 + 0.16 * aD.y) + aD.xz * 0.030; c = mod(n, 2.0) < 0.5 ? uA[b] : uE[b]; L = 1.15 + 0.75 * aQ.w * aQ.x; }
          else if (kind == 10) { vec3 n = normalize(vec3(cos(uY[b].y), 0.7, sin(uY[b].y))); c = dot(aD, n) > 0.0 ? uA[b] : uE[b]; }
          else if (aQ.y > 0.5) { sp *= 0.46; c = uE[b]; }
          if (t0 < 0.0 || t0 > L) { gl_Position = OFF; return; }
          float w = max(t0 - s * min(tail, t0), 0.0), v = max(w - 0.02, 0.0);
          if (kind == 4) { p = multi(b, d, d2, t1, w); q = multi(b, d, d2, t1, v); } else if (kind == 9) { p = fan(b, fd, w); q = fan(b, fd, v); } else { p = star(b, d, sp, w); q = star(b, d, sp, v); } if (w < 0.02) q = kind == 9 ? uG[b] : uO[b].xyz;
          float life = t0 / L, tw = 0.62 + 0.38 * sin(uTime * (17.0 + aQ.w * 14.0) + aQ.x * 60.0); a = pow(1.0 - s, 1.35) * smoothstep(1.0, 0.45, life) * mix(1.0, tw, smoothstep(0.35, 0.75, life));
          if (glint > 0.5) { float z = 0.5 + 0.5 * sin(uTime * (9.0 + aQ.w * 11.0) + aQ.x * 91.0); a = pow(1.0 - s, 1.35) * smoothstep(1.0, 0.8, life) * mix(1.0, 0.10 + 1.9 * z * z * z, smoothstep(0.10, 0.28, life)); }
          if (kind == 4) { a *= t0 < t1 ? 0.30 : 1.0; c = mix(c, vec3(1.0, 0.96, 0.88), 0.7 * exp(-abs(t0 - t1) * 7.0)); }
          if (kind < 4 || kind == 8) c = mix(c, uE[b], smoothstep(0.38, 0.62, life + (aQ.x - 0.5) * 0.12) * step(aQ.y, 0.5)); c = mix(c, vec3(1.0, 0.96, 0.88), 0.75 * exp(-t0 * 4.5) * (1.0 - s)); wide = R * 0.0125 * uK2; }
        vec4 A = projectionMatrix * modelViewMatrix * vec4(p, 1.0), Z = projectionMatrix * modelViewMatrix * vec4(q, 1.0); vec2 v = (A.xy / A.w - Z.xy / Z.w) * vec2(asp, 1.0); float l = length(v); v = l > 1e-6 ? v / l : vec2(0.0, 1.0);
        float w = max(wide * projectionMatrix[1][1] / A.w, 0.0016) * (1.0 - 0.62 * s); A.xy += vec2(-v.y, v.x) / vec2(asp, 1.0) * position.x * w * A.w; if (s < 0.001) A.xy += v / vec2(asp, 1.0) * w * A.w * 0.8;
        gl_Position = A; vC = c * a * 1.9; }`.replace('uK2', 'uY[b].w'),
    fragmentShader: 'varying vec3 vC; varying vec2 vQ; varying float vF; uniform float uProg, uFade; void main(){ float k = vF > 0.5 ? 1.0 : 1.0 - vQ.x * vQ.x; if (vF > 0.5) { float d = length(vec2(vQ.x, vQ.y * 2.0 - 1.0)); k = max(1.0 - d, 0.0); k = k * k * k; } gl_FragColor = vec4(vC * k * uFade * (1.0 - uProg * 0.55), 1.0); }' }));
  m.frustumCulled = false; m.renderOrder = -11; m.userData.keep = m.userData.noTap = true; let i = 0, next = 0, big = 0, sh = 0; const bright = new THREE.Color(), pos = V(0, 1, 0), tmp = new THREE.Color(), any = (l) => l[Math.floor(Math.random() * l.length)];
  // 放一发：p = [x, y, z, 半径]，late 晚几秒，kind 花样，col 配色。字和图案要两发拼成一个
  const one = (p, late, kind, col, y) => { const b = i++ % B, k = KIND[kind], q = kind === 1 ? PAL[Math.random() < 0.7 ? 3 : 0] : col, f = kind === 9; O[b].set(p[0], p[1], p[2], p[3]); if (f) G[b].set(p[0], p[1], p[2]); else G[b].set(p[0] + (Math.random() - 0.5) * 5, ground(p[0], p[2]), p[2] + (Math.random() - 0.5) * 3); T[b] = u.uTime.value + late; A[b].copy(C(q[0])); E[b].copy(C(q[1])); KK[b].set(k[0], k[1], k[2], k[3]); TY[b].set(kind, y, Math.random() * 3.1, k[4]); };
  const fire = (p = where(), { late = 0, kind = any(kinds), col = any(pal) } = {}) => { if (kind === 9) { if (!fan) kind = 0; else p = p.fan ? p : fan(); } const y = Math.random() * 3.1; one(p, late, kind, col, y); if (kind >= 5 && kind <= 7) one(p, late, kind, col, 99); return RISE + late; };
  // 一小段连着放的：喷花打底，天上接着开
  const act = [
    () => { if (fan) { const l = fan(true); l.forEach((p, k) => fire(p, { kind: 9, late: k * 0.16, col: PAL[k % 2 ? 0 : 1] })); } for (let e = 0; e < 4; e++) fire(undefined, { late: 0.7 + e * 0.32, kind: [0, 10, 4, 1][e] }); },
    () => { const p = where(true); fire(p, { kind: 7, col: ['#ff4a3a', '#ffd060'] }); for (let e = 0; e < 3; e++) fire(undefined, { late: 1.6 + e * 0.4, kind: [8, 2, 0][e] }); },
    () => { for (let e = 0; e < 5; e++) fire(undefined, { late: e * 0.26, kind: any([0, 10, 4]) }); fire(undefined, { late: 1.8, kind: 1 }); },
    () => { fire(where(true), { kind: 5, col: ['#ff4a7a', '#ffc0d8'] }); for (let e = 0; e < 3; e++) fire(undefined, { late: 0.8 + e * 0.4, kind: [6, 8, 10][e] }); },
  ];
  m.userData.fire = fire; m.userData.rise = RISE; m.userData.act = (n = sh++) => { act[n % act.length](); next = Math.max(next, u.uTime.value + 4.2); }; m.userData.salvo = (n = 5) => { for (let e = 0; e < Math.min(n, B - 1); e++) fire(undefined, { late: e * 0.28 }); next = u.uTime.value + 4.5; };
  m.userData.tick = () => { const t = u.uTime.value; if (next === 0) { next = t + 0.6; big = t + 7; } if (t >= next && u.uProg.value < 0.5) { if (show !== false && t >= big) { big = t + showEvery * (0.8 + Math.random() * 0.5); next = t + 3.6; act[sh++ % act.length](); } else { fire(); if (Math.random() < 0.55) fire(undefined, { late: 0.18 + Math.random() * 0.3 }); next = t + every * (0.6 + Math.random() * 1.0); } } if (t < next - 60) { next = t; big = t + 7; }
    if (light) { bright.setRGB(0, 0, 0); let w = 0; pos.set(0, 0.0001, 0); for (let b = 0; b < B; b++) { const e = t - T[b] - (TY[b].x === 9 ? 0 : RISE); if (e < 0 || e > 2.4 || TY[b].y > 90) continue; const k = Math.min(1, e * 14) * Math.exp(-e * 2.1); bright.add(tmp.copy(A[b]).lerp(E[b], 0.4).multiplyScalar(k)); pos.x += O[b].x * k; pos.y += O[b].y * k; pos.z += O[b].z * k; w += k; } const mx = Math.max(bright.r, bright.g, bright.b, 1); light.color.copy(bright).multiplyScalar(1 / mx); light.intensity = 1.0 * u.uFade.value; if (w > 0.001) light.position.copy(pos).normalize(); } };
  return m;
}
