// 节日祝福：光点从四周飞来，一笔笔写成清晰的手写字，停一会儿后碎成光点，落回树上。
// 光点负责动，字本身是一张高清的字图（字迹由光点赶到的顺序显出来），所以停住时笔画是干净的。
import * as THREE from 'three';
import { H, BASE, R } from './tree.js';

const BRUSH = '"Tree Brush","Zhi Mang Xing","Long Cang","LXGW WenKai","Kaiti SC","STKaiti","KaiTi",cursive';
const SCRIPT = '"Tree Script","Snell Roundhand","Tree Brush",cursive';
// 时间线（秒）
const HOLD = 7, FALL = 4;                 // 7 秒开始散开，再过 4 秒全部落回树上
const WRITE = { at: 0.8, span: 2.5 };     // 正常：0.8 秒落笔，写 2.5 秒
const QUICK = { at: 0.15, span: 0.2 };    // 倒数的数字和零点那一句：很快写好

// 自己写的祝福里可能有内嵌精简字体没有的字：加载按需分片的完整行草
let brushCss = null;
export const loadBrush = () => brushCss ||= new Promise((r) => {
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'vendor/fonts/brush/brush.css';
  l.onload = l.onerror = r; document.head.append(l);
});
async function loadFonts(text) {
  const wait = (p, ms) => Promise.race([Promise.resolve(p).catch(() => {}), new Promise((r) => setTimeout(r, ms))]);
  await wait(Promise.all([document.fonts.load('80px "Tree Brush"', text), document.fonts.load('80px "Tree Script"', 'A')]), 3000);
  if ([...text].some((c) => c > '\u2e80' && !BUILTIN.has(c))) { await wait(loadBrush(), 2500); await wait(document.fonts.load('80px "Zhi Mang Xing"', text), 3000); }
}
let BUILTIN = new Set();
export function setBuiltinText(text) { BUILTIN = new Set([...text, ...'，。！？、·']); }   // 内嵌字体已有的字

// ---------- 排字 ----------
// 大小错落、微微起伏，像手写的一样；同样的字每次排出来都一样
const SIZE = [1.12, 0.94, 1.05, 0.98, 1.08, 0.95], RISE = [-0.05, 0.07, -0.03, 0.05, -0.06, 0.03], TILT = [-0.05, 0.03, -0.02, 0.04, -0.03, 0.02];
const isLatin = (t) => /^[\x20-\x7e]+$/.test(t);
function splitLines(l1, l2, tall) {
  const rows = [], cut = l1.match(/^(.{1,8}?)[，,、]\s*(.+)$/);
  if (tall && !isLatin(l1) && cut && l1.length > 5) rows.push([cut[1], 0.66, -1], [cut[2], 1, 0]);   // 竖屏：名字单独一行，祝福那句才能大
  else if (tall && !isLatin(l1) && l1.length > 7) { const m = Math.ceil(l1.length / 2); rows.push([l1.slice(0, m), 0.9, -1], [l1.slice(m), 0.9, 1]); }
  else rows.push([l1, 1, 0]);
  if (l2) {
    const parts = l2.split(/\s*·\s*/).filter(Boolean);
    if (isLatin(l2)) rows.push([l2, 0.62, 0, 1]);
    else if (tall && parts.length === 2) rows.push([parts[0], 0.5, -1, 1], [parts[1], 0.5, 1, 1]);
    else rows.push([parts.join('　'), tall ? 0.5 : 0.42, 0, 1]);
  }
  return rows;   // [字, 大小, 靠左 -1 / 居中 0 / 靠右 1, 是不是副句]
}
// 返回每个字（英文整句算一个）的位置，单位 em，原点在左上
function layout(l1, l2, tall) {
  const g = document.createElement('canvas').getContext('2d'), lines = [];
  for (const [text, k, side, sub] of splitLines(l1, l2, tall)) {
    const runs = text.match(/[\x21-\x7e][\x20-\x7e]*|[^\x20-\x7e]/g) || [], items = [];
    let x = 0, n = 0;
    for (const t of runs) {
      const latin = isLatin(t), digits = /^\d+$/.test(t);
      const size = k * (latin && !digits ? 1.05 : sub ? 1 : SIZE[n % 6]);
      const font = latin && !digits ? SCRIPT : BRUSH;
      g.font = `400 100px ${font}`;
      const w = t === '　' ? 0.5 * size : g.measureText(t).width / 100 * size, punct = /[，。、！？]/.test(t);
      items.push({ t, font, size, x: x + w / 2, y: (sub ? 0.5 : 1) * RISE[n % 6] * k, rot: latin ? -0.05 : (sub ? 0.5 : 1) * TILT[n % 6], w });
      x += punct ? w * 0.7 : w * (latin ? 1.02 : sub ? 1.02 : 0.95);
      n++;
    }
    lines.push({ items, w: x, k, side, sub });
  }
  const W = Math.max(...lines.map((l) => l.w + (l.side ? l.k * 0.5 : 0)));
  let y = 0;
  const out = [];
  lines.forEach((l, i) => {
    y += l.k * (i ? (l.sub && !lines[i - 1].sub ? 0.72 : 0.54) : 0.62);
    const x0 = l.side < 0 ? (W - l.w) * 0.22 : l.side > 0 ? (W - l.w) * 0.78 : (W - l.w) / 2;
    for (const it of l.items) out.push({ ...it, x: it.x + x0, y: it.y + y, sub: l.sub ? 1 : 0 });
    y += l.k * 0.54;
  });
  return { glyphs: out, W, H: y + 0.1 };
}

