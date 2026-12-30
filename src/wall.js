// 散开以后的照片：围成一圈的相片墙。照片从树上一张张飞出来，绕着树转出去，落到自己的位置；左右一拨，整圈跟着手指转。
// 每张照片是单独一张卡片：先用拼在一起的小图，转到跟前时换成清楚的那张，一帧最多往显卡传一张，拨动时不会卡。
// 背后的风景这时换成一张柔化过的画（Backdrop），不再一帧帧重画整个场景，手机上看照片才顺。
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { rim, BASE, H } from './tree.js';
import { frameOf, frameIndex } from './frames.js';
import { loadBrush } from './greeting.js';

const PI = Math.PI, TAN = Math.tan(PI / 8), M = 0.17;            // M：卡片四周留给影子的宽度
const { clamp, lerp, smoothstep: ss } = THREE.MathUtils, wrap = (a) => a - Math.round(a / (PI * 2)) * PI * 2, C3 = (c) => new THREE.Color(c);
// 每款相框：[卡片高（宽算 1），照片的左、下、右、上]
const FR = [[1, 0.04, 0.04, 0.96, 0.96], [1.2, 0.06, 0.26, 0.94, 1.14], [1, 0.085, 0.085, 0.915, 0.915], [1, 0.08, 0.08, 0.92, 0.92], [1, 0.125, 0.125, 0.875, 0.875], [0.92, 0.035, 0.13, 0.965, 0.79], [1, 0, 0, 1, 1]];

const vert = /* glsl */`
  uniform vec2 uS; varying vec2 vP;
  void main(){ vP = position.xy * (uS * 0.5 + ${M}) + uS * 0.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(vP - uS * 0.5, 0.0, 1.0); }`;
