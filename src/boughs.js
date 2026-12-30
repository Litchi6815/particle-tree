// 针叶树：Blender 里做好的枝叶（xmas 包的 frond、puff，都是有厚度的叶片和雪团），在这里一层层拼成圣诞树和松林。
import * as THREE from 'three';
import { loadGLB, meshesOf } from './models.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);
export const part = (name) => loadGLB('xmas/' + name).then((s) => { const o = meshesOf(s, name)[0], g = o.geometry.clone(); for (const k of ['position', 'normal', 'color']) { const a = g.attributes[k]; if (!a) continue; const n = a.count, f = new Float32Array(n * 3); for (let i = 0; i < n; i++) { f[i * 3] = a.getX(i); f[i * 3 + 1] = a.getY(i); f[i * 3 + 2] = a.getZ(i); } g.setAttribute(k, new THREE.BufferAttribute(f, 3)); } return g.applyMatrix4(o.matrixWorld); });
const parts = {};
const load = (low) => parts[low] ||= Promise.all((low ? low > 1 ? ['frondfar', 'frondfar', 'pufffar'] : ['frondlow', 'frondlow', 'pufflow'] : ['frondA', 'frondB', 'frondC', 'puffA', 'puffB', 'puffC']).map(part)).then((l) => (low ? { f: l.slice(0, 2), p: l.slice(2) } : { f: l.slice(0, 3), p: l.slice(3) })).catch((e) => { delete parts[low]; throw e; });

