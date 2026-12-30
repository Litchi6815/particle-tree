// 小屋用到的真实素材：家具模型（glTF）和照片贴图，都在 vendor/room/ 里，出处见 vendor/room/CREDITS.md。
// 模型是后台加载的：房间先搭好，模型到了再放进去；加载失败（比如直接双击打开 index.html）就用简单形状代替。
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { FLOOR } from './scenekit.js';
import { makeTappable } from './interact.js';
import { TONE } from './anime.js';

const BASE = './vendor/room/';
export const ONLINE = location.protocol === 'http:' || location.protocol === 'https:';
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cache = new Map();

// 素材的进度：页面用它显示“正在布置场景”。want = 要的件数，got = 到了的，bad = 几次都没下载成的
export const stock = { want: 0, got: 0, bad: 0, change: () => {} };
const count = (p) => { stock.want++; p.then(() => stock.got++, () => stock.bad++).then(() => stock.change()); stock.change(); return p; };
const tries = (f, n = 4, wait = 900) => f().catch((e) => { if (n <= 1) throw e; return new Promise((r) => setTimeout(r, wait)).then(() => tries(f, n - 1, wait * 2)); });   // 手机网络断一下很常见，隔一会儿再试
// 同时最多下 6 件，其余排队：一次要三四十个文件，手机网络和服务器都容易丢几个
let running = 0; const queue = [];
const next = () => { if (running < 6 && queue.length) { running++; queue.shift()(); } };
const inLine = (f) => new Promise((ok, no) => { queue.push(() => f().then(ok, no).finally(() => { running--; next(); })); next(); });
// 下载并解析一个模型。预览页不能放 .glb，也不许读 data: 地址，所以那里是内嵌 base64 的 .gltf.json，在这里自己还原成 .glb
const MODEL = '.glb';
function toGlb(j) {
  const bin = Uint8Array.from(atob(j.buffers[0].uri.split(',')[1]), (c) => c.charCodeAt(0)); delete j.buffers[0].uri;
  const txt = new TextEncoder().encode(JSON.stringify(j)), a = Math.ceil(txt.length / 4) * 4, b = Math.ceil(bin.length / 4) * 4;
  const out = new Uint8Array(28 + a + b), v = new DataView(out.buffer);
  [0x46546C67, 2, out.length, a, 0x4E4F534A].forEach((n, i) => v.setUint32(i * 4, n, true));
  out.fill(32, 20, 20 + a); out.set(txt, 20); v.setUint32(20 + a, b, true); v.setUint32(24 + a, 0x004E4942, true); out.set(bin, 28 + a);
  return out.buffer;
}
async function fetchModel(name) {
  const res = await fetch(BASE + name + MODEL, { signal: AbortSignal.timeout?.(30000) });
  if (!res.ok) throw new Error(`${name} ${res.status}`);
  const buf = MODEL.endsWith('.json') ? toGlb(await res.json()) : await res.arrayBuffer();
  return loader.parseAsync(buf, BASE);
}
export const wanted = (f) => count(tries(() => inLine(f)));   // 别处的下载也算进进度
let leaves;      // 树叶贴图没到之前先不放树，不然叶子会是一块块方片
const leafReady = () => leaves ||= count(tries(() => inLine(() => new THREE.ImageLoader().loadAsync(BASE + 'leaves.webp')))).catch((e) => { leaves = null; throw e; });

export function loadGLB(name) {
  if (!ONLINE) return Promise.reject(new Error('offline'));
  if (!cache.has(name)) cache.set(name, count(tries(() => Promise.all([inLine(() => fetchModel(name)), name.startsWith('flora/') && leafReady()]).then(([g]) => { g.scene.updateMatrixWorld(true); return g.scene; }))).catch((e) => { cache.delete(name); throw e; }));
  return cache.get(name);
}