const frag = /* glsl */`
  uniform sampler2D uMap, uHi, uText, uBack; uniform vec4 uUV, uR; uniform vec2 uS, uRes; uniform vec3 uHC; uniform float uHiK, uTextK, uF, uKind, uSeed, uA, uFar, uYaw, uBackK;
  varying vec2 vP;
  float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n1(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }
  float bx(vec2 p, vec4 r){ vec2 c = (r.xy + r.zw) * 0.5, hs = (r.zw - r.xy) * 0.5; vec2 d = abs(p - c) - hs; return max(d.x, d.y); }
  float rb(vec2 p, vec2 hs, float r){ vec2 q = abs(p) - hs + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  void main(){
    vec2 p = vP, c = uS * 0.5; float f = uF, w = max(fwidth(vP.x), 1e-4), d = rb(p - c, c, f > 5.5 ? 0.035 : f < 1.5 ? 0.02 : 0.012), on = 1.0 - smoothstep(-w, w * 0.4, d);
    // 影子：往右下偏一点，软软的一圈
    float ds = max(rb(p - c - vec2(0.018, -0.05), c, 0.07) + 0.035, 0.0), sh = 0.50 * exp(-ds * ds * 175.0);
    vec3 col = vec3(0.0);
    if (on > 0.0) {
      vec3 fc; float edge = min(min(p.x, 1.0 - p.x), min(p.y, uS.y - p.y));
      if (f < 0.5) fc = vec3(0.95, 0.925, 0.87) * (0.95 + 0.05 * n1(p * 40.0));                          // 素白
      else if (f < 1.5) fc = vec3(0.965, 0.955, 0.925) * (0.96 + 0.04 * n1(p * 90.0));                     // 拍立得
      else if (f < 2.5) {                                                                              // 胡桃木：木纹加内侧斜面
        vec2 q = abs(p.x - 0.5) > abs(p.y - 0.5) ? p.yx : p; float g = n1(vec2(q.x * 3.0, q.y * 60.0 + uSeed * 9.0)) * 0.6 + n1(vec2(q.x * 12.0, q.y * 220.0)) * 0.4;
        fc = mix(vec3(0.20, 0.10, 0.05), vec3(0.44, 0.25, 0.12), g) * mix(1.0, 0.6, smoothstep(0.0, 0.02, edge - 0.06)) * (0.75 + 0.5 * smoothstep(0.0, 0.03, edge)); }
      else if (f < 3.5) {                                                                              // 鎏金：两道亮线
        float s = 0.5 + 0.5 * sin(edge / 0.08 * 8.0 + (p.x + p.y) * 3.0 + uYaw * 5.0); fc = mix(vec3(0.50, 0.33, 0.10), vec3(1.0, 0.84, 0.46), s);
        fc += vec3(1.0, 0.9, 0.6) * (smoothstep(0.010, 0.0, abs(edge - 0.02)) + smoothstep(0.007, 0.0, abs(edge - 0.068))) * 0.45; }
      else if (f < 4.5) { fc = edge < 0.03 ? vec3(0.05) : vec3(0.955, 0.945, 0.915); fc *= edge > 0.03 && edge < 0.036 ? 0.8 : 1.0; }        // 画廊：细黑框、白卡纸
      else if (f < 5.5) {                                                                              // 胶片：上下两排片孔
        fc = vec3(0.045, 0.04, 0.036); if (p.y < 0.13 || p.y > uS.y - 0.13) { vec2 g = vec2(fract(p.x * 9.0) - 0.5, ((p.y < 0.4 ? p.y : uS.y - p.y) - 0.066) * 9.0); fc = mix(fc, vec3(0.80, 0.75, 0.66), smoothstep(0.03, 0.0, rb(g, vec2(0.23, 0.29), 0.09))); } }
      else fc = vec3(1.0);
      if (uTextK > 0.0 && p.y < uR.y) { vec2 t = (p - vec2(0.06, 0.03)) / vec2(0.88, 0.2); if (t.x > 0.0 && t.x < 1.0 && t.y > 0.0 && t.y < 1.0) fc = mix(fc, vec3(0.055, 0.045, 0.05), texture2D(uText, t).a * uTextK * 0.88); }
      col = fc; float e = -bx(p, uR);
      if (e > -w) {
        vec3 rim = fc;
        vec2 q = (p - uR.xy) / (uR.zw - uR.xy); float a = (uR.z - uR.x) / (uR.w - uR.y); if (a > 1.0) q.y = 0.5 + (q.y - 0.5) / a; else q.x = 0.5 + (q.x - 0.5) * a;   // 不是正方形的框：从图中间裁
        float b = uFar * 2.2; col = texture2D(uMap, uUV.xy + q * uUV.zw, b).rgb;
        if (uHiK > 0.0) { vec2 h = (q - 0.5) * uHC.xy + 0.5; col = mix(col, texture2D(uHi, vec2(h.x, 1.0 - h.y), b).rgb, uHiK); }
        if (f > 0.5 && f < 5.5) col *= 1.0 - 0.28 * smoothstep(0.014, 0.0, e);
        if (uKind > 1.5) { vec2 v = q - 0.5; float r = length(v), ring = smoothstep(0.125, 0.118, r); vec2 t = v * 9.0; float tw = fwidth(t.x) + 1e-4, tri = smoothstep(-tw, tw, t.x + 0.34) * smoothstep(tw, -tw, abs(t.y) * 1.42 + t.x - 0.56); col = mix(col, col * 0.42, ring * 0.75); col = mix(col, vec3(1.0), tri * ring + smoothstep(0.009, 0.0, abs(r - 0.12)) * 0.85); }
        if (f < 5.5) col = mix(rim, col, smoothstep(-0.6 * w, 0.6 * w, e));      // 照片和框的交界也磨平，斜着放不会有锯齿
      }
      float g = (p.x + p.y * 0.35 - 0.60 - uYaw * 1.6) * 4.6; col += vec3(1.0, 0.97, 0.90) * exp(-g * g) * 0.05 * (1.0 - uFar);      // 转动时扫过的一道光
    }
    if (uFar > 0.0) col = mix(col, texture2D(uBack, gl_FragCoord.xy / uRes).rgb * 0.9, uFar * 0.62 * uBackK);          // 绕到后面的，融进背后的颜色里
    float a = mix(sh * (1.0 - uFar * 0.6), 1.0, on); gl_FragColor = vec4(col * on / max(a, 1e-3), a * uA);
    #include <colorspace_fragment>
  }`;

const quad = new THREE.BufferGeometry(); quad.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); quad.setIndex([0, 1, 2, 0, 2, 3]); quad.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 2);
const blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); blank.needsUpdate = true;

