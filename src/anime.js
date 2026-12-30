// 动漫画风：全站共用的一套画法。
// 1) 所有带光照的材质都换成分层着色（在 three 的着色器里统一改，模型不用一件件动）：亮面偏暖、影子偏蓝紫，交界处有一道饱和的颜色。
//    材质颜色和灯光颜色都当成“屏幕上看到的颜色”来调，像画画调色一样，不再用电影感的色调映射。
// 2) 天空和远山是事先画好的一整圈（tools/sky/make.py → vendor/sky/），每个场景固定在它最好看的时刻，不再跟着钟点变。
// 3) 最后一道调色：太阳方向的光束、柔光、四角轻轻压暗。
import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { ONLINE } from './models.js';
const COARSE = typeof matchMedia !== 'undefined' && (matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 600);

// 每个场景的光和天色。
// peaks：远山那一圈（vendor/sky/ 里的文件名）；zen：头顶的颜色；at：太阳（或月亮）在天空图里的位置 [方位角, 仰角]；dir：受光方向（指向光源）
// lit 亮面，up / dn 朝上、朝下的影子；hor / mid 地平线和半空的颜色（水面、雾用）；day / dusk 决定灯亮多少
const base = { day: 0, dusk: 0, fogK: 1, rays: 0.2, lamp: 1, edge: '#ff8f8a', bloom: 1.03 };
export const LOOK = Object.fromEntries(Object.entries({
  shengdan: { peaks: 'peaks', zen: '#121e5b', at: [-13, 4], dir: [-0.78, 0.42, -0.46], lit: '#fff0e8', up: '#7f8ce8', dn: '#8078c4', hor: '#f2a6b4', mid: '#8d74cc', fog: '#dc9ecb', rays: 0.3, dusk: 1 },
  yuandan: { peaks: 'yuandan-p', zen: '#275899', at: [14, 6], dir: [0.42, 0.42, -0.62], lit: '#ffe4bc', up: '#a8a4dc', dn: '#a8849c', hor: '#fdd8b0', mid: '#ac9ece', fog: '#f8c8b0', day: 0.4, dusk: 0.6, rays: 0.34, edge: '#ff9a70' },
  chunjie: { peaks: 'chunjie-p', zen: '#0f1d4e', at: [8, -2], dir: [-0.5, 0.62, 0.42], lit: '#dfe4ff', up: '#6a7cd8', dn: '#5a4c90', hor: '#8a72ac', mid: '#2b3d88', fog: '#5a60a8', rays: 0, edge: '#c890d8' },
  yuanxiao: { zd: 1.34, peaks: 'yuanxiao-p', zen: '#09152b', at: [-15, 23], dir: [-0.4, 0.66, -0.2], lit: '#c8e4e4', up: '#4a8494', dn: '#3a5470', hor: '#2f7078', mid: '#1a3c58', fog: '#28636f', rays: 0.05, edge: '#ffb070' },
  qingming: { peaks: 'qingming-p', zen: '#2b83b2', at: [16, 30], dir: [0.42, 0.72, 0.35], lit: '#fffef0', up: '#a8d0c8', dn: '#8cb49c', hor: '#eff8e6', mid: '#80cadb', fog: '#dcf0e2', day: 1, rays: 0, edge: '#e8d870' },
  duanwu: { peaks: 'duanwu-p', zen: '#0d579a', at: [-50, 45], dir: [-0.5, 0.7, 0.45], lit: '#fdfff0', up: '#74c0c8', dn: '#5aa89c', hor: '#d4f6f0', mid: '#3ea8d4', fog: '#bcece4', day: 1, rays: 0, edge: '#e8e070' },
  qixi: { zen: '#1b1b4f', at: [-10, -2], dir: [-0.35, 0.6, -0.4], lit: '#d4e4ff', up: '#6a70dc', dn: '#5a4cb0', hor: '#a8cef8', mid: '#3c3cac', fog: '#7c94ea', rays: 0.06, edge: '#b08cff' },
  zhongqiu: { peaks: 'zhongqiu-p', zen: '#0a1733', at: [-15, 17], moon: 7.5, zd: 1.28, dir: [-0.34, 0.52, -0.56], lit: '#ffedc4', up: '#5a7cb4', dn: '#3a5080', hor: '#7898b4', mid: '#345880', fog: '#6388ac', rays: 0.16, edge: '#ffd890' },
  guoqing: { peaks: 'guoqing-p', zen: '#104fa9', at: [-50, 45], dir: [-0.58, 0.58, 0.46], lit: '#fff8e0', up: '#a0a8dc', dn: '#b89084', hor: '#f8f2e4', mid: '#50a4e8', fog: '#ece6dc', day: 1, rays: 0, edge: '#ffb060' },
  chongyang: { peaks: 'chongyang-p', zen: '#23627e', at: [-16, 9], dir: [-0.66, 0.58, 0.26], lit: '#ffe6b4', up: '#a8b8e0', dn: '#dcb0a0', hor: '#fbe2bc', mid: '#a8bcc4', fog: '#f8dcb4', day: 0.6, dusk: 0.5, rays: 0.34, edge: '#ffb060' },
  dongzhi: { peaks: 'dongzhi-p', zen: '#122668', at: [-14, -1], dir: [0.5, 0.6, 0.4], lit: '#c0ccf8', up: '#4c68c8', dn: '#40529e', hor: '#a4aee0', mid: '#4460b4', fog: '#7c90d8', rays: 0, edge: '#b0a0f0' },
  spring: { peaks: 'spring-p', zen: '#226bc1', at: [-50, 45], dir: [0.5, 0.62, 0.52], lit: '#fffdf4', up: '#c8bcf0', dn: '#b8a8cc', hor: '#fcf2f6', mid: '#72bdf2', fog: '#e4ecfa', day: 1, rays: 0, edge: '#ffa8c4' },
  summer: { peaks: 'summer-p', zen: '#0752af', at: [-50, 45], dir: [-0.62, 0.58, 0.44], lit: '#fffdf0', up: '#7cb4f0', dn: '#6a9cc8', hor: '#caf0fb', mid: '#2896ea', fog: '#b8eafa', day: 1, rays: 0, edge: '#ffc870' },
  autumn: { peaks: 'autumn-p', zen: '#3a84a0', at: [15, 16], dir: [0.42, 0.6, -0.42], lit: '#ffeab0', up: '#b88878', dn: '#a86c5c', hor: '#fce4b6', mid: '#c0d4cc', fog: '#fcdca4', day: 0.7, dusk: 0.5, rays: 0.3, edge: '#ff9040' },
  winter: { peaks: 'winter-p', zen: '#0a1432', at: [-14, 4], dir: [0.5, 0.52, 0.46], lit: '#8cbcd2', up: '#30609e', dn: '#294c88', hor: '#54b4b4', mid: '#123a62', fog: '#317f96', rays: 0, edge: '#90d8ff' },
}).map(([k, v]) => [k, { ...base, ...v }]));
let now = LOOK.shengdan, nowId = 'shengdan';
export const look = () => now;
// tHor、tMid 是玻璃映出来的天色，换场景时跟着换；tTurn 是场景转了多少（余弦、正弦）
export const TONE = { tHor: { value: new THREE.Color() }, tMid: { value: new THREE.Color() }, tTurn: { value: new THREE.Vector2(1, 0) } };
// 东西挡到镜头前要淡出，淡出的那一段有多宽（米）：转得快就宽，停下来就收窄。所以淡出总是一晃就过，画面不会停在一片半透明的小圆点上
// 用 Float32Array 是因为 three 复制着色器参数时不会复制它，所有材质看的是同一份
export const NEAR = new Float32Array([0.45, 0]);
export function nearBand(speed, dt) { const to = Math.min(0.45, Math.max(0.012, speed * 0.11)); NEAR[0] += (to - NEAR[0]) * (1 - Math.exp(-dt / (to > NEAR[0] ? 0.05 : 0.10))); }
export function setLook(id) { nowId = LOOK[id] ? id : 'shengdan'; now = LOOK[nowId]; TONE.tHor.value.set(now.hor); TONE.tMid.value.set(now.mid); }

