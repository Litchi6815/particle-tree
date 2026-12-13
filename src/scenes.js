// 场景：让树不再孤零零地漂在星空里。
// 星空（默认，什么都不加）/ 温暖小屋 / 雪夜小镇 / 雪林。
// 场景里的东西也用发光粒子拼成，和树是同一种画风；墙、地板、雪地这种大面用柔和的着色面打底。
import * as THREE from 'three';
import { BASE } from './tree.js';

const rand = Math.random;
const FLOOR = BASE - 0.15;

export const SCENES = {
  space: { name: '星空', desc: '树漂在星河里' },
  room: { name: '小屋', desc: '壁炉、窗外的雪、礼物', indoor: true },
  town: { name: '小镇', desc: '雪夜里亮着灯的小镇' },
  forest: { name: '雪林', desc: '一片发光的树林' },
};
export const SCENE_IDS = Object.keys(SCENES);

// ---------- 粒子 ----------
// aKind：0 静止（轻微呼吸）、1 闪烁的灯泡、2 火苗、3 炊烟、4 窗外的雪、5 大光晕、
// 6 地面（颜色跟季节走：冬天是雪，春天粉、秋天橙…）、7 只在冬天出现（雪人）、8 地面上闪光的点
const envVert = /* glsl */`
  attribute vec3 aColor;
  attribute float aSize, aSeed, aKind;
  uniform float uTime, uScale, uProg, uFade;
  uniform vec4 uSnowBox;            // 窗外的雪：x 最小、x 最大、y 顶、y 高度
  uniform vec3 uGround, uFallCol;
  uniform float uWinter;
  varying vec3 vColor;
  varying float vA, vKind;
  void main(){
    vec3 p = position;
    float a = 1.0, s = aSize;
    float t = uTime;
    vec3 col = aColor;
    if (aKind == 6.0 || aKind == 8.0) col *= uGround;
    if (aKind == 1.0 || aKind == 8.0) { a = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(t * (0.9 + aSeed * 1.6) + aSeed * 70.0), 2.0); }
    else if (aKind == 2.0) {
      float life = fract(t * (0.9 + aSeed * 0.8) + aSeed * 13.0);
      p.y += life * (0.5 + aSeed * 0.9);
      p.x += sin(t * 7.0 + aSeed * 40.0) * 0.06 * life;
      a = (1.0 - life) * (0.6 + 0.4 * sin(t * 13.0 + aSeed * 9.0));
      s *= 1.0 - life * 0.6;
    } else if (aKind == 3.0) {
      float life = fract(t * 0.07 + aSeed);
      p.y += life * 3.2;
      p.x += life * life * 1.2 + sin(t * 0.6 + aSeed * 20.0) * 0.15 * life;
      a = sin(3.14159 * life) * 0.5;
      s *= 1.0 + life * 2.5;
    } else if (aKind == 4.0) {
      float h = uSnowBox.w;
      p.y = uSnowBox.z - mod(position.y + t * (0.25 + aSeed * 0.35), h);
      p.x += sin(t * 0.8 + aSeed * 30.0) * 0.12;
      p.x = clamp(p.x, uSnowBox.x, uSnowBox.y);
      a = smoothstep(0.0, 0.25, uSnowBox.z - p.y) * smoothstep(0.0, 0.25, p.y - (uSnowBox.z - h));
      col *= uFallCol;
    } else if (aKind != 5.0) {
      a = 0.8 + 0.2 * sin(t * (0.3 + aSeed) + aSeed * 50.0);
    }
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = s * uScale / -mv.z;
    if (aKind == 7.0) a *= uWinter;
    vColor = col;
    vKind = aKind;
    vA = a * uFade * (1.0 - uProg * 0.55);
  }
`;
const envFrag = /* glsl */`
  varying vec3 vColor;
  varying float vA, vKind;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float g = vKind == 5.0 ? pow(smoothstep(0.5, 0.0, d), 2.2) : smoothstep(0.5, 0.0, d);
    float core = vKind == 5.0 ? 0.0 : smoothstep(0.16, 0.0, d);
    gl_FragColor = vec4(vColor * (g * 0.6 + core * 0.7) * vA, 1.0);
  }
`;

function envUniforms(u, extra = {}) {
  return Object.assign({
    uTime: u.uTime, uScale: u.uScale, uProg: u.uProg, uFade: { value: 1 }, uSnowBox: { value: new THREE.Vector4() },
    uGround: u.uGround, uWinter: u.uWinter, uFallCol: u.uFallCol,
  }, extra);
}

class PB {
  constructor() { this.p = []; this.c = []; this.s = []; this.e = []; this.k = []; }
  add(x, y, z, col, size, kind = 0) {
    this.p.push(x, y, z); this.c.push(col.r, col.g, col.b); this.s.push(size); this.e.push(rand()); this.k.push(kind);
  }
  build(uniforms) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('aColor', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aSize', new THREE.Float32BufferAttribute(this.s, 1));
    g.setAttribute('aSeed', new THREE.Float32BufferAttribute(this.e, 1));
    g.setAttribute('aKind', new THREE.Float32BufferAttribute(this.k, 1));
    const pts = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms, vertexShader: envVert, fragmentShader: envFrag,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    pts.frustumCulled = false;
    return pts;
  }
}
const C = (h) => new THREE.Color(h);
const dim = (h, k) => C(h).multiplyScalar(k);