export class Wall {
  constructor(small, renderer) {
    this.small = small; this.renderer = renderer; this.scene = new THREE.Scene(); this.cells = 10; this.cellPx = small ? 128 : 256;
    this.canvas = document.createElement('canvas'); this.canvas.width = this.canvas.height = this.cells * this.cellPx;
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.generateMipmaps = true; this.tex.minFilter = THREE.LinearMipmapLinearFilter;
    this.shared = { uMap: { value: this.tex }, uBack: { value: blank }, uBackK: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) } };
    this.items = []; this.cards = []; this.home = new Map(); this.n = 0; this.ring = this.goal = 0; this.v = 0; this.held = false; this.idle = 0; this.t = 0; this.Zf = 6; this.R = 9; this.C = 0; this.step = 0.3; this.closed = false; this.tick = 0; this.busy = 0; this.ready = []; this.hot = -1;
    this.motes = this.makeMotes(); this.scene.add(this.motes);
  }
  // items: [{ id, thumb(Blob) | thumbUrl | draw(fn) }]
  async setPhotos(items) {
    items = items.slice(-this.cells * this.cells); const g = this.canvas.getContext('2d'), P = this.cellPx, blobs = new Map(), old = this.blobs || new Map(); g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    // 小图并行下载，每次 12 张；下载好的留着，转到跟前要清楚的那张时不用再下
    const one = async (i) => { const it = items[i], x = (i % this.cells) * P, y = Math.floor(i / this.cells) * P; try { let src; if (it.draw) src = it.draw(P); else { const b = old.get(it.id) || (it.thumbUrl ? await (await fetch(it.thumbUrl)).blob() : it.thumb); blobs.set(it.id, b); src = await createImageBitmap(b); } g.drawImage(src, x, y, P, P); src.close?.(); } catch { g.fillStyle = '#334'; g.fillRect(x, y, P, P); } };
    for (let i = 0; i < items.length; i += 12) await Promise.all(Array.from({ length: Math.min(12, items.length - i) }, (_, k) => one(i + k)));
    this.blobs = blobs; this.tex.needsUpdate = true; const keep = new Map(this.cards.map((c) => [c.it.id, c])); const at = this.items[this.near()]?.id;
    this.items = items; this.n = items.length; this.cards = items.map((it, i) => { const c = keep.get(it.id) || this.card(it); keep.delete(it.id); c.it = it; c.i = i; const s = 1 / this.cells; c.u.uUV.value.set((i % this.cells) * s, (this.cells - 1 - Math.floor(i / this.cells)) * s, s, s); return c; });
    for (const c of keep.values()) this.drop(c); this.refreshFrames(); const j = items.findIndex((x) => x.id === at); this.goto(j >= 0 && this.moved ? j : this.n - 1);
  }
  card(it) {
    const u = { ...this.shared, uHi: { value: blank }, uText: { value: blank }, uUV: { value: new THREE.Vector4() }, uR: { value: new THREE.Vector4() }, uS: { value: new THREE.Vector2(1, 1) }, uHC: { value: new THREE.Vector3(1, 1, 0) }, uHiK: { value: 0 }, uTextK: { value: 0 }, uF: { value: 0 }, uKind: { value: it.type === 'video' ? 2 : 0 }, uSeed: { value: Math.random() }, uA: { value: 0 }, uFar: { value: 0 }, uYaw: { value: 0 } };
    const m = new THREE.Mesh(quad, new THREE.ShaderMaterial({ uniforms: u, vertexShader: vert, fragmentShader: frag, transparent: true, depthTest: false, depthWrite: false })); m.frustumCulled = false; m.visible = false; m.rotation.order = 'YXZ'; this.scene.add(m);
    return { m, u, it, a: Math.random(), b: Math.random(), c: Math.random(), lift: 0, x: 0, y: 0 };
  }
  drop(c) { this.scene.remove(c.m); c.u.uHi.value !== blank && c.u.uHi.value.dispose(); c.u.uText.value !== blank && c.u.uText.value.dispose(); c.m.material.dispose(); }
  refreshFrames() { for (const c of this.cards) { const f = frameIndex(frameOf(c.it)), [h, ...r] = FR[f]; if (c.f !== f && c.u.uText.value !== blank) { c.u.uText.value.dispose(); c.u.uText.value = blank; c.u.uTextK.value = 0; } c.f = f; c.h = h; c.u.uF.value = f; c.u.uS.value.set(1, h); c.u.uR.value.set(...r); } this.layout(); }

  // ---------- 排布 ----------
  // aspect 画面宽高比；camZ 镜头离树多远；top、bot 是界面在上下各占掉几成
  fit(aspect, camZ, top, bot) { const k = [aspect, camZ, top, bot].map((x) => x.toFixed(3)).join(); if (k === this.key) return; this.key = k; Object.assign(this, { aspect, camZ, top, bot }); this.layout(); }
  layout() {
    const n = this.n; if (!n || !this.aspect) return; const tall = this.aspect < 0.8, D = this.camZ * 0.68, Hh = TAN * D, Hw = Hh * this.aspect, room = 2 * Hh * (1 - this.top - this.bot); this.Zf = this.camZ - D;
    const [C, rows, frac] = tall ? n === 1 ? [1, 1, 0.76] : n === 2 ? [1, 2, 0.64] : n === 4 ? [2, 2, 0.44] : n === 3 ? [1, 3, 0.5] : [Math.ceil(n / 3), 3, 0.425] : n <= 4 ? [n, 1, Math.min(0.26, 0.8 / n)] : [Math.ceil(n / 2), 2, 0.172];
    const cols = Array.from({ length: C }, () => []); this.cards.forEach((c, i) => { c.col = Math.min(C - 1, Math.floor(i / rows)); cols[c.col].push(c); });
    const GAP = 0.075, tot = cols.map((l) => l.reduce((s, c) => s + c.h + GAP, -GAP)), w = Math.min(frac * 2 * Hw, room / (Math.max(...tot) + 0.10)), arc = w * (tall ? 1.075 : 1.10);
    this.w = w; this.C = C; this.pair = tall && C > 1; this.closed = C * arc > PI * 2 * (tall ? 7.4 : 6.4); this.R = this.closed ? C * arc / (PI * 2) : tall ? 9.5 : 13; this.step = arc / this.R; this.across = Math.max(1, Math.floor(2 * Hw / arc));
    this.cy = Hh * (1 - 2 * this.top) - room / 2 + 0.6 - 0.4 * D / this.camZ;
    cols.forEach((l, k) => { let y = tot[k] * w / 2 + (C > 1 ? (k % 2 ? 0.035 : -0.035) * w : 0); for (const c of l) { c.x = (c.a - 0.5) * 0.05 * w; c.y = this.cy + y - c.h * w / 2 + (c.b - 0.5) * 0.03 * w; c.tilt = (c.c - 0.5) * 0.10; y -= (c.h + GAP) * w; } });
    this.goto(this.placed ? this.near() : this.n - 1, this.placed);      // 第一次从最新的照片看起
  }
  // 正对着的是哪一张
  near() { let b = -1, bd = 1e9; for (const c of this.cards) { const d = Math.abs(this.phi(c)) + Math.abs((c.y - this.cy) || 0) * 0.02; if (d < bd) { bd = d; b = c.i; } } return b; }
  phi(c) { const a = c.col * this.step - this.ring; return this.closed ? wrap(a) : a; }
  snap(a) { const h = this.pair ? 0.5 : 0, s = this.step, max = this.C - 1; if (this.closed) return (Math.round(a / s - h) + h) * s; if (max + 1 <= this.across) return max / 2 * s; const e = (this.across - 1) / 2; return clamp(Math.round(a / s - h) + h, Math.min(e, max / 2), Math.max(max - e, max / 2)) * s; }
  get canTurn() { return this.C > this.across; }

  // ---------- 拨动 ----------
  drag(dx, dt) { const s = 2 * TAN * (this.now - this.Zf) / innerHeight; let d = -dx * s / this.R; if (!this.closed) { const lo = this.snap(-1e3), hi = this.snap(1e3), o = this.ring < lo ? lo - this.ring : this.ring > hi ? this.ring - hi : 0; d *= 1 / (1 + o * 9); } this.ring += d; this.goal = this.ring; this.held = this.moved = true; this.idle = 0; this.v = lerp(this.v, d / Math.max(dt, 0.004), 0.35); }
  release(free) {      // free：拉近看的时候停在哪儿就是哪儿，不往整列上靠
    if (!this.held) return; this.held = false; this.run = 0; const v = Math.abs(this.v) < 0.12 || this.idle > 0.09 ? 0 : clamp(this.v, -4.5, 4.5), to = this.ring + v / 2.7; this.goal = free ? this.closed ? to : clamp(to, this.snap(-1e3), this.snap(1e3)) : this.snap(to + Math.sign(v) * this.step * 0.22); }
  turn(d) { this.moved = true; this.idle = 0; this.run = 0.35; this.goal = this.snap((this.held ? this.ring : this.goal) + d * this.step * Math.max(1, this.across - (this.pair ? 0 : 1))); }
  goto(i, soft) { const c = this.cards[i]; if (!c || !(c.col >= 0)) return; let a = this.snap(c.col * this.step); if (this.closed) a = this.ring + wrap(a - this.ring); this.goal = a; if (!soft || !this.placed) { this.ring = a; } this.placed = true; this.v = 0; this.run = 1; }
  hide(i) { this.off = i; }

  // ---------- 每一帧 ----------
  // prog 0 = 都在树上，1 = 都落好了；rotY 树转到多少
  update(dt, prog, rotY, camZ, going) {
    this.now = camZ; this.t += dt; this.landed = prog > 0.97; const on = prog > 0.004 && this.n > 0; this.scene.visible = on; if (!on) { this.placed = this.placed && this.moved; return; }
    this.idle += dt; if (!this.held) { this.run = Math.min(1, (this.run ?? 1) + dt); if (this.closed && this.idle > 7 && prog > 0.99) this.goal += dt * 0.028; const o = this.ring; this.ring += (this.goal - this.ring) * (1 - Math.exp(-dt * (2.7 + 3.6 * this.run))); this.v = lerp(this.v, (this.ring - o) / Math.max(dt, 0.004), 0.25); }
    this.sway = lerp(this.sway || 0, clamp(this.v, -2.4, 2.4), Math.min(1, dt * 7)); const { R, Zf, w, t } = this, cr = Math.cos(rotY), sr = Math.sin(rotY);
    for (const c of this.cards) {
      const f = this.phi(c), g = Math.abs(f), back = g > PI / 2, q = back ? PI - g : g, sg = f < 0 ? -1 : 1, x1 = Math.sin(f) * (R + (c.b - 0.5) * 0.5) + c.x, z1 = Zf - R + Math.cos(f) * (R + (c.b - 0.5) * 0.5), far = ss(g, 0.75, 1.9);
      let yaw = sg * (PI / 2) * Math.pow(Math.max(0, q) / (PI / 2), 1.5) * (back ? -1 : 1), x = x1, y = c.y + Math.sin(t * 0.55 + c.a * 9) * 0.035, z = z1, s = w, roll = c.tilt + Math.sin(t * 0.48 + c.c * 9) * 0.014 - this.sway * 0.02, a = 1; yaw += Math.sin(t * 0.42 + c.b * 9) * 0.035 - this.sway * 0.085;
      if (prog < 0.999) {      // 飞出来：先被风卷着绕树转，再各自落位
        const h = this.home.get(c.i) || this.start(c.i), d = 0.62 * (0.78 * clamp((h[1] - BASE) / H, 0, 1) + 0.22 * c.a), p = clamp((prog * 1.62 - d) / 1, 0, 1), e = p * p * p * (p * (p * 6 - 15) + 10), X = h[0] * cr + h[2] * sr, Z = -h[0] * sr + h[2] * cr, r0 = Math.hypot(X, Z), a0 = Math.atan2(X, Z), r1 = Math.hypot(x1, z1), a1 = Math.atan2(x1, z1);
        let turn = a1 - a0; turn -= Math.floor(turn / (PI * 2)) * PI * 2; if (turn < 0.9) turn += PI * 2; const A = a1 - turn * (1 - e), rr = lerp(r0, r1, e) + Math.sin(e * PI) * 2.0;
        x = Math.sin(A) * rr; z = Math.cos(A) * rr; y = lerp(h[1], y, e) + Math.sin(e * PI) * (0.7 + c.b * 1.1); s = w * lerp(0.10, 1, ss(e, 0.02, 0.96)); yaw += (1 - e) * (3.2 + c.b * 3.4); roll += (1 - e) * (c.c - 0.5) * 1.6; a = ss(p, 0.0, 0.12) * (Z < 0 ? ss(e, 0.02, 0.2) : 1);
        if (Math.cos(yaw) < 0) yaw += PI;      // 转到背面时也把画面朝着镜头
      }
      c.lift = lerp(c.lift, c.i === this.hot ? 1 : 0, Math.min(1, dt * 9)); s *= 1 + c.lift * 0.045; z += c.lift * 0.35;
      const m = c.m; m.position.set(x, y, z); m.rotation.set(0, yaw, roll); m.scale.setScalar(s); c.u.uYaw.value = yaw; c.u.uFar.value = far * ss(prog, 0.7, 1); c.u.uA.value = a * (this.off === c.i ? 0 : 1) * (1 - 0.25 * far); m.visible = c.u.uA.value > 0.004;
      if (c.u.uHi.value !== blank && c.u.uHiK.value < 1) c.u.uHiK.value = Math.min(1, c.u.uHiK.value + dt * 4); if (c.u.uText.value !== blank && c.u.uTextK.value < 1) c.u.uTextK.value = Math.min(1, c.u.uTextK.value + dt * 3);
    }
    const mu = this.motes.material.uniforms; mu.uT.value = t; mu.uK.value = ss(prog, 0.35, 0.9); this.motes.position.z = Zf - R; this.motes.rotation.y = -this.ring * 0.7; this.motes.scale.setScalar(R / 9);
    if (going) this.feed();
  }
  start(i) { const t = 0.08 + 0.76 * (i + 0.5) / this.n, a = i * 2.39996, r = rim(t) + 0.1; return [Math.cos(a) * r, BASE + t * H, Math.sin(a) * r]; }

  // ---------- 清楚的图：离正面近的先换 ----------
  feed() {
    const done = this.ready.shift(); if (done) this.sharpen(...done); if (this.tick++ % 6) return; const cap = this.small ? 24 : 44, l = this.cards.map((c) => [Math.abs(this.phi(c)), c]).sort((a, b) => a[0] - b[0]);
    l.forEach(([d, c], k) => { if (k >= cap + 6 && c.u.uHi.value !== blank) { c.u.uHi.value.dispose(); c.u.uHi.value = blank; c.u.uHiK.value = 0; } if (k < cap && !c.asked && c.u.uHi.value === blank && this.busy < 3) { c.asked = true; this.busy++; this.fetchHi(c).then((r) => { this.busy--; if (r) this.ready.push([c, r]); else c.asked = d; }); } });
  }
  async fetchHi(c) {
    const it = c.it; try {
      const px = this.w * innerHeight / (2 * TAN * (this.camZ - this.Zf)) * Math.min(devicePixelRatio, 2.5), big = px > 640 && it.viewUrl; if (it.draw) return it.draw(px > 640 ? 900 : 480);
      const b = big ? await (await fetch(it.viewUrl)).blob() : this.blobs.get(it.id) || (it.thumbUrl ? await (await fetch(it.thumbUrl)).blob() : it.thumb); return await createImageBitmap(b, { premultiplyAlpha: 'none' });
    } catch { return null; }
  }
  sharpen(c, src) {
    c.asked = false; if (!this.cards.includes(c)) { src.close?.(); return; } const t = new THREE.Texture(src); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; this.renderer.initTexture(t);
    const a = src.width / src.height; c.u.uHC.value.set(a > 1 ? 1 / a : 1, a > 1 ? 1 : a, 0); c.u.uHi.value = t; c.u.uHiK.value = 0; if (src.close) src.close(); t.image = { width: src.width || 1, height: src.height || 1 }; if (c.f === 1 && c.u.uText.value === blank) this.write(c);
  }
  // 拍立得下边写一行字：有说明写说明，没有就写日期
  async write(c) {
    const it = c.it, txt = [...(it.caption || '').trim().replace(/\s+/g, ' ')], d = new Date(it.taken || Date.now()), say = txt.length ? (txt.length > 13 ? txt.slice(0, 12).join('') + '…' : txt.join('')) : `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`, font = txt.length ? '"Zhi Mang Xing","Tree Hand","LXGW WenKai","Kaiti SC",cursive' : '"Tree Latin","Times New Roman",serif';
    if (txt.length) { await Promise.race([loadBrush(), new Promise((r) => setTimeout(r, 2500))]); await Promise.race([document.fonts.load('60px "Zhi Mang Xing"', say).catch(() => {}), new Promise((r) => setTimeout(r, 3000))]); }
    if (c.f !== 1 || c.u.uText.value !== blank) return; const v = document.createElement('canvas'), g = v.getContext('2d'); v.width = 448; v.height = 102; let s = txt.length ? 62 : 52; g.font = `${txt.length ? '' : 'italic 500 '}${s}px ${font}`; const m = g.measureText(say).width; if (m > 430) { s *= 430 / m; g.font = `${s}px ${font}`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(say, 224, 54);
    const t = new THREE.CanvasTexture(v); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; c.u.uText.value = t; c.u.uTextK.value = 0;
  }

  // ---------- 点到哪张、那张在屏幕上占哪一块 ----------
  pick(x, y, camera) {
    if (!this.scene.visible || !this.landed) return -1; const ray = this.ray ||= new THREE.Raycaster(), I = new THREE.Matrix4(), o = new THREE.Vector3(), d = new THREE.Vector3(); ray.setFromCamera(new THREE.Vector2(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2), camera); let b = -1, bz = -1e9;
    for (const c of this.cards) { if (!c.m.visible || Math.abs(this.phi(c)) > 1.75) continue; c.m.updateMatrixWorld(); I.copy(c.m.matrixWorld).invert(); o.copy(ray.ray.origin).applyMatrix4(I); d.copy(ray.ray.direction).transformDirection(I); const k = -o.z / d.z, px = o.x + d.x * k, py = o.y + d.y * k; if (Math.abs(px) < 0.52 && Math.abs(py) < c.h / 2 + 0.02 && c.m.position.z > bz) { bz = c.m.position.z; b = c.i; } } return b;
  }
  rect(i, camera) {
    const c = this.cards[i]; if (!c || !this.scene.visible) return null; c.m.updateMatrixWorld(); const r = c.u.uR.value, v = new THREE.Vector3(); let l = 1e9, t = 1e9, R = -1e9, b = -1e9;
    for (const [x, y] of [[r.x, r.y], [r.z, r.y], [r.z, r.w], [r.x, r.w]]) { v.set(x - 0.5, y - c.h / 2, 0).applyMatrix4(c.m.matrixWorld).project(camera); if (v.z > 1) return null; const X = (v.x + 1) / 2 * innerWidth, Y = (1 - v.y) / 2 * innerHeight; l = Math.min(l, X); R = Math.max(R, X); t = Math.min(t, Y); b = Math.max(b, Y); }
    return { left: l, top: t, width: R - l, height: b - t, right: R, bottom: b };
  }

  // ---------- 飘着的光尘 ----------
  makeMotes() {
    const n = this.small ? 80 : 150, P = [], S = []; for (let i = 0; i < n; i++) { const a = Math.random() * PI * 2, r = 5 + Math.random() * 8; P.push(Math.sin(a) * r, (Math.random() - 0.5) * 16, Math.cos(a) * r); S.push(Math.random(), Math.random(), i % 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(S, 3));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 }, uK: { value: 0 }, uPx: { value: 1 }, uC: { value: [C3('#ffe2a8'), C3('#ffd0b0'), C3('#cfe4ff')] } },
      vertexShader: 'attribute vec3 aS; uniform float uT, uK, uPx; uniform vec3 uC[3]; varying vec4 vC; varying float vB; void main(){ vec3 p = position; p.y = mod(p.y + uT * (0.10 + 0.16 * aS.x) + 8.0, 16.0) - 8.0; p.x += sin(uT * 0.3 + aS.y * 40.0) * 0.5; vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; float big = step(0.86, aS.y); vB = big; gl_PointSize = uPx * mix(0.05 + 0.06 * aS.x, 0.34 + 0.3 * aS.x, big) / -mv.z; float tw = 0.5 + 0.5 * sin(uT * (0.7 + aS.x * 1.4) + aS.y * 50.0); vC = vec4(uC[int(aS.z)], uK * mix(0.25 + 0.75 * tw, 0.10 + 0.06 * tw, big) * smoothstep(8.0, 6.0, abs(p.y))); }',
      fragmentShader: 'varying vec4 vC; varying float vB; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float k = mix(pow(max(1.0 - d, 0.0), 2.0), smoothstep(1.0, 0.86, d) * (0.7 + 0.3 * d), vB); gl_FragColor = vec4(vC.rgb * vC.a * k, 1.0);\n#include <colorspace_fragment>\n}' })); m.frustumCulled = false; m.renderOrder = -5; return m;
  }
}