// ---------- 分层着色 ----------
const LIGHTING = /* glsl */`
  #if NUM_HEMI_LIGHTS > 1
    // 能整圈转的场景：挡在镜头和树之间的东西淡出，不会一头撞进屋里（场景里多放一盏半球光就是打开这个开关）。一件东西按它的位置整件淡出，不会从中间切开；拼在一起、没有自己位置的才按远近切
    #ifndef NOFADE
    { float nz = length(cameraPosition) - 7.05, nb = min(uNB.x, 0.17), nd = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))); if ((vFD > -900.0 ? smoothstep(nz - uNB.x, nz + uNB.x, vFD) : smoothstep(nz + 0.28 - nb, nz + 0.28 + nb, vViewPosition.z)) < nd * 0.98 + 0.01) discard; }
    #endif
  #endif
  vec3 aAl = pow(max(diffuseColor.rgb, 0.0), vec3(0.4545)), aN = nonPerturbedNormal, aV = normalize(vViewPosition), aSunDir = vec3(0.0, 1.0, 0.0), aLit = vec3(1.0);
  aAl = mix(vec3(dot(aAl, vec3(0.3, 0.59, 0.11))), aAl, 1.12); aAl = max(aAl, 0.0);
  float aL = 0.0, aBr = vnA(vAP * 1.7) - 0.5;
  #if NUM_DIR_LIGHTS > 0
    DirectionalLight dl; float ds;
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow dls;
    #endif
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
      dl = directionalLights[ i ]; ds = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
      dls = directionalLightShadows[ i ];
      ds = receiveShadow ? getShadow( directionalShadowMap[ i ], dls.shadowMapSize, dls.shadowIntensity, dls.shadowBias, dls.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #endif
      aSunDir = dl.direction; aLit = pow(max(dl.color, 0.0), vec3(0.4545)); aL = dot(aN, dl.direction) * ds;
    }
    #pragma unroll_loop_end
  #endif
  vec3 aSh = vec3(0.55); float aUp = 0.0;
  #if NUM_HEMI_LIGHTS > 0
    aUp = dot(aN, hemisphereLights[0].direction);
    aSh = mix(pow(max(hemisphereLights[0].groundColor, 0.0), vec3(0.4545)), pow(max(hemisphereLights[0].skyColor, 0.0), vec3(0.4545)), smoothstep(-0.7, 0.7, aUp)) * (0.92 + 0.12 * smoothstep(-0.3, 0.9, aUp));
  #endif
  float aA = smoothstep(0.10, 0.24, aL + aBr * 0.18), aB = smoothstep(0.55, 0.72, aL + aBr * 0.2);
  vec3 aCol = aAl * mix(aSh, aLit, aA) + aAl * vec3(0.09, 0.08, 0.05) * aB;
  #ifdef SNOWY
    // 雪：受光面从奶白慢慢过渡到粉，再到蓝紫，不是一刀切；迎光的坡更暖更亮
    { float sA = smoothstep(-0.05, 0.62, aL + aBr * 0.10), sS = smoothstep(0.02, 0.30, aL); vec3 sm = mix(aSh, vec3(0.93, 0.70, 0.80), sS), sl = mix(sm, aLit * vec3(1.0, 0.985, 0.965), sA); aCol = aAl * (sl + vec3(0.05, 0.045, 0.02) * smoothstep(0.62, 0.95, aL)); aA = 0.0; }
  #endif
  aCol += AEDGE * aAl * (aA * (1.0 - aA) * 4.0) * 0.28;
  float aFr = (1.0 - max(dot(aN, aV), 0.0)) * (1.0 - 0.6 * smoothstep(24.0, 40.0, vViewPosition.z));   // 远处不勾边光，细边会闪
  aCol += smoothstep(0.55, 0.78, aFr) * smoothstep(0.0, 0.5, dot(aN, aSunDir)) * aLit * (0.10 + 0.34 * aAl);
  float aGloss = 1.0 - smoothstep(0.15, 0.55, roughnessFactor);
  vec3 aG0 = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz, aG2 = 2.0 * dot(aSunDir, aG0) * aG0 - aSunDir;   // 高光跟着场景里的太阳走，不跟着镜头；对面再补一处，转到哪边都有
  aCol += aLit * max(smoothstep(0.955, 0.98, dot(aN, normalize(aSunDir + aV))), 0.8 * smoothstep(0.955, 0.98, dot(aN, normalize(aG2 + aV)))) * aGloss * 0.75;
  #if NUM_POINT_LIGHTS > 0
    PointLight pl; vec3 pd; float pr, pk, pm;
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
      pl = pointLights[ i ]; pd = pl.position + vViewPosition; pr = length(pd); pm = max(max(pl.color.r, pl.color.g), max(pl.color.b, 0.0001));
      pk = max(1.0 - pr / max(pl.distance, 0.01), 0.0); pk *= pk; pk *= 0.45 + 0.55 * max(dot(aN, pd / max(pr, 0.01)), 0.0);
      pk = mix(pk, smoothstep(0.05, 0.10, pk) * 0.10 + smoothstep(0.20, 0.27, pk) * 0.16 + smoothstep(0.40, 0.48, pk) * 0.2, 0.55) * min(pm / 14.0, 1.0);
      aCol += aAl * pow(pl.color / pm, vec3(0.4545)) * pk * 1.25 * max(vec3(1.02) - aCol, 0.0);
    }
    #pragma unroll_loop_end
  #endif
  #if NUM_HEMI_LIGHTS > 1
    aCol += aAl * pow(max(hemisphereLights[1].skyColor, 0.0), vec3(0.4545)) * (0.10 + 0.52 * smoothstep(-0.1, 0.9, dot(aN, hemisphereLights[1].direction))) * max(vec3(1.02) - aCol, 0.0);   // 烟花炸开时照过来的一下
  #endif
  aCol = min(aCol, vec3(1.0));   // 再亮的白也不进辉光，只有真正发光的灯才有光晕
  vec3 aEm = max(totalEmissiveRadiance, 0.0), aEs = pow(min(aEm, 1.0), vec3(0.4545));
  aCol = aCol + aEs * max(vec3(1.06) - aCol, 0.0);
  vec3 outgoingLight = pow(max(aCol, 0.0), vec3(2.2)) + aEm * 0.35;
`;
export function install() {
  // 雾按离镜头多远算，不按画面深浅算：转动时同一座山不会忽浓忽淡
  THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\n  vFogDepth = length(mvPosition.xyz);\n#endif';
  const lib = THREE.ShaderLib.physical, std = THREE.ShaderLib.standard;
  const f = lib.fragmentShader, a = f.indexOf('#include <lights_physical_fragment>'), b = f.indexOf('#include <opaque_fragment>');
  if (a < 0 || b < 0) return console.warn('three 的着色器变了，动漫画法没有装上');
  // 局部变量名沿用原来的：别处给绒布、白纸加效果时还要找 lights_fragment_end 和 opaque_fragment 这两个位置
  lib.uniforms.uNB = std.uniforms.uNB = { value: NEAR };
  const frag = ('uniform vec2 uNB;\nvarying vec3 vAP;\nvarying float vFD;\nfloat hA(vec3 p){ p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }\nfloat vnA(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hA(i), hA(i + vec3(1,0,0)), f.x), mix(hA(i + vec3(0,1,0)), hA(i + vec3(1,1,0)), f.x), f.y), mix(mix(hA(i + vec3(0,0,1)), hA(i + vec3(1,0,1)), f.x), mix(hA(i + vec3(0,1,1)), hA(i + vec3(1,1,1)), f.x), f.y), f.z); }\n'
    + f.slice(0, a) + LIGHTING + f.slice(b)).replace('#include <normal_fragment_maps>', '').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
  #ifdef VANISH
    // 树散开：从下往上一片片化掉，边上带一圈金光。化掉多少借 opacity 传进来
    float vGl = 0.0; if (opacity < 0.999) { float n = vnA(vAP * 2.1) * 0.45 + vnA(vAP * 5.5) * 0.35 + vnA(vAP * 13.0) * 0.2, q = (1.0 - opacity) * 1.75 - clamp((vAP.y + 3.6) / 7.6, 0.0, 1.0) * 0.72; if (n < q) discard; vGl = smoothstep(q + 0.055, q, n) * step(0.02, q); }
  #endif`).replace('#include <opaque_fragment>', `#ifdef VANISH
    outgoingLight += vec3(1.0, 0.66, 0.30) * vGl * 1.5; diffuseColor.a = 1.0;
  #endif
  #include <opaque_fragment>`).replaceAll('AEDGE', 'vec3(1.0, 0.56, 0.54)');
  const vert = 'varying vec3 vAP;\nvarying float vFD;\n#ifdef FADEAT\n  attribute vec3 aFO;\n#endif\n#ifdef OWNPOS\n  attribute vec3 aOO;\n#else\n  #define aOO vec3(0.0)\n#endif\n' + lib.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
  vAP = transformed; vFD = -999.0;
  #ifdef FADEAT
    vFD = -(modelViewMatrix * vec4(aFO, 1.0)).z;
  #elif defined( USE_INSTANCING )
    vAP += instanceMatrix[3].xyz; vFD = -(modelViewMatrix * instanceMatrix * vec4(aOO, 1.0)).z;
  #else
    { vec4 oo = vec4(aOO, 1.0); vec2 ow = (modelMatrix * oo).xz; if (dot(ow, ow) > 0.04) vFD = -(modelViewMatrix * oo).z; }
  #endif`);
  for (const l of [lib, std]) { l.fragmentShader = frag; l.vertexShader = vert; }
}