// 在画布上画一个平面图案（房子正面、壁炉、驯鹿……），再按像素亮度撒粒子。
// place(u, v) 把画布坐标（0~1，v 向上）换成三维坐标。
function fromCanvas(pb, w, h, draw, place, { density = 1, size = 0.07, kind = 0, bright = 1 } = {}) {
  const PX = 24, W = Math.ceil(w * PX), Hh = Math.ceil(h * PX);
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = Hh;
  const g = cv.getContext('2d');
  g.scale(PX, PX);
  draw(g, w, h);
  const d = g.getImageData(0, 0, W, Hh).data, col = new THREE.Color();
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4, al = d[i + 3] / 255;
    if (al < 0.05) continue;
    const r = d[i] / 255, gg = d[i + 1] / 255, b = d[i + 2] / 255, lum = Math.max(r, gg, b);
    if (rand() > density * al * (0.25 + 0.75 * lum)) continue;
    col.setRGB(r * bright, gg * bright, b * bright);
    const [X, Y, Z] = place((x + rand()) / W, 1 - (y + rand()) / Hh);
    pb.add(X, Y, Z, col, size * (0.7 + rand() * 0.6), kind);
  }
}

// 面向场景中心的竖直平面：中心 (cx, cz)、宽 w、底 y0、高 h
function facing(cx, cz, w, y0, h) {
  const ang = Math.atan2(cx, cz), rx = Math.cos(ang), rz = -Math.sin(ang);
  return (u, v) => [cx + (u - 0.5) * w * rx, y0 + v * h, cz + (u - 0.5) * w * rz];
}

// ---------- 可以复用的小东西 ----------
function giftBoxes(pb, list) {
  for (const [x, z, w, h, d, body, ribbon] of list) {
    const bc = C(body), rc = C(ribbon), y0 = FLOOR;
    const n = Math.round((w * h + w * d + h * d) * 420);
    for (let i = 0; i < n; i++) {
      // 盒子表面
      const f = rand() * (w * h * 2 + w * d + h * d * 2), u = rand(), v = rand();
      let p;
      if (f < w * h * 2) p = [(u - 0.5) * w, v * h, (f < w * h ? 0.5 : -0.5) * d];
      else if (f < w * h * 2 + w * d) p = [(u - 0.5) * w, h, (v - 0.5) * d];
      else p = [(f < w * h * 2 + w * d + h * d ? 0.5 : -0.5) * w, v * h, (u - 0.5) * d];
      const onRibbon = Math.abs(p[0]) < w * 0.07 || Math.abs(p[2]) < d * 0.07;
      const edge = [Math.abs(p[0]) > w * 0.46, p[1] > h * 0.94 || p[1] < h * 0.04, Math.abs(p[2]) > d * 0.46].filter(Boolean).length >= 2;
      const c = onRibbon ? rc : bc.clone().multiplyScalar(edge ? 1.0 : 0.5);
      pb.add(x + p[0], y0 + p[1], z + p[2], c, onRibbon ? 0.06 : 0.05, onRibbon ? 0 : 0);
    }
    // 蝴蝶结
    for (let i = 0; i < 70; i++) {
      const a = rand() * Math.PI * 2, side = rand() < 0.5 ? -1 : 1, r = Math.sqrt(rand()) * 0.18;
      pb.add(x + side * (0.12 + Math.cos(a) * r * 0.6), y0 + h + 0.12 + Math.sin(a) * r * 0.5, z, rc, 0.06);
    }
  }
}

function snowman(pb0, x, z, s = 1, scarf = '#ff4a4a') {
  const pb = { add: (a, b, c, col, size) => pb0.add(a, b, c, col, size * 1.3, 7) };   // 雪人只在冬天出现
  const white = C('#dfeaff'), y0 = FLOOR;
  const balls = [[0.75, 0.7], [0.55, 1.85], [0.4, 2.7]];
  for (const [r, cy] of balls) {
    const n = Math.round(r * r * 2600 * s * s);
    for (let i = 0; i < n; i++) {
      const u = rand() * 2 - 1, a = rand() * Math.PI * 2, k = Math.sqrt(1 - u * u), rr = r * s * (0.92 + rand() * 0.08);
      const lit = 0.45 + 0.75 * Math.max(0, k * Math.cos(a - 0.6) * 0.7 + u * 0.5);
      pb.add(x + Math.cos(a) * k * rr, y0 + cy * s + u * rr, z + Math.sin(a) * k * rr, white.clone().multiplyScalar(lit), 0.05 * s);
    }
  }
  // 眼睛、纽扣（暗色，用很少的粒子画个轮廓亮点）、胡萝卜鼻子、围巾、帽子
  const face = (dx, dy, dz) => [x + dx * s, y0 + dy * s, z + dz * s];
  const nose = C('#ff8a2a');
  for (let i = 0; i < 60; i++) { const t = rand(); pb.add(...face((rand() - 0.5) * 0.06 * (1 - t), 2.68 + (rand() - 0.5) * 0.06 * (1 - t), 0.4 + t * 0.4), nose, 0.05 * s); }
  const coal = C('#3a4660');
  for (const [dx, dy] of [[-0.14, 2.8], [0.14, 2.8]]) for (let i = 0; i < 18; i++) pb.add(...face(dx + (rand() - 0.5) * 0.06, dy + (rand() - 0.5) * 0.06, 0.37), coal, 0.06 * s);
  const sc = C(scarf);
  for (let i = 0; i < 700; i++) {
    const a = rand() * Math.PI * 2, y = 2.3 + (rand() - 0.5) * 0.16;
    pb.add(...face(Math.cos(a) * 0.46, y, Math.sin(a) * 0.46), sc.clone().multiplyScalar(0.5 + rand() * 0.4), 0.05 * s);
  }
  for (let i = 0; i < 160; i++) pb.add(...face(0.3 + (rand() - 0.5) * 0.12, 2.3 - rand() * 0.6, 0.38), sc.clone().multiplyScalar(0.6), 0.05 * s);
  const hat = C('#2a3550');
  for (let i = 0; i < 700; i++) {
    const a = rand() * Math.PI * 2, top = rand() < 0.3;
    const r = top ? Math.sqrt(rand()) * 0.48 : 0.3, y = top ? 3.04 : 3.04 + rand() * 0.5;
    pb.add(...face(Math.cos(a) * r, y, Math.sin(a) * r), hat.clone().multiplyScalar(top && r > 0.32 ? 1.4 : 1), 0.05 * s);
  }
}