// 绒毛边缘那一圈柔光
const fuzzy = (m, k) => {
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n  { float rim = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.2); reflectedLight.directDiffuse *= 1.0 + ${k.toFixed(2)} * rim; reflectedLight.indirectDiffuse *= 1.0 + ${(k * 1.4).toFixed(2)} * rim; }`); };
  m.customProgramCacheKey = () => 'fuzz' + k; return m;
};
// 白纸、照片、雪人：离灯再近、太阳再晒也只亮到“纸白”，不会被辉光糊成一片
export function papery(m, top = 0.66) {
  const a = top * 0.6, b = top - a, f = (v) => v.toFixed(3);
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `{ float v = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)); if (v > ${f(a)}) outgoingLight *= (${f(a)} + ${f(b)} * (1.0 - exp((${f(a)} - v) / ${f(b)}))) / v; }\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'paper' + top; return m;
}
// 没带贴图坐标：按朝向从三个方向投影
function boxUV(o) {
  const geo = o.geometry, p = geo.attributes.position, n = geo.attributes.normal, uv = new Float32Array(p.count * 2), v = new THREE.Vector3(), w = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); w.fromBufferAttribute(n, i); const x = Math.abs(w.x), y = Math.abs(w.y), z = Math.abs(w.z); uv.set(z >= x && z >= y ? [v.x, v.y] : x >= y ? [v.z, v.y] : [v.x, v.z], i * 2); }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