// ---------- 天空 ----------
const loader = new THREE.ImageLoader(), cache = new Map(), used = new Set();
// 一处场景的天空和远山要占 70 MB 显存。换了场景就把没人用的清掉，不然逛得越多占得越多，手机会卡、会闪；再回去时从浏览器缓存里读
export const pics = { start: () => used.clear(), drop: () => { for (const [id, t] of cache) if (!used.has(id)) { t.dispose(); cache.delete(id); } } };
// 直接双击打开网页时读不到图片，用三段渐变代替
const plain = () => { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), r = g.createLinearGradient(0, 0, 0, 256); r.addColorStop(0, now.up); r.addColorStop(0.45, now.mid); r.addColorStop(0.88, now.hor); r.addColorStop(1, now.fog); g.fillStyle = r; g.fillRect(0, 0, 4, 256); return c; };
// want(p) 用来把下载算进“正在布置场景”的进度里
export function skyTexture(want = (p) => p) {
  const id = nowId; used.add(id); if (cache.has(id)) return cache.get(id);
  const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.wrapS = THREE.RepeatWrapping; cache.set(id, t);
  if (ONLINE) want(() => loader.loadAsync(`./vendor/sky/${id}${COARSE ? '-s' : ''}.webp`)).then((im) => { t.image = im; t.needsUpdate = true; }, () => cache.delete(id)); else { t.image = plain(); t.needsUpdate = true; }
  return t;
}
// 最远处的一整圈山：真的地形算出来的一条全景（tools/sky/range.c），按真实角度贴在天空前面，不跟着天空缩放
export function peaksTexture(want = (p) => p) {
  const id = now.peaks; used.add(id); if (cache.has(id)) return cache.get(id);
  const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.wrapS = THREE.RepeatWrapping; cache.set(id, t);
  if (ONLINE) want(() => loader.loadAsync(`./vendor/sky/${id}.webp`)).then((im) => { t.image = im; t.needsUpdate = true; }, () => cache.delete(id));
  return t;
}
// 场景自己要用的图（云海的凹凸图）：颜色当数据读，四边相接
export function picTexture(id, want = (f) => f()) {
  used.add(id); if (cache.has(id)) return cache.get(id);
  const t = new THREE.Texture(); t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.flipY = false; cache.set(id, t);
  if (ONLINE) want(() => loader.loadAsync(`./vendor/sky/${id}.webp`)).then((im) => { t.image = im; t.needsUpdate = true; }, () => cache.delete(id));
  return t;
}
// 天空图取色：方向 → 图上的位置。竖屏看到的范围窄，把天空缩小一些，云和太阳都能进画面
export const SKY_GLSL = /* glsl */`
  uniform sampler2D uSky; uniform vec3 uMap; uniform vec3 cHor, cMid;
  // uMap = [正面缩小几倍, 正中对着哪个方位, 没用]。正面按倍数缩小，越往背后越慢慢补回来，转一圈正好接上
  vec2 skyUV(vec3 d){ float a = degrees(atan(d.x, -d.z)), e0 = degrees(asin(clamp(d.y, -1.0, 1.0))), b = abs(a), k = 45.0 * uMap.x, e = (e0 * mix(uMap.x, (180.0 - k) / 135.0, smoothstep(30.0, 120.0, b)) + 8.0) / 64.0;   // 背后上下也跟着放慢，星星不会被拉扁
    b = b < 45.0 ? b * uMap.x : k + (180.0 - k) * (b - 45.0) / 135.0; float u = (sign(a) * b + uMap.y) / 360.0 + 0.5, p = fract(u), q = fract(u + 0.5) - 0.5; return vec2(fwidth(p) <= fwidth(q) + 1e-5 ? p : q, e); }
  vec3 skyAt(vec3 d, float bias){ vec2 q = skyUV(d); return texture2D(uSky, vec2(q.x, clamp(q.y, 0.002, 0.998)), bias).rgb; }`;