// 一棵小树（锥形粒子 + 几颗灯）
function smallTree(pb, x, z, h, leaf, light, lights = 0.04, k = 1) {
  const n = Math.round(h * h * 140 * k), r = h * 0.36, y0 = FLOOR;
  const lc = C(leaf), hc = C(light);
  for (let i = 0; i < n; i++) {
    const t = Math.pow(rand(), 0.75), a = rand() * Math.PI * 2;
    const tier = (t * 5) % 1, rr = r * (1 - t) * (0.6 + 0.4 * (1 - tier)) * Math.sqrt(0.4 + 0.6 * rand());
    const isL = rand() < lights;
    pb.add(x + Math.cos(a) * rr, y0 + h * 0.08 + t * h * 0.92, z + Math.sin(a) * rr,
      isL ? hc : lc.clone().multiplyScalar(0.35 + rand() * 0.5 + (rand() < 0.1 ? 0.5 : 0)), isL ? 0.13 : 0.06, isL ? 1 : 0);
  }
  // 树干和顶上一颗小星
  for (let i = 0; i < 20; i++) pb.add(x + (rand() - 0.5) * 0.12, y0 + rand() * h * 0.1, z + (rand() - 0.5) * 0.12, dim('#8a5a3a', 0.6), 0.06);
  pb.add(x, y0 + h + 0.05, z, hc, 0.3, 1);
}

// 雪地：一圈闪着微光的雪粒，越远越稀
function snowField(pb, n, rMax) {
  const c = C('#ffffff');
  for (let i = 0; i < n; i++) {
    const a = rand() * Math.PI * 2, r = 2 + Math.pow(rand(), 0.7) * rMax;
    const sparkle = rand() < 0.04;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const y = FLOOR + 0.03 + Math.sin(x * 0.18) * Math.cos(z * 0.21) * 0.25 * Math.min(1, r / 10);
    pb.add(x, y, z, c.clone().multiplyScalar(sparkle ? 0.9 : 0.12 + rand() * 0.18), sparkle ? 0.09 : 0.07, sparkle ? 8 : 6);
  }
}

// ---------- 着色面：墙、地板、雪地、窗外夜色 ----------
function shadedPlane(w, h, frag, extra = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({
    uniforms: extra, transparent: true, depthWrite: false,
    vertexShader: 'varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: frag,
  }));
  m.frustumCulled = false;
  m.renderOrder = -8;
  return m;
}
const NOISE = /* glsl */`
  float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(hh(i), hh(i+vec2(1,0)), f.x), mix(hh(i+vec2(0,1)), hh(i+vec2(1,1)), f.x), f.y); }
`;