// 布和毛：边缘有一圈绒光，布还有细细的织纹
const SOFT = { cloth: [0.9, 0.3], plaid: [0.9, 0.3], fur: [1.4, 0.22], fur2: [1.2, 0.2], yarn: [0.9, 0], trim: [0.9, 0], scarf: [0.9, 0], hat: [0.9, 0], felt: [0.8, 0] };
// Blender 里建的模型（tools/blender/*.py → vendor/room/<包名>/<物件>.glb）。颜色、粗糙度、接触阴影都在文件里；
// tint 按材质名换颜色。同一种材质全场共用一份，不多占显存。先返回空的组，模型到了再填进去
// 枝叶：贴 leaves.webp 的小叶片。背面也按朝外受光；wind 让叶子在风里轻轻晃（越高晃得越多）
export const wind = { value: 0 };
export function leafMat(m) {
  m.map = photoTex('leaves.webp'); m.map.flipY = false; m.side = THREE.DoubleSide; m.alphaTest = 0.38; m.alphaToCoverage = true; m.transparent = false; m.roughness = 0.75;
  m.onBeforeCompile = (s) => {
    s.uniforms.uWind = wind;
    s.vertexShader = 'uniform float uWind;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  { float a = uWind + position.x * 0.9 + position.z * 1.3; transformed += vec3(sin(a * 1.1), sin(a * 1.7 + position.y) * 0.4, cos(a * 0.9)) * 0.012 * position.y * step(1.5, position.y); }');
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'));
  };
  m.customProgramCacheKey = () => 'leaf'; return m;
}
// 倒影是在模型到之前就复制好的：模型到了以后补进每一份倒影里
const late = new WeakMap();
export function follow(src, copy) { if (late.has(src)) late.get(src).push(copy); }
// 倒影在深度上往后让一点：水边的墙脚、桥墩和自己的倒影落在同一个面上，不让就会一条条地闪
const back = (r, s, c, g, m) => { m.polygonOffset = true; m.polygonOffsetFactor = 1; m.polygonOffsetUnits = 64; }, restore = (r, s, c, g, m) => { m.polygonOffset = false; };
export function yieldDepth(o) { if (o.isMesh) { o.onBeforeRender = back; o.onAfterRender = restore; } return o; }
const arrive = (g) => { for (const c of late.get(g) || []) for (const o of g.children) { const k = yieldDepth(o.clone()); k.castShadow = false; k.userData.shared = true; c.add(k); } late.delete(g); };
const glassy = (m) => { m.transparent = true; m.opacity = 0.32; m.depthWrite = false; m.side = THREE.DoubleSide; };
// 砖墙、石墙：形体来自 Blender，表面的砖缝石纹用照片
const FACE = { brickface: ['brick.jpg', 'brick_bump.jpg', 0.3], stoneface: ['stone.jpg', null, 0.28], citybrick: ['brick.jpg', 'brick_bump.jpg', 0.36] };
const faced = (m) => { const [a, b, k] = FACE[m.name]; m.map = photoTex(a, [k, k]); if (b) { m.bumpMap = photoTex(b, [k, k], { srgb: false }); m.bumpScale = 2; }
  if (m.name === 'citybrick') { m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  diffuseColor.rgb = vColor.rgb * diffuse * (0.42 + 1.1 * dot(texture2D(map, vMapUv).rgb, vec3(0.3, 0.5, 0.2)));').replace('#include <color_fragment>', ''); }; m.customProgramCacheKey = () => 'citybrick'; } };
// 树冠里露出来的细枝染上一点叶子的颜色，不会在花丛里显成一道道黑线
const TWIG = { cherry: '#c890b4', willow: '#93ad4c', maple: '#a8522c', broad: '#6f8c40' };
const twigs = (m, col) => { m.onBeforeCompile = (s) => { s.uniforms.uTwig = { value: new THREE.Color(col) }; s.vertexShader = 'varying float vWY;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vWY = (modelMatrix * vec4(position, 1.0)).y;'); s.fragmentShader = 'uniform vec3 uTwig;\nvarying float vWY;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n  diffuseColor.rgb = mix(diffuseColor.rgb, uTwig, smoothstep(-0.8, 1.6, vWY) * 0.85);'); }; m.customProgramCacheKey = () => 'twig'; };
// xmas 包：雪用渐变的雪面画法；窗户按顶点颜色发光（中间亮、边上暖）
export const vcGlow = (m) => { m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= diffuseColor.rgb;'); }; m.customProgramCacheKey = () => 'lampvc'; return m; };
// 冰：里面有一层层的白絮，转动时会错开；边上透光发亮。玻璃：正面看几乎透明，斜着看映出天光
const VIEW = 'vec3 iN = normalize(normal), iV = normalize(vViewPosition); float iF = 1.0 - abs(dot(iN, iV));';
export const iceMat = (m) => { m.onBeforeCompile = (s) => { s.uniforms.tTurn = TONE.tTurn; s.fragmentShader = 'uniform vec2 tTurn;\n' + s.fragmentShader.replace('#include <opaque_fragment>', `{ ${VIEW} vec3 d = inverseTransformDirection(refract(-iV, iN, 0.76), viewMatrix); d.xz = vec2(tTurn.x * d.x - tTurn.y * d.z, tTurn.y * d.x + tTurn.x * d.z); vec3 p = vAP * 2.1; float a = 0.0, w = 0.5; for (int i = 0; i < 3; i++) { p += d * 0.42; a += w * smoothstep(0.52, 0.86, vnA(p * vec3(1.0, 2.2, 1.0))); w *= 0.62; }
      vec3 deep = vec3(0.010, 0.155, 0.330), lite = vec3(0.52, 0.93, 1.0); outgoingLight = mix(outgoingLight * vec3(0.62, 0.86, 0.96), deep, 0.34 * (1.0 - iF)) + lite * (a * 0.34 + pow(iF, 2.4) * 0.42); outgoingLight = min(outgoingLight, vec3(1.0)); }\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'ice3'; return m; };
const paneMat = (m) => { m.transparent = true; m.depthWrite = false; m.side = THREE.DoubleSide; m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `{ ${VIEW} vec3 r = inverseTransformDirection(reflect(-iV, iN), viewMatrix); float up = smoothstep(-0.1, 0.9, r.y); outgoingLight = mix(vec3(0.42, 0.86, 0.88), vec3(0.10, 0.34, 0.62), up) * 0.85 + vec3(0.75) * smoothstep(0.93, 0.985, dot(r, normalize(vec3(-0.45, 0.62, 0.52)))); diffuseColor.a = 0.10 + 0.56 * pow(iF, 1.7) + 0.45 * smoothstep(0.93, 0.985, dot(r, normalize(vec3(-0.45, 0.62, 0.52)))); }\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'pane'; return m; };
// 点着灯的雪球：越靠里、顶点颜色越暖的地方越亮
const litSnow = (m) => { m.defines = { ...m.defines, SNOWY: 1 }; m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += vec3(1.0, 0.36, 0.07) * smoothstep(0.02, 0.62, vColor.r - vColor.b) * 1.5;'); }; m.customProgramCacheKey = () => 'snowlit'; };
// 楼上的窗玻璃：屋里的颜色在顶点上，外面映着天色，对着太阳的那几扇会亮一下
const glazeMat = (m) => { m.onBeforeCompile = (s) => { Object.assign(s.uniforms, TONE); s.fragmentShader = 'uniform vec3 tHor, tMid;\n' + s.fragmentShader.replace('#include <opaque_fragment>', `{ ${VIEW} vec3 r = reflect(-iV, iN), rw = inverseTransformDirection(r, viewMatrix); vec3 sky = mix(tHor, tMid, smoothstep(-0.05, 0.55, rw.y)); outgoingLight = mix(outgoingLight, sky, 0.26 + 0.52 * pow(iF, 1.6)); outgoingLight = mix(outgoingLight, aLit * vec3(1.0, 0.94, 0.72), 0.85 * smoothstep(0.90, 0.985, dot(r, aSunDir))); }\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'glaze'; return m; };
// 玻璃幕墙的高楼：一层层楼板、一格格窗棂是在着色器里按真实位置画的，远了自动糊成一片，不会闪
const curtainMat = (m) => { m.onBeforeCompile = (s) => { Object.assign(s.uniforms, TONE); s.vertexShader = 'varying vec3 vON, vOP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vON = objectNormal; vOP = position;');
  s.fragmentShader = 'uniform vec3 tHor, tMid; varying vec3 vON, vOP;\n' + s.fragmentShader.replace('#include <opaque_fragment>', `{ ${VIEW} vec3 on = normalize(vON), r = reflect(-iV, iN), rw = inverseTransformDirection(r, viewMatrix); vec2 q = vec2(dot(vOP.xz, vec2(-on.z, on.x)) / 0.62, vOP.y / 0.52), w = max(fwidth(q), 0.0001), g = abs(fract(q) - 0.5); float up = step(0.6, abs(on.y)), kx = smoothstep(0.75, 0.25, w.x), ky = smoothstep(0.75, 0.25, w.y);
    float bar = max((1.0 - smoothstep(0.5 - 0.09 - w.y, 0.5 - 0.02, 1.0 - g.y - 0.5 + 0.0 * g.y)) * 0.0, smoothstep(0.5 - 0.14 - w.y * 0.7, 0.5 - 0.06, g.y)) * ky, mul = smoothstep(0.5 - 0.08 - w.x * 0.7, 0.5 - 0.02, g.x) * kx; vec3 sky = mix(tHor, tMid, smoothstep(-0.05, 0.60, rw.y + 0.05 * vnA(vec3(floor(q) * 1.7, 3.0)))), c = mix(outgoingLight, sky, 0.30 + 0.45 * pow(iF, 1.4));
    c = mix(c, outgoingLight * 1.12 + 0.02, max(bar * 0.62, mul * 0.36)); float h = hA(vec3(floor(q) + 0.5, floor(on.x * 2.0 + on.z * 5.0))); c = mix(c, vec3(1.0, 0.72, 0.34), smoothstep(0.90, 0.93, h) * 0.55 * kx * ky * (1.0 - max(bar, mul))); c = mix(c, aLit * vec3(1.0, 0.92, 0.66), 0.8 * smoothstep(0.90, 0.99, dot(r, aSunDir)));
    outgoingLight = mix(c, outgoingLight, up); }\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'curtain'; return m; };
// 一片片立体的叶子和花瓣：反面也按朝外受光；太阳在背后时叶子透着光；风里整丛轻轻摆，叶尖再抖一点
export const leafy = (m) => { m.side = THREE.DoubleSide; m.onBeforeCompile = (s) => { s.uniforms.uWind = wind; s.vertexShader = 'uniform float uWind;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
  { vec3 o = vec3(0.0);
  #ifdef USE_INSTANCING
    o = instanceMatrix[3].xyz;
  #endif
    float a = uWind * 0.9 + (o.x + o.z) * 0.35, h = clamp(position.y, 0.0, 7.0), g = 0.6 + 0.4 * sin(uWind * 0.23 + o.x * 0.05); transformed += vec3(sin(a), 0.0, cos(a * 0.83 + 1.0)) * g * (h < 2.2 ? 0.030 * h * h / (0.6 + h) : 0.012 * h * smoothstep(0.6, 3.0, h)); transformed += sin(uWind * vec3(2.3, 2.9, 2.6) + dot(position, vec3(5.1, 3.7, 6.3))) * 0.008 * smoothstep(0.05, 0.6, h); }`);
  s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')).replace('#include <opaque_fragment>', `{ float t = max(dot(normalize(vViewPosition), -aSunDir), 0.0); outgoingLight += diffuseColor.rgb * aLit * (t * t * t) * 0.34; }\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'leafy'; return m; };
// 新做的几包模型共用的材质规矩（按材质名）
const FRESH = new Set(['xmas', 'frost', 'bund', 'plant', 'shan', 'su', 'feng', 'cun', 'hai', 'jiang', 'xing', 'qiu', 'yue', 'guo', 'yun', 'dong']);
export const dress = (m, mn, pack = 'xmas') => { if (mn === 'snow') { m.defines = { ...m.defines, SNOWY: 1 }; m.customProgramCacheKey = () => 'snowy'; } if (mn === 'paper') { m.emissiveIntensity = 0.62; vcGlow(m); } if (mn === 'needles') m.side = THREE.DoubleSide; if (mn === 'leafy' || mn === 'petalleaf') leafy(m); if (mn === 'leafcard') { m.map = photoTex('clumps.webp'); m.map.flipY = false; m.map.anisotropy = 4; m.alphaTest = 0.36; m.alphaToCoverage = true; leafy(m); } if (mn === 'ice') iceMat(m); if (mn === 'snowlit') litSnow(m); if (mn === 'glassy' && pack !== 'xmas') paneMat(m); if (mn === 'glaze') glazeMat(m); if (mn === 'curtainwall') curtainMat(m); };
const packMats = new Map(), inv = new THREE.Matrix4();
// 一件模型由几块拼成（树干、树叶……）。aOO 记下整件的原点在这一块里的位置，挡到镜头前时几块一起淡出，不会只剩树冠浮着。整块共用一个值，所以用“每一百万件才换下一个”的实例属性
export const meshesOf = (src, name) => { const l = []; src.getObjectByName(name).traverse((o) => { if (o.isMesh) { if (!o.geometry.attributes.aOO) o.geometry.setAttribute('aOO', new THREE.InstancedBufferAttribute(new Float32Array(new THREE.Vector3().applyMatrix4(inv.copy(o.matrixWorld).invert()).toArray()), 3, false, 1e6)); l.push(o); } }); return l; };
const whole = (m) => { m.defines = { ...m.defines, OWNPOS: 1 }; };
export function asset(pack, name, { pos = [0, 0, 0], rotY = 0, scale = 1, tint = {}, tap = true, shadow = true, onLoad } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); g.rotation.y = rotY; g.scale.setScalar(scale); g.name = pack + '/' + name; g.userData.keep = true; late.set(g, []);
  loadGLB(pack + '/' + name).then((src) => {
    const list = meshesOf(src, name);
    for (const o of list) {
      const mn = o.material.name, col = tint[mn], twig = pack === 'flora' && mn === 'bark' && !col && TWIG[name], key = pack + mn + (col || '') + (twig || '');
      if (!packMats.has(key)) { const m = o.material.clone(); m.name = mn; m.vertexColors = true; whole(m); if (col) m.color.set(col); if (mn === 'glow') m.emissiveIntensity = 0.9; if (twig) twigs(m, twig); if (mn.startsWith('leaf_')) leafMat(m); if (mn === 'glassy') glassy(m); if (FRESH.has(pack)) dress(m, mn, pack); if (mn === 'card') papery(m); if (name === 'snowman' && mn === 'snow') papery(m, 0.8); if (FACE[mn]) faced(m); if (SOFT[mn]) { const [k, b] = SOFT[mn]; if (b) { m.normalMap = photoTex('boucle_n.jpg', [1.6, 1.6], { srgb: false }); m.normalScale.set(b, b); } fuzzy(m, k); } packMats.set(key, m); }
      if ((SOFT[mn]?.[1] || FACE[mn]) && !o.geometry.attributes.uv) boxUV(o);
      const m = new THREE.Mesh(o.geometry, packMats.get(key)); m.userData.shared = true; o.matrixWorld.decompose(m.position, m.quaternion, m.scale);
      m.castShadow = shadow; m.receiveShadow = true; g.add(m);
    }
    let owned = !tap || g.userData.noTap; for (let p = g; p; p = p.parent) if (p.userData.tap || p.userData.noTap) owned = true;
    if (!owned) makeTappable(g, FLOOR);
    arrive(g); onLoad?.(g);
  }).catch((e) => { if (ONLINE) console.warn('模型没放上：', e); });
  return g;
}

// 照片贴图（木地板、砖、油画等）。离线打开时返回 null，调用方用画布贴图代替
const texCache = new Map();
export function photoTex(file, repeat = [1, 1], { srgb = true } = {}) {
  if (!ONLINE) return null;
  const key = file + repeat.join('x') + srgb;
  if (texCache.has(key)) return texCache.get(key);
  const t = new THREE.Texture();
  count(tries(() => inLine(() => new THREE.ImageLoader().loadAsync(BASE + file)))).then((im) => { t.image = im; t.needsUpdate = true; }, () => texCache.delete(key));
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  t.repeat.set(repeat[0], repeat[1]);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, t);
  return t;
}

// 成批摆放同一个物件（云、鸟、花、树）：fn(i, M, color) 填好每一件的矩阵和颜色。返回的组里 userData.each 可以每帧重摆
export function scatter(pack, name, n, fn, { tint = {}, shadow = false, mat: tweak } = {}) {
  const g = new THREE.Group(), M = new THREE.Matrix4(), W = new THREE.Matrix4(), c = new THREE.Color(); g.name = pack + '/' + name; g.userData.keep = true; g.userData.noTap = true; late.set(g, []);
  loadGLB(pack + '/' + name).then((src) => {
    const list = meshesOf(src, name).map((o) => {
      const m = o.material.clone(); m.vertexColors = true; whole(m); if (tint[o.material.name]) m.color.set(tint[o.material.name]); if (o.material.name.startsWith('leaf_')) leafMat(m); if (o.material.name === 'glassy') glassy(m); m.name = o.material.name; if (FACE[m.name]) faced(m); if (/grass|petal|paper$/.test(m.name)) m.side = THREE.DoubleSide; if (FRESH.has(pack)) dress(m, m.name, pack); const plain = tweak?.(m, o.material.name) === 'plain'; if ((m.map || m.emissiveMap) && !o.geometry.attributes.uv) boxUV(o);
      const im = new THREE.InstancedMesh(o.geometry, m, n); im.frustumCulled = false; im.castShadow = shadow; im.receiveShadow = true; im.userData.keep = true; im.userData.base = o.matrixWorld.clone(); im.userData.plain = plain; g.add(im); return im;
    });
    g.userData.each = (f = fn, colors = false) => { for (let i = 0; i < n; i++) { M.identity(); c.set('#ffffff'); f(i, M, c); for (const im of list) { im.setMatrixAt(i, W.multiplyMatrices(M, im.userData.base)); if (colors && !im.userData.plain) im.setColorAt(i, c); } } for (const im of list) { im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; } };
    g.userData.each(fn, true); arrive(g);
  }).catch((e) => { if (ONLINE) console.warn('模型没放上：', e); });
  return g;
}

// 一片树林：names 里几种轮着用，places = [x, y, z, 高, 粗细, 颜色]，高 1 的小树
export function woods(names, places, { shadow = false, tint = {} } = {}) {
  const g = new THREE.Group(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(), s = new THREE.Vector3(); g.userData.keep = true;
  names.forEach((n, k) => { const mine = places.filter((_, i) => i % names.length === k); if (mine.length) g.add(scatter('flora', n, mine.length, (i, M, c) => { const [x, y, z, h, w = 1, col] = mine[i], a = Math.abs(Math.sin(x * 12.9 + z * 78.2)) * 43.7; M.compose(p.set(x, y, z), q.setFromAxisAngle(up, a * 6.28), s.set(h * w, h, h * w)); c.set(col || '#ffffff').multiplyScalar(0.84 + (a % 1) * 0.28); }, { shadow, tint })); });
  return g;
}
