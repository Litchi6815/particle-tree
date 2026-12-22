// 场景用的公共工具：发光粒子（火、雪、灯光点）、程序生成的贴图、材质和几何体小工具。
import * as THREE from 'three';
import { BASE } from './tree.js';

export const FLOOR = BASE - 0.15;
const rand = Math.random;
export const C = (h) => new THREE.Color(h);

// ---------- 发光粒子 ----------
// aKind：0 静止（轻微呼吸）、1 闪烁的灯、2 火苗、3 炊烟/水汽、4 窗外落下的雪（颜色跟主题）、5 大光晕、9 火星（往上飘）
const envVert = /* glsl */`
  attribute vec3 aColor;
  attribute float aSize, aSeed, aKind;
  uniform float uTime, uScale, uProg, uFade;
  uniform vec4 uSnowBox;            // 窗外的雪：x 最小、x 最大、y 顶、y 高度
  uniform vec3 uFallCol;
  varying vec3 vColor;
  varying float vA, vKind;
  void main(){
    vec3 p = position;
    float a = 1.0, s = aSize, t = uTime;
    vec3 col = aColor;
    if (aKind == 1.0) { float q = 0.5 + 0.5 * sin(t * (0.8 + aSeed * 1.4) + aSeed * 70.0); a = 0.55 + 0.45 * q * q; }
    else if (aKind == 2.0) {
      float life = fract(t * (1.1 + aSeed * 0.9) + aSeed * 13.0);
      p.y += life * (0.35 + aSeed * 0.9);
      p.x += sin(t * 6.0 + aSeed * 40.0) * 0.07 * life - p.x * life * 0.55;   // 越往上越收拢成火舌
      p.z -= (p.z - position.z) * 0.0;
      a = (1.0 - life) * (0.7 + 0.3 * sin(t * 13.0 + aSeed * 9.0));
      col = mix(aColor, vec3(1.0, 0.25, 0.04), life * 0.8);
      s *= 1.0 - life * 0.55;
    } else if (aKind == 9.0) {
      float life = fract(t * (0.25 + aSeed * 0.3) + aSeed * 7.0);
      p.y += life * 3.2;
      p.x += sin(t * 2.0 + aSeed * 30.0) * 0.25 * life;
      a = (1.0 - life) * step(0.5, fract(t * 3.0 + aSeed * 11.0) + 0.3);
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
      a = smoothstep(0.0, 0.3, uSnowBox.z - p.y) * smoothstep(0.0, 0.3, p.y - (uSnowBox.z - h));
      col *= uFallCol;
    } else if (aKind == 0.0) {
      a = 0.8 + 0.2 * sin(t * (0.3 + aSeed) + aSeed * 50.0);
    }
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float px = s * uScale / -mv.z;
    a *= min(1.0, px / 2.5);                 // 太远太小的点变淡而不是变成一像素的硬点，否则会闪
    gl_PointSize = max(px, 2.5);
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
    float g = vKind == 5.0 ? pow(smoothstep(0.5, 0.0, d), 2.4) : smoothstep(0.5, 0.0, d);
    float core = vKind == 5.0 ? 0.0 : smoothstep(0.16, 0.0, d);
    gl_FragColor = vec4(vColor * (g * 0.6 + core * 0.7) * vA, 1.0);
  }
`;

export class PB {
  constructor() { this.p = []; this.c = []; this.s = []; this.e = []; this.k = []; }
  add(x, y, z, col, size, kind = 0) {
    this.p.push(x, y, z); this.c.push(col.r, col.g, col.b); this.s.push(size); this.e.push(rand()); this.k.push(kind);
  }
  get size() { return this.s.length; }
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
    pts.renderOrder = 2;
    return pts;
  }
}
export function envUniforms(u, extra = {}) {
  return Object.assign({
    uTime: u.uTime, uScale: u.uScale, uProg: u.uProg, uFade: u.uFade, uSnowBox: { value: new THREE.Vector4() }, uFallCol: u.uFallCol,
  }, extra);
}