// ---------- 温暖小屋 ----------
function buildRoom(u, small, portrait) {
  const g = new THREE.Group(), pb = new PB(), K = small ? 0.6 : 1;
  // 竖屏手机看到的墙窄，壁炉和窗户往中间收，窗户也小一点、高一点
  const WALL_Z = -8, FIRE_X = portrait ? -4.3 : -7.2, WIN_X = portrait ? 4.5 : 7.2, WIN_Y = portrait ? 3.8 : 2.6, WIN_W = portrait ? 3.0 : 4.4, WIN_H = portrait ? 4.2 : 5.4;
  const uniforms = { uTime: u.uTime, uProg: u.uProg, uFire: { value: 1 } };

  // 后墙：暗暖色墙纸，壁炉和树照亮的地方暖一些，窗户处挖空
  const wall = shadedPlane(60, 20, /* glsl */`
    ${NOISE}
    uniform float uTime, uProg;
    varying vec2 vUv; varying vec3 vW;
    void main(){
      vec2 p = vW.xy;  // x: -30..30, y: -10..10（墙中心在世界 y=2.5）
      float y = p.y + 2.5;      // 世界坐标的高度
      vec2 wn = vec2(p.x - ${WIN_X.toFixed(2)}, y - ${WIN_Y.toFixed(2)});
      if (abs(wn.x) < ${(WIN_W / 2).toFixed(2)} && abs(wn.y) < ${(WIN_H / 2).toFixed(2)}) discard;
      float stripe = 0.5 + 0.5 * sin(p.x * 6.0);
      float flick = 0.85 + 0.15 * nn(vec2(uTime * 3.0, 1.0));
      float fire = exp(-pow(length(vec2(p.x - (${FIRE_X.toFixed(2)}), (y + 2.75) * 1.3)) / 6.0, 2.0)) * flick;
      float tree = exp(-pow(length(vec2(p.x, (y - 0.0) * 0.8)) / 7.5, 2.0));
      float win = exp(-pow(length(wn) / 4.0, 2.0));
      vec3 base = vec3(0.011, 0.0055, 0.0045) * (0.85 + 0.15 * stripe);
      vec3 col = base + vec3(0.07, 0.026, 0.007) * fire + vec3(0.016, 0.013, 0.012) * tree + vec3(0.003, 0.006, 0.016) * win;
      col *= smoothstep(-4.0, -3.0, y) * 0.3 + 0.7;
      col *= 1.0 - smoothstep(6.0, 12.0, y) * 0.55;
      col *= 1.0 - smoothstep(10.0, 24.0, abs(p.x)) * 0.6;
      // 护墙板
      float wains = step(y, -1.0);
      col = mix(col, col * vec3(1.25, 1.1, 0.95) * (0.85 + 0.15 * step(0.08, fract(p.x / 2.2))), wains);
      col *= 1.0 - uProg * 0.45;
      gl_FragColor = vec4(col, 1.0);
    }`, uniforms);
  wall.position.set(0, 2.5, WALL_Z);
  g.add(wall);

  // 窗外：深蓝夜空、远处雪山、一轮小月亮
  const night = shadedPlane(WIN_W, WIN_H, /* glsl */`
    ${NOISE}
    uniform float uProg;
    varying vec2 vUv;
    void main(){
      vec3 col = mix(vec3(0.02, 0.05, 0.12), vec3(0.008, 0.015, 0.05), vUv.y);
      float hill = 0.22 + 0.06 * sin(vUv.x * 7.0 + 1.0) + 0.04 * nn(vec2(vUv.x * 9.0, 0.5));
      col = mix(col, vec3(0.035, 0.05, 0.085), smoothstep(hill + 0.004, hill - 0.004, vUv.y));
      vec2 m = vUv - vec2(0.72, 0.78); m.x *= ${(WIN_W / WIN_H).toFixed(3)};
      col += vec3(1.0, 0.95, 0.8) * (smoothstep(0.065, 0.06, length(m)) * 0.55 + exp(-length(m) * 9.0) * 0.12);
      // 玻璃角落的霜
      float fr = smoothstep(0.28, 0.0, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)) + nn(vUv * 30.0) * 0.08);
      col += vec3(0.06, 0.08, 0.11) * fr;
      gl_FragColor = vec4(col * (1.0 - uProg * 0.4), 1.0);
    }`, uniforms);
  night.position.set(WIN_X, WIN_Y, WALL_Z - 0.05);
  night.renderOrder = -9;
  g.add(night);

  // 地板：木地板，树下和壁炉前有光
  const floor = shadedPlane(60, 30, /* glsl */`
    ${NOISE}
    uniform float uTime, uProg;
    varying vec3 vW;
    void main(){
      vec2 p = vec2(vW.x, -vW.y + 6.0);   // 地板在 z=-9..21
      float plank = floor(p.y / 0.9);
      float grain = nn(vec2(p.x * 0.6 + plank * 17.0, p.y * 8.0));
      float seam = smoothstep(0.0, 0.05, fract(p.y / 0.9)) * smoothstep(0.0, 0.05, fract((p.x + plank * 1.7) / 4.5));
      vec3 wood = vec3(0.018, 0.008, 0.0035) * (0.75 + 0.35 * grain) * (0.55 + 0.45 * seam);
      float flick = 0.85 + 0.15 * nn(vec2(uTime * 3.0, 7.0));
      float fire = exp(-pow(length(vec2(p.x - (${FIRE_X.toFixed(2)}), (p.y + 7.0) * 1.2)) / 4.0, 2.0)) * flick;
      float tree = exp(-pow(length(p) / 5.5, 2.0));
      vec3 col = wood * (0.7 + 2.6 * fire + 1.8 * tree) + vec3(0.05, 0.016, 0.003) * fire * 0.5;
      col *= 1.0 - smoothstep(8.0, 22.0, length(p)) * 0.7;
      col *= 1.0 - uProg * 0.45;
      gl_FragColor = vec4(col, 1.0);
    }`, uniforms);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, FLOOR - 0.01, 6);
  g.add(floor);

  // 地毯：树下一块圆形花边地毯（粒子）
  for (let i = 0; i < 2600 * K; i++) {
    const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * 4.6;
    const ring = Math.abs(r - 4.2) < 0.18 || Math.abs(r - 3.4) < 0.08;
    const c = ring ? dim('#e8b46a', 0.55) : dim('#8a1f2a', 0.28 + 0.1 * Math.sin(a * 12));
    pb.add(Math.cos(a) * r, FLOOR + 0.01, Math.sin(a) * r * 0.85, c, 0.07);
  }

  // 窗框（暖木色，被屋里的光照亮）和窗外的雪
  const frameC = C('#e0a060'), wl = WIN_X - WIN_W / 2, wr = WIN_X + WIN_W / 2, wb = WIN_Y - WIN_H / 2, wt = wb + WIN_H;
  const line = (x1, y1, x2, y2, n, c, s = 0.07, z = WALL_Z + 0.02) => {
    for (let i = 0; i < n; i++) { const t = rand(); pb.add(x1 + (x2 - x1) * t + (rand() - 0.5) * 0.08, y1 + (y2 - y1) * t + (rand() - 0.5) * 0.08, z, c.clone().multiplyScalar(0.35 + rand() * 0.35), s); }
  };
  line(wl, wb, wr, wb, 300, frameC); line(wl, wt, wr, wt, 300, frameC);
  line(wl, wb, wl, wt, 360, frameC); line(wr, wb, wr, wt, 360, frameC);
  line(WIN_X, wb, WIN_X, wt, 300, frameC); line(wl, wb + WIN_H * 0.62, wr, wb + WIN_H * 0.62, 260, frameC);
  line(wl - 0.4, wb - 0.15, wr + 0.4, wb - 0.15, 400, C('#f0c080'), 0.08, WALL_Z + 0.3);    // 窗台
  for (let i = 0; i < 260 * K; i++) {
    pb.add(wl + 0.1 + rand() * (WIN_W - 0.2), rand() * WIN_H, WALL_Z - 0.03, dim('#eaf4ff', 0.6 + rand() * 0.4), 0.05 + rand() * 0.05, 4);
  }
  uniforms.uSnowBox = { value: new THREE.Vector4(wl + 0.05, wr - 0.05, wt, WIN_H) };
  // 窗台上的小蜡烛
  for (const dx of portrait ? [-0.8, 0.8] : [-1.2, 0, 1.2]) {
    for (let i = 0; i < 80; i++) pb.add(WIN_X + dx + (rand() - 0.5) * 0.22, wb - 0.1 + rand() * 0.45, WALL_Z + 0.35 + (rand() - 0.5) * 0.15, dim('#fff0d8', 0.4), 0.05);
    for (let i = 0; i < 40; i++) pb.add(WIN_X + dx, wb + 0.45, WALL_Z + 0.35, C('#ffc060'), 0.07, 2);
    pb.add(WIN_X + dx, wb + 0.55, WALL_Z + 0.36, dim('#ff9a3c', 0.5), 1.6, 5);
  }

  // 壁炉：石砌外框 + 炉膛里的火
  const FW = portrait ? 4.0 : 5.2, FH = 4.4;
  fromCanvas(pb, FW, FH, (c, w, h) => {
    c.fillStyle = '#6a4a3c'; c.fillRect(0, 0.5, w, h - 0.5);
    c.fillStyle = '#b07a58'; c.fillRect(-0.1, 0.25, w + 0.2, 0.4);           // 台面
    c.strokeStyle = '#3a2620'; c.lineWidth = 0.05;
    for (let y = 0.9; y < h; y += 0.42) for (let x = ((y * 2.4) % 1) * 0.8; x < w; x += 0.8) c.strokeRect(x, y, 0.8, 0.42);
    c.fillStyle = '#000'; c.globalCompositeOperation = 'destination-out';
    c.beginPath(); c.moveTo(1.1, h); c.lineTo(1.1, 2.2); c.arc(w / 2, 2.2, w / 2 - 1.1, Math.PI, 0); c.lineTo(w - 1.1, h); c.fill();
    c.globalCompositeOperation = 'source-over';
    c.fillStyle = '#ff7a2a'; c.globalAlpha = 0.25;
    c.beginPath(); c.moveTo(1.1, h); c.lineTo(1.1, 2.2); c.arc(w / 2, 2.2, w / 2 - 1.1, Math.PI, 0); c.lineTo(w - 1.1, h); c.stroke();
  }, (uu, vv) => [FIRE_X + (uu - 0.5) * FW, FLOOR + vv * FH, WALL_Z + 0.6], { density: 0.8 * K, size: 0.08, bright: 1.6 });
  // 火
  for (let i = 0; i < 1400 * K; i++) {
    const x = (rand() - 0.5) * 2.0 * Math.pow(rand(), 0.5);
    const c = rand() < 0.35 ? C('#ffd27a') : rand() < 0.6 ? C('#ff8a2a') : C('#ff4a1a');
    pb.add(FIRE_X + x, FLOOR + 0.3 + rand() * 0.25, WALL_Z + 0.7 + (rand() - 0.5) * 0.5, c, 0.12 + rand() * 0.12, 2);
  }
  for (let i = 0; i < 160; i++) pb.add(FIRE_X + (rand() - 0.5) * 2.4, FLOOR + 0.12 + rand() * 0.2, WALL_Z + 0.7 + (rand() - 0.5) * 0.5, C('#ff5a1a').multiplyScalar(0.7), 0.1, 1);  // 炭火
  pb.add(FIRE_X, FLOOR + 1.0, WALL_Z + 0.9, dim('#ff7a2a', 0.5), 7, 5);
  // 壁炉上挂三只袜子、摆一排小灯
  for (const [k0, col] of [[-1.6, '#d9303a'], [0, '#e8e8f0'], [1.6, '#2f9a5a']]) {
    const k = k0 * FW / 5.2;
    fromCanvas(pb, 0.7, 1.1, (c) => {
      c.fillStyle = col; c.beginPath(); c.moveTo(0.15, 0.25); c.lineTo(0.5, 0.25); c.lineTo(0.5, 0.75);
      c.quadraticCurveTo(0.55, 1.05, 0.25, 1.05); c.lineTo(0.05, 1.05); c.quadraticCurveTo(0.0, 0.85, 0.15, 0.78); c.fill();
      c.fillStyle = '#ffffff'; c.fillRect(0.1, 0.05, 0.45, 0.22);
    }, (uu, vv) => [FIRE_X + k + (uu - 0.5) * 0.7, FLOOR + FH - 0.6 - (1 - vv) * 1.1 - 0.0, WALL_Z + 0.95], { density: 0.9, size: 0.06, bright: 0.6 });
  }
  for (let i = 0; i < 14; i++) {
    const x = FIRE_X - FW / 2 + 0.2 + i * (FW - 0.4) / 13, y = FLOOR + FH - 0.38 + Math.sin(i / 13 * Math.PI) * -0.25;
    pb.add(x, y, WALL_Z + 0.95, C(['#ffcf6b', '#ff6a5a', '#9fe0a0', '#9fd0ff'][i % 4]), 0.16, 1);
  }

  // 墙顶的灯串：三段垂下来的弧线
  const bulbs = ['#ffd27a', '#ff7a6a', '#a0e8a8', '#9fc8ff', '#ffb0e0'];
  for (let s = 0; s < 4; s++) {
    const x1 = -16 + s * 8, x2 = x1 + 8, top = FLOOR + 10.2;
    for (let i = 0; i <= 260; i++) {
      const t = i / 260, x = x1 + (x2 - x1) * t, y = top - Math.sin(t * Math.PI) * 1.3;
      pb.add(x, y, WALL_Z + 0.05, dim('#ffe0a0', 0.18), 0.04);
      if (i % 26 === 13) {
        const c = C(bulbs[(i / 26 + s) % bulbs.length | 0]);
        pb.add(x, y - 0.15, WALL_Z + 0.08, c, 0.28, 1);
        pb.add(x, y - 0.15, WALL_Z + 0.08, c.clone().multiplyScalar(0.25), 1.6, 5);
      }
    }
  }

  // 墙上一幅挂画（框是金色的，里面是柔和的色块）
  fromCanvas(pb, 2.6, 2.0, (c, w, h) => {
    c.strokeStyle = '#d9a85a'; c.lineWidth = 0.14; c.strokeRect(0.07, 0.07, w - 0.14, h - 0.14);
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#22345a'); gr.addColorStop(1, '#5a3a2a');
    c.fillStyle = gr; c.fillRect(0.2, 0.2, w - 0.4, h - 0.4);
    c.fillStyle = '#e8d0a0'; c.beginPath(); c.arc(w * 0.68, h * 0.38, 0.2, 0, 7); c.fill();
  }, (uu, vv) => [FIRE_X + (uu - 0.5) * 2.6, FLOOR + FH + 0.9 + vv * 2.0, WALL_Z + 0.03], { density: 0.9, size: 0.07, bright: 1.1 });

  // 树下的礼物
  giftBoxes(pb, [
    [-3.0, 2.2, 1.1, 0.9, 1.0, '#d9303a', '#ffd27a'],
    [-1.6, 3.3, 0.8, 0.6, 0.8, '#2f9a5a', '#ffffff'],
    [2.1, 2.9, 1.2, 0.75, 0.9, '#f0e6d0', '#d9303a'],
    [3.4, 1.4, 0.9, 1.1, 0.9, '#3a5aa0', '#ffd27a'],
    [0.6, 3.8, 0.7, 0.5, 0.7, '#ffcf6b', '#d9303a'],
  ]);

  // 屋里漂着的一点暖色灰尘
  for (let i = 0; i < 300 * K; i++) pb.add((rand() - 0.5) * 26, FLOOR + rand() * 10, -7 + rand() * 12, dim('#ffd9a0', 0.4), 0.04, 1);

  const pts = pb.build(envUniforms(u, uniforms));
  g.add(pts);
  g.userData = { uniforms: pts.material.uniforms, rotK: 0.35, rotMax: 0.35 };
  return g;
}

