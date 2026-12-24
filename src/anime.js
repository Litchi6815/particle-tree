// 动漫画风：全站共用的一套画法。
// 1) 所有带光照的材质都换成分层着色（在 three 的着色器里统一改，模型不用一件件动）：亮面偏暖、影子偏蓝紫，交界处有一道饱和的颜色。
//    材质颜色和灯光颜色都当成“屏幕上看到的颜色”来调，像画画调色一样，不再用电影感的色调映射。
// 2) 天空是事先画好的全景图（tools/sky.py → vendor/sky/），每个场景固定在它最好看的时刻，不再跟着钟点变。
// 3) 最后一道调色：太阳方向的光束、柔光、四角轻轻压暗。
import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { ONLINE } from './models.js';
const COARSE = typeof matchMedia !== 'undefined' && (matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 600);

// 每个场景的光和天色。
// at：太阳（或月亮）在天空图里的位置 [方位角, 仰角]；off：横屏、竖屏时画面正中对着天空图的哪个方位角；dir：受光方向（指向光源）
// lit 亮面，up / dn 朝上、朝下的影子；hor / mid 地平线和半空的颜色（水面、雾用）；day / dusk 决定灯亮多少
const base = { day: 0, dusk: 0, off: [6, 3], fogK: 1, rays: 0.2, lamp: 1, edge: '#ff8f8a', bloom: 1.03 };
export const LOOK = Object.fromEntries(Object.entries({
  shengdan: { ring: true, peaks: true, at: [-13, 4], dir: [-0.78, 0.42, -0.46], lit: '#fff0e8', up: '#7f8ce8', dn: '#8078c4', hor: '#f2a6b4', mid: '#8d74cc', fog: '#dc9ecb', rays: 0.3, dusk: 1 },
  yuandan: { at: [12, 5], off: [4, 4], dir: [0.32, 0.5, -0.62], lit: '#ffe0b4', up: '#a89cd4', dn: '#a4809c', hor: '#ffd0a0', mid: '#ef92a0', fog: '#ffc8a4', day: 0.4, dusk: 0.6, rays: 0.34, edge: '#ff9a70' },
  chunjie: { at: [6, -3], off: [4, 6], dir: [-0.5, 0.62, 0.42], lit: '#dfe4ff', up: '#6a7cd8', dn: '#5a4c90', hor: '#6a68a8', mid: '#2b4694', fog: '#4e5ca4', rays: 0, edge: '#c890d8' },
  yuanxiao: { at: [-24, 21], off: [0, -10], dir: [-0.4, 0.66, -0.2], lit: '#c8e4e4', up: '#4a8494', dn: '#3a5470', hor: '#2f6a78', mid: '#133a56', fog: '#245a70', rays: 0.05, edge: '#ffb070' },
  qingming: { at: [16, 16], off: [2, 6], dir: [0.42, 0.72, 0.35], lit: '#fffef0', up: '#a8d0c8', dn: '#8cb49c', hor: '#eef6de', mid: '#b0dcd8', fog: '#e2f0dc', day: 1, rays: 0.16, edge: '#e8d870' },
  duanwu: { at: [-50, 45], off: [2, 10], dir: [-0.5, 0.7, 0.45], lit: '#fdfff0', up: '#74c0c8', dn: '#5aa89c', hor: '#d0f6ea', mid: '#4cc0d8', fog: '#bcece4', day: 1, rays: 0, edge: '#e8e070' },
  qixi: { at: [-8, -3], off: [2, 2], dir: [-0.35, 0.6, -0.4], lit: '#d4e4ff', up: '#6a70dc', dn: '#5a4cb0', hor: '#94c8f6', mid: '#4a48c4', fog: '#7c94ea', rays: 0.06, edge: '#b08cff' },
  zhongqiu: { at: [-2, 14], off: [-2, -2], dir: [-0.12, 0.62, -0.62], lit: '#ffedc4', up: '#5a7cb4', dn: '#3a5080', hor: '#6f96b8', mid: '#28507f', fog: '#6c92b4', rays: 0.16, edge: '#ffd890' },
  guoqing: { at: [-50, 45], off: [6, 10], dir: [-0.6, 0.6, 0.45], lit: '#fff8e0', up: '#a0a8dc', dn: '#b89084', hor: '#fbecd0', mid: '#5cb4ec', fog: '#f0e4d4', day: 1, rays: 0, edge: '#ffb060' },
  chongyang: { at: [-17, 8], off: [2, 0], dir: [-0.62, 0.44, -0.35], lit: '#ffeab8', up: '#7fa4a8', dn: '#8c8478', hor: '#ffdca0', mid: '#8cb0ac', fog: '#f4d0a0', day: 0.6, dusk: 0.5, rays: 0.34, edge: '#ff9a50' },
  dongzhi: { at: [-16, -3], off: [2, 4], dir: [0.5, 0.66, 0.35], lit: '#c0ccf8', up: '#4c68c8', dn: '#40529e', hor: '#8ca4e2', mid: '#4468c4', fog: '#6c88d4', rays: 0, edge: '#b0a0f0' },
  spring: { at: [-50, 45], off: [4, 8], dir: [0.5, 0.66, 0.5], lit: '#fffdf4', up: '#c8bcf0', dn: '#b8a8cc', hor: '#fdf0f4', mid: '#84ccf6', fog: '#e4ecfa', day: 1, rays: 0, edge: '#ffa8c4' },
  summer: { at: [-50, 45], off: [-13, -30], dir: [-0.62, 0.62, 0.42], lit: '#fffdf0', up: '#7cb4f0', dn: '#6a9cc8', hor: '#c4eefa', mid: '#36aef2', fog: '#b4e6f8', day: 1, rays: 0, edge: '#ffc870' },
  autumn: { at: [12, 15], off: [2, 4], dir: [0.42, 0.66, -0.42], lit: '#ffeab0', up: '#b88878', dn: '#a86c5c', hor: '#ffe4a0', mid: '#f8c07c', fog: '#ffcf84', day: 0.7, dusk: 0.5, rays: 0.3, edge: '#ff9040' },
  winter: { at: [-14, 4], off: [2, 2], dir: [0.35, 0.72, 0.3], lit: '#a4e0e4', up: '#3f78b4', dn: '#38609c', hor: '#5cc0c0', mid: '#22708c', fog: '#3f94a4', rays: 0, edge: '#90d8ff' },
}).map(([k, v]) => [k, { ...base, ...v }]));
let now = LOOK.shengdan, nowId = 'shengdan';
export const look = () => now;
export function setLook(id) { nowId = LOOK[id] ? id : 'shengdan'; now = LOOK[nowId]; }