// 一团火：底部宽、往上收拢；外加炭火和火星
export function fire(pb, x, y, z, w, n) {
  for (let i = 0; i < n; i++) {
    const r = rand(), c = r < 0.3 ? C('#fff0b0') : r < 0.65 ? C('#ffb040') : C('#ff6a1a');
    pb.add(x + (rand() - 0.5) * w * Math.sqrt(rand()), y + rand() * 0.15, z + (rand() - 0.5) * 0.5, c, 0.16 + rand() * 0.16, 2);
  }
  for (let i = 0; i < n * 0.12; i++) pb.add(x + (rand() - 0.5) * w * 1.1, y - 0.05, z + (rand() - 0.5) * 0.5, C('#ff4a10').multiplyScalar(0.8), 0.09, 1);
  for (let i = 0; i < n * 0.04; i++) pb.add(x + (rand() - 0.5) * w * 0.6, y + 0.3, z + (rand() - 0.5) * 0.3, C('#ffb050'), 0.05, 9);
  pb.add(x, y + 0.5, z + 0.2, C('#ff7a2a').multiplyScalar(0.55), w * 3.2, 5);
}
// 一盏小灯：亮点 + 光晕
export function bulb(pb, x, y, z, col, size = 0.22, halo = 1.2) {
  const c = C(col);
  pb.add(x, y, z, c, size, 1);
  if (halo) pb.add(x, y, z, c.clone().multiplyScalar(0.22), halo, 5);
}