export const zoom = () => (innerWidth / innerHeight < 0.8 ? 1.7 : now.zd || 1.12);      // zd：电脑上月亮太高会出画的，把天空收小一点
export const skyMap = () => new THREE.Vector3(zoom(), 0, 1);
// 太阳在场景里的方向（给后期的光束用）
export function sunDir(v) { const z = zoom(), a = now.at[0] / z * Math.PI / 180, e = now.at[1] / z * Math.PI / 180; return v.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); }

// ---------- 最后一道调色 ----------
export function gradePass() {
  return new ShaderPass({ defines: { RAYN: COARSE ? 12 : 20 }, uniforms: { tDiffuse: { value: null }, uS: { value: new THREE.Vector2(0.3, 0.5) }, uAsp: { value: 1 }, uK: { value: 0.2 } },
    vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `varying vec2 v; uniform sampler2D tDiffuse; uniform vec2 uS; uniform float uAsp, uK;
      float ih(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
      vec3 g(vec3 c){ return pow(clamp(c, 0.0, 12.0), vec3(0.4545)); }
      void main(){ vec3 c = g(texture2D(tDiffuse, v).rgb);
        if (uK > 0.01) { vec2 d = (uS - v) / float(RAYN) * 0.94, p = v + d * ih(gl_FragCoord.xy); vec3 r = vec3(0.0); float w = 1.0, wz = pow(0.42, 1.0 / float(RAYN));      // 光束只从太阳跟前那一小片亮处射出来。以前整张画面的亮处都算，山和云会拖出重影，一转就晃
          for (int i = 0; i < RAYN; i++) { vec2 o = (p - uS) * vec2(uAsp, 1.0); float e = exp(-dot(o, o) * 16.0); if (e > 0.004) { vec3 s = min(g(texture2D(tDiffuse, clamp(p, 0.002, 0.998)).rgb), vec3(1.2)); r += s * smoothstep(0.76, 1.05, dot(s, vec3(0.45, 0.4, 0.15))) * e * w; } w *= wz; p += d; }
          float ds = length((v - uS) * vec2(uAsp, 1.0)); c += r / float(RAYN) * vec3(1.0, 0.72, 0.55) * uK * 2.4 * exp(-ds * 1.2) + vec3(1.0, 0.66, 0.42) * uK * 0.4 * exp(-ds * 2.6); }
        float l = dot(c, vec3(0.3, 0.59, 0.11)); c = max(mix(vec3(l), c, 1.10) - 0.02, 0.0) * 1.03; vec3 k = min(c, 1.0); c += (k * k * (3.0 - 2.0 * k) - k) * 0.30;
        float mx = max(c.r, max(c.g, c.b)); if (mx > 0.88) c = mix(c * (0.88 + 0.12 * (1.0 - exp((0.88 - mx) / 0.12))) / mx, vec3(1.0, 0.985, 0.96), smoothstep(1.1, 1.8, mx) * 0.4);
        vec2 q = v - 0.5; c *= 1.0 - dot(q, q) * 0.24; gl_FragColor = vec4(pow(max(c, 0.0), vec3(2.2)), 1.0); }` });
}