// 每一层的枝条怎么摆：返回枝条、积雪的矩阵，和枝条尖端的位置（挂彩球用）
export function layout({ top, bottom, tiers, R, taper = 0.92, k = 1, snow = 0.6, seed = 3, dense = 1 }) {
  let s = seed; const r = () => (s = s * 16807 % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * r(), H = top - bottom, fr = [], pf = [], tips = [], M = () => new THREE.Matrix4(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), X = V(1, 0, 0), Z = V(0, 0, 1);
  for (let i = 0; i < tiers; i++) {
    const t = (i + 0.55) / tiers, y = top - H * (0.045 + 0.90 * Math.pow(t, 0.93)), Rt = R * Math.pow(t, taper) + 0.10 * k;
    // 每层三排：下面一排最长、最垂，上面两排往里收，把缝盖住
    for (const [f, dy, pitch, row] of [[1, 0, -0.22, 0], [0.84, 0.09, -0.10, 1], [0.60, 0.18, 0.06, 2]]) {
      const L = (0.34 * k + Rt * 0.50) * (0.80 + 0.2 * f), re = Rt * f, r0 = Math.max(0, re - L * 0.86), n = Math.max(4, Math.round(dense * 6.2832 * (re * 0.80 + 0.05 * k) / (L * 0.50))), off = r() * 6;
      for (let j = 0; j < n; j++) {
        const a = off + (j + rr(-0.22, 0.22)) / n * 6.2832, l = L * rr(0.88, 1.12), up = pitch + rr(-0.10, 0.10) + (1 - t) * 0.10;
        q.setFromAxisAngle(UP, -a).multiply(q2.setFromAxisAngle(Z, up)).multiply(q2.setFromAxisAngle(X, rr(-0.22, 0.22)));
        const p = V(Math.cos(a) * r0, y + H / tiers * dy * 2.2 + rr(-0.02, 0.02) * k, Math.sin(a) * r0), m = M().compose(p, q, V(l, l, l * rr(0.92, 1.1))); fr.push([m, a, 0.70 + 0.16 * f + rr(-0.06, 0.10), i]);
        if (row < 2) tips.push([V(0.90, -0.115, 0).applyMatrix4(m), a, i, row]);
        if (r() < snow * (row === 2 ? 0.35 : 1) * (0.55 + 0.75 * Math.max(0, Math.sin(a * 2 + i * 2.3)))) { const w = l * rr(0.62, 0.98), d = r0 + l * (row ? 0.14 : 0.24); pf.push([M().compose(V(Math.cos(a) * d, p.y + l * (0.055 - 0.1 * (row ? 0.1 : 0.22)), Math.sin(a) * d), q, V(w, w * rr(1.0, 1.35), w * rr(0.95, 1.25))), a]); }
      }
    }
  }
  // 顶上一小撮往上长的
  for (let j = 0; j < 7; j++) { const a = j * 0.9, l = 0.42 * k; q.setFromAxisAngle(UP, -a).multiply(q2.setFromAxisAngle(Z, j < 5 ? 0.62 : 1.2)); fr.push([M().compose(V(0, top - 0.30 * k, 0), q, V(l, l, l * 0.8)), a, 1, 0]); }
  return { fr, pf, tips };
}
// 合成一个几何体。法线往“整棵树的圆锥面”靠一些：明暗跟着整层走，不会碎成一片片
function weld(list, geos, soft, shade) {
  let n = 0, ni = 0; list.forEach((_, i) => { const g = geos[i % geos.length]; n += g.attributes.position.count; ni += g.index.count; });
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), K = new Float32Array(n * 3), I = new Uint32Array(ni), v = new THREE.Vector3(), w = new THREE.Vector3(), nm = new THREE.Matrix3(); let o = 0, oi = 0;
  list.forEach(([m, a, k = 1], i) => {
    const g = geos[i % geos.length], p = g.attributes.position, nn = g.attributes.normal, c = g.attributes.color; nm.getNormalMatrix(m); const cx = Math.cos(a), cz = Math.sin(a);
    for (let j = 0; j < p.count; j++) {
      v.fromBufferAttribute(p, j).applyMatrix4(m).toArray(P, (o + j) * 3); w.fromBufferAttribute(nn, j).applyMatrix3(nm).normalize(); if (w.y < 0 && soft > 0.5) w.multiplyScalar(-1);
      w.multiplyScalar(1 - soft); w.x += cx * 0.86 * soft; w.y += 0.5 * soft; w.z += cz * 0.86 * soft; w.normalize().toArray(N, (o + j) * 3);
      for (let e = 0; e < 3; e++) K[(o + j) * 3 + e] = shade ? c.getX(j) * k : c.array[j * 3 + e];
    }
    for (let j = 0; j < g.index.count; j++) I[oi + j] = g.index.getX(j) + o; o += p.count; oi += g.index.count;
  });
  const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.BufferAttribute(P, 3)); out.setAttribute('normal', new THREE.BufferAttribute(N, 3)); out.setAttribute('color', new THREE.BufferAttribute(K, 3)); out.setIndex(new THREE.BufferAttribute(I, 1)); return out;
}
// 最远处用的雪团：一个矮矮的小圆顶
const dome = () => { const P = [0, 0.30, 0], N = [0, 1, 0], C = [1, 1, 1], I = []; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.2832, r = 0.50 + 0.07 * Math.sin(i * 2.4); P.push(Math.cos(a) * r, -0.04, Math.sin(a) * r * 0.9); N.push(Math.cos(a) * 0.82, 0.57, Math.sin(a) * 0.82); C.push(0.96, 0.96, 1); I.push(0, 1 + (i + 1) % 7, 1 + i); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return g; };
export const grow = (T, low) => load(Math.min(2, +low)).then(({ f, p }) => ({ leaf: weld(T.fr, f, 0.62, true), cap: weld(T.pf, low > 2 ? [dome()] : p, low > 2 ? 0 : 0.18, false) }));

// 叶子：根部深、偏蓝，叶尖亮、偏黄；叶片反面也按朝外受光
export function needleMat(m) {
  m.map = null; m.alphaTest = 0; m.alphaToCoverage = false; m.side = THREE.DoubleSide; m.vertexColors = true;
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')).replace('#include <color_fragment>', '{ float k = vColor.r; diffuseColor.rgb *= mix(vec3(0.10, 0.17, 0.30), vec3(1.30, 1.22, 0.86), smoothstep(0.05, 1.0, k)); }'); };
  m.customProgramCacheKey = () => 'needles3d'; m.needsUpdate = true; return m;
}
export const snowMat = (m = new THREE.MeshStandardMaterial()) => { m.map = null; m.alphaTest = 0; m.alphaToCoverage = false; m.side = THREE.FrontSide; m.vertexColors = true; m.roughness = 0.9; m.color.set('#ffffff'); m.defines = { ...m.defines, SNOWY: 1 }; m.onBeforeCompile = () => {}; m.customProgramCacheKey = () => 'snowy'; m.needsUpdate = true; return m; };