// ---------- 背后的风景：拍一张、柔化，之后只画这一张 ----------
const FS = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
export class Backdrop {
  constructor(small) {
    this.small = small; this.k = 0; this.ok = false; const o = { type: THREE.HalfFloatType, depthBuffer: false }; this.a = new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType, samples: 4 }); this.b = new THREE.WebGLRenderTarget(8, 8, o); this.c = new THREE.WebGLRenderTarget(8, 8, o); this.c.texture.wrapS = this.c.texture.wrapT = THREE.MirroredRepeatWrapping;
    // 一圈圈取样，亮的地方多占一点：灯和烟花化成一颗颗光斑
    this.blur = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: null }, r: { value: 0.04 }, asp: { value: 1 }, g: { value: 6 } }, vertexShader: FS, fragmentShader: 'varying vec2 v; uniform sampler2D t; uniform float r, asp, g; void main(){ vec3 s = vec3(0.0); float w = 0.0; for (int i = 0; i < 56; i++) { float k = sqrt((float(i) + 0.5) / 56.0) * r, a = float(i) * 2.39996; vec3 c = min(texture2D(t, clamp(v + vec2(cos(a) / asp, sin(a)) * k, 0.002, 0.998)).rgb, vec3(3.0)); float l = dot(c, vec3(0.3, 0.59, 0.11)), q = 1.0 + g * l * l * l; s += c * q; w += q; } gl_FragColor = vec4(s / w, 1.0); }' });
    this.show = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, uniforms: { t: { value: this.c.texture }, k: { value: 0 }, o: { value: new THREE.Vector2() } }, vertexShader: FS, fragmentShader: 'varying vec2 v; uniform sampler2D t; uniform float k; uniform vec2 o; void main(){ vec3 c = texture2D(t, (v - 0.5) * mix(1.0, 0.93, k) + 0.5 + o * k).rgb; float l = dot(c, vec3(0.3, 0.59, 0.11)); c = mix(vec3(l), c, 1.12) * mix(1.0, 0.78 / (1.0 + 0.75 * l), k); vec2 q = v - 0.5; c *= 1.0 - dot(q, q) * 0.55 * k; gl_FragColor = vec4(max(c, 0.0), smoothstep(0.0, 1.0, k));\n#include <colorspace_fragment>\n}' });
    this.q = new FullScreenQuad(this.blur);
  }
  // hide：拍的时候先藏起来的东西（树、飞着的光点）
  grab(renderer, scene, camera, grade, uProg, hide) {
    const asp = innerWidth / innerHeight, h = this.small ? 420 : 460, w = Math.round(h * asp), { a, b, c, q } = this; if (a.width !== w || a.height !== h) for (const t of [a, b, c]) t.setSize(w, h);
    const vis = hide.map((o) => o.visible), p = uProg.value, d = grade.uniforms.tDiffuse.value; for (const o of hide) o.visible = false; uProg.value = 0; const rt = renderer.getRenderTarget();
    renderer.setRenderTarget(a); renderer.clear(); renderer.render(scene, camera); uProg.value = p; hide.forEach((o, i) => { o.visible = vis[i]; });
    const go = (m, t) => { q.material = m; renderer.setRenderTarget(t); q.render(renderer); }; grade.uniforms.tDiffuse.value = a.texture; go(grade.material, b); grade.uniforms.tDiffuse.value = d;
    const u = this.blur.uniforms; u.asp.value = asp; u.t.value = b.texture; u.r.value = 0.036; u.g.value = 7; go(this.blur, c); u.t.value = c.texture; u.r.value = 0.012; u.g.value = 0; go(this.blur, b); u.t.value = b.texture; u.r.value = 0.006; go(this.blur, c); renderer.setRenderTarget(rt); this.ok = true;
  }
  draw(renderer, ring, t) { const u = this.show.uniforms; u.k.value = this.k; u.o.value.set(0.024 * Math.sin(ring) + 0.005 * Math.sin(t * 0.17), 0.005 * Math.sin(t * 0.13 + 1)); this.q.material = this.show; const au = renderer.autoClear; renderer.autoClear = false; renderer.setRenderTarget(null); this.q.render(renderer); renderer.autoClear = au; }
}
