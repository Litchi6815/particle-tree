// 小屋用到的真实素材：家具模型（glTF）和照片贴图，都在 vendor/room/ 里，出处见 vendor/room/CREDITS.md。
// 模型是后台加载的：房间先搭好，模型到了再放进去；加载失败（比如直接双击打开 index.html）就用简单形状代替。
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { FLOOR } from './scenekit.js';
import { makeTappable } from './interact.js';

const BASE = './vendor/room/';
export const ONLINE = location.protocol === 'http:' || location.protocol === 'https:';
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cache = new Map();

function loadGLB(name) {
  if (!ONLINE) return Promise.reject(new Error('offline'));
  if (!cache.has(name)) cache.set(name, loader.loadAsync(BASE + name + '.glb').then((g) => { g.scene.updateMatrixWorld(true); return g.scene; }));
  return cache.get(name);
}

// 把模型按尺寸放进 parent：size 是目标高度（by:'w' 时是宽度），底部贴在 pos.y 上
export function placeModel(parent, name, { pos, rotY = 0, size = 1, by = 'h', tint, onLoad } = {}) {
  loadGLB(name).then((src) => {
    const m = src.clone(true);
    const lights = [];
    m.traverse((o) => { if (o.isLight) lights.push(o); });
    lights.forEach((l) => l.parent.remove(l));             // 模型自带的灯太亮，房间里的灯另外放
    const box = new THREE.Box3().setFromObject(m), dim = box.getSize(new THREE.Vector3());
    const k = size / ((by === 'w' ? Math.max(dim.x, dim.z) : dim.y) || 1);
    m.scale.setScalar(k);
    const c = box.getCenter(new THREE.Vector3());
    m.position.set(-c.x * k, -box.min.y * k, -c.z * k);
    const holder = new THREE.Group();
    holder.add(m);
    holder.position.copy(pos); holder.rotation.y = rotY;
    m.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = true; o.receiveShadow = true;
      if (o.material.emissiveIntensity > 1 || tint) {
        o.material = o.material.clone();
        o.material.emissiveIntensity = Math.min(1, o.material.emissiveIntensity);
        if (tint) o.material.color.multiply(new THREE.Color(tint));
      }
    });
    parent.add(holder);
    // 能点：父级已经有自己的反应（比如台灯）就交给父级，否则按普通物件处理
    let owned = false; for (let p = parent; p; p = p.parent) if (p.userData.tap) owned = true;
    if (!owned) { holder.updateMatrixWorld(true); makeTappable(holder, FLOOR); }
    onLoad?.(holder);
  }).catch(() => {});
}

