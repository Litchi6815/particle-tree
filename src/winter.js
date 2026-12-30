// 冬：极光冰湖。树立在湖岸上，前面是一整片蓝冰，极光、雪山都映在冰里；右边坡上是亮着灯的玻璃穹顶小屋，背后是雪林。
import * as THREE from 'three';
import { FLOOR, C, canvasTex } from './scenekit.js';
import { asset, scatter } from './models.js';
import { sstep, lerp, noise, fbm, level, seeded, drift, glows, noiseTexture } from './world.js';
import { Stage, lit } from './stage.js';
import { look, SKY_GLSL, skyTexture, skyMap, peaksTexture } from './anime.js';
import { PI, V, FREE, sow, snowGround, woodland, foot, steps, lamps, place, NOFADE, carpet, windy } from './realm.js';
import { horizon, forest, put } from './far.js';

// ---------- 极光：每隔几帧把一整圈天上的光幕算进一张小图，天空和冰面都从这张图里取 ----------
export function northern(u, small) {
  const W = small ? 1024 : 2048, H = small ? 104 : 176, rt = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false, type: THREE.UnsignedByteType }); rt.texture.wrapS = THREE.RepeatWrapping; rt.texture.minFilter = rt.texture.magFilter = THREE.LinearFilter;
  const mat = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { uTime: u.uTime }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: `varying vec2 v; uniform float uTime;
    float tri(float x){ return clamp(abs(fract(x) - 0.5), 0.01, 0.49); }
    vec2 tri2(vec2 p){ return vec2(tri(p.x) + tri(p.y), tri(p.y + tri(p.x))); }
    float curtain(vec2 p, float sp){ float z = 1.8, z2 = 2.5, rz = 0.0; float a = p.x * 0.06; p *= mat2(cos(a), sin(a), -sin(a), cos(a)); vec2 b = p; float r = uTime * sp; mat2 M = mat2(cos(r), sin(r), -sin(r), cos(r));
      for (int i = 0; i < 4; i++) { vec2 dg = tri2(b * 1.85) * 0.75; dg = M * dg; p -= dg / z2; b *= 1.3; z2 *= 0.45; z *= 0.42; p *= 1.21 + (rz - 1.0) * 0.02; rz += tri(p.x + tri(p.y)) * z; p *= -mat2(0.95534, 0.29552, -0.29552, 0.95534); }
      return clamp(1.0 / pow(rz * 29.0, 1.3), 0.0, 0.55); }
    void main(){ float az = (v.x - 0.5) * 6.2831853, el = radians(3.0 + v.y * 72.0); vec3 d = vec3(sin(az) * cos(el), sin(el), -cos(az) * cos(el));
      vec3 col = vec3(0.0), av = vec3(0.0); float ray = 0.62 + 0.76 * tri(az * 9.0 + tri(az * 3.7 + uTime * 0.013) * 1.6 + uTime * 0.02) + 0.30 * tri(az * 31.0 - uTime * 0.05); float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      for (int i = 0; i < ${small ? 26 : 36}; i++) { float q = (float(i) + jit * 0.9) * ${small ? '1.385' : '1.0'}, pt = (0.8 + pow(q, 1.4) * 0.0036) / (d.y * 2.0 + 0.4); vec2 p = d.zx * pt + vec2(1.7, -2.3); float n = curtain(p, 0.022) * ray;
        vec3 c = (sin(1.0 - vec3(2.15, -0.5, 1.2) + q * 0.058) * 0.5 + 0.5) * n; c = mix(c, c.g * vec3(0.62, 0.30, 1.0), smoothstep(16.0, 34.0, q) * 0.75); av = mix(av, c, 0.5); col += av * exp2(-q * 0.085 - 2.5) * smoothstep(0.0, 5.0, q); }
      float b = abs(az + 0.24); b = min(b, 6.2831853 - b); float front = mix(0.42, 1.0, smoothstep(2.5, 0.7, b));
      col *= smoothstep(0.02, 0.26, d.y) * front * ${small ? '6.4' : '4.6'} * (1.0 - smoothstep(0.80, 0.97, d.y)); col = max(col - vec3(0.055, 0.085, 0.080), 0.0) * 1.25; gl_FragColor = vec4(pow(col / (1.0 + col * 0.55), vec3(0.5)), 1.0); }` });   // 存的时候开方，暗处不会一格一格的
  const cam = new THREE.Camera(), scene = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); quad.frustumCulled = false; scene.add(quad);
  const uni = { uAur: { value: rt.texture }, uFade: u.uFade, uProg: u.uProg, uPeaks: { value: peaksTexture() } }; let n = 0;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(166, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, uniforms: uni,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec3 vD; uniform sampler2D uPeaks; uniform float uFade, uProg; ${AUR} void main(){ vec3 d = normalize(vD); float w = atan(d.x, -d.z) / 6.2831853 + 0.5, e = degrees(asin(d.y)); if (e < 2.0) discard; float p = fract(w), r = fract(w + 0.5) - 0.5, m = texture2D(uPeaks, vec2(fwidth(p) <= fwidth(r) + 1e-5 ? p : r, clamp((e + 5.0) / 33.75, 0.004, 0.996))).a; gl_FragColor = vec4(aurora(d) * (1.0 - m) * uFade * (1.0 - uProg * 0.6), 1.0); }` }));
  dome.renderOrder = -15; dome.frustumCulled = false; dome.userData.keep = dome.userData.noTap = true;
  dome.onBeforeRender = (R) => { if (n++ % (small ? 4 : 3)) return; const old = R.getRenderTarget(), auto = R.shadowMap.autoUpdate, xr = R.xr.enabled; R.xr.enabled = false; R.shadowMap.autoUpdate = false; R.setRenderTarget(rt); R.render(scene, cam); R.setRenderTarget(old); R.xr.enabled = xr; R.shadowMap.autoUpdate = auto; };
  dome.addEventListener('dispose', () => rt.dispose()); return { dome, uAur: uni.uAur, uPeaks: uni.uPeaks };
}
const AUR = /* glsl */`uniform sampler2D uAur; vec3 aurora(vec3 d){ float az = atan(d.x, -d.z) / 6.2831853 + 0.5, el = degrees(asin(clamp(d.y, -1.0, 1.0))); float p = fract(az), r = fract(az + 0.5) - 0.5; vec3 c = texture2D(uAur, vec2(fwidth(p) <= fwidth(r) + 1e-5 ? p : r, clamp((el - 3.0) / 72.0, 0.004, 0.996))).rgb; return c * c * smoothstep(75.0, 66.0, el); }`;

// ---------- 蓝冰 ----------
// 冰里的裂纹：一条条直直地长，碰到别的裂纹就停下，再从旁边垂直地岔出新的，湖冰就是这样裂的。红：裂纹；绿：冻在里面的气泡；蓝：冰刀划痕
const cracks = () => canvasTex('lakeice', [1024, 1024], (c, W) => {
  const q = seeded(9), N = 512, K = W / N, map = new Int16Array(N * N).fill(-999), cells = [], lines = [];
  c.fillStyle = '#000'; c.fillRect(0, 0, W, W); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  const born = () => { let x, y, a; if (cells.length < 40) { x = q() * N; y = q() * N; a = q() * 360; } else { const p = cells[Math.floor(q() * cells.length)]; x = p % N; y = Math.floor(p / N); a = map[p] + (q() < 0.5 ? 90 : -90) + (q() - 0.5) * 34; } return { x, y, a, k: (q() - 0.5) * 0.10, p: [[x, y]], w: lines.length < 9 ? 3.4 : lines.length < 40 ? 1.7 : 0.8, L: 0 }; };
  const live = Array.from({ length: 5 }, born); live.forEach((l) => lines.push(l));
  for (let s = 0; s < 52000 && live.length; s++) { const i = s % live.length, l = live[i]; l.x += Math.cos(l.a * PI / 180) * 0.8; l.y += Math.sin(l.a * PI / 180) * 0.8; l.a += l.k + (q() - 0.5) * 1.6; l.L++; if (l.L % 5 === 0) l.p.push([l.x, l.y]);
    const X = ((Math.floor(l.x) % N) + N) % N, Y = ((Math.floor(l.y) % N) + N) % N, k = Y * N + X, m = map[k];
    if (l.L > 4 && m > -900 && Math.abs(((m - l.a) % 180 + 270) % 180 - 90) > 12 || l.L > 900) { l.p.push([l.x, l.y]); const b = born(); live[i] = b; lines.push(b); if (lines.length % 24 === 0 && live.length < 26) { const e = born(); live.push(e); lines.push(e); } } else if (m < -900) { map[k] = Math.round(l.a); cells.push(k); } }
  for (const l of lines) for (const ox of [-1, 0, 1]) for (const oy of [-1, 0, 1]) { const b = l.p.map(([x, y]) => [(x + ox * N) * K, (y + oy * N) * K]); if (b.every(([x, y]) => x < -8 || x > W + 8 || y < -8 || y > W + 8)) continue; for (const [w, al] of [[l.w * 3.4, 0.16], [l.w * 1.2, 0.75]]) { c.strokeStyle = `rgba(255,0,0,${al})`; c.lineWidth = w; c.beginPath(); b.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); } }
  for (let i = 0; i < 46; i++) { const cx = q() * W, cy = q() * W, R = 14 + q() * 46, n = 6 + q() * 22; for (let j = 0; j < n; j++) { const a = q() * 6.28, d = Math.sqrt(q()) * R, s = 1.6 + q() ** 3 * 11; for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { const x = cx + Math.cos(a) * d + ox, y = cy + Math.sin(a) * d + oy; if (x < -14 || y < -14 || x > W + 14 || y > W + 14) continue; const g = c.createRadialGradient(x, y, 0, x, y, s); g.addColorStop(0, 'rgba(0,150,0,1)'); g.addColorStop(0.72, 'rgba(0,205,0,1)'); g.addColorStop(0.9, 'rgba(0,255,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, s, s * 0.9, a, 0, 7); c.fill(); } } }
  for (let i = 0; i < 26; i++) { const cx = q() * W, cy = q() * W, R = 60 + q() * 300, a = q() * 6.28, L = 0.5 + q() * 2.4; for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) for (const e of [0, 4.5]) { c.strokeStyle = 'rgba(0,0,255,.62)'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(cx + ox, cy + oy, R + e, R * (0.6 + 0.4 * q()) + e, a, 0, L); c.stroke(); } }
}, { srgb: false });
// lights = [x, y, z, 颜色, 多亮, 光柱多宽]：每盏灯在冰上拖出一道竖着的光；shore(x, z) 给出离岸多近（1 是岸边）
export function iceSheet(u, S, { y, r1, center: [cx, cz], au, lights, shore }) {
  const na = S.small ? 120 : 200, nr = S.small ? 46 : 74, g = new THREE.RingGeometry(0.0001, 1, na, nr).rotateX(-PI / 2), p = g.attributes.position, sh = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), p.getZ(i)), d = Math.hypot(p.getX(i), p.getZ(i)), x = cx + Math.sin(a) * d * r1[0], z = cz + Math.cos(a) * d * r1[1]; p.setXYZ(i, x, y, z); sh[i] = shore(x, z); }
  g.setAttribute('aS', new THREE.BufferAttribute(sh, 1)); g.computeVertexNormals(); const n = lights.length, m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1 }), tex = cracks(); tex.anisotropy = 8;
  m.defines = { ...m.defines, NOFADE: 1 }; m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { uSky: { value: skyTexture() }, uMap: { value: skyMap() }, cHor: { value: C(look().hor) }, cMid: { value: C(look().mid) }, uAur: au.uAur, uPeaks: au.uPeaks, uIce: { value: tex }, uN: { value: noiseTexture() }, uFade: u.uFade, uL: { value: lights.map(([a, b, c]) => V(a, 2 * y - b, c)) }, uLC: { value: lights.map(([, , , c, k]) => { const q = C(c); return V(q.r * k, q.g * k, q.b * k); }) }, uLW: { value: lights.map((l) => l[5] || 0.03) } });
    s.vertexShader = 'attribute float aS; varying float vS; varying vec3 vL, vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vS = aS; vP = position; vL = transpose(mat3(modelMatrix)) * ((modelMatrix * vec4(position, 1.0)).xyz - cameraPosition);');
    s.fragmentShader = `varying float vS; varying vec3 vL, vP; uniform sampler2D uPeaks, uIce, uN; uniform float uFade; uniform vec3 uL[${n}], uLC[${n}]; uniform float uLW[${n}]; ${SKY_GLSL} ${AUR}
      vec3 env(vec3 r, float b){ vec3 c = skyAt(r, b); float w = atan(r.x, -r.z) / 6.2831853 + 0.5, e = degrees(asin(clamp(r.y, -1.0, 1.0))), p = fract(w), q = fract(w + 0.5) - 0.5; vec4 m = texture2D(uPeaks, vec2(fwidth(p) <= fwidth(q) + 1e-5 ? p : q, clamp((e + 5.0) / 33.75, 0.004, 0.996)), b + 2.6); c = mix(c + aurora(r) * 1.15, m.rgb, m.a); return mix(vec3(0.030, 0.150, 0.215), c, smoothstep(0.2, 4.6, e)); }
      ` + s.fragmentShader.replace('#include <opaque_fragment>', `{
        float dist = length(vL); vec3 v = vL / dist; vec2 q = vP.xz; float near = exp(-dist * 0.030), n0 = texture2D(uN, q * 0.021).r, n1 = texture2D(uN, q * vec2(0.074, 0.055) + 0.3).r, n2 = texture2D(uN, q * 0.31).r;
        vec3 r = reflect(v, normalize(vec3((n1 - 0.5) * 0.035 + (n2 - 0.5) * 0.030 * near, 1.0, (n0 - 0.5) * 0.045 + (n2 - 0.5) * 0.020 * near))); r.y = abs(r.y); float f = pow(1.0 - clamp(-v.y, 0.0, 1.0), 2.6);
        // 冰的本色：近岸浅、湖心深，里面一团团发青的雾
        vec3 deep = mix(vec3(0.004, 0.050, 0.105), vec3(0.012, 0.175, 0.260), smoothstep(0.35, 0.95, vS + (n0 - 0.5) * 0.7)); deep += vec3(0.010, 0.095, 0.120) * smoothstep(0.42, 0.80, n1);
        // 裂纹往下一层层错开，像一片片立在冰里的白帆；气泡冻在三个深浅不同的地方
        vec2 dv = v.xz / (0.34 - v.y) * 1.05; vec3 inn = vec3(0.0); float cr = texture2D(uIce, q * 0.055).r, top = cr;
        ${[0.10, 0.22, 0.36, 0.52].map((d, i) => `{ vec4 t = texture2D(uIce, (q + dv * ${d.toFixed(2)}) * 0.055, ${(0.6 + i * 0.7).toFixed(1)}); cr = max(cr, t.r * ${(0.70 - i * 0.15).toFixed(2)}); }`).join(' ')}
        ${[0.14, 0.36, 0.64].map((d, i) => `{ float b = texture2D(uIce, (q + dv * ${d.toFixed(2)}) * 0.083 + ${(i * 0.37).toFixed(2)}, ${(i * 0.5).toFixed(1)}).g; inn += vec3(0.42, 0.80, 0.88) * b * ${(0.62 - i * 0.17).toFixed(2)}; }`).join(' ')}
        float keep = 0.35 + 0.65 * near; vec3 ice = deep + inn * keep * (0.6 + 0.6 * smoothstep(0.35, 0.6, n1)) + vec3(0.28, 0.72, 0.86) * cr * 0.55 * keep; ice += vec3(0.55, 0.85, 0.95) * texture2D(uIce, q * 0.071 + 0.2).b * 0.20 * near;
        vec3 c = mix(ice, env(r, 1.2), 0.16 + 0.74 * f); c += vec3(0.75, 0.95, 1.0) * top * top * 0.30 * keep;
        c *= mix(0.55, 1.0, max(aA, 0.0));   // 岸上的树和冰块投下的影子
        for (int i = 0; i < ${n}; i++) { vec3 l = uL[i] + (vP - vL) * -1.0; float ld = length(l); l /= ld; float da = length(l.xz / length(l.xz) - v.xz / length(v.xz)), de = l.y - v.y, w = uLW[i]; c += uLC[i] * (exp(-da * da / (w * w)) * exp(-de * de / (de < 0.0 ? 0.0025 + 0.007 * abs(l.y) : 0.020 + 0.05 * abs(l.y))) * (0.30 + 0.45 * n2 + 0.25 * f)); }
        // 吹在冰上的雪：靠岸厚，湖心一条条薄薄的雪纹
        float sn = smoothstep(0.52, 0.80, vS * 0.95 + (n0 - 0.5) * 0.55 + (n1 - 0.5) * 0.30), st = smoothstep(0.58, 0.74, texture2D(uN, q * vec2(0.013, 0.042) + 0.13).r * 0.62 + n1 * 0.42 + vS * 0.12) * 0.72; sn = max(sn, st * (0.55 + 0.45 * n2));
        c = mix(c, outgoingLight, sn * 0.93); outgoingLight = c * 1.0; }\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'lakeice' + n; const o = new THREE.Mesh(g, m); o.receiveShadow = true; o.renderOrder = -3; o.frustumCulled = false; o.userData.keep = o.userData.noTap = o.userData.ground = true; S.g.add(o); return o;
}