// ---------- 分层着色 ----------
const LIGHTING = /* glsl */`
  #if NUM_HEMI_LIGHTS > 1
    // 能整圈转的场景：挡在镜头和树之间的东西淡出，不会一头撞进屋里（场景里多放一盏半球光就是打开这个开关）
    #ifndef NOFADE
    { float nz = length(cameraPosition) - 6.6, nd = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))); if (smoothstep(nz - 0.9, nz, vViewPosition.z) < nd * 0.98 + 0.01) discard; }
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
  aCol += aLit * smoothstep(0.955, 0.98, dot(aN, normalize(normalize(vec3(-0.5, 0.75, 0.6)) + aV))) * aGloss * 0.75;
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
  aCol = min(aCol, vec3(1.0));   // 再亮的白也不进辉光，只有真正发光的灯才有光晕
  vec3 aEm = max(totalEmissiveRadiance, 0.0), aEs = pow(min(aEm, 1.0), vec3(0.4545));
  aCol = aCol + aEs * max(vec3(1.06) - aCol, 0.0);
  vec3 outgoingLight = pow(max(aCol, 0.0), vec3(2.2)) + aEm * 0.35;
`;
export function install() {
  const lib = THREE.ShaderLib.physical, std = THREE.ShaderLib.standard;
  const f = lib.fragmentShader, a = f.indexOf('#include <lights_physical_fragment>'), b = f.indexOf('#include <opaque_fragment>');
  if (a < 0 || b < 0) return console.warn('three 的着色器变了，动漫画法没有装上');
  // 局部变量名沿用原来的：别处给绒布、白纸加效果时还要找 lights_fragment_end 和 opaque_fragment 这两个位置
  const frag = ('varying vec3 vAP;\nfloat hA(vec3 p){ p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }\nfloat vnA(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hA(i), hA(i + vec3(1,0,0)), f.x), mix(hA(i + vec3(0,1,0)), hA(i + vec3(1,1,0)), f.x), f.y), mix(mix(hA(i + vec3(0,0,1)), hA(i + vec3(1,0,1)), f.x), mix(hA(i + vec3(0,1,1)), hA(i + vec3(1,1,1)), f.x), f.y), f.z); }\n'
    + f.slice(0, a) + LIGHTING + f.slice(b)).replace('#include <normal_fragment_maps>', '').replaceAll('AEDGE', 'vec3(1.0, 0.56, 0.54)');
  const vert = 'varying vec3 vAP;\n' + lib.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n  vAP = transformed;\n  #ifdef USE_INSTANCING\n    vAP += instanceMatrix[3].xyz;\n  #endif');
  for (const l of [lib, std]) { l.fragmentShader = frag; l.vertexShader = vert; }
}