// ---------- 程序贴图 ----------
const texCache = {};
export function canvasTex(key, size, draw, { repeat = [1, 1], srgb = true } = {}) {
  if (!texCache[key]) {
    const cv = document.createElement('canvas');
    cv.width = size[0]; cv.height = size[1];
    draw(cv.getContext('2d'), size[0], size[1]);
    const t = new THREE.CanvasTexture(cv);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
    texCache[key] = t;
  }
  const t = texCache[key].clone();
  t.repeat.set(...repeat);
  t.needsUpdate = true;
  return t;
}
// 用种子生成的伪随机，贴图每次都一样
function srand(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

export const TEX = {
  wood: (rep) => canvasTex('wood', [1024, 1024], (g, W, H) => {
    const r = srand(7), rows = 8;
    for (let i = 0; i < rows; i++) {
      let x = -r() * 300;
      while (x < W) {
        const len = 280 + r() * 380, y = i * H / rows, h = H / rows;
        const l = 26 + r() * 14, hue = 22 + r() * 10;
        g.fillStyle = `hsl(${hue},${45 + r() * 15}%,${l}%)`; g.fillRect(x, y, len, h);
        for (let k = 0; k < 26; k++) {                     // 木纹
          g.strokeStyle = `hsla(${hue},50%,${l - 8 - r() * 8}%,${0.25 + r() * 0.35})`; g.lineWidth = 0.6 + r() * 1.6;
          const yy = y + r() * h, amp = 2 + r() * 5, ph = r() * 6;
          g.beginPath(); for (let xx = x; xx <= x + len; xx += 8) g.lineTo(xx, yy + Math.sin(xx * 0.012 + ph) * amp); g.stroke();
        }
        if (r() < 0.25) { g.fillStyle = `hsla(${hue},50%,${l - 12}%,0.6)`; g.beginPath(); g.ellipse(x + r() * len, y + h / 2, 10 + r() * 10, 5, 0, 0, 7); g.fill(); }
        g.fillStyle = 'rgba(0,0,0,.65)'; g.fillRect(x, y, 3, h);
        x += len;
      }
      g.fillStyle = 'rgba(0,0,0,.7)'; g.fillRect(0, i * H / rows, W, 3);
    }
  }, { repeat: rep }),
  wallpaper: (rep, a = '#3a1418', b = '#4a1c20', c = '#7a4a2a') => canvasTex('wp' + a + b + c, [256, 512], (g, W, H) => {
    g.fillStyle = a; g.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 32) { g.fillStyle = b; g.fillRect(x, 0, 16, H); }
    // 暗金色的花纹
    g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 3; g.globalAlpha = 0.55;
    for (const [cx, cy] of [[W / 2, H / 4], [0, H * 3 / 4], [W, H * 3 / 4]]) {
      g.beginPath(); g.moveTo(cx, cy - 90);
      g.bezierCurveTo(cx + 60, cy - 50, cx + 70, cy + 30, cx, cy + 90); g.bezierCurveTo(cx - 70, cy + 30, cx - 60, cy - 50, cx, cy - 90); g.stroke();
      g.beginPath(); g.arc(cx, cy, 14, 0, 7); g.fill();
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx, cy + 20); g.quadraticCurveTo(cx + s * 50, cy + 10, cx + s * 30, cy - 30); g.stroke(); }
    }
    g.globalAlpha = 1;
  }, { repeat: rep }),
  brick: (rep) => canvasTex('brick', [512, 512], (g, W, H) => {
    const r = srand(3);
    g.fillStyle = '#3a302c'; g.fillRect(0, 0, W, H);
    const bh = 32, bw = 96;
    for (let y = 0; y < H; y += bh) for (let x = -((y / bh) % 2) * bw / 2; x < W; x += bw) {
      const l = 22 + r() * 14;
      g.fillStyle = `hsl(${10 + r() * 14},${35 + r() * 20}%,${l}%)`; g.fillRect(x + 3, y + 3, bw - 6, bh - 6);
      g.fillStyle = `rgba(0,0,0,${r() * 0.25})`; g.fillRect(x + 3, y + 3 + (bh - 6) * 0.6, bw - 6, (bh - 6) * 0.4);
    }
  }, { repeat: rep }),
  stone: (rep) => canvasTex('stone', [512, 512], (g, W, H) => {
    const r = srand(11);
    g.fillStyle = '#5a554f'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 9000; i++) { const l = 30 + r() * 30; g.fillStyle = `hsla(30,8%,${l}%,0.25)`; g.fillRect(r() * W, r() * H, 2 + r() * 6, 2 + r() * 6); }
  }, { repeat: rep }),
  plaster: (rep) => canvasTex('plaster', [256, 256], (g, W, H) => {
    const r = srand(5);
    g.fillStyle = '#d8cfc0'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${r() * 0.06})`; g.fillRect(r() * W, r() * H, 3, 3); }
  }, { repeat: rep }),
  siding: (rep) => canvasTex('siding', [256, 256], (g, W, H) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 32) {
      const gr = g.createLinearGradient(0, y, 0, y + 32); gr.addColorStop(0, '#9a9a9a'); gr.addColorStop(0.2, '#ffffff'); gr.addColorStop(1, '#d0d0d0');
      g.fillStyle = gr; g.fillRect(0, y, W, 32);
    }
  }, { repeat: rep }),
  shingle: (rep) => canvasTex('shingle', [256, 256], (g, W, H) => {
    const r = srand(9);
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 32) for (let x = -(y / 32 % 2) * 16; x < W; x += 32) {
      g.fillStyle = `hsl(0,0%,${60 + r() * 35}%)`; g.beginPath(); g.moveTo(x + 1, y); g.lineTo(x + 31, y); g.lineTo(x + 31, y + 26); g.quadraticCurveTo(x + 16, y + 34, x + 1, y + 26); g.fill();
    }
  }, { repeat: rep }),
  snowNormal: (rep) => canvasTex('snowN', [256, 256], (g, W, H) => {
    const r = srand(13), hgt = new Float32Array(W * H);
    for (let o = 0; o < 4; o++) {
      const s = 4 << o, cells = W / s, v = Array.from({ length: (cells + 1) * (cells + 1) }, r);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const cx = x / s, cy = y / s, ix = Math.floor(cx), iy = Math.floor(cy), fx = cx - ix, fy = cy - iy;
        const at = (a, b) => v[(b % cells) * (cells + 1) + (a % cells)];
        hgt[y * W + x] += (at(ix, iy) * (1 - fx) * (1 - fy) + at(ix + 1, iy) * fx * (1 - fy) + at(ix, iy + 1) * (1 - fx) * fy + at(ix + 1, iy + 1) * fx * fy) / (o + 1);
      }
    }
    const img = g.createImageData(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const dx = hgt[y * W + (x + 1) % W] - hgt[y * W + (x + W - 1) % W], dy = hgt[((y + 1) % H) * W + x] - hgt[((y + H - 1) % H) * W + x];
      const i = (y * W + x) * 4; img.data[i] = 128 - dx * 300; img.data[i + 1] = 128 - dy * 300; img.data[i + 2] = 255; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }, { repeat: rep, srgb: false }),
  // 奶油色墙纸，小枝叶和红果的碎花
  sprig: (rep) => canvasTex('sprig', [256, 256], (g, W, H) => {
    const r = srand(21);
    g.fillStyle = '#f4e7cf'; g.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 64) { g.fillStyle = 'rgba(200,160,110,.12)'; g.fillRect(x, 0, 2, H); }
    for (const [cx, cy] of [[32, 32], [96, 96], [160, 32], [224, 96], [32, 160], [96, 224], [160, 160], [224, 224]]) {
      g.strokeStyle = '#6a8a5a'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(cx - 8, cy + 10); g.quadraticCurveTo(cx, cy, cx + 6, cy - 12); g.stroke();
      g.fillStyle = '#7a9a62';
      for (const [dx, dy, a] of [[-5, 4, -0.8], [3, -4, 0.7], [-1, -8, -0.4]]) { g.save(); g.translate(cx + dx, cy + dy); g.rotate(a); g.beginPath(); g.ellipse(0, 0, 6, 2.6, 0, 0, 7); g.fill(); g.restore(); }
      g.fillStyle = '#c0392b'; for (const [dx, dy] of [[6, -13], [9, -10], [4, -9]]) { g.beginPath(); g.arc(cx + dx, cy + dy, 2.2, 0, 7); g.fill(); }
      if (r() < 0.5) { g.fillStyle = 'rgba(210,170,80,.6)'; g.beginPath(); g.arc(cx + 30, cy + 30, 2, 0, 7); g.fill(); }
    }
  }, { repeat: rep }),
  beadboard: (rep) => canvasTex('bead', [128, 128], (g, W, H) => {
    g.fillStyle = '#f6f1e8'; g.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 16) { g.fillStyle = 'rgba(120,100,80,.22)'; g.fillRect(x, 0, 2, H); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(x + 2, 0, 1, H); }
  }, { repeat: rep }),
  lightWood: (rep) => canvasTex('lwood', [1024, 1024], (g, W, H) => {
    const r = srand(17), rows = 8;
    for (let i = 0; i < rows; i++) {
      let x = -r() * 300;
      while (x < W) {
        const len = 300 + r() * 380, y = i * H / rows, h = H / rows, l = 58 + r() * 12, hue = 30 + r() * 8;
        g.fillStyle = `hsl(${hue},${40 + r() * 12}%,${l}%)`; g.fillRect(x, y, len, h);
        for (let k = 0; k < 22; k++) {
          g.strokeStyle = `hsla(${hue},45%,${l - 10 - r() * 10}%,${0.2 + r() * 0.3})`; g.lineWidth = 0.6 + r() * 1.4;
          const yy = y + r() * h, amp = 2 + r() * 4, ph = r() * 6;
          g.beginPath(); for (let xx = x; xx <= x + len; xx += 8) g.lineTo(xx, yy + Math.sin(xx * 0.012 + ph) * amp); g.stroke();
        }
        g.fillStyle = 'rgba(90,60,30,.5)'; g.fillRect(x, y, 2, h);
        x += len;
      }
      g.fillStyle = 'rgba(90,60,30,.55)'; g.fillRect(0, i * H / rows, W, 2);
    }
  }, { repeat: rep }),
  // 波斯风格地毯
  rug: () => canvasTex('rug', [1024, 768], (g, W, H) => {
    const r = srand(31);
    g.fillStyle = '#9a2a2a'; g.fillRect(0, 0, W, H);
    const band = (m, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.strokeRect(m, m, W - 2 * m, H - 2 * m); };
    band(20, '#1f3a5a', 36); band(50, '#e8c890', 8); band(70, '#2a5a4a', 18); band(92, '#e8c890', 4);
    for (let i = 0; i < 2; i++) for (let k = 0; k < 34; k++) {
      const x = 40 + k * (W - 80) / 33, y = i ? H - 38 : 38;
      g.fillStyle = k % 2 ? '#e8c890' : '#c84a3a'; g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x + 10, y); g.lineTo(x, y + 10); g.lineTo(x - 10, y); g.fill();
    }
    g.save(); g.translate(W / 2, H / 2);
    for (const [rx, ry, c] of [[300, 220, '#1f3a5a'], [250, 180, '#e8c890'], [235, 168, '#b83a32'], [160, 115, '#2a5a4a'], [140, 100, '#e8c890'], [70, 50, '#1f3a5a']]) {
      g.fillStyle = c; g.beginPath(); g.moveTo(0, -ry); g.lineTo(rx, 0); g.lineTo(0, ry); g.lineTo(-rx, 0); g.fill();
    }
    g.restore();
    for (let i = 0; i < 260; i++) {
      const x = 110 + r() * (W - 220), y = 110 + r() * (H - 220);
      g.fillStyle = ['#e8c890', '#1f3a5a', '#2a5a4a', '#f0e0c0'][i % 4]; g.globalAlpha = 0.5; g.beginPath(); g.arc(x, y, 3 + r() * 4, 0, 7); g.fill();
    }
    g.globalAlpha = 1;
    for (let i = 0; i < 20000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,240,220'},${r() * 0.08})`; g.fillRect(r() * W, r() * H, 2, 2); }
  }),
  plaid: (a = '#b8302a', b = '#1f4a34') => canvasTex('plaid' + a + b, [128, 128], (g, W, H) => {
    g.fillStyle = a; g.fillRect(0, 0, W, H);
    g.globalAlpha = 0.55; g.fillStyle = b; g.fillRect(0, 40, W, 40); g.fillRect(40, 0, 40, H);
    g.globalAlpha = 0.5; g.fillStyle = '#f0e0b0'; g.fillRect(0, 100, W, 4); g.fillRect(100, 0, 4, H);
    g.fillStyle = '#111'; g.globalAlpha = 0.25; g.fillRect(0, 56, W, 8); g.fillRect(56, 0, 8, H);
    g.globalAlpha = 1;
  }, { repeat: [2, 2] }),
  knit: (col = '#e8dcc8') => canvasTex('knit' + col, [64, 64], (g, W, H) => {
    g.fillStyle = col; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2;
    for (let x = 0; x < W; x += 8) for (let y = 0; y < H; y += 8) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y + 8); g.lineTo(x + 8, y); g.stroke(); }
  }, { repeat: [3, 3] }),
  spine: () => canvasTex('spine', [32, 128], (g, W, H) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 0, 3, H); g.fillRect(W - 3, 0, 3, H);
    g.fillStyle = 'rgba(255,230,150,.9)'; g.fillRect(4, 14, W - 8, 3); g.fillRect(4, H - 18, W - 8, 3);
    g.fillRect(8, 30, W - 16, 30);
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(9, 33, W - 18, 24);
  }),
  tile: () => canvasTex('tile', [128, 128], (g, W, H) => {
    const r = srand(41);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = `hsl(${150 + r() * 10},${30 + r() * 10}%,${36 + r() * 8}%)`; g.fillRect(x * 32 + 1, y * 32 + 1, 30, 30); }
  }, { repeat: [3, 1] }),
};
// 一幅小画（挂画墙用）：几种风格随机
export function artTex(i) {
  return canvasTex('art' + i, [192, 256], (g, W, H) => {
    const r = srand(100 + i * 7), k = i % 6;
    const pal = [['#f4e8d4', '#c0563a', '#3a6a5a', '#e8b84a'], ['#e8eef4', '#4a6a9a', '#c8d8e8', '#2a3a5a'], ['#f8f0e0', '#7a9a5a', '#c84a4a', '#3a5a3a'],
      ['#2a3a4a', '#e8c86a', '#f4e8d4', '#c8604a'], ['#f4e0d8', '#d8806a', '#6a8aa8', '#f4c890'], ['#e8e4d8', '#2a2a2a', '#b83a2a', '#d8b878']][k];
    g.fillStyle = pal[0]; g.fillRect(0, 0, W, H);
    if (k === 0 || k === 4) for (let n = 0; n < 7; n++) { g.fillStyle = pal[1 + n % 3]; g.globalAlpha = 0.8; g.beginPath(); g.arc(r() * W, r() * H, 20 + r() * 50, 0, 7); g.fill(); }
    if (k === 1) { g.fillStyle = pal[2]; g.fillRect(0, H * 0.6, W, H); g.fillStyle = pal[1]; g.beginPath(); g.moveTo(0, H * 0.65); g.lineTo(W * 0.4, H * 0.3); g.lineTo(W * 0.7, H * 0.55); g.lineTo(W, H * 0.4); g.lineTo(W, H); g.lineTo(0, H); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(W * 0.32, H * 0.38); g.lineTo(W * 0.4, H * 0.3); g.lineTo(W * 0.48, H * 0.38); g.fill(); }
    if (k === 2) { g.strokeStyle = pal[3]; g.lineWidth = 4; g.beginPath(); g.moveTo(W / 2, H); g.quadraticCurveTo(W * 0.4, H * 0.5, W / 2, H * 0.15); g.stroke(); for (let n = 0; n < 12; n++) { g.fillStyle = n % 3 ? pal[1] : pal[2]; const y = H * 0.2 + n * H * 0.06; g.beginPath(); g.ellipse(W / 2 + (n % 2 ? 26 : -26), y, 22, 9, n % 2 ? 0.5 : -0.5, 0, 7); g.fill(); } }
    if (k === 3) { g.fillStyle = pal[1]; g.beginPath(); g.arc(W * 0.7, H * 0.25, 24, 0, 7); g.fill(); for (let n = 0; n < 60; n++) { g.fillStyle = pal[2]; g.fillRect(r() * W, r() * H * 0.6, 2, 2); } g.fillStyle = pal[3]; g.fillRect(W * 0.3, H * 0.6, W * 0.3, H * 0.25); g.fillStyle = pal[1]; g.fillRect(W * 0.38, H * 0.68, W * 0.08, W * 0.08); }
    if (k === 5) { g.fillStyle = pal[2]; g.font = `bold ${W * 0.4}px serif`; g.textAlign = 'center'; g.fillText('♥', W / 2, H * 0.62); g.fillStyle = pal[1]; g.font = `${W * 0.1}px serif`; g.fillText('HOME', W / 2, H * 0.85); }
    g.globalAlpha = 1;
  });
}