// ---------- 户外：雪地底面 ----------
function snowGround(u) {
  const m = shadedPlane(200, 200, /* glsl */`
    ${NOISE}
    uniform float uProg; uniform vec3 uTint;
    varying vec3 vW;
    void main(){
      float r = length(vW.xy);
      float drift = nn(vW.xy * 0.15) * 0.5 + nn(vW.xy * 0.6) * 0.25;
      vec3 col = uTint * (0.008 + 0.008 * drift) * (1.0 + 2.5 * exp(-r * r / 30.0));
      float a = 1.0 - smoothstep(20.0, 60.0, r);
      gl_FragColor = vec4(col * (1.0 - uProg * 0.4), a);
    }`, { uProg: u.uProg, uTint: u.uGround });
  m.rotation.x = -Math.PI / 2;
  m.position.y = FLOOR - 0.02;
  return m;
}

// 小房子正面：墙、雪顶、亮着的窗、门、门上的花环
function house(pb, cx, cz, w, h, wallCol, seed) {
  const rh = h * 0.55, H = h + rh + 0.4;
  fromCanvas(pb, w + 0.4, H, (c) => {
    const x0 = 0.2;
    c.fillStyle = wallCol; c.fillRect(x0, rh + 0.4, w, h);
    c.fillStyle = '#5a3a3a'; c.beginPath(); c.moveTo(x0 - 0.2, rh + 0.45); c.lineTo(x0 + w / 2, 0.4); c.lineTo(x0 + w + 0.2, rh + 0.45); c.fill();
    c.strokeStyle = '#eef4ff'; c.lineWidth = 0.22; c.beginPath(); c.moveTo(x0 - 0.2, rh + 0.45); c.lineTo(x0 + w / 2, 0.4); c.lineTo(x0 + w + 0.2, rh + 0.45); c.stroke();
    if (seed > 0.4) { c.fillStyle = '#4a3434'; c.fillRect(x0 + w * 0.7, 0.2, 0.35, rh * 0.6); c.fillStyle = '#eef4ff'; c.fillRect(x0 + w * 0.7 - 0.05, 0.15, 0.45, 0.12); }
    // 窗
    const rows = h > 2.6 ? 2 : 1, cols = w > 2.6 ? 2 : 1;
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      if ((seed * 7 + r * 3 + k) % 1 < 0.2) continue;
      const wx = x0 + w * (cols === 1 ? 0.5 : 0.27 + k * 0.46) - 0.35, wy = rh + 0.4 + 0.35 + r * 1.2;
      c.fillStyle = (seed * 13 + r + k) % 1 < 0.5 ? '#ffcf6b' : '#ffb04a'; c.fillRect(wx, wy, 0.7, 0.75);
      c.strokeStyle = '#3a2a24'; c.lineWidth = 0.06; c.strokeRect(wx, wy, 0.7, 0.75);
      c.beginPath(); c.moveTo(wx + 0.35, wy); c.lineTo(wx + 0.35, wy + 0.75); c.moveTo(wx, wy + 0.37); c.lineTo(wx + 0.7, wy + 0.37); c.stroke();
    }
    c.fillStyle = '#3a2420'; c.fillRect(x0 + w * 0.5 - 0.3 + (cols === 1 ? w * 0.28 : 0), rh + 0.4 + h - 1.1, 0.6, 1.1);
    c.strokeStyle = '#3fa060'; c.lineWidth = 0.08; c.beginPath(); c.arc(x0 + w * 0.5 + (cols === 1 ? w * 0.28 : 0), rh + 0.4 + h - 0.8, 0.14, 0, 7); c.stroke();
    // 屋檐下的灯串
    for (let i = 0; i < 9; i++) { c.fillStyle = ['#ff6a5a', '#ffd27a', '#9fe0a0', '#9fc8ff'][i % 4]; c.beginPath(); c.arc(x0 + i * w / 8, rh + 0.6 + Math.sin(i / 8 * Math.PI) * 0.12, 0.07, 0, 7); c.fill(); }
  }, facing(cx, cz, w + 0.4, FLOOR, H), { density: 1, size: 0.15, bright: 1.3 });
  // 窗户的光晕和炊烟
  const [X, , Z] = facing(cx, cz, w, FLOOR, h)(0.5, 0);
  pb.add(X, FLOOR + h * 0.55, Z, dim('#ffb04a', 0.3), w * 1.8, 5);
  if (seed > 0.4) {
    const top = facing(cx, cz, w + 0.4, FLOOR, H)(0.2 / (w + 0.4) + 0.7 + 0.17 / (w + 0.4), 1);
    for (let i = 0; i < 40; i++) pb.add(top[0], FLOOR + H - 0.1, top[2], dim('#c8d4e8', 0.35), 0.35, 3);
  }
}