// ---------- 画成字图 ----------
// ink：红=笔画 绿=书写顺序 蓝=行内高度（上浅下深的颜色用）；halo：红=晕光 绿=晕光处的书写顺序
const PAD = 0.32;
function rasterize(l1, l2, tall, maxW) {
  const { glyphs, W, H: hh } = layout(l1, l2, tall), px = Math.min(420, maxW / (W + PAD * 2), 1100 / (hh + PAD * 2));
  const w = Math.ceil((W + PAD * 2) * px), h = Math.ceil((hh + PAD * 2) * px), ink = new Uint8Array(w * h * 4), pts = [];
  const total = glyphs.reduce((a, g) => a + g.w * (g.sub ? 0.6 : 1), 0) || 1;
  const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true });
  let done = 0;
  for (const it of glyphs) {
    const s = it.size * px, bw = Math.ceil(it.w * px + s * 0.6), bh = Math.ceil(s * 1.7);
    const ox = Math.round((it.x + PAD) * px - bw / 2), oy = Math.round((it.y + PAD) * px - bh / 2);
    c.width = bw; c.height = bh;
    g.translate(bw / 2, bh / 2); g.rotate(it.rot);
    g.font = `400 ${s}px ${it.font}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = g.strokeStyle = '#fff'; g.lineJoin = g.lineCap = 'round';
    g.lineWidth = s * (it.font === SCRIPT ? 0.012 : it.sub ? 0.028 : 0.022);   // 描粗一点，小屏幕上也看得清
    g.fillText(it.t, 0, 0); g.strokeText(it.t, 0, 0);
    const d = g.getImageData(0, 0, bw, bh).data, share = it.w * (it.sub ? 0.6 : 1) / total, wide = it.w > it.size * 1.6;
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
      const a = d[(y * bw + x) * 4 + 3], X = x + ox, Y = y + oy;
      if (!a || X < 0 || Y < 0 || X >= w || Y >= h) continue;
      const i = (Y * w + X) * 4;
      if (a < ink[i]) continue;
      // 一个字里从左上写到右下，整句英文从左写到右
      const along = wide ? x / bw * 0.94 + y / bh * 0.06 : x / bw * 0.45 + y / bh * 0.55, o = done + share * along;
      ink[i] = a; ink[i + 1] = o * 255; ink[i + 2] = Math.min(255, y / bh * 255); ink[i + 3] = 255;
      if (a > 120 && (x + y) % 2 === 0) pts.push(X, Y, o, it.sub);
    }
    done += share;
  }
  // 没有字的地方，书写顺序取最近的字，免得边缘插值出黑线
  for (let y = 0; y < h; y++) { let last = 0; for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (ink[i]) { last = ink[i + 1]; if (x && !ink[i - 4]) ink[i - 3] = last; } else ink[i + 1] = last; } }
  return { ink, w, h, pts, px, halo: blurHalo(ink, w, h, px) };
}
function blurHalo(ink, w, h, px) {
  const q = 4, W = Math.ceil(w / q), H = Math.ceil(h / q);
  let a = new Float32Array(W * H), o = new Float32Array(W * H);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = ink[(y * w + x) * 4]; if (v) { const j = (y / q | 0) * W + (x / q | 0); a[j] += v / 255 / 16; o[j] += v / 255 / 16 * ink[(y * w + x) * 4 + 1]; } }
  const r = Math.max(2, Math.round(px * 0.05 / q)), n = 2 * r + 1;
  const pass = (src) => {   // 方框模糊三遍，接近高斯
    for (let k = 0; k < 3; k++) for (const [len, cnt, st, ln] of [[W, H, 1, W], [H, W, W, 1]]) {
      const dst = new Float32Array(W * H);
      for (let l = 0; l < cnt; l++) { let sum = 0; for (let i = -r; i < len; i++) { if (i + r < len) sum += src[l * ln + (i + r) * st]; if (i - r - 1 >= 0) sum -= src[l * ln + (i - r - 1) * st]; if (i >= 0) dst[l * ln + i * st] = sum / n; } }
      src = dst;
    }
    return src;
  };
  a = pass(a); o = pass(o);
  const out = new Uint8Array(W * H * 4);
  for (let i = 0; i < W * H; i++) { out[i * 4] = Math.min(255, Math.max(0, a[i]) * 255); out[i * 4 + 1] = a[i] > 0.0005 ? Math.min(255, o[i] / a[i]) : 0; out[i * 4 + 3] = 255; }
  return { data: out, w: W, h: H };
}
function texture(data, w, h) {
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

export class Greeting {
  constructor(uniforms, small) {
    this.clock = uniforms.uTime;
    this.N = small ? 8000 : 14000;
    const N = this.N, g = new THREE.BufferGeometry();
    for (const [name, k] of [['position', 3], ['aStart', 3], ['aTree', 3], ['aRnd', 4]]) g.setAttribute(name, new THREE.BufferAttribute(new Float32Array(N * k), k));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);
    this.u = {
      uT: { value: -1 }, uGK: { value: 1 }, uHold: { value: HOLD }, uInv: { value: new THREE.Matrix4() }, uScale: uniforms.uScale, uSize: { value: 1 },
      uGold: { value: new THREE.Color('#ffd98a') }, uC1: { value: new THREE.Color('#ff6b6b') }, uC2: { value: new THREE.Color('#9fd8ff') },
    };
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */`
        attribute vec3 aStart, aTree; attribute vec4 aRnd;   // x 随机数 y 起飞时间 z 颜色 w 第几行
        uniform float uT, uScale, uSize, uGK, uHold; uniform mat4 uInv;
        uniform vec3 uGold, uC1, uC2;
        varying vec3 vC; varying float vA;
        float eo(float x){ x = clamp(x, 0.0, 1.0); return 1.0 - pow(1.0 - x, 3.0); }
        float eio(float x){ x = clamp(x, 0.0, 1.0); return x < 0.5 ? 4.0*x*x*x : 1.0 - pow(-2.0*x + 2.0, 3.0) / 2.0; }
        void main(){
          float r = aRnd.x, t = uT;
          // 1 飞来：先绕一个弯再落到字上
          float k = eo((t - aRnd.y) / (1.5 * uGK));
          vec3 swirl = vec3(sin(r * 40.0 + t * 2.0), cos(r * 33.0 + t * 1.7), sin(r * 21.0)) * (1.0 - k) * 2.2 * uGK;
          vec3 p = mix(aStart, position, k) + swirl;
          // 2 停留：轻轻呼吸、闪烁
          p += vec3(sin(t * 1.3 + r * 30.0), cos(t * 1.1 + r * 20.0), 0.0) * 0.012 * smoothstep(1.8 * uGK, 2.4 * uGK, t);
          // 3 散开：从字的中心往外炸
          float b = eo((t - uHold - r * 0.25 - aRnd.w * 0.5) / 1.3);
          vec3 dir = normalize(position + vec3(sin(r * 91.0), cos(r * 57.0), sin(r * 13.0) * 1.5) * 0.9 + vec3(0.0, 0.0001, 0.0));
          vec3 burst = position + dir * (1.2 + r * 1.6) * b - vec3(0.0, 0.35, 0.0) * b * b;
          p = t < uHold ? p : burst;
          // 4 落回树上
          float l = eio((t - uHold - 1.3 - r * 0.5) / 1.8);
          p = mix(p, (uInv * vec4(aTree, 1.0)).xyz, l);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float tw = 0.65 + 0.35 * sin(t * (5.0 + r * 9.0) + r * 60.0);
          float fadeIn = smoothstep(aRnd.y - 0.1, aRnd.y + 0.6 * uGK, t);
          // 落到字上就融进笔画，只留一小部分在字边闪；散开时再从笔画里出来
          float melt = smoothstep(0.88, 1.0, k) * (1.0 - smoothstep(uHold - 0.05 + aRnd.w * 0.5, uHold + 0.35 + aRnd.w * 0.5, t));
          fadeIn *= 1.0 - melt * (r > 0.955 ? 0.35 : 1.0);
          vA = fadeIn * mix(1.0, 0.85 + 0.15 * tw, step(1.8 * uGK, t)) * (1.0 - smoothstep(0.75, 1.0, l)) * step(0.0, t);
          float sz = (0.8 + r * 0.6) * (1.0 + 0.6 * (1.0 - k)) * (1.0 - 0.5 * l);
          gl_PointSize = 0.045 * uSize * sz * uScale / -mv.z;
          vC = aRnd.z < 0.7 ? mix(uGold, vec3(1.0, 0.97, 0.9), r * 0.5) : (aRnd.z < 0.85 ? uC1 : uC2);
        }`,
      fragmentShader: /* glsl */`
        varying vec3 vC; varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5 || vA <= 0.01) discard;
          float core = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(vC * (0.55 + 0.6 * core * core), vA * core); }`,
    }));
    // 字本身：在画面的辉光和色调处理之后单独画一遍（见 render），笔画边缘才是干净的
    this.w = { uT: this.u.uT, uHold: this.u.uHold, uAt: { value: 0 }, uSpan: { value: 1 }, uInk: { value: null }, uHalo: { value: null }, uTint: { value: new THREE.Color() }, uGrid: { value: new THREE.Vector2() } };   // uGrid：碎成多细的粒
    this.word = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
      uniforms: this.w, transparent: true, depthWrite: false, depthTest: false, toneMapped: false,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = vec2(uv.x, 1.0 - uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */`
        uniform float uT, uHold, uAt, uSpan; uniform vec2 uGrid; uniform sampler2D uInk, uHalo; uniform vec3 uTint; varying vec2 vUv;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
        float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
        float wrote(float o){ return smoothstep(0.0, 0.3, uT - uAt - o * uSpan); }
        void main(){
          vec4 ink = texture2D(uInk, vUv), halo = texture2D(uHalo, vUv);
          // 散开：一粒粒碎掉，左边先碎
          vec2 q = vUv * uGrid; float n = noise(q) * 0.65 + noise(q * 0.3) * 0.35, gone = clamp((uT - uHold - ink.g * 0.35) / 0.8, 0.0, 1.0);
          float a = ink.r * wrote(ink.g) * smoothstep(gone * 1.25 - 0.25, gone * 1.25, n + 0.001);
          float h = halo.r * wrote(halo.g) * (1.0 - smoothstep(uHold, uHold + 0.9, uT));
          // 刚写到的地方亮一下，写完后有一道柔光慢慢扫过
          float fresh = 1.0 - smoothstep(0.0, 0.7, uT - uAt - ink.g * uSpan), done = uT - uAt - uSpan - 0.5;
          float sw = (vUv.x + vUv.y * 0.25 - done * 0.6) * 9.0, sheen = exp(-sw * sw) * step(0.0, done);
          vec3 base = mix(vec3(1.0, 0.975, 0.92), uTint, smoothstep(0.3, 0.85, ink.b) * 0.75);
          base = mix(base, vec3(1.0), clamp(fresh + sheen * 0.8, 0.0, 1.0));
          // 外圈先压一层暗，亮背景上也有对比；再加一点同色的暖光
          float dark = min(1.0, h * 1.5) * 0.5, glow = h * h * 0.55;
          vec3 col = uTint * glow; float al = max(dark, glow);
          gl_FragColor = vec4(base * a + col * (1.0 - a), a + al * (1.0 - a));
        }`,
    }));
    this.word.frustumCulled = false; this.word.visible = false;
    this.over = new THREE.Scene(); this.over.add(this.word);
    this.points.frustumCulled = false;
    this.points.renderOrder = 50;
    this.points.visible = false;
    this.t0 = 0; this.on = false;
  }

  get playing() { return this.on; }

  // camera：此刻的镜头；tree：树的组（落点放在树上）
  // opts.morph：从上一段字的位置变形过来（倒数时数字一个变成下一个）；opts.quick：飞得快；opts.hold：停多久再散开（1e5 一直停着）
  async play(l1, l2, colors, camera, tree, opts = {}) {
    const turn = this.turn = (this.turn || 0) + 1, tall = camera.aspect < 0.8, time = opts.quick ? QUICK : WRITE;
    await loadFonts(l1 + (l2 || ''));
    if (turn !== this.turn) return;   // 等字体的时候又换了一句
    const art = rasterize(l1, l2, tall, Math.min(1800, Math.max(1000, innerWidth * 0.95 * Math.min(devicePixelRatio, 2.5)))), pts = art.pts, M = pts.length / 4;
    if (!M) return;
    // 字放在镜头前方 D 远的地方：竖屏撑满宽度，横屏占一半左右；数字只有一两个，按高度算
    const D = 8, vh = 2 * D * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), vw = vh * camera.aspect;
    const few = [...l1].length <= 2 && !l2, s = Math.min(vw * (tall ? 1.04 : 0.62) / art.w, vh * (few ? 0.42 : tall ? 0.5 : 0.66) / art.h);
    const obj = this.points;
    obj.geometry.setDrawRange(0, few ? 1600 : Math.min(this.N, Math.max(3000, Math.round(M * 0.4))));   // 数字只占一小块，光点多了会亮成一团
    // 字跟着镜头走，一直正对画面；文字偏上一点，别挡住树的中间和底下的按钮
    this.cam = camera; this.offset = new THREE.Vector3(0, vh * (tall ? 0.14 : 0.06), -D);
    this.follow();
    obj.updateMatrixWorld(true);
    const tw = tree.matrixWorld, v = new THREE.Vector3();
    const morph = opts.morph && this.on, cur = morph ? this.positionsNow() : null;
    const geo = obj.geometry, P = geo.attributes.position.array, S = geo.attributes.aStart.array, T = geo.attributes.aTree.array, Rn = geo.attributes.aRnd.array;
    for (let i = 0; i < this.N; i++) {
      const j = Math.floor(Math.random() * M) * 4;
      P[i * 3] = (pts[j] - art.w / 2) * s; P[i * 3 + 1] = (art.h / 2 - pts[j + 1]) * s; P[i * 3 + 2] = 0;
      // 起点：画面外一圈，从四面八方飞进来
      const a = Math.random() * Math.PI * 2, rr = Math.max(vw, vh) * (0.6 + Math.random() * 0.5);
      if (morph) S.set([cur[i * 3], cur[i * 3 + 1], cur[i * 3 + 2]], i * 3);
      else { S[i * 3] = Math.cos(a) * rr; S[i * 3 + 1] = Math.sin(a) * rr * 0.8; S[i * 3 + 2] = -2 - Math.random() * 6; }
      // 落点：树身表面上的随机一点
      const y = Math.random(), ang = Math.random() * Math.PI * 2, rad = R * (1 - y) * (0.75 + Math.random() * 0.3);
      v.set(Math.cos(ang) * rad, BASE + y * H, Math.sin(ang) * rad).applyMatrix4(tw);
      T.set([v.x, v.y, v.z], i * 3);
      // 起飞时间按书写顺序倒推，光点赶到时正好写到那一笔
      Rn.set([Math.random(), Math.max(0, time.at + pts[j + 2] * time.span - (opts.quick ? 0.3 : 0.9) - Math.random() * 0.25), Math.random(), pts[j + 2]], i * 4);
    }
    for (const n of ['position', 'aStart', 'aTree', 'aRnd']) geo.attributes[n].needsUpdate = true;
    const [c0, c1, c2] = [colors[0] || '#ffd98a', colors[1] || colors[0] || '#ff6b6b', colors[2] || colors[0] || '#9fd8ff'];
    this.u.uGold.value.set(c0); this.u.uC1.value.set(c1); this.u.uC2.value.set(c2);
    this.u.uSize.value = (camera.aspect < 0.8 ? 0.8 : 1) * (opts.size || 1);
    this.u.uGK.value = opts.quick ? 0.35 : 1;
    this.u.uHold.value = opts.hold ?? HOLD;
    this.end = this.u.uHold.value + FALL;
    this.w.uInk.value?.dispose(); this.w.uHalo.value?.dispose();
    this.w.uInk.value = texture(art.ink, art.w, art.h); this.w.uHalo.value = texture(art.halo.data, art.halo.w, art.halo.h);
    this.w.uGrid.value.set(art.w, art.h).multiplyScalar(60 / art.px);
    this.w.uAt.value = time.at; this.w.uSpan.value = time.span;
    this.w.uTint.value.set(c0).lerp(new THREE.Color('#ffc861'), 0.55).convertLinearToSRGB();   // 直接画到屏幕上，颜色按屏幕的来
    this.word.scale.set(art.w * s, art.h * s, 1); this.word.visible = true;
    this.t0 = this.clock.value; this.on = true; this.u.uT.value = 0; obj.visible = true;
  }

  // 上一段字此刻的位置（倒数时上一个数字早已拼好，直接用它的落点）
  positionsNow() { return this.points.geometry.attributes.position.array.slice(); }

  follow() {
    const o = this.points, c = this.cam;
    o.position.copy(this.offset).applyQuaternion(c.quaternion).add(c.position);
    o.quaternion.copy(c.quaternion);
    o.updateMatrixWorld(true);
    this.word.position.copy(o.position); this.word.quaternion.copy(o.quaternion);
    this.u.uInv.value.copy(o.matrixWorld).invert();
  }

  stop() { this.on = false; this.points.visible = false; this.word.visible = false; this.u.uT.value = -1; this.turn++; }

  // 树要散开、照片要飞出来了：不等停留的时间，马上化成光点让开
  leave() { const t = this.u.uT.value; if (!this.on || t >= this.u.uHold.value) return; this.u.uHold.value = Math.max(t, 0.1); this.end = this.u.uHold.value + FALL; }

  // 整个画面处理完之后调用
  render(renderer) {
    if (!this.word.visible) return;
    const auto = renderer.autoClear; renderer.autoClear = false;
    renderer.setRenderTarget(null); renderer.render(this.over, this.cam);
    renderer.autoClear = auto;
  }

  // 返回 true 表示还在播
  update(now) {
    if (!this.on) return false;
    const t = now - this.t0;
    this.u.uT.value = t;
    this.follow();
    if (t > this.end) { this.stop(); return false; }
    return true;
  }
}
