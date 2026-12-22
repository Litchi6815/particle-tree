// 小屋里能点的东西：礼盒、壁炉、台灯、八音盒、小火车、熊、猫、雪人、窗帘……
// 物体在 userData.tap = (ctx, hit) => {} 里写自己被点时做什么；userData.hoverK 是鼠标移上去时放大多少。
// 这里负责：找到被点的物体、鼠标悬停提示、简单补间动画、金光粒子、合成的小音效（不用音频文件）。
import * as THREE from 'three';

const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();

// ---------- 补间动画 ----------
const tweens = [];
export function tween(dur, fn, done) { tweens.push({ t: 0, dur, fn, done }); }
export const ease = { out: (t) => 1 - Math.pow(1 - t, 3), inOut: (t) => t * t * (3 - 2 * t), hop: (t) => Math.sin(Math.PI * t) };

// ---------- 金光粒子：礼盒打开、壁炉点燃时冒出来 ----------
class Burst {
  constructor(max = 600) {
    this.max = max; this.i = 0;
    this.pos = new Float32Array(max * 3); this.vel = new Float32Array(max * 3); this.life = new Float32Array(max); this.col = new Float32Array(max * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('aLife', new THREE.BufferAttribute(this.life, 1));
    g.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3));
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 400 } },
      vertexShader: `attribute float aLife; attribute vec3 aColor; varying float vL; varying vec3 vC; uniform float uScale;
        void main(){ vL = aLife; vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
          gl_PointSize = aLife > 0.0 ? (0.05 + 0.1 * aLife) * uScale / -mv.z : 0.0; }`,
      fragmentShader: `varying float vL; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5 || vL <= 0.0) discard;
          gl_FragColor = vec4(vC * smoothstep(0.5, 0.0, d) * min(1.0, vL * 2.0), 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.points.frustumCulled = false; this.points.renderOrder = 6;
  }
  emit(p, n, col = '#ffd27a', speed = 2.5, up = 1.5) {
    const c = new THREE.Color(col);
    for (let k = 0; k < n; k++) {
      const i = this.i = (this.i + 1) % this.max, a = Math.random() * 6.283, u = Math.random() * 2 - 1, s = speed * (0.3 + Math.random() * 0.7), q = Math.sqrt(1 - u * u);
      this.pos.set([p.x, p.y, p.z], i * 3);
      this.vel.set([Math.cos(a) * q * s, Math.abs(u) * s + up, Math.sin(a) * q * s], i * 3);
      this.life[i] = 0.8 + Math.random() * 0.6;
      const w = Math.random(); this.col.set([c.r + (1 - c.r) * w * 0.5, c.g + (1 - c.g) * w * 0.5, c.b + (1 - c.b) * w * 0.5], i * 3);
    }
  }
  update(dt) {
    let any = false;
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) continue;
      any = true;
      this.life[i] -= dt;
      this.vel[i * 3 + 1] -= 2.2 * dt;
      for (let j = 0; j < 3; j++) { this.vel[i * 3 + j] *= 1 - dt * 1.2; this.pos[i * 3 + j] += this.vel[i * 3 + j] * dt; }
    }
    if (any || this.dirty) {
      this.points.geometry.attributes.position.needsUpdate = true; this.points.geometry.attributes.aLife.needsUpdate = true;
      this.points.geometry.attributes.aColor.needsUpdate = true;
    }
    this.dirty = any;
  }
}

// ---------- 合成的小音效 ----------
// 全部用 Web Audio 现场合成（不用下载音频文件）。原则：像屋里真实会听到的声音——
// 柔和起音（不能一下子炸开，否则像枪声）、按材质选音色（木头、布、毛绒、火），再加一点小房间的混响。
let ac = null, master = null, noiseBuf = null;
function audio() {
  if (!ac) {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return null;
    useAudioContext(new A());
  }
  if (ac.state === 'suspended' && !(window.OfflineAudioContext && ac instanceof OfflineAudioContext)) ac.resume()?.catch?.(() => {});
  return ac;
}
// 换一个音频环境（测试时用离线渲染）
export function useAudioContext(c) {
  ac = c; noiseBuf = null;
  master = ac.createGain(); master.gain.value = 0.5;
  // 小房间混响：一段很快衰减的噪声当“房间回声”，干声为主
  const comp = ac.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3; comp.connect(ac.destination);
  const len = Math.floor(ac.sampleRate * 1.3), ir = ac.createBuffer(2, len, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2) * (i < ac.sampleRate * 0.01 ? i / (ac.sampleRate * 0.01) : 1); }
  const verb = ac.createConvolver(); verb.buffer = ir;
  const wet = ac.createGain(); wet.gain.value = 0.22;
  master.connect(comp); master.connect(verb); verb.connect(wet); wet.connect(comp);
  return ac;
}
let LEVEL = 1;   // 每种音效各自的音量倍数（滤过的噪声能量小，要补回来）
function env(t0, dur, vol, attack) {
  const g = ac.createGain(); g.connect(master); vol *= LEVEL;
  g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + attack); g.gain.exponentialRampToValueAtTime(0.0008, t0 + Math.max(dur, attack + 0.01));
  return g;
}
function tone(f, t0, dur, { type = 'sine', vol = 0.2, attack = 0.005, partials = null, glide = 0 } = {}) {
  const g = env(t0, dur, vol, attack);
  for (const [m, v] of partials || [[1, 1]]) {
    const o = ac.createOscillator(), og = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f * m, t0); og.gain.value = v;
    if (glide) o.frequency.exponentialRampToValueAtTime(f * m * glide, t0 + dur);
    o.connect(og); og.connect(g); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  return g;
}
// 一段滤过的噪声：火、布、空气、敲击的“质感”都从这里来
function noise(t0, dur, { type = 'bandpass', f = 1000, f2 = 0, q = 1, vol = 0.1, attack = 0.01, out = null } = {}) {
  if (!noiseBuf) {
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = out || env(t0, dur, vol, attack);
  s.buffer = noiseBuf; s.loop = true;
  fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f, t0);
  if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
  s.connect(fl); fl.connect(g); s.start(t0, Math.random() * 1.5); s.stop(t0 + dur + 0.05);
  return g;
}
// 木柴噼啪：一串很短、随机的小爆裂
function crackles(t0, span, n, vol) {
  for (let i = 0; i < n; i++) {
    const t = t0 + Math.pow(Math.random(), 0.8) * span, v = vol * (0.35 + Math.random() * 0.65) * (1 - (t - t0) / span * 0.6);
    noise(t, 0.012 + Math.random() * 0.03, { f: 1800 + Math.random() * 3500, q: 1.5 + Math.random() * 3, vol: v, attack: 0.0015 });
    if (Math.random() < 0.3) noise(t, 0.05, { type: 'lowpass', f: 500, vol: v * 0.6, attack: 0.002 });
  }
}
// 木头敲击：轻轻的“笃”，东西越大音越低；挂在墙上的更轻
function knock(t, f, vol) {
  noise(t, 0.07, { f, q: 4, vol, attack: 0.002 });
  tone(f * 0.5, t, 0.16, { vol: vol * 0.35, attack: 0.002, partials: [[1, 1], [2.1, 0.25]] });
}
const NOTE = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880, C6: 1046.5 };
// 《铃儿响叮当》副歌（1857 年的老歌，公有领域），八音盒音色：高八度、带金属泛音
const JINGLE = 'E5 E5 E5- E5 E5 E5- E5 G5 C5 D5 E5-- F5 F5 F5 F5 F5 E5 E5 E5 E5 D5 D5 E5 D5- G5-';
const now = () => ac.currentTime + 0.02;
const sfx0 = {
  musicBox() {
    if (!audio()) return 0;
    let t = now() + 0.03; const beat = 0.24;
    for (const tok of JINGLE.split(' ')) {
      const n = tok.replace(/-/g, ''), len = 1 + (tok.length - n.length);
      tone(NOTE[n] * 2, t, 1.6, { vol: 0.1, attack: 0.004, partials: [[1, 1], [2.76, 0.25], [5.4, 0.08]] });
      t += beat * len;
    }
    return t - ac.currentTime;
  },
  // 小火车汽笛：三个音叠在一起，带一点气声
  whistle() {
    if (!audio()) return;
    const t = now();
    for (const f of [620, 740, 930]) {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f * 0.96, t); o.frequency.linearRampToValueAtTime(f, t + 0.08);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.035, t + 0.08); g.gain.setValueAtTime(0.035, t + 0.5); g.gain.linearRampToValueAtTime(0, t + 0.8);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.85);
    }
    noise(t, 0.8, { f: 2500, q: 0.8, vol: 0.02, attack: 0.08 });
    for (let i = 0; i < 4; i++) noise(t + 0.9 + i * 0.16, 0.1, { type: 'lowpass', f: 700, vol: 0.05 * (1 - i * 0.2), attack: 0.03 });   // 呼哧呼哧
  },
  // 钢琴：《平安夜》前两句（1818 年的曲子，公有领域），右手旋律配左手分解和弦
  piano() {
    if (!audio()) return 0;
    const t0 = now() + 0.05, beat = 0.52, N = NOTE, P = [[1, 1], [2, 0.42], [3, 0.16], [4.02, 0.07]];
    const mel = [['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3], ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3], ['D5', 2], ['D5', 1], ['B4', 3], ['C5', 2], ['C5', 1], ['G4', 3]], bass = ['C4 E4 G4', 'C4 E4 G4', 'C4 E4 G4', 'C4 E4 G4', 'D4 F4 G4', 'D4 F4 G4', 'C4 E4 G4', 'C4 E4 G4'];
    let t = t0; for (const [n, len] of mel) { tone(N[n], t, 0.9 + len * beat, { vol: 0.12, attack: 0.006, partials: P }); t += len * beat; }
    bass.forEach((b, i) => b.split(' ').forEach((n, k) => tone(N[n] / 2, t0 + (i * 3 + k) * beat, 1.5, { vol: 0.05, attack: 0.01, partials: P })));
    return t - ac.currentTime + 0.6;
  },
  // 大鼓：咚——咚咚
  drum() { if (!audio()) return; const t = now(); [[0, 1], [0.42, 0.6], [0.6, 0.75]].forEach(([d, v]) => { tone(74, t + d, 0.6, { vol: 0.3 * v, attack: 0.004, partials: [[1, 1], [1.6, 0.4], [2.3, 0.15]] }); noise(t + d, 0.09, { type: 'lowpass', f: 700, vol: 0.12 * v, attack: 0.002 }); }); },
  // 鞭炮：隔着院子听的一串噼里啪啦，不刺耳
  crackers() { if (!audio()) return; const t = now(); for (let i = 0; i < 26; i++) { const d = i * 0.062 + Math.random() * 0.03; noise(t + d, 0.05, { type: 'lowpass', f: 1500 + Math.random() * 900, vol: 0.09 + Math.random() * 0.06, attack: 0.002 }); } },
  chime() { if (!audio()) return; const t = now(); [NOTE.C6, NOTE.G5 * 2, NOTE.E5 * 2].forEach((f, i) => tone(f, t + i * 0.07, 1.2, { vol: 0.07, partials: [[1, 1], [2.4, 0.2]] })); },
  // 壁炉点燃：“呼”地一声火苗窜起来（慢慢起来，不是爆炸），接着木柴噼啪
  fireOn() {
    if (!audio()) return;
    const t = now();
    noise(t, 1.5, { type: 'lowpass', f: 160, f2: 700, q: 0.7, vol: 0.2, attack: 0.35 });
    noise(t + 0.1, 1.8, { f: 900, f2: 1500, q: 0.6, vol: 0.035, attack: 0.5 });
    crackles(t + 0.35, 3.2, 22, 0.09);
  },
  // 熄火：轻轻一声“嘶”，剩几下零星的噼啪
  fireOff() {
    if (!audio()) return;
    const t = now();
    noise(t, 1.1, { f: 2600, f2: 900, q: 0.9, vol: 0.05, attack: 0.08 });
    noise(t, 0.9, { type: 'lowpass', f: 400, f2: 150, vol: 0.06, attack: 0.1 });
    crackles(t + 0.2, 1.6, 5, 0.05);
  },
  // 拉窗帘：布料“唰”一下，加上窗帘环在杆子上滑动的细响
  curtain() {
    if (!audio()) return;
    const t = now();
    noise(t, 0.95, { f: 1800, f2: 3200, q: 0.7, vol: 0.07, attack: 0.3 });
    noise(t, 0.8, { type: 'lowpass', f: 600, vol: 0.04, attack: 0.25 });
    for (let i = 0; i < 6; i++) tone(2600 + Math.random() * 900, t + 0.05 + i * 0.11 + Math.random() * 0.04, 0.09, { vol: 0.008, attack: 0.002, partials: [[1, 1], [2.7, 0.4]] });
  },
  // 台灯开关：按下、弹起两下“咔哒”
  switch() {
    if (!audio()) return;
    const t = now();
    noise(t, 0.018, { f: 3200, q: 2.5, vol: 0.14, attack: 0.0008 }); tone(1500, t, 0.035, { vol: 0.012, attack: 0.001 });
    noise(t + 0.075, 0.014, { f: 2400, q: 2.5, vol: 0.08, attack: 0.0008 });
  },
  // 毛绒玩具：被拍一下的闷声，落地再一下
  plush(land = 0.5) {
    if (!audio()) return;
    const t = now();
    noise(t, 0.16, { type: 'lowpass', f: 450, vol: 0.16, attack: 0.008 }); tone(120, t, 0.14, { vol: 0.05, attack: 0.008 });
    noise(t + land, 0.14, { type: 'lowpass', f: 350, vol: 0.12, attack: 0.006 });
  },
  // 猫：被摸了，呼噜呼噜
  purr() {
    if (!audio()) return;
    const t = now(), dur = 1.6, g = env(t, dur, 0.18, 0.25);
    const am = ac.createGain(); am.gain.value = 0.5; am.connect(g);
    const lfo = ac.createOscillator(), depth = ac.createGain(); lfo.frequency.value = 24; depth.gain.value = 0.5;
    lfo.connect(depth); depth.connect(am.gain); lfo.start(t); lfo.stop(t + dur + 0.05);
    noise(t, dur, { type: 'lowpass', f: 220, q: 1.2, out: am });
  },
  // 木马摇起来：每摇到一边“吱嘎”一下，越摇越轻
  rock(dur = 2.4, swings = 6) {
    if (!audio()) return;
    const t = now();
    for (let i = 0; i < swings; i++) {
      const tt = t + (i + 0.5) / swings * dur, v = 0.1 * (1 - i / swings * 0.8);
      knock(tt, 420 + Math.random() * 60, v * 0.7);
      noise(tt - 0.04, 0.16, { f: 1100 + Math.random() * 300, q: 9, vol: v * 0.2, attack: 0.04 });
    }
  },
  // 普通物件：木质的“笃”，大的低、小的高；挂墙上的（画、袜子）轻一点、带一点摆动的余音
  tap(size = 1, kind = 'bounce') {
    if (!audio()) return;
    const t = now(), f = 1100 / Math.max(0.6, Math.min(3, size)) * (0.9 + Math.random() * 0.2);
    if (kind === 'swing') { knock(t, f * 1.3, 0.05); knock(t + 0.25, f * 1.3, 0.025); return; }
    knock(t, f, kind === 'shake' ? 0.11 : 0.09);
    if (kind === 'bounce') knock(t + 0.42, f * 1.05, 0.06);   // 落回原处
  },
  // 小火车停下：轻轻一声机械“咔”
  tick() { if (!audio()) return; const t = now(); noise(t, 0.02, { f: 2200, q: 3, vol: 0.08, attack: 0.001 }); knock(t + 0.05, 900, 0.04); },
};
const LEVELS = { drum: 1.6, crackers: 1.8, piano: 1.6, fireOn: 3, fireOff: 3, curtain: 2.2, switch: 3, plush: 3, purr: 3.5, rock: 2.5, tap: 2.5, tick: 3 };
export const sfx = Object.fromEntries(Object.entries(sfx0).map(([k, fn]) => [k, (...a) => { LEVEL = LEVELS[k] || 1; try { return fn(...a); } finally { LEVEL = 1; } }]));

// ---------- 找被点的物体 ----------
export class Interact {
  constructor() { this.burst = new Burst(); this.hovered = null; this.lastHover = 0; }
  // root 里所有看得见、带 tap 的物体
  targets(root) {
    const out = [];
    if (!root) return out;
    const visit = (o) => { if (!o.visible) return; if (o.userData.tap) out.push(o); for (const c of o.children) visit(c); };
    visit(root);
    return out;
  }
  hit(root, x, y, camera) {
    const ts = this.targets(root);
    if (!ts.length) return null;
    ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    for (const h of ray.intersectObjects(ts, true)) {
      let o = h.object, ok = true;
      for (let p = o; p; p = p.parent) if (!p.visible && !p.userData.hitBox) { ok = false; break; }
      if (!ok || h.object.isPoints || h.object.isLine) continue;
      while (o && !o.userData.tap) o = o.parent;
      if (o) return { obj: o, point: h.point };
    }
    return null;
  }
  tap(root, x, y, camera, ctx, touch = false) {
    let h = this.hit(root, x, y, camera);
    if (touch && !h) for (let i = 0; i < 8 && !h; i++) { const a = i * Math.PI / 4, q = this.hit(root, x + Math.cos(a) * 18, y + Math.sin(a) * 18, camera); if (q?.obj.userData.easy) h = q; }   // 手指比小盒子粗，点在边上也算
    if (!h) return false;
    h.obj.userData.tap(ctx, h.point);
    return true;
  }
  // 鼠标移上去：鼠标变成小手、物体稍微放大一点
  hover(root, x, y, camera, el) {
    const now = performance.now();
    if (now - this.lastHover < 90) return;
    this.lastHover = now;
    const h = root ? this.hit(root, x, y, camera) : null, o = h ? h.obj : null;
    if (o === this.hovered) return;
    this.hovered = o;
    el.style.cursor = o ? 'pointer' : '';
  }
  update(dt) {
    for (let i = tweens.length - 1; i >= 0; i--) {
      const w = tweens[i]; w.t = Math.min(1, w.t + dt / w.dur); w.fn(w.t);
      if (w.t >= 1) { tweens.splice(i, 1); w.done?.(); }
    }
    this.burst.update(dt);
  }
  // 每帧：悬停的物体慢慢放大，其它的慢慢还原
  pulse(root, dt) {
    const set = this.pulsing ??= new Set();
    if (this.hovered && !this.hovered.userData.noPulse) set.add(this.hovered);
    for (const o of set) {
      const s0 = o.userData.baseScale ??= o.scale.clone(), k = o === this.hovered ? (o.userData.hoverK || 1.06) : 1;
      o.userData.pk = (o.userData.pk ?? 1) + (k - (o.userData.pk ?? 1)) * Math.min(1, dt * 10);
      o.scale.copy(s0).multiplyScalar(o.userData.pk);
      if (k === 1 && Math.abs(o.userData.pk - 1) < 1e-3) { o.scale.copy(s0); o.userData.pk = 1; set.delete(o); }
    }
  }
}

// 常用的几种反应
export function hop(o, height = 0.4, dur = 0.55, sound = true) {
  if (o.userData.busy) return;
  o.userData.busy = true;
  const y0 = o.position.y, ry = o.rotation.y;
  if (sound) sfx.plush(dur * 0.9);
  tween(dur, (t) => {
    o.position.y = y0 + ease.hop(t) * height;
    o.rotation.y = ry + Math.sin(t * Math.PI * 2) * 0.25;
  }, () => { o.position.y = y0; o.rotation.y = ry; o.userData.busy = false; });
}
export function wiggle(o, amt = 0.25, dur = 0.7) {
  if (o.userData.busy) return;
  o.userData.busy = true;
  const rz = o.rotation.z;
  sfx.tap(1, 'swing');
  tween(dur, (t) => { o.rotation.z = rz + Math.sin(t * Math.PI * 5) * amt * (1 - t); }, () => { o.rotation.z = rz; o.userData.busy = false; });
}

// ---------- 让一件普通物件也能点 ----------
// 按它的大小和位置选反应：挂在墙上的（画、相框、钟、袜子）左右摆；大件家具（书架、沙发）轻轻晃；地上和桌上的小东西蹦一下。
const _b = new THREE.Box3(), _t = new THREE.Box3(), _s = new THREE.Vector3();
export function makeTappable(o, floorY) {
  if (o.userData.tap || o.userData.noTap) return false;
  // 只按看得见的实体网格量大小（粒子、线不算），免得被一团光晕撑大
  o.updateMatrixWorld(true); _b.makeEmpty();
  o.traverse((m) => { if (m.isMesh && m.visible) { m.geometry.boundingBox || m.geometry.computeBoundingBox(); _t.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld); _b.union(_t); } });
  if (_b.isEmpty()) return false;
  _b.getSize(_s);
  const big = Math.max(_s.x, _s.y, _s.z);
  if (big > 12) return false;                                  // 墙、地板、天花板这类结构不算
  const kind = _b.min.y > floorY + 1.2 && _s.y < 3.5 ? 'swing' : big > 2.4 ? 'shake' : 'bounce';
  o.userData.keep = true;
  o.userData.tap = (ctx, p) => { react(o, kind, big); if (p) ctx.burst.emit(p, 16, '#ffe2a0', 1.3, 0.8); };
  return true;
}
function react(o, kind, size) {
  if (o.userData.busy) return;
  o.userData.busy = true;
  const p0 = o.position.clone(), r0 = o.rotation.clone();
  sfx.tap(size, kind);
  if (kind === 'swing') {
    tween(1.4, (t) => { o.rotation.z = r0.z + Math.sin(t * Math.PI * 5) * 0.16 * (1 - t); }, () => { o.rotation.copy(r0); o.userData.busy = false; });
  } else if (kind === 'shake') {
    tween(0.7, (t) => { o.rotation.y = r0.y + Math.sin(t * Math.PI * 6) * 0.035 * (1 - t); o.position.y = p0.y + ease.hop(t) * 0.06; }, () => { o.rotation.copy(r0); o.position.copy(p0); o.userData.busy = false; });
  } else {
    const h = Math.min(0.5, 0.2 + size * 0.15);
    tween(0.6, (t) => { o.position.y = p0.y + ease.hop(t) * h; o.rotation.y = r0.y + Math.sin(t * Math.PI * 2) * 0.3; }, () => { o.position.copy(p0); o.rotation.copy(r0); o.userData.busy = false; });
  }
}
