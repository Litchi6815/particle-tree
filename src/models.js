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
  if (!cache.has(name)) cache.set(name, loader.loadAsync(BASE + name + '.glb').then((g) => g.scene));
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