// ---------- 针叶：一笔一笔画出来的一簇 ----------
let needleT = null;
export function needleTex() {
  if (needleT) return needleT; const S = 256, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d'); let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * r();
  for (let pass = 0; pass < 3; pass++) for (let i = 0; i < 46; i++) { const a = rr(-1.05, 1.05), l = rr(0.55, 0.96) * (1 - Math.abs(a) * 0.26), v = [150, 205, 255][pass] - rr(0, 34) | 0, x0 = S / 2 + a * 34, y0 = 10 + Math.abs(a) * 16;
    const x1 = x0 + Math.sin(a) * l * S * 0.52, y1 = y0 + Math.cos(a * 0.8) * l * S * 0.9, w = rr(6, 11) - pass * 1.6, nx = Math.cos(a) * w, ny = -Math.sin(a) * w; g.fillStyle = `rgb(${v},${v},${v})`;
    g.beginPath(); g.moveTo(x0 - nx, y0 - ny); g.quadraticCurveTo((x0 + x1) / 2 - nx * 1.2, (y0 + y1) / 2 - ny, x1, Math.min(S - 4, y1)); g.quadraticCurveTo((x0 + x1) / 2 + nx * 1.2, (y0 + y1) / 2 + ny, x0 + nx, y0 + ny); g.fill(); }
  const d = g.getImageData(0, 0, S, S); for (let i = 0; i < d.data.length; i += 4) if (!d.data[i + 3]) d.data[i] = d.data[i + 1] = d.data[i + 2] = 170;   // 透明处也留颜色，缩小时边上不发黑
  const t = new THREE.DataTexture(d.data, S, S); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return needleT = t;
}
// 双面的叶片按朝外受光，不会出现黑片
export const bothSides = (m) => { m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); }; m.customProgramCacheKey = () => 'needle'; return m; };
// 一棵针叶树的形状：r(层 0~1 从上到下) 是这一层枝条伸出多远，top / bottom 是高度范围。
// 返回叶片（顶点色：r 通道是深浅）、积雪、里面垫底的深色锥体
export function conifer({ top, bottom, tiers, reach, k0 = 1, dens = 7.5, snow = 0.8, seed = 3 }) {
  let s = seed; const r = () => (s = s * 16807 % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * r(), H = top - bottom, V = (x, y, z) => new THREE.Vector3(x, y, z), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
  const sheet = () => ({ p: [], n: [], u: [], c: [], i: [] }), leaf = sheet(), cap = sheet(), cones = [];
  const card = (o, p, a, tilt, w, h, n, c) => { const k = o.p.length / 3; q.setFromAxisAngle(Y, a).multiply(q2.setFromAxisAngle(X, -tilt)).multiply(q2.setFromAxisAngle(Z, rr(-0.25, 0.25))); for (const [x, y] of [[-0.5, 0], [0.5, 0], [0.5, -1], [-0.5, -1]]) { const v = V(x * w, y * h, 0).applyQuaternion(q).add(p); o.p.push(v.x, v.y, v.z); o.n.push(n.x, n.y, n.z); o.u.push(x + 0.5, -y); o.c.push(c, c, c); } o.i.push(k, k + 3, k + 2, k, k + 2, k + 1); };
  for (let i = 0; i < tiers; i++) {
    const yT = bottom + H * (1 - i / tiers * 0.97), R = reach((i + 0.75) / tiers), drop = H / tiers * (1.25 + 0.25 * i / tiers);
    for (let k = 0; k < 4; k++) { const f = (k + 0.35) / 4, d = R * f, y = yT - drop * f * 0.92, n = Math.max(5, Math.round(dens * (d + 0.25 * k0) * (1.5 + f)));
      for (let j = 0; j < n; j++) { const a = (j + rr(-0.4, 0.4)) / n * Math.PI * 2, e = d * rr(0.88, 1.08), p = V(Math.sin(a) * e, y + rr(-0.06, 0.06) * H * 0.12 + Math.sin(a * 5 + i * 2) * 0.05 * k0, Math.cos(a) * e), b = a + rr(-0.3, 0.3), nn = V(Math.sin(b), 0.34 + rr(-0.18, 0.28) - (k === 3 ? 0.15 : 0), Math.cos(b)).normalize(), w = (0.42 * k0 + R * 0.22) * rr(0.85, 1.2), h = drop * rr(0.5, 0.7) + 0.1 * k0, slope = 0.95 - f * 0.34;
        card(leaf, p, a, slope, w, h, nn, (k ? 0.72 : 0.42) + f * rr(0, 0.5));
        if (k && r() < snow * (k === 2 ? 0.75 : 0.42) && Math.sin(a * 3 + i * 1.7) + rr(-0.5, 0.5) > -0.25) card(cap, p.clone().add(V(Math.sin(a) * 0.07 * k0, 0.07 * k0, Math.cos(a) * 0.07 * k0)), a, slope + 0.3, w * 0.95, h * 0.62, V(nn.x * 0.55, 0.85, nn.z * 0.55).normalize(), 1); } }
    cones.push([R * 0.74, H / tiers * 1.2, yT - H / tiers * 0.6 - 0.04]);
  }
  const geo = (o) => { const g = new THREE.BufferGeometry(); for (const [n, a, k] of [['position', o.p, 3], ['normal', o.n, 3], ['uv', o.u, 2], ['color', o.c, 3]]) g.setAttribute(n, new THREE.Float32BufferAttribute(a, k)); g.setIndex(o.i); return g; };
  return { leaf: geo(leaf), cap: geo(cap), cones };
}