// ---------- 材质和几何体 ----------
// 没有贴图的材质按参数复用，方便后面把同材质的零件合并成一个网格（少很多绘制次数，手机也流畅）
const matCache = new Map();
export function std(color, opt = {}) {
  const plain = !Object.values(opt).some((v) => v && typeof v === 'object');
  const key = plain ? color + JSON.stringify(opt) : null;
  if (key && matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial(Object.assign({ color: C(color), roughness: 0.8, metalness: 0 }, opt));
  if (key) matCache.set(key, m);
  return m;
}

// 把 group 里不动的普通网格按材质合并（只合并 position/normal/uv）。userData.keep 的不合并
export function mergeStatic(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const buckets = new Map();
  root.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || Array.isArray(o.material) || o.userData.keep) return;
    for (let p = o.parent; p && p !== root; p = p.parent) if (p.userData.keep || p.userData.winterOnly) return;
    if (o.userData.winterOnly || o.material.transparent) return;
    const list = buckets.get(o.material) || []; list.push(o); buckets.set(o.material, list);
  });
  const m = new THREE.Matrix4(), nm = new THREE.Matrix3();
  for (const [mat, list] of buckets) {
    if (list.length < 2) continue;
    const geos = list.map((o) => {
      let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      m.multiplyMatrices(inv, o.matrixWorld);
      g.applyMatrix4(m);
      return g;
    });
    let n = 0; for (const g of geos) n += g.attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
    let k = 0;
    for (const g of geos) {
      const c = g.attributes.position.count;
      pos.set(g.attributes.position.array, k * 3);
      if (g.attributes.normal) nor.set(g.attributes.normal.array, k * 3);
      if (g.attributes.uv) uv.set(g.attributes.uv.array.subarray(0, c * 2), k * 2);
      k += c;
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    for (const o of list) o.parent.remove(o);
    const merged = new THREE.Mesh(out, mat);
    merged.frustumCulled = false;
    root.add(merged);
  }
  return root;
}
export function glow(color, k = 1) { return new THREE.MeshBasicMaterial({ color: C(color).multiplyScalar(k), toneMapped: false }); }
export function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
}
// 圆角方块（沙发、桌面、礼盒用）
export function roundBox(w, h, d, r, mat) {
  const s = new THREE.Shape(), x = -w / 2 + r, y = -h / 2 + r, W = w - 2 * r, H = h - 2 * r;
  s.moveTo(x, y - r); s.lineTo(x + W, y - r); s.quadraticCurveTo(x + W + r, y - r, x + W + r, y);
  s.lineTo(x + W + r, y + H); s.quadraticCurveTo(x + W + r, y + H + r, x + W, y + H + r);
  s.lineTo(x, y + H + r); s.quadraticCurveTo(x - r, y + H + r, x - r, y + H); s.lineTo(x - r, y); s.quadraticCurveTo(x - r, y - r, x, y - r);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.01, d - 2 * r), bevelEnabled: true, bevelSize: r, bevelThickness: r, bevelSegments: 3, curveSegments: 4 });
  g.translate(0, 0, -(d - 2 * r) / 2);
  return new THREE.Mesh(g, mat);
}
export function cyl(rt, rb, h, mat, seg = 16) { return new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); }
export function sphere(r, mat, seg = 16) { return new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg * 0.75)), mat); }
// 一张贴图平面（春联、福字、挂画）
export function picture(w, h, key, draw, mat = {}) {
  const tex = canvasTex(key, [Math.round(256 * w / Math.max(w, h)) * 2, Math.round(256 * h / Math.max(w, h)) * 2], (g, W, H) => { g.scale(W / w, H / h); draw(g, w, h); });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), std('#ffffff', Object.assign({ map: tex, roughness: 0.7, transparent: true }, mat)));
}
export function vRand(a, b) { return a + rand() * (b - a); }