// ---------- 天空 ----------
const loader = new THREE.ImageLoader(), cache = new Map();
// 直接双击打开网页时读不到图片，用三段渐变代替
const plain = () => { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), r = g.createLinearGradient(0, 0, 0, 256); r.addColorStop(0, now.up); r.addColorStop(0.45, now.mid); r.addColorStop(0.88, now.hor); r.addColorStop(1, now.fog); g.fillStyle = r; g.fillRect(0, 0, 4, 256); return c; };
// want(p) 用来把下载算进“正在布置场景”的进度里
export function skyTexture(want = (p) => p) {
  const id = nowId; if (cache.has(id)) return cache.get(id);
  const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; if (LOOK[id].ring) t.wrapS = THREE.RepeatWrapping; cache.set(id, t);
  if (ONLINE) want(() => loader.loadAsync(`./vendor/sky/${id}${LOOK[id].ring ? (COARSE ? '-s' : '') + '.webp' : '.jpg'}`)).then((im) => { t.image = im; t.needsUpdate = true; }, () => cache.delete(id)); else { t.image = plain(); t.needsUpdate = true; }
  return t;
}
// 最远处的一整圈雪山：真的地形算出来的一条全景（tools/sky/peaks.c），按真实角度贴在天空前面，不跟着天空缩放
let peaksT = null;
export function peaksTexture(want = (p) => p) {
  if (peaksT) return peaksT;
  const t = peaksT = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.wrapS = THREE.RepeatWrapping;
  if (ONLINE) want(() => loader.loadAsync('./vendor/sky/peaks.webp')).then((im) => { t.image = im; t.needsUpdate = true; }, () => { peaksT = null; });
  return t;
}
// 天空图取色：方向 → 图上的位置。竖屏看到的范围窄，把天空缩小一些，云和太阳都能进画面
export const SKY_GLSL = /* glsl */`
  uniform sampler2D uSky; uniform vec3 uMap; uniform vec3 cHor, cMid;
  // uMap = [缩小几倍, 正中对着哪个方位, 1 是画满一整圈的图]。整圈的图正面按倍数缩小，越往背后越慢慢补回来，转一圈正好接上
  vec2 skyUV(vec3 d){ float a = degrees(atan(d.x, -d.z)), e0 = degrees(asin(clamp(d.y, -1.0, 1.0))), e = (e0 * uMap.x + 8.0) / 64.0, u;
    if (uMap.z > 0.5) { float b = abs(a), k = 45.0 * uMap.x; e = (e0 * mix(uMap.x, (180.0 - k) / 135.0, smoothstep(30.0, 120.0, b)) + 8.0) / 64.0;   // 背后上下也跟着放慢，星星不会被拉扁
      b = b < 45.0 ? b * uMap.x : k + (180.0 - k) * (b - 45.0) / 135.0; u = (sign(a) * b + uMap.y) / 360.0 + 0.5; float p = fract(u), q = fract(u + 0.5) - 0.5; return vec2(fwidth(p) <= fwidth(q) + 1e-5 ? p : q, e); }
    u = (a * uMap.x + uMap.y) / 170.0 + 0.5; u = 1.0 - abs(1.0 - mod(u, 2.0));   // 转到图的边缘外面时照镜子接下去，云不会被拉成一条条横线
    return vec2(clamp(u, 0.002, 0.998), e); }
  vec3 skyAt(vec3 d, float bias){ vec2 q = skyUV(d); return texture2D(uSky, vec2(q.x, clamp(q.y, 0.002, 0.998)), bias).rgb; }`;
export const zoom = () => (innerWidth / innerHeight < 0.8 ? 1.7 : 1.12);
export const skyMap = () => new THREE.Vector3(zoom(), now.off[innerWidth / innerHeight < 0.8 ? 1 : 0], now.ring ? 1 : 0);
// 太阳在场景里的方向（给后期的光束用）
export function sunDir(v) { const z = zoom(), a = (now.at[0] - skyMap().y) / z * Math.PI / 180, e = now.at[1] / z * Math.PI / 180; return v.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); }

// ---------- 最后一道调色 ----------
export function gradePass() {
  return new ShaderPass({ uniforms: { tDiffuse: { value: null }, uS: { value: new THREE.Vector2(0.3, 0.5) }, uAsp: { value: 1 }, uK: { value: 0.2 } },
    vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `varying vec2 v; uniform sampler2D tDiffuse; uniform vec2 uS; uniform float uAsp, uK;
      float ih(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
      vec3 g(vec3 c){ return pow(clamp(c, 0.0, 12.0), vec3(0.4545)); }
      void main(){ vec3 c = g(texture2D(tDiffuse, v).rgb);
        if (uK > 0.01) { vec2 d = (uS - v) / 12.0 * 0.85, p = v + d * ih(gl_FragCoord.xy); vec3 r = vec3(0.0); float w = 1.0;
          for (int i = 0; i < 12; i++) { vec3 s = min(g(texture2D(tDiffuse, clamp(p, 0.002, 0.998)).rgb), vec3(1.2)); r += s * smoothstep(0.72, 1.05, dot(s, vec3(0.45, 0.4, 0.15))) * w; w *= 0.93; p += d; }
          float ds = length((v - uS) * vec2(uAsp, 1.0)); c += r / 12.0 * vec3(1.0, 0.72, 0.55) * uK * exp(-ds * 1.7) + vec3(1.0, 0.66, 0.42) * uK * 0.4 * exp(-ds * 2.6); }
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