// 自己捏的软装和玩偶（tools/sculpt.py 生成，全在 sculpt.glb 一个文件里）。先返回空的组，模型到了再填进去。
// tint 给白色部分染色；fuzz 是绒毛边缘那一圈柔光；bump 是布面纹理的深浅
const fuzzy = (m, k) => {
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n  { float rim = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.2); reflectedLight.directDiffuse *= 1.0 + ${k.toFixed(2)} * rim; reflectedLight.indirectDiffuse *= 1.0 + ${(k * 1.4).toFixed(2)} * rim; }`); };
  m.customProgramCacheKey = () => 'fuzz' + k; return m;
};
// 没带贴图坐标：按朝向从三个方向投影
function boxUV(o) {
  const geo = o.geometry, p = geo.attributes.position, n = geo.attributes.normal, uv = new Float32Array(p.count * 2), v = new THREE.Vector3(), w = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); w.fromBufferAttribute(n, i); const x = Math.abs(w.x), y = Math.abs(w.y), z = Math.abs(w.z); uv.set(z >= x && z >= y ? [v.x, v.y] : x >= y ? [v.z, v.y] : [v.x, v.z], i * 2); }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
// 布和毛：边缘有一圈绒光，布还有细细的织纹
const SOFT = { cloth: [0.9, 0.3], fur: [1.4, 0.22], fur2: [1.2, 0.2], yarn: [0.9, 0], trim: [0.9, 0], scarf: [0.9, 0], hat: [0.9, 0], felt: [0.8, 0] };
const sculptMats = new Map();
export function sculpt(name, { pos = [0, 0, 0], rotY = 0, scale = 1, tint = '#ffffff', rough = 0.92, fuzz = 1.1, bump = 0.5, metal = 0, tap } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); g.rotation.y = rotY; g.scale.setScalar(scale); g.userData.keep = true;
  if (tap) g.userData.tap = tap;
  loadGLB('sculpt').then((src) => {
    const o = src.getObjectByName(name), geo = o.geometry;
    if (!geo.attributes.uv) boxUV(o);
    const key = [tint, rough, fuzz, bump, metal].join();
    if (!sculptMats.has(key)) sculptMats.set(key, fuzzy(new THREE.MeshStandardMaterial({ vertexColors: true, color: new THREE.Color(tint), roughness: rough, metalness: metal, normalMap: bump ? photoTex('boucle_n.jpg', [1.6, 1.6], { srgb: false }) : null, normalScale: new THREE.Vector2(bump, bump) }), fuzz));
    const m = new THREE.Mesh(geo, sculptMats.get(key)); o.matrixWorld.decompose(m.position, m.quaternion, m.scale);
    m.castShadow = m.receiveShadow = true; g.add(m);
    let owned = g.userData.noTap; for (let p = g; p; p = p.parent) if (p.userData.tap) owned = true;
    if (!owned) makeTappable(g, FLOOR);
  }).catch(() => {});
  return g;
}

// Blender 里建的模型（tools/blender/*.py → vendor/room/<包名>.glb）。颜色、粗糙度、接触阴影都在文件里；
// tint 按材质名换颜色。同一种材质全场共用一份，不多占显存。先返回空的组，模型到了再填进去
const packMats = new Map();
export function asset(pack, name, { pos = [0, 0, 0], rotY = 0, scale = 1, tint = {}, tap = true, shadow = true, onLoad } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); g.rotation.y = rotY; g.scale.setScalar(scale); g.userData.keep = true;
  loadGLB(pack).then((src) => {
    const node = src.getObjectByName(name), list = node.isMesh ? [node] : node.children;
    for (const o of list) {
      const mn = o.material.name, col = tint[mn], key = pack + mn + (col || '');
      if (!packMats.has(key)) { const m = o.material.clone(); m.name = mn; m.vertexColors = true; if (col) m.color.set(col); if (mn === 'glow') m.emissiveIntensity = 0.9; if (SOFT[mn]) { const [k, b] = SOFT[mn]; if (b) { m.normalMap = photoTex('boucle_n.jpg', [1.6, 1.6], { srgb: false }); m.normalScale.set(b, b); } fuzzy(m, k); } packMats.set(key, m); }
      if (SOFT[mn]?.[1] && !o.geometry.attributes.uv) boxUV(o);
      const m = new THREE.Mesh(o.geometry, packMats.get(key)); m.userData.shared = true; o.matrixWorld.decompose(m.position, m.quaternion, m.scale);
      m.castShadow = shadow; m.receiveShadow = true; g.add(m);
    }
    let owned = !tap || g.userData.noTap; for (let p = g; p; p = p.parent) if (p.userData.tap || p.userData.noTap) owned = true;
    if (!owned) makeTappable(g, FLOOR);
    onLoad?.(g);
  }).catch(() => {});
  return g;
}

// 照片贴图（木地板、砖、油画等）。离线打开时返回 null，调用方用画布贴图代替
const texCache = new Map();
const tl = new THREE.TextureLoader();
export function photoTex(file, repeat = [1, 1], { srgb = true } = {}) {
  if (!ONLINE) return null;
  const key = file + repeat.join('x') + srgb;
  if (texCache.has(key)) return texCache.get(key);
  const t = tl.load(BASE + file);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  t.repeat.set(repeat[0], repeat[1]);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, t);
  return t;
}

// 成批摆放同一个物件（云、鸟、花、树）：fn(i, M, color) 填好每一件的矩阵和颜色。返回的组里 userData.each 可以每帧重摆
export function scatter(pack, name, n, fn, { tint = {}, shadow = false, mat: tweak } = {}) {
  const g = new THREE.Group(), M = new THREE.Matrix4(), W = new THREE.Matrix4(), c = new THREE.Color(); g.userData.keep = true; g.userData.noTap = true;
  loadGLB(pack).then((src) => {
    const node = src.getObjectByName(name), list = (node.isMesh ? [node] : node.children).map((o) => {
      const m = o.material.clone(); m.vertexColors = true; if (tint[o.material.name]) m.color.set(tint[o.material.name]); tweak?.(m, o.material.name);
      const im = new THREE.InstancedMesh(o.geometry, m, n); im.userData.shared = false; im.userData.keepGeo = true; im.frustumCulled = false; im.castShadow = shadow; im.receiveShadow = true; im.userData.keep = true; im.userData.base = o.matrixWorld.clone(); g.add(im); return im;
    });
    g.userData.each = (f = fn, colors = false) => { for (let i = 0; i < n; i++) { M.identity(); c.set('#ffffff'); f(i, M, c); for (const im of list) { im.setMatrixAt(i, W.multiplyMatrices(M, im.userData.base)); if (colors) im.setColorAt(i, c); } } for (const im of list) { im.instanceMatrix.needsUpdate = true; if (colors) im.instanceColor.needsUpdate = true; } };
    g.userData.each(fn, true);
  }).catch(() => {});
  return g;
}