export function winter(u, small, portrait) {
  const S = new Stage(u, small, portrait); S.sky({}, { fog: 0.0050 }); const au = northern(u, small); S.far(au.dome);
  const LK = S.p([0, -58, 34, 46.5], [-4, -52, 38, 46]), ICE = -0.62, DM = S.p([5.6, -8.0, -0.42, 0.96], [10.8, -4.8, -0.62, 1.2]);
  const lake = (x, z) => { const X = x - LK[0], Z = z - LK[1], a = Math.atan2(X, -Z); return Math.hypot(X / LK[2], Z / LK[3]) / (1 + 0.045 * Math.sin(a * 3 + 1) + 0.03 * Math.sin(a * 7) + 0.10 * (noise(x * 0.13 + 20, z * 0.13) - 0.5)); };
  // 湖心的小岛
  const IS = S.p([-7, -33, 4.6], [-15, -33, 5.4]), isle = (x, z) => 1.9 * Math.pow(sstep(IS[2] * (1 + 0.3 * (noise(x * 0.5, z * 0.5) - 0.5)), 0, Math.hypot((x - IS[0]) / 1.35, z - IS[1])), 0.8);
  const slope = (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, -z), right = sstep(0.35, 1.2, a) * sstep(2.9, 1.9, a), va = sstep(1.05, 0.5, Math.abs(a + 0.08)), up = (5.4 * sstep(14, 52, d) + 5.6 * sstep(44, 98, d)) * (1 - 0.80 * va) + right * 3.4 * sstep(9, 30, d); return up + (Math.sin(x * 0.23 + 1.3) * Math.cos(z * 0.19) * 0.42 + Math.sin(x * 0.5 + z * 0.37) * 0.13) * sstep(4, 13, d) + (fbm(x * 0.07 + 3, z * 0.07, 3) - 0.5) * 3.4 * sstep(14, 40, d); };
  const land = (x, z) => { const e = lake(x, z), g = slope(x, z); return e > 1 ? lerp(ICE + 0.13, g, Math.pow(sstep(1, 1.24, e), 0.85)) - 0.13 * sstep(1.012, 1.0, e) : Math.max(ICE - 1.5 * sstep(1.0, 0.92, e), ICE - 0.5 + isle(x, z)); };
  const far0 = S.p([[14, -17, 0.9], [22, -6, 1.0], [19, 9, 0.95]], [[23.5, -13, 1.15], [31, -19, 1.2], [27, -3.5, 1.2], [38, -10, 1.25], [21, 11, 1.1], [30, 20, 1.2], [37, 6, 1.2], [-31, 17, 1.2]]), over = S.p([[24, -84, 1.5], [33, -70, 1.5], [-34, -76, 1.5]], [[39, -46, 1.45], [44, -58, 1.5], [36, -74, 1.5], [-45, -50, 1.45], [-40, -72, 1.5]]);
  const h = level(land, [[DM[0], DM[1], 4.6 * DM[3]], ...[...far0, ...over].map(([x, z, k]) => [x, z, 4.2 * k]), [S.p(-3.0, -5.6), S.p(-4.0, -4.7), 0.9]]);
  const domes = [...far0, ...over], clear = (x, z) => lake(x, z) > 1.035 && Math.hypot(x - DM[0], z - DM[1]) > 6.4 && domes.every(([a, b]) => Math.hypot(x - a, z - b) > 5.4);
  const near = S.p([[-8.8, -4.6, 5.6], [-9.6, 1.6, 6.4], [9.8, 0.4, 6.0], [-7.6, 7.4, 5.2], [10.4, 7.2, 6.8], [3.5, 14.5, 6.8], [-4.5, 15.5, 7.4]], [[-13.6, -4.2, 5.6], [-16.6, -1.2, 7.6], [-12.8, 3.8, 6.4], [-19.6, -5.6, 6.6], [17.6, -0.6, 7.8], [15.2, 5.6, 6.6], [18.6, 9.4, 8.2], [-9.6, 11.6, 7.2], [6.6, 15.6, 7.8], [-2.8, 17.4, 6.4], [12.4, 13.6, 7.0], [-15.6, 9.6, 7.8]]);
  const mid = sow(small ? 64 : 112, 77, { d0: 17, d1: 44, pow: 1.2, gap: 1.9 }, (x, z) => clear(x, z) && noise(x * 0.12 + 7, z * 0.12 + 3) > 0.34 && near.every((n) => Math.hypot(x - n[0], z - n[1]) > 2.2)).map(([x, z, q]) => [x, z, 4.4 + q * 4.6]), far = sow(small ? 460 : 960, 5, { d0: 40, d1: 106, gap: 1.6 }, (x, z) => clear(x, z) && noise(x * 0.1 + 2, z * 0.1 + 9) > 0.30).map(([x, z, q]) => [x, z, 4.8 + q * 4.6]);
  const isl = S.p([[-8.6, -33.4, 5.4], [-6.0, -34.6, 6.6], [-4.6, -32.2, 3.6]], [[-17.4, -33.6, 5.6], [-14.4, -35.0, 7.4], [-11.9, -33.0, 5.0], [-13.6, -31.2, 3.2], [-18.6, -31.8, 2.6]]);
  const door = (x, z, ry, k, d) => [x + Math.sin(ry) * d * k, z + Math.cos(ry) * d * k], gate = door(DM[0], DM[1], DM[2], DM[3], 4.4);
  // 岸上的雪球灯，一路点到栈桥和小屋门口
  const PR = S.p([-4.4, -9.4, 0.26], [4.3, -7.0, -0.16]), balls = S.p([[-3.2, 2.4, 0.7], [2.9, 3.4, 0.75], [3.4, -3.4, 0.8], [gate[0] - 1.2, gate[1] + 0.5, 0.75], [-3.4, -7.6, 0.8]], [[-4.9, 1.8, 0.95], [5.2, 3.0, 0.95], [7.0, -2.0, 0.95], [gate[0] - 1.5, gate[1] + 0.7, 0.9], [gate[0] + 1.6, gate[1] + 0.2, 0.8], [2.6, -6.2, 0.95], [5.9, -6.5, 0.9], [-8.6, -3.4, 1.0], [-6.8, 6.2, 0.9]]);
  const m = snowGround(S, h, { roots: [...near, ...mid].map(([x, z, t]) => [x, z, t * 0.28]), lo: '#cfe2f4', hi: '#ffffff', dark: '#8fb8dc', warm: [...balls.map(([x, z, s]) => [x, z, 2.3 * s, '#ffd09c', 0.42]), ...domes.map(([x, z, k]) => [x, z, 6.6 * k, '#ffd2a0', 0.34]), [DM[0], DM[1], 7.0 * DM[3], '#ffd2a0', 0.38]] }); void m;
  S.lands.push((x, z) => (lake(x, z) < 1.02 ? FLOOR + ICE : null)); const G = (x, z) => FLOOR + S.up(x, z);
  // 灯在冰上的倒影：小屋、雪球灯、栈桥头上的灯、对岸的屋子，还有树自己
  const tip = [PR[0] + 0.86 * -Math.cos(PR[2]) + Math.sin(PR[2]) * -7.0, PR[1] + 0.86 * Math.sin(PR[2]) - Math.cos(PR[2]) * 7.0];
  const glow = [[0, FLOOR + 3.2, 0, '#ffc98a', S.p(0.14, 0.4), S.p(0.09, 0.13)], [DM[0], G(DM[0], DM[1]) + 1.6, DM[1], '#ffb060', S.p(0.3, 0.5), S.p(0.05, 0.10)], [tip[0], FLOOR + 1.35, tip[1], '#ffb458', 0.85, 0.028], ...over.map(([x, z, k]) => [x, G(x, z) + 1.9 * k, z, '#ffb868', 0.9, 0.022]), ...balls.filter(([x, z]) => z < -2).slice(0, 3).map(([x, z, s]) => [x, G(x, z) + 0.5 * s, z, '#ffae5c', 0.6, 0.024])];
  iceSheet(u, S, { y: FLOOR + ICE, center: [LK[0], LK[1]], r1: [LK[2] * 1.14, LK[3] * 1.14], au, lights: glow, shore: (x, z) => Math.max(sstep(0.80, 1.0, lake(x, z)), sstep(IS[2] * 1.5, IS[2] * 0.72, Math.hypot((x - IS[0]) / 1.35, z - IS[1]))) });
  // 玻璃穹顶小屋：近处这一间看得见里面的床和灯，坡上和对岸的亮成一颗颗暖色的珠子
  { const [x, z, ry, k] = DM, c = place(S, G, 'frost', 'dome', x, z, ry, k, { dy: -0.03, tap: false }); c.userData.noTap = true; S.light('cabin', '#ffa850', S.p(8, 13), S.p(7, 10), x + 0.6, S.up(x, z) + 2.0, z - 0.4); S.lan.push([x + 1.2, G(x, z) + 1.6 * k, z - 0.6, '#ffb060', 5.4 * k], [...gate, 0].length && [gate[0], G(...gate) + 1.3 * k, gate[1], '#ffa848', 2.6 * k]); S.shade(x, z, 9 * k, 0.35);
    S.far(scatter('frost', 'domefar', domes.length, (i, M) => { const [a, b, e] = domes[i]; M.makeRotationY(Math.atan2(-a, -b) + (b > -40 ? 0.3 : 0)).scale(V(e, e, e)).setPosition(a, foot(G, a, b, 2.6 * e) - 0.02, b); }, { mat: (t, n) => { if (n === 'paper') t.emissiveIntensity = 0.8; } })); S.far(glows(u, domes.map(([a, b, e]) => [a, G(a, b) + 1.7 * e, b, '#ffb060', 7.5 * e]), { k: 0.34, day: 1 })); }
  // 栈桥和冻在冰里的小船
  { const [x, z, ry] = PR; place(S, () => FLOOR + ICE + 0.10, 'frost', 'pier', x, z, ry, 1); S.lan.push([tip[0], FLOOR + ICE + 1.72, tip[1], '#ffb050', 3.4]); S.light('lamp', '#ffbe6a', 9, 8, tip[0], 1.3, tip[1]);
    const b = S.p([-1.9, -14.6, 0.5], [6.6, -13.2, 0.42]), o = place(S, () => FLOOR + ICE - 0.16, 'frost', 'rowboat', b[0], b[1], b[2], 1.15); o.rotation.z = 0.07; }
  // 翻起来的蓝冰：左边一大群，再往湖心排成一道冰脊
  { const big = S.p([[-6.4, -13.0, 0.9, 0.4], [-8.8, -17.5, 1.2, 1.9], [9.5, -21, 1.3, 2.6], [3.2, -24, 1.0, 0.8]], [[-10.6, -10.4, 1.25, 0.4], [-14.2, -13.4, 1.55, 1.7], [-8.6, -15.2, 1.0, 2.9], [-19.4, -17.2, 1.7, 0.9], [13.6, -20.5, 1.35, 2.2], [16.6, -24.5, 1.6, 0.5], [2.2, -20.5, 0.8, 1.2]]), q = seeded(12), ridge = []; for (const [cx, cz, n, L, a] of S.p([[14, -46, 7, 13, 0.5], [-22, -58, 6, 12, -0.3]], [[17, -44, 9, 15, 0.45], [-28, -50, 8, 14, -0.5], [5, -72, 8, 17, 0.12]])) for (let i = 0; i < n; i++) { const t = (i + q() * 0.9) / n - 0.5, x = cx + Math.cos(a) * t * L + (q() - 0.5) * 3, z = cz + Math.sin(a) * t * L + (q() - 0.5) * 3.4; if (lake(x, z) < 0.94 && Math.hypot((x - IS[0]) / 1.35, z - IS[1]) > IS[2] * 1.1) ridge.push([x, z, 0.5 + q() ** 2 * 1.3, q() * 6.3]); }
    ['slabA', 'slabB', 'slabC'].forEach((n, k) => { const l = [...big, ...ridge].filter((_, i) => i % 3 === k), b = l.filter((e) => big.includes(e)), f = l.filter((e) => !big.includes(e)), put = (l2) => (i, M) => { const [x, z, s, ry] = l2[i]; M.makeRotationY(ry).scale(V(s, s, s)).setPosition(x, FLOOR + ICE - 0.05, z); }; if (b.length) S.add(scatter('frost', n, b.length, put(b), { shadow: true })); if (f.length) S.far(scatter('frost', n, f.length, put(f))); }); }
  // 冰钓的家什、挂着的冰鞋、雪橇
  { const [x, z, ry] = S.p([2.4, -10.2, 0.4], [-5.4, -9.6, 0.5]); place(S, () => FLOOR + ICE + 0.02, 'frost', 'angler', x, z, ry, S.p(1.0, 1.15)); }
  { const [x, z, ry, k] = S.p([-3.0, -5.6, 0.5, 1.15], [-5.6, -4.7, 0.55, 1.35]); place(S, G, 'frost', 'skates', x, z, ry, k, { dy: -0.03 }); S.shade(x, z, 1.6, 0.35); }
  { const [x, z, ry, k] = S.p([-3.5, 4.1, 0.55, 0.72], [-4.7, 3.6, 0.6, 0.92]); place(S, G, 'outdoor', 'sled', x, z, ry, k, { dy: 0.02 }); S.shade(x, z, 2.6, 0.35); S.snaps([x, z, ry, k], [[-0.12, 0.56, 0.25, 0.44, 0.25, 0, 0.2, -1.35], [0.2, 0.585, 0.02, 0.40, -0.5, 0, -0.4, -1.42]], S.up(x, z)); }
  // 雪球灯
  lamps(S, 'frost', 'snowlamp', balls.map(([x, z, s], i) => [x, G(x, z) - 0.02, z, i * 1.3, s]), { h: 0.42, col: '#ffae58', size: 3.0, k: 0.42 }); { const [x, z, s] = balls[0]; S.light('ball', '#ffb060', 6, 5, x, S.up(x, z) + 0.7 * s, z); }
  // 对岸和山脚：一丛丛结满霜花的树，水边露出雪的芦苇和枯草，散着盖了雪的石头
  { const see = horizon(G), W = windy(S, 0.6), shore = (x, z) => sstep(1.52, 1.06, lake(x, z));
    for (const [n, d0, d1] of [['rime3', 24, small ? 44 : 60], ['rime4', small ? 44 : 60, 112]]) forest(S, G, { step: 3.3, d0, d1, seed: 91, see, size: [0.62, 1.16], sink: 0.25, clump: 0.06, ok: (x, z, d) => clear(x, z) && lake(x, z) > 1.07 && noise(x * 0.07 + 31, z * 0.07 + 12) + 0.22 * shore(x, z) > 0.62 && near.every((n) => Math.hypot(x - n[0], z - n[1]) > 3.2) && Math.hypot(x, z) > (small ? 26 : 24), kinds: [[n, 1, ['#ffffff', '#e4f0ff', '#fff4f0']]] });
    const reed = carpet(small ? 1.5 : 1.15, 92, 7, 92, (x, z) => { const e = lake(x, z); return e > 1.035 && e < 1.13 && noise(x * 0.16 + 7, z * 0.16 + 2) > 0.44 && Math.hypot(x - PR[0], z - PR[1]) > 2.6 && Math.hypot(x - DM[0], z - DM[1]) > 5.6 && see(x, z, 2); });
    put(S, 'plant', 'plume2', reed.map(([x, z, a, b]) => [x, G(x, z) - 0.08, z, a * 6.28, [0.7 + b * 0.4, 0.55 + a * 0.45, 0.7 + b * 0.4], ['#ffe6c4', '#f4dcc0', '#ffffff'][Math.floor(a * 97) % 3]]), { slices: 8, mat: W });
    put(S, 'plant', 'hay', carpet(small ? 2.0 : 1.55, 93, 6.5, small ? 44 : 66, (x, z) => clear(x, z) && lake(x, z) > 1.12 && noise(x * 0.13 + 17, z * 0.13 + 22) > 0.57 && see(x, z, 1)).map(([x, z, a, b]) => [x, G(x, z) - 0.10, z, a * 6.28, [0.7 + b * 0.4, 0.34 + a * 0.36, 0.7 + b * 0.4], ['#f4dcb8', '#ffeed8', '#e8d4c0'][Math.floor(a * 97) % 3]]), { slices: 8, mat: W });
    const st = carpet(small ? 7.4 : 5.6, 94, 13, 84, (x, z) => clear(x, z) && lake(x, z) > 1.05 && noise(x * 0.09 + 3, z * 0.09 + 27) > 0.50 && see(x, z, 1)); ['boulderA2', 'boulderB2', 'boulderC2'].forEach((n, k) => put(S, 'xmas', n, st.filter((_, i) => i % 3 === k).map(([x, z, a, b]) => { const e = 0.6 + b * b * 2.0; return [x, G(x, z) - 0.24 * e, z, a * 6.28, [e * 1.2, e * (0.7 + a * 0.4), e]]; }), { slices: 4 })); }
  // 石头、小松苗
  { const l = S.p([[-5.8, -4.6, 0.9], [7.4, -1.0, 0.9], [-6.4, 3.2, 1.0]], [[-9.6, -6.0, 1.1], [-11.2, -1.8, 1.2], [13.8, 1.4, 1.2], [-8.8, 8.2, 1.0], [10.2, 8.8, 1.2]]); ['boulderA', 'boulderB', 'boulderC'].forEach((n, k) => { const q = l.filter((_, i) => i % 3 === k); if (q.length) S.add(scatter('xmas', n, q.length, (i, M) => { const [x, z, s] = q[i]; M.makeRotationY(i * 2.2 + k).scale(V(s, s, s)).setPosition(x, G(x, z) - 0.10 * s, z); }, { shadow: true })); }); }
  woodland(S, G, near, mid, [...far, ...isl], { col: '#2f8f98' });
  { const l = S.p([[-5.0, 0.6, 1.3], [5.4, 4.0, 1.1], [3.4, 8.4, 1.4]], [[-8.0, -0.8, 1.6], [-9.0, 0.4, 1.1], [8.8, 3.8, 1.5], [9.8, 4.6, 1.0], [-3.8, 9.8, 1.6], [4.6, 10.8, 1.2], [14.0, -1.6, 1.4]]); woodland(S, (x, z) => G(x, z) + 0.05, [], l.map(([x, z, t]) => [x, z, t]), [], { col: '#2f8f98' }); }
  // 脚印：从镜头前走到小屋，一行拐上栈桥，一行去看冰鞋
  steps(S, G, [[[[S.p(1.4, 2.2), 13], [S.p(2.4, 3.6), 8], [S.p(3.0, 4.6), 3.2], [S.p(3.6, 6.2), -0.4], [gate[0], gate[1] + 0.2]], 36], [[[S.p(-0.4, 4.6), S.p(5.6, 3.2)], [S.p(-2.4, 4.9), S.p(1.0, -0.6)], [S.p(-3.4, 4.7), S.p(-4.4, -4.4)], [PR[0], PR[1] + 0.3]], 22], [[[S.p(-0.6, 0.6), 12.6], [S.p(-2.4, -2.8), 8], [S.p(-3.9, -6.2), 2.6], [S.p(-3.6, -6.2), S.p(-2.6, -2.8)]], 26]]);
  S.gifts([[-1.7, 2.9, 0.92, 0.72, '#3f86d8', '#e8f6ff', 10, 0.3], [-0.55, 3.45, 0.64, 0.5, '#f6fbff', '#e0503c', 13, -0.35], [0.85, 3.2, 0.84, 0.84, '#1f9aa4', '#fff4d8', 10, 0.2], [2.05, 2.7, 0.7, 0.5, '#e0503c', '#fff4dc', 12, -0.4], [2.95, 1.6, 0.58, 0.58, '#f4c060', '#ffffff', 11, 0.7], [-2.9, 1.4, 0.6, 0.46, '#6a7ae0', '#ffe9c0', 12, -0.8]]);
  S.show('mailbox', S.p(3.3, 4.3), S.p(-1.2, -1.0), { ry: S.p(-0.4, -0.25), s: S.p(1.12, 1.2) });
  // 细雪，和空气里闪着光的冰晶
  S.far(drift(u, small ? 260 : 560, { center: [0, 5, 0], box: [46, 24, 46], size: [0.06, 0.14], fall: 0.26, k: 0.95, cols: ['#ffffff', '#d8fff4', '#dce8ff'], hole: 4 }));
  { const f = [], r = seeded(8); for (let i = 0; i < 70; i++) { const a = r() * 6.28, d = 2.4 + r() * 7; f.push([Math.cos(a) * d, FLOOR + r() * 6.5, Math.sin(a) * d, ['#bafff0', '#d8f0ff', '#ffe2b0'][i % 3], 0.14 + r() * 0.16]); } S.far(glows(u, f, { sway: 0.6, k: 0.8, day: 1 })); }
  void lit; void asset; void NOFADE;
  return S.end({ ...FREE, floor: (x, z) => S.ground(x, z) });
}