function lampPost(pb, x, z) {
  for (let i = 0; i < 120; i++) pb.add(x + (rand() - 0.5) * 0.06, FLOOR + rand() * 3.2, z, dim('#8a90a0', 0.35), 0.05);
  for (let i = 0; i < 60; i++) pb.add(x + (rand() - 0.5) * 0.3, FLOOR + 3.3 + (rand() - 0.5) * 0.35, z + (rand() - 0.5) * 0.3, C('#ffd9a0'), 0.08, 1);
  pb.add(x, FLOOR + 3.3, z, dim('#ffb860', 0.45), 3.2, 5);
  for (let i = 0; i < 300; i++) { const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * 1.8; pb.add(x + Math.cos(a) * r, FLOOR + 0.02, z + Math.sin(a) * r, dim('#ffcf8a', 0.15 * (1 - r / 1.8)), 0.1); }
}

// ---------- 雪夜小镇 ----------
function buildTown(u, small) {
  const g = new THREE.Group(), pb = new PB(), K = small ? 0.55 : 1;
  g.add(snowGround(u));
  snowField(pb, 9000 * K, 30);
  const walls = ['#7a5a4a', '#5a6a8a', '#8a6a5a', '#6a5a7a', '#5a7a6a', '#8a7a6a'];
  // 房子围成一圈，正面朝着树；镜头正前方留出空地
  const N = 13;
  for (let i = 0; i < N; i++) {
    const a = Math.PI + (i / N) * Math.PI * 2 + (rand() - 0.5) * 0.15;
    const r = 13 + rand() * 6, cx = Math.sin(a) * r, cz = -Math.cos(a) * r;
    if (cz > 1) continue;                                         // 镜头这一侧不放，免得挡住镜头
    house(pb, cx, cz, 2.4 + rand() * 1.6, 2.2 + rand() * 1.4, walls[i % walls.length], rand());
  }
  for (let i = 0; i < 26 * K; i++) {
    const a = rand() * Math.PI * 2, r = 7 + rand() * 18, x = Math.sin(a) * r, z = -Math.cos(a) * r;
    if (z > 2 || (z > -2 && r < 14)) continue;
    smallTree(pb, x, z, 1.6 + rand() * 2.2, '#5fbf8a', ['#ffd27a', '#ff6a5a', '#9fd0ff'][i % 3], 0.05, K);
  }
  lampPost(pb, -5.5, 2.5); lampPost(pb, 5.8, -3.5); lampPost(pb, -6, -7);
  snowman(pb, 4.4, 2.6, 0.95);
  giftBoxes(pb, [[-2.2, 1.8, 0.9, 0.7, 0.9, '#d9303a', '#ffd27a'], [1.6, 2.4, 0.8, 0.6, 0.8, '#3a5aa0', '#ffffff']]);
  // 小路上的脚印
  for (let i = 0; i < 18; i++) {
    const t = i / 18, x = -1.2 - t * 10 + Math.sin(t * 5) * 0.8, z = 3 - t * 8, side = i % 2 ? 0.18 : -0.18;
    for (let j = 0; j < 14; j++) pb.add(x + side + (rand() - 0.5) * 0.14, FLOOR + 0.04, z + (rand() - 0.5) * 0.25, dim('#ffffff', 0.3), 0.05, 6);
  }
  const pts = pb.build(envUniforms(u));
  g.add(pts);
  g.userData = { uniforms: pts.material.uniforms, rotK: 0.6, rotMax: 0.7 };
  return g;
}

