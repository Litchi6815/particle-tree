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
let ac = null, master = null;
function audio() {
  if (!ac) {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return null;
    ac = new A(); master = ac.createGain(); master.gain.value = 0.5; master.connect(ac.destination);
  }
  if (ac.state === 'suspended') ac.resume();
  return ac;
}
function tone(f, t0, dur, { type = 'sine', vol = 0.2, attack = 0.005, partials = null } = {}) {
  const g = ac.createGain(); g.connect(master);
  g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + attack); g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
  for (const [m, v] of partials || [[1, 1]]) {
    const o = ac.createOscillator(), og = ac.createGain(); o.type = type; o.frequency.value = f * m; og.gain.value = v;
    o.connect(og); og.connect(g); o.start(t0); o.stop(t0 + dur + 0.05);
  }
}
const NOTE = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880, C6: 1046.5 };
// 《铃儿响叮当》副歌（1857 年的老歌，公有领域），八音盒音色：高八度、带金属泛音
const JINGLE = 'E5 E5 E5- E5 E5 E5- E5 G5 C5 D5 E5-- F5 F5 F5 F5 F5 E5 E5 E5 E5 D5 D5 E5 D5- G5-';
export const sfx = {
  musicBox() {
    if (!audio()) return 0;
    let t = ac.currentTime + 0.05; const beat = 0.24;
    for (const tok of JINGLE.split(' ')) {
      const n = tok.replace(/-/g, ''), len = 1 + (tok.length - n.length);
      tone(NOTE[n] * 2, t, 1.6, { vol: 0.12, partials: [[1, 1], [2.76, 0.25], [5.4, 0.08]] });
      t += beat * len;
    }
    return t - ac.currentTime;
  },
  whistle() {
    if (!audio()) return;
    const t = ac.currentTime + 0.02;
    for (const [f, d] of [[620, 0], [740, 0], [930, 0]]) {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f * 0.96, t); o.frequency.linearRampToValueAtTime(f, t + 0.08);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.06, t + 0.06); g.gain.setValueAtTime(0.06, t + 0.5); g.gain.linearRampToValueAtTime(0, t + 0.75 + d);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.8);
    }
  },
  chime() { if (!audio()) return; const t = ac.currentTime + 0.02; [NOTE.C6, NOTE.G5 * 2, NOTE.E5 * 2].forEach((f, i) => tone(f, t + i * 0.07, 1.2, { vol: 0.08, partials: [[1, 1], [2.4, 0.2]] })); },
  pop() { if (!audio()) return; const t = ac.currentTime + 0.01; const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(220, t + 0.15);
    g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18); o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.2); },
  boop(size = 1) {   // 普通物件被点：一声木质的“咚”，东西越大音越低
    if (!audio()) return;
    const t = ac.currentTime + 0.01, f = 520 / Math.max(0.6, Math.min(3, size)) * (0.9 + Math.random() * 0.2);
    tone(f, t, 0.35, { vol: 0.09, partials: [[1, 1], [2.3, 0.3], [4.1, 0.1]] });
  },
  click() { if (!audio()) return; const t = ac.currentTime + 0.01; tone(1800, t, 0.05, { type: 'square', vol: 0.03 }); tone(900, t + 0.03, 0.05, { type: 'square', vol: 0.02 }); },
  whoosh() {
    if (!audio()) return;
    const t = ac.currentTime + 0.01, n = ac.sampleRate * 0.8, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = 900; g.gain.value = 0.25;
    s.connect(f); f.connect(g); g.connect(master); s.start(t);
  },
};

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
  tap(root, x, y, camera, ctx) {
    const h = this.hit(root, x, y, camera);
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
  if (sound) sfx.pop();
  tween(dur, (t) => {
    o.position.y = y0 + ease.hop(t) * height;
    o.rotation.y = ry + Math.sin(t * Math.PI * 2) * 0.25;
  }, () => { o.position.y = y0; o.rotation.y = ry; o.userData.busy = false; });
}
export function wiggle(o, amt = 0.25, dur = 0.7) {
  if (o.userData.busy) return;
  o.userData.busy = true;
  const rz = o.rotation.z;
  sfx.pop();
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
  sfx.boop(size);
  if (kind === 'swing') {
    tween(1.4, (t) => { o.rotation.z = r0.z + Math.sin(t * Math.PI * 5) * 0.16 * (1 - t); }, () => { o.rotation.copy(r0); o.userData.busy = false; });
  } else if (kind === 'shake') {
    tween(0.7, (t) => { o.rotation.y = r0.y + Math.sin(t * Math.PI * 6) * 0.035 * (1 - t); o.position.y = p0.y + ease.hop(t) * 0.06; }, () => { o.rotation.copy(r0); o.position.copy(p0); o.userData.busy = false; });
  } else {
    const h = Math.min(0.5, 0.2 + size * 0.15);
    tween(0.6, (t) => { o.position.y = p0.y + ease.hop(t) * h; o.rotation.y = r0.y + Math.sin(t * Math.PI * 2) * 0.3; }, () => { o.position.copy(p0); o.rotation.copy(r0); o.userData.busy = false; });
  }
}