// 树芯：一层层张开的裙摆，边上是参差的尖，从枝叶缝里露出来也像枝叶
function heart(tiers = 6, n = 11) {
  const pos = [], idx = []; for (let i = 0; i < tiers; i++) { const y0 = 0.14 + i / tiers * 0.72, R = 0.172 * Math.pow(1 - i / tiers, 0.95) + 0.014, h = 0.24 - i * 0.012, b = pos.length / 3; pos.push(0, y0 + h, 0); for (let j = 0; j < n * 2; j++) { const a = (j / (n * 2) + i * 0.13) * 6.2832, r = R * (j % 2 ? 0.66 : 0.92 + 0.10 * Math.sin(j * 5.1 + i * 2)); pos.push(Math.cos(a) * r, y0 + (j % 2 ? 0.035 : -0.012), Math.sin(a) * r); } for (let j = 0; j < n * 2; j++) idx.push(b, b + 1 + (j + 1) % (n * 2), b + 1 + j); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
// 松林：places = [x, y, z, 高]；low 用粗一点的枝叶（中远处），low: 2 用简单的枝叶（山坡上），low: 3 用最省的（几十米外成片的）
const stand = {};
export function firs(places, { low = false, cull = false, col = '#2f8a80', dense = 1 } = {}) {
  const out = new THREE.Group(), M = new THREE.Matrix4(), c = new THREE.Color(); out.userData.keep = out.userData.noTap = true;
  const kinds = low ? 2 : 3, far = low > 1, tiny = low > 2, lm = needleMat(new THREE.MeshStandardMaterial({ color: col, roughness: 1 })), cm = snowMat(), tm = new THREE.MeshStandardMaterial({ color: '#6a4038', roughness: 0.9 }), dm = new THREE.MeshStandardMaterial({ color: far ? '#2b7a74' : '#1f625f', roughness: 1 });
  for (let v = 0; v < kinds; v++) {
    const l = places.filter((_, i) => i % kinds === v); if (!l.length) continue; const key = [v, low, dense].join();
    const T = stand[key] ||= grow(layout({ top: 1, bottom: 0.10, tiers: tiny ? 5 : far ? 6 : low ? 6 : 8 + v % 2, R: 0.30 - 0.025 * v, k: tiny ? 0.17 : far ? 0.14 : 0.12, snow: tiny ? 1.0 : far ? 0.9 : low ? 0.5 : 0.62, seed: 5 + v * 7, dense: tiny ? 0.42 : far ? 0.60 : low ? 0.84 : dense * 0.95 }), +low || true);
    T.then(({ leaf, cap }) => {
      const core = heart(), trunk = new THREE.CylinderGeometry(0.022, 0.036, 0.3, 8).translate(0, 0.06, 0);
      for (const [g, m] of [[leaf, lm], [cap, cm], [core, dm], ...(tiny ? [] : [[trunk, tm]])]) {
        const im = new THREE.InstancedMesh(g, m, l.length); l.forEach(([x, y, z, h, w = 1], i) => { im.setMatrixAt(i, M.makeRotationY(i * 2.1 + v).scale(V(h * w, h, h * w)).setPosition(x, y, z)); if (m === lm) im.setColorAt(i, c.setScalar(0.86 + (i * 0.618 % 1) * 0.28)); });
        im.castShadow = !low; im.receiveShadow = true; im.frustumCulled = cull; im.userData.keep = true; im.userData.shared = g === leaf || g === cap; im.userData.noShadow = low; out.add(im);
      }
    }).catch(() => {});
  }
  return out;
}