// ---------- 雪林 ----------
function buildForest(u, small) {
  const g = new THREE.Group(), pb = new PB(), K = small ? 0.5 : 1;
  g.add(snowGround(u));
  snowField(pb, 8000 * K, 30);
  const palettes = [['#4fbf9a', '#ffd27a'], ['#6fa8e6', '#eaf7ff'], ['#c98ae6', '#ffe0f0'], ['#e6b05a', '#fff0c8'], ['#5fcf7a', '#ff8a7a']];
  for (let i = 0; i < 70 * K; i++) {
    const a = rand() * Math.PI * 2, r = 6.5 + Math.pow(rand(), 0.8) * 24;
    const x = Math.sin(a) * r, z = -Math.cos(a) * r;
    if (z > 2 || (z > -2 && r < 14) || (Math.abs(x) < 4.5 && r < 16)) continue;   // 镜头这一侧和树正后方近处空出来
    const [leaf, light] = palettes[i % palettes.length];
    const h = (2 + rand() * 3.5) * (0.7 + r / 30);
    smallTree(pb, x, z, h, leaf, light, 0.06, K * (r < 14 ? 1 : 0.6));
  }
  // 林子里飘着的小光点
  for (let i = 0; i < 500 * K; i++) {
    const a = rand() * Math.PI * 2, r = 4 + rand() * 20;
    pb.add(Math.sin(a) * r, FLOOR + 0.3 + rand() * 5, -Math.cos(a) * r, C(['#ffe9a8', '#c8f0ff', '#ffd0f0'][i % 3]).multiplyScalar(0.8), 0.1, 1);
  }
  snowman(pb, -4.6, 2.2, 0.85, '#3a8ae6');
  // 一只小鹿（剪影）
  fromCanvas(pb, 2.4, 2.4, (c) => {
    c.fillStyle = '#e8d8c0';
    c.beginPath(); c.ellipse(1.15, 1.45, 0.62, 0.3, 0, 0, 7); c.fill();                       // 身体
    c.beginPath(); c.moveTo(1.6, 1.3); c.lineTo(1.85, 0.75); c.lineTo(2.0, 0.8); c.lineTo(1.8, 1.4); c.fill();  // 脖子
    c.beginPath(); c.ellipse(2.0, 0.72, 0.2, 0.13, -0.3, 0, 7); c.fill();                     // 头
    c.lineWidth = 0.08; c.strokeStyle = '#e8d8c0';
    for (const x of [0.7, 0.85, 1.4, 1.55]) { c.beginPath(); c.moveTo(x, 1.6); c.lineTo(x + (x > 1 ? 0.05 : -0.05), 2.35); c.stroke(); }
    c.lineWidth = 0.05; c.strokeStyle = '#f0e0b0';
    c.beginPath(); c.moveTo(1.95, 0.6); c.lineTo(1.85, 0.25); c.lineTo(1.7, 0.15); c.moveTo(1.85, 0.25); c.lineTo(2.0, 0.1);
    c.moveTo(2.05, 0.6); c.lineTo(2.15, 0.3); c.lineTo(2.3, 0.2); c.stroke();
  }, (uu, vv) => [4.6 + (uu - 0.5) * 2.4, FLOOR + vv * 2.4, 1.2 + (uu - 0.5) * -0.6], { density: 1, size: 0.07, bright: 0.9 });
  giftBoxes(pb, [[-2.0, 2.0, 0.9, 0.7, 0.9, '#d9303a', '#ffd27a'], [2.2, 1.6, 1.0, 0.8, 0.9, '#2f9a5a', '#ffffff'], [0.3, 2.9, 0.7, 0.5, 0.7, '#f0e6d0', '#d9303a']]);
  const pts = pb.build(envUniforms(u));
  g.add(pts);
  g.userData = { uniforms: pts.material.uniforms, rotK: 0.6, rotMax: 0.7 };
  return g;
}

