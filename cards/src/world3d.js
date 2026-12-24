// 舞台：雪坡黄昏那一幕（和记忆树的圣诞场景同一套模型和画法），树上挂着大家写的卡片。
// 镜头有三个位置：home 看全景（可以自由转、拉近），mailbox 推到信箱前，tree 靠近树。
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { install, gradePass, look, setLook, sunDir } from '../../src/anime.js';
import { Interact, sfx, tween, ease } from '../../src/interact.js';
import { buildTreeData, envelope, rim, BASE, H, } from '../../src/tree.js';
import { themeById } from '../../src/themes.js';
import { treeCore } from '../../src/world.js';
import { buildTopper } from '../../src/topper.js';
import { shengdan } from '../../src/places.js';
import { stock } from '../../src/models.js';
import { COVERS, RETIRED } from './words.js';

const V3 = THREE.Vector3, clamp = THREE.MathUtils.clamp;
const small = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 600;
for (const k of Object.keys(sfx)) sfx[k] = () => {};      // 点东西不出声；要出的两声在 sound.js
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DEBUG = new URLSearchParams(location.search).has('debug');
const MAXC = small ? 12 : 18;

export class World {
  constructor(box, on) {
    install(); setLook('shengdan'); this.hold = true; this.want = this.got = 0;
    { const m = THREE.DefaultLoadingManager, a = m.itemStart, b = m.itemEnd; m.itemStart = (u) => { this.want++; a(u); }; m.itemEnd = (u) => { this.got++; b(u); }; }
    this.on = on; this.view = 'intro'; this.paused = false; this.cards = []; this.ready = false;
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: DEBUG });
    r.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2)); r.setSize(innerWidth, innerHeight);
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping; box.append(r.domElement);
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.3, 200);
    this.u = { uTime: { value: 0 }, uProg: { value: 0 }, uScale: { value: 1 }, uFocal: { value: 1 }, uFade: { value: 1 }, uFireFade: { value: 1 }, uFallCol: { value: new THREE.Color('#eaf4ff') }, uDay: { value: look().day }, uDusk: { value: look().dusk } };
    this.root = new THREE.Group(); this.scene.add(this.root); this.scene.fog = new THREE.FogExp2(0x0b1224, 0);
    this.tap = new Interact(); this.scene.add(this.tap.burst.points);
    this.s = { rot: 0, rotT: 0, tilt: 0.42, tiltT: 0.42, dist: 0, distT: 0, pan: new V3(), panT: new V3(), spin: 0, last: 0 };
    this.portrait = innerWidth / innerHeight < 0.8;
    this.buildTree(); this.buildPlace(); this.post(); this.size(); this.go('intro', true); this.input();
    this.timer = new THREE.Timer(); this.slow = { t: 0, n: 0, at: 0, q: 0 };
    this.frame = this.frame.bind(this);
    if (!DEBUG) requestAnimationFrame(this.frame); else window.__w = this;
  }
  // 模型、天空、照片全部下完，显卡也把画面备好了，才算准备好（最多等 25 秒）。这期间不画，留着力气给开场动画；progress 报进度
  async load(progress) {
    const t0 = performance.now(), nap = (ms) => new Promise((r) => setTimeout(r, ms)), late = () => performance.now() - t0 > 25000; let calmed = 0;
    while (!late()) { const done = stock.got + stock.bad, k = Math.min(done / Math.max(1, stock.want), this.got / Math.max(1, this.want)); progress(k * 0.86); calmed = performance.now() - t0 > 500 && done >= stock.want && this.got >= this.want ? calmed + 1 : 0; if (calmed > 4) break; await nap(70); }
    await Promise.race([this.renderer.compileAsync(this.scene, this.camera).catch(() => {}), nap(9000)]); progress(0.93);
    this.hold = false; for (let i = 0; i < 6; i++) { if (DEBUG) this.frame(); await new Promise((r) => requestAnimationFrame(r)); progress(0.94 + i * 0.01); } await nap(60); this.ready = true;
  }

  // ---------- 树 ----------
  buildTree() {
    const t = themeById('shengdan'), tree = this.tree = new THREE.Group(), N = small ? 11000 : 22000, d = buildTreeData(t, N), g = new THREE.BufferGeometry();
    for (const [k, a, n] of [['position', d.tree, 3], ['aColor', d.color, 3], ['aSize', d.size, 1], ['aSeed', d.seed, 1], ['aTwinkle', d.twinkle, 1], ['aFace', d.face, 1]]) g.setAttribute(k, new THREE.BufferAttribute(a, n));
    const dots = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec3 aColor; attribute float aSize, aSeed, aTwinkle, aFace; uniform float uTime, uScale; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; float b = 0.5 + 0.5 * sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 80.0);
          gl_PointSize = aFace > 0.5 ? 0.0 : aSize * uScale / -mv.z; vC = aFace > 0.5 ? vec3(0.0) : aColor * mix(1.0, 0.3 + 0.9 * b, aTwinkle); }`,
      fragmentShader: 'varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; float g = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC * (g * 0.55 + smoothstep(0.18, 0.0, d) * 0.9), g); }' }));
    dots.frustumCulled = false;
    const core = treeCore(envelope, H, BASE), [leaf, , balls] = core.children; leaf.material.color.set('#3f9a86'); core.material.color.copy(leaf.material.color).multiplyScalar(0.16);
    const cs = ['#e8364a', '#f4b63c', '#4f7df0', '#f6e6d2', '#e8364a', '#f08a5a'].map((c) => new THREE.Color(c)); for (let i = 0; i < balls.count; i++) balls.setColorAt(i, cs[i % cs.length]); balls.instanceColor.needsUpdate = true;
    for (const o of [core, ...core.children]) { o.material.opacity = 1; o.castShadow = true; }
    this.topper = new THREE.Group(); this.topper.position.y = BASE + H + 0.5; this.topper.add(buildTopper(t));
    tree.add(core, this.topper, dots); this.scene.add(tree);
    this.hang = new THREE.Group(); tree.add(this.hang);
    this.paper = new THREE.MeshBasicMaterial({ color: '#efe6d6' }); this.cord = new THREE.MeshBasicMaterial({ color: '#b8323a' });
    this.boxG = new THREE.BoxGeometry(0.94, 0.80, 0.02); this.picG = new THREE.PlaneGeometry(0.86, 0.72); this.cordG = new THREE.CylinderGeometry(0.008, 0.008, 0.34, 5);
    const loader = new THREE.TextureLoader(); this.tex = {}; this.pics = {};
    this.map = (id, src = `./img/cover-${id}-s.webp`) => { if (!this.tex[id]) { const x = this.tex[id] = loader.load(src); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 4; } return this.tex[id]; };
  }
  // 把一批卡片挂到树上：从下到上绕着圈挂，避开最顶和最底；list 里的顺序就是挂的顺序
  setCards(list) {
    for (const c of this.cards) this.hang.remove(c.g); this.cards = [];
    const l = list.slice(0, MAXC); l.forEach((data, j) => this.cards.push(this.makeCard(data, j, l.length)));
  }
  // 一张卡的封面贴图：用到哪张下哪张。自己的照片按卡片的编号记
  texOf(c) { return c.cover === 'photo' ? this.map(c.id, c.photo) : this.map([...COVERS, ...RETIRED].some((x) => x.id === c.cover) ? c.cover : 'redball'); }
  picOf(c) { const x = this.texOf(c); return this.pics[x.uuid] ||= new THREE.MeshBasicMaterial({ map: x }); }
  makeCard(data, j, n) {
    const g = new THREE.Group(), c = new THREE.Group(), box = new THREE.Mesh(this.boxG, this.paper), k = small ? 0.86 : 0.78; box.position.y = -0.42;
    for (const s of [1, -1]) { const p = new THREE.Mesh(this.picG, this.picOf(data)); p.position.set(0, -0.42, s * 0.012); if (s < 0) p.rotation.y = Math.PI; c.add(p); }
    const cord = new THREE.Mesh(this.cordG, this.cord); cord.position.set(0, 0.14, -0.03); cord.rotation.x = -0.15; c.add(box, cord); c.rotation.x = 0.10; c.scale.setScalar(k); g.add(c);
    const t = 0.13 + 0.56 * (j + 0.5) / n, a = j * 2.39996 + 0.9, r = rim(t) + 0.40; g.position.set(Math.cos(a) * r, BASE + t * H + 0.25, Math.sin(a) * r); g.rotation.y = Math.PI / 2 - a;
    const o = { data, g, c, k, ph: j * 1.7, hid: false }; g.userData.tap = () => this.on.card(data); g.userData.easy = true; g.userData.noPulse = true; this.hang.add(g); return o;
  }
  find(id) { return this.cards.find((c) => c.data.id === id); }
  // 卡片离开、回到树上
  hide(id, on = true) { const c = this.find(id); if (c) { c.hid = on; c.g.visible = !on; if (!on) { c.g.visible = true; tween(0.5, (t) => c.c.scale.setScalar(c.k * (0.4 + 0.6 * ease.out(t)))); } } }
  // 正对着镜头、还没看过的那一张
  nearest(ok) { const v = new V3(); let b = null, bz = 1e9; for (const c of this.cards) { if (c.hid || !ok(c.data)) continue; const z = c.g.getWorldPosition(v).distanceTo(this.camera.position); if (z < bz) { bz = z; b = c; } } return b; }
  // 一张卡片在屏幕上的位置和大小；被树挡住或在画面外时返回大致位置
  spot(id) {
    const c = this.find(id), W = innerWidth, Hh = innerHeight; if (!c) return { x: W / 2, y: Hh * 0.45, w: 40 };
    const v = c.c.localToWorld(new V3(0, -0.42, 0)), d = v.distanceTo(this.camera.position); v.project(this.camera);
    return { x: clamp((v.x + 1) / 2 * W, 0, W), y: clamp((1 - v.y) / 2 * Hh, 0, Hh), w: 0.94 * c.k * Hh / 2 / Math.tan(Math.PI / 8) / d };
  }

  // ---------- 风景 ----------
  buildPlace() {
    if (this.place) { this.root.remove(this.place); this.place.traverse((o) => { if (o.userData.shared) return; if (o.isInstancedMesh) o.dispose(); if (o.isLight) o.shadow?.map?.dispose(); if (o.geometry && !o.userData.sculpt) o.geometry.dispose(); }); }
    const g = this.place = shengdan(this.u, small, this.portrait); this.root.add(g);
    // 信箱口的几张小照片换成贺卡封面；点信箱去写卡
    const slots = g.userData.slots; slots.forEach(({ o, pic }, i) => { const id = ['street', 'porch', 'redball'][i % 3]; pic.material.map = pic.material.emissiveMap = this.map(id); pic.material.needsUpdate = true; o.userData.noTap = true; });
    this.box = slots[0]?.o.parent; if (this.box) { this.box.userData.tap = () => this.on.mailbox(); this.box.userData.noPulse = true; }
    this.lit = []; g.traverse((o) => { if (o.isLight && o.castShadow) { o.shadow.autoUpdate = false; this.lit.push(o); } }); this.shadowN = 0;
  }
  mailPoint() { const v = new V3(0, 1.72, 0.55); if (this.box) { this.box.updateWorldMatrix(true, false); this.box.localToWorld(v); } return v; }
  mailSpot() { const v = this.mailPoint(); const p = v.clone().project(this.camera), d = v.distanceTo(this.camera.position); return { x: (p.x + 1) / 2 * innerWidth, y: (1 - p.y) / 2 * innerHeight, w: 0.55 * innerHeight / 2 / Math.tan(Math.PI / 8) / d }; }
  mailHop() { const b = this.box; if (!b) return; const y = b.position.y; this.tap.burst.emit(this.mailPoint(), 90, '#ffd27a', 2.0, 1.8); tween(0.6, (t) => { b.position.y = y + ease.hop(t) * 0.16; b.rotation.z = Math.sin(t * Math.PI * 4) * 0.06 * (1 - t); }, () => { b.position.y = y; b.rotation.z = 0; }); }
  sparkle(id) { const c = this.find(id); if (c) this.tap.burst.emit(c.g.getWorldPosition(new V3()), 60, '#ffd98a', 1.8, 1.2); }

  // ---------- 镜头 ----------
  fit() { const a = innerWidth / innerHeight; return a < 0.8 ? 15 / Math.max(a, 0.42) * 0.78 * 0.75 : 15.9; }
  go(view, now) {
    this.view = view; const s = this.s, p = this.portrait, turn = (r) => { s.rotT = r + Math.round((s.rot - r) / (2 * Math.PI)) * 2 * Math.PI; };
    if (view === 'intro') { s.distT = this.fit() * 1.32; s.tiltT = 0.30; turn(-0.5); s.panT.set(0, 0.5, 0); }
    if (view === 'home') { s.distT = this.fit(); s.tiltT = 0.03; turn(0); s.panT.set(0, p ? 0.5 : 0.22, 0); }
    if (view === 'tree') { s.distT = p ? 11.5 : 10.5; s.tiltT = 0.10; s.panT.set(0, p ? 0 : -0.3, 0); }
    if (view === 'mailbox') { const r = -0.5, m = this.box ? this.box.position : new V3(4, 0, 0); s.distT = p ? 7.6 : 7.0; s.tiltT = 0.12; turn(r); s.panT.set(m.x * Math.cos(r) + m.z * Math.sin(r), -1.75, 0); }   // 转一点，信箱侧过来，雪人不挡在前面
    s.last = performance.now(); if (now) { s.dist = s.distT; s.tilt = s.tiltT; s.rot = s.rotT; s.pan.copy(s.panT); }
  }
  input() {
    const el = this.renderer.domElement, P = new Map(), s = this.s; let down = null, span = 0, v = 0;
    const spanOf = () => { const [a, b] = [...P.values()]; return Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)); }, zoom = (k) => { if (this.view === 'home') s.distT = clamp(s.distT * k, 5.4, this.fit() * 1.5); };
    el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); P.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (P.size === 1) down = { x: e.clientX, y: e.clientY, drag: false }; else { down = null; span = spanOf(); } });
    el.addEventListener('pointermove', (e) => {
      const p = P.get(e.pointerId); if (!p) { if (e.pointerType === 'mouse') { const h = this.tap.hit(this.tree, e.clientX, e.clientY, this.camera) || this.tap.hit(this.root, e.clientX, e.clientY, this.camera); el.style.cursor = h ? 'pointer' : ''; } return; }
      const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      if (P.size === 2) { const n = spanOf(); zoom(span / n); span = n; } else if (down) {
        if (!down.drag) { if (Math.hypot(e.clientX - down.x, e.clientY - down.y) < (e.pointerType === 'mouse' ? 6 : 12)) return; down.drag = true; }
        const d = dx * 3.4 / Math.max(420, el.clientWidth * 0.75); v = v * 0.6 + d * 0.4; s.rotT += d; s.spin += d; s.tiltT = clamp(s.tiltT + dy * 0.004, -0.12, 0.86); }
      s.last = performance.now();
    });
    const up = (e) => { P.delete(e.pointerId); if (down?.drag && performance.now() - s.last < 60 && !calm) { const k = clamp(v * 7, -0.9, 0.9); s.rotT += k; s.spin += k; } v = 0;
      if (down && !down.drag && !P.size && e.type === 'pointerup') { const ctx = { burst: this.tap.burst, camera: this.camera, scenes: { group: this.root }, pickPhoto: () => { const c = this.on.gift(); return c && { map: this.texOf(c), open: () => this.on.card(c) }; } }, t = e.pointerType !== 'mouse';
        if (!this.tap.tap(this.tree, e.clientX, e.clientY, this.camera, ctx, t)) this.tap.tap(this.root, e.clientX, e.clientY, this.camera, ctx, t); }
      if (!P.size) down = null; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(clamp(e.deltaMode === 1 ? e.deltaY * 30 : e.deltaY, -200, 200) * 0.0018)); }, { passive: false });
    addEventListener('resize', () => { const p = innerWidth / innerHeight < 0.8; if (small && Math.abs(innerWidth - this.w0) < 2) return this.size(); if (p !== this.portrait) { this.portrait = p; this.buildPlace(); } this.size(); this.go(this.view); });
  }

  // ---------- 画面 ----------
  post() {
    const c = this.comp = new EffectComposer(this.renderer); c.renderTarget1.samples = c.renderTarget2.samples = 4; c.addPass(new RenderPass(this.scene, this.camera));
    const b = this.bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.22, 0.4, look().bloom), m = b.materialHighPassFilter, line = 'float v = luminance( texel.xyz );';
    if (m.fragmentShader.includes(line)) m.fragmentShader = m.fragmentShader.replace(line, `if (any(isnan(texel)) || any(isinf(texel))) texel = vec4(0.0); texel = clamp(texel, 0.0, 12.0); ${line}`);   // 无效的像素不许进辉光，否则会闪屏
    c.addPass(b); this.grade = gradePass(); c.addPass(this.grade); c.addPass(new OutputPass());
  }
  size() {
    const w = innerWidth, h = this.h0 && small && Math.abs(w - this.w0) < 2 ? Math.max(innerHeight, this.h0) : innerHeight; this.w0 = w; this.h0 = h;   // 手机弹出键盘时画面不跟着缩
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.renderer.setSize(w, h); this.comp.setPixelRatio(this.renderer.getPixelRatio()); this.comp.setSize(w, h); if (small) this.bloom.resolution.set(w / 2, h / 2);
    this.u.uScale.value = this.tap.burst.points.material.uniforms.uScale.value = this.renderer.getPixelRatio() * h * 0.5; this.u.uFocal.value = this.u.uScale.value / Math.tan(Math.PI / 8);
  }
  // 手机跟不上时自动把画质降一档
  watch(now) { const q = this.slow, d = now - q.at; q.at = now; if (q.q > 2 || d > 400 || !this.ready) return; q.t += d; if (++q.n < 90) return; const a = q.t / q.n; q.t = q.n = 0; if (a < 27) return; q.q++; this.renderer.setPixelRatio(Math.max(1, this.renderer.getPixelRatio() * 0.8)); this.size(); }
  frame() {
    if (!DEBUG) requestAnimationFrame(this.frame); if (this.hold) return;
    const now = performance.now(); this.odd = !this.odd; if (this.paused && this.odd) return;      // 贺卡铺在前面时背景画一半的帧数，省电
    this.timer.update(); if (!this.paused) this.watch(now); else this.slow.at = now;
    const dt = Math.min(this.timer.getDelta(), 0.05), s = this.s, u = this.u, cam = this.camera, g = this.place; u.uTime.value += dt; const t = u.uTime.value;
    this.tap.update(dt);
    if (now - s.last > 2500 && this.view !== 'mailbox') s.spin += (calm ? 0 : this.view === 'tree' ? 0.05 : 0.10) * dt;
    const slow = this.view === 'home' && now - s.last < 3500 && now - s.last > 100 || this.view !== 'home' ? 2.6 : 6, k = Math.min(1, dt * slow);
    s.rot += (s.rotT - s.rot) * k; s.tilt += (s.tiltT - s.tilt) * k; s.dist += (s.distT - s.dist) * k; s.pan.lerp(s.panT, k); this.spinV = (this.spinV ?? 0) + (s.spin - (this.spinV ?? 0)) * k;
    this.tree.rotation.y = this.spinV; this.topper.rotation.y = -this.spinV;
    for (const c of this.cards) c.c.rotation.z = Math.sin(t * 1.1 + c.ph) * 0.05;
    const a = Math.asin(0.4 / s.dist) + s.tilt, ty = 0.2 + s.pan.y, c = Math.cos(s.rot), n = Math.sin(s.rot), y = ty + Math.sin(a) * s.dist, z = Math.cos(a) * s.dist, f = g.userData.floor?.(s.pan.x * c - z * n, s.pan.x * n + z * c) ?? -9;
    cam.position.set(s.pan.x, Math.max(y, f + 0.75), z); cam.lookAt(s.pan.x, ty, 0);
    if (DEBUG && this.eye) { cam.position.set(...this.eye[0]); cam.lookAt(new V3(...this.eye[1])); cam.fov = this.eye[2]; cam.updateProjectionMatrix(); }
    const turned = Math.abs(g.rotation.y - s.rot) > 1e-4; g.rotation.y = s.rot;
    const { fog, lights } = g.userData; this.scene.fog.density = fog[1]; this.scene.fog.color.copy(fog[0]); for (const q in lights) lights[q][0].intensity = lights[q][1];
    g.userData.daylight(u.uDay.value, u.uDusk.value, 1); g.userData.tick(dt, t);
    const redraw = turned || this.shadowN++ % 5 === 0; for (const l of this.lit) l.shadow.needsUpdate = redraw;
    cam.updateMatrixWorld(); const v = sunDir(new V3()).multiplyScalar(150).applyAxisAngle(new V3(0, 1, 0), s.rot).add(cam.position).project(cam), q = this.grade.uniforms; q.uS.value.set(v.x * 0.5 + 0.5, v.y * 0.5 + 0.5); q.uAsp.value = cam.aspect; q.uK.value = v.z < 1 ? look().rays : 0;
    this.comp.render();
  }
}