const BUILDERS = { room: buildRoom, town: buildTown, forest: buildForest };
// 冬天（下雪的主题和元旦、春节、元宵）地上是雪、有雪人；其它季节地面换成季节的颜色
const WINTERY = new Set(['yuandan', 'chunjie', 'yuanxiao']);

// 管理当前场景：按需生成，切换时淡入
export class SceneSet {
  constructor(uniforms, small) {
    this.small = small;
    this.u = Object.assign({}, uniforms, {
      uGround: { value: C('#cfe0ff') }, uWinter: { value: 1 }, uFallCol: { value: C('#eaf4ff') },
    });
    this.target = { ground: C('#cfe0ff'), winter: 1, fall: C('#eaf4ff') };
    this.group = new THREE.Group();
    this.cache = {};
    this.id = 'space';
    this.portrait = innerWidth / innerHeight < 0.8;
  }
  get info() { return SCENES[this.id] || SCENES.space; }
  set(id) {
    if (!SCENES[id]) id = 'space';
    this.id = id;
    for (const k in this.cache) this.cache[k].visible = false;
    if (id === 'space') return;
    if (!this.cache[id]) { this.cache[id] = BUILDERS[id](this.u, this.small, this.portrait); this.group.add(this.cache[id]); }
    const g = this.cache[id];
    g.visible = true;
    g.userData.uniforms.uFade.value = 0;
  }
  setTheme(t) {
    const winter = t.fall?.kind === 'snow' || WINTERY.has(t.id), tg = this.target;
    tg.winter = winter ? 1 : 0;
    if (winter) tg.ground.set('#cfe0ff');
    else tg.ground.set('#6a7f8a').lerp(C(t.leaf[1]), 0.45);
    tg.fall.set(t.fall?.kind === 'rain' ? '#9fb8d0' : t.fall?.colors?.[0] || '#eaf4ff');
  }
  // 屏幕从横变竖（或反过来）时，小屋按新的宽度重新摆放
  resize() {
    const p = innerWidth / innerHeight < 0.8;
    if (p === this.portrait) return;
    this.portrait = p;
    const room = this.cache.room;
    if (!room) return;
    room.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
    this.group.remove(room);
    delete this.cache.room;
    if (this.id === 'room') { this.set('room'); this.cache.room.userData.uniforms.uFade.value = 1; }
  }
  // viewRot：用户转动的角度。场景只跟着转一部分、转到一定角度就停（镜头这一侧没放东西），树本身照常整圈转
  update(dt, viewRot, tilt) {
    const u = this.u, tg = this.target, k = Math.min(1, dt * 1.5);
    u.uGround.value.lerp(tg.ground, k); u.uFallCol.value.lerp(tg.fall, k);
    u.uWinter.value += (tg.winter - u.uWinter.value) * k;
    const g = this.cache[this.id];
    if (!g || !g.visible) return;
    const f = g.userData.uniforms.uFade;
    f.value = Math.min(1, f.value + dt * 0.8);
    const { rotK, rotMax } = g.userData;
    const r = viewRot * rotK;
    g.rotation.set(tilt * 0.6, rotMax ? rotMax * Math.tanh(r / rotMax) : r, 0);
  }
}
