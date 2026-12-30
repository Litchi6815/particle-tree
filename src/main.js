// 四季粒子树 — 主程序
// 每个粒子有“树上位置”和“散开位置”两个坐标，在着色器里按进度插值。
// 换主题时：先散开 → 替换颜色和形状 → 再聚合，切换本身就是一段动画。
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { install as installAnime, gradePass, look, sunDir } from './anime.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Interact, sfx, useAudioContext } from './interact.js';
import { THEMES, SEASON_IDS, FESTIVAL_IDS, pickTheme, themeById, nextFestival, festivalDate } from './themes.js';
import { buildTreeData, scatterPoint, envelope, BASE, H as TREE_H, R as TREE_R } from './tree.js';
import { Fireworks } from './effects.js';
import { Greeting, setBuiltinText } from './greeting.js';
import { Ceremony } from './ceremony.js';
import { CALENDAR } from './calendar.js';
import { treeCore } from './world.js';
import { buildTopper } from './topper.js';
import { SceneSet, placeName } from './scenes.js';
import { stock } from './models.js';
import { openStore, processFile, samplePhotos, Polaroids, treeMax, isVideoFile } from './photos.js';
import { Wall, Backdrop } from './wall.js';
import { Film, pickForFilm } from './film.js';
import { makeCard } from './postcard.js';
import { initJournal } from './journal.js';
import { Pager } from './viewer.js';
import { initBack } from './back.js';
import { FRAMES, frameOf, defaultFrame, setDefaultFrame } from './frames.js';
import { MOODS, moodOf, fmtDate, ago, onThisDay, groupByMonth, monthName, toInputDate, fromInputDate, pickForTree } from './memories.js';

const $ = (id) => document.getElementById(id);
const isSmall = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 600;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const N = isSmall ? 14000 : 26000;

installAnime();   // 要在任何材质编译之前

// ---------- 渲染器 / 场景 ----------
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, isSmall ? 1.75 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;          // 只有小屋里的灯投影，其它场景没有投影灯，不花这个开销
renderer.shadowMap.type = THREE.PCFShadowMap;
$('stage').appendChild(renderer.domElement);

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.3, 200);

const fitDistance = () => { const a = innerWidth / innerHeight; return a < 0.8 ? 15 / Math.max(a, 0.42) * 0.78 : 15.9; };
let camDist = fitDistance(), camZ = camDist;
camera.position.set(0, 0.6, camDist);
// 散开时可以拉近看照片：pan 是镜头对准的位置（缩放时让鼠标/手指下的照片保持不动）
const pan = new THREE.Vector2(), panCur = new THREE.Vector2();
const cardZ = () => (state.scattered ? photos.Zf : 1.5);      // 照片在哪个深度上：缩放和平移按这个深度跟手
// 能自由看的场景（userData.free）：镜头绕着树整圈转、能俯看仰看、能走近
const free = () => !!scenes?.current?.userData.free;
const minDist = () => (state.scattered ? photos.Zf + (fitDistance() - photos.Zf) * 0.3 : free() ? 4.6 : 8);
const maxDist = () => { const k = scenes?.current?.userData.maxZoom; return k ? fitDistance() * k : Math.max(30, fitDistance() * 1.3); };
const tiltMin = () => scenes?.current?.userData.tiltMin ?? -0.5;
function panLimit(d) { return THREE.MathUtils.clamp((fitDistance() - d) / (fitDistance() - 3), 0, 1) * 7; }
function zoomAt(factor, sx, sy) {
  const d0 = camDist, d1 = THREE.MathUtils.clamp(d0 * factor, minDist(), maxDist());
  if (d1 === d0) return;
  const k = Math.tan(THREE.MathUtils.degToRad(22.5)), a = innerWidth / innerHeight;
  const nx = sx / innerWidth * 2 - 1, ny = 1 - sy / innerHeight * 2;
  const h0 = Math.max(d0 - cardZ(), 0.5) * k, h1 = Math.max(d1 - cardZ(), 0.5) * k;
  const px = pan.x + nx * h0 * a, py = pan.y + ny * h0;
  pan.set(px - nx * h1 * a, py - ny * h1);
  camDist = d1;
  clampPan();
}
function clampPan() { const L = panLimit(camDist); if (pan.length() > L) pan.setLength(L); }
function panBy(dx, dy) {
  const s = 2 * Math.max(camDist - cardZ(), 0.5) * Math.tan(THREE.MathUtils.degToRad(22.5)) / innerHeight;
  pan.x -= dx * s; pan.y += dy * s;
  clampPan();
}

const tree = new THREE.Group();
let treePoints = null;   // 树的发光粒子（拆礼物时树逐盏亮起，其它挂件等亮完再出现）
const interact = new Interact();               // 小屋里能点的东西
scene.add(interact.burst.points);
const polaroids = new Polaroids(isSmall);   // 树上挂的拍立得
tree.add(polaroids.group);
scene.add(tree);

const uniforms = {
  uTime: { value: 0 },
  uProg: { value: 0 },               // 0 = 树，1 = 散开
  uScale: { value: renderer.getPixelRatio() * innerHeight * 0.5 },
  uFocal: { value: 0 },             // 每单位距离对应多少像素，用来让照片粒子刚好拼满
};
const updateFocal = () => { uniforms.uFocal.value = renderer.getPixelRatio() * innerHeight / 2 / Math.tan(THREE.MathUtils.degToRad(22.5)); };
updateFocal();

// ---------- 树的粒子 ----------
const particleVert = /* glsl */`
  attribute vec3 aTree;
  attribute vec3 aScatter;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aSeed;
  attribute float aTwinkle;
  attribute float aFace;
  uniform float uTime, uProg, uScale, uTreeRot, uReveal;
  varying vec3 vColor;
  varying float vAlpha;
  vec3 rotY(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(c*p.x + s*p.z, p.y, -s*p.x + c*p.z); }
  void main(){
    float p = clamp(uProg * 1.5 - aSeed * 0.5, 0.0, 1.0);
    float e = p * p * (3.0 - 2.0 * p);
    vec3 t = aTree;
    if (aFace > 0.5) t = rotY(t, -uTreeRot);          // 树顶装饰抵消树的转动，始终正对镜头
    t.xz *= 1.0 + 0.02 * sin(uTime * 1.3 + aTree.y * 1.7);
    vec3 s = aScatter + 0.35 * vec3(sin(uTime * 0.45 + aSeed * 40.0), cos(uTime * 0.38 + aSeed * 31.0), sin(uTime * 0.41 + aSeed * 23.0));
    vec3 pos = rotY(mix(t, s, e), e * (1.0 - e) * 3.0 * (aSeed - 0.3));
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float blink = 0.5 + 0.5 * sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 80.0);
    gl_PointSize = aSize * uScale / -mv.z * (1.0 + 0.25 * e);
    vColor = aColor * mix(1.0, 0.3 + 0.9 * blink, aTwinkle);
    vAlpha = (1.0 - 0.35 * e) * (aFace > 0.5 ? smoothstep(0.02, 0.3, e) : 1.0);   // 树顶的图案聚拢时由实物装饰代替
    // 拆礼物时树从下到上一盏盏亮起：uReveal 从 0 走到 1（平时是 9，全亮）
    float th = (aTree.y + 3.6) / 7.2 * 0.92 + aSeed * 0.08, since = uReveal - th;
    float lit = smoothstep(0.0, 0.03, since);
    vColor *= mix(0.04, 1.0, lit) + 1.6 * lit * exp(-max(since, 0.0) * 22.0);
    vAlpha *= lit;   // 没亮到的地方完全不显示（彩球也一样），从下往上一盏盏出现
  }
`;
uniforms.uTreeRot = { value: 0 };
uniforms.uReveal = { value: 9 };
const particleFrag = /* glsl */`
  varying vec3 vColor;
  varying float vAlpha;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float glow = smoothstep(0.5, 0.0, d), core = smoothstep(0.18, 0.0, d);
    gl_FragColor = vec4(vColor * (glow * 0.55 + core * 0.9), vAlpha * glow);
  }
`;

const treeGeo = new THREE.BufferGeometry();
{
  const scatter = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) scatter.set(scatterPoint(), i * 3);
  const attr = (name, size) => treeGeo.setAttribute(name, new THREE.BufferAttribute(new Float32Array(N * size), size));
  treeGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  attr('aTree', 3); attr('aColor', 3); attr('aSize', 1); attr('aSeed', 1); attr('aTwinkle', 1); attr('aFace', 1);
  treeGeo.setAttribute('aScatter', new THREE.BufferAttribute(scatter, 3));
  treeGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 30);
}
const treeMat = new THREE.ShaderMaterial({
  uniforms, vertexShader: particleVert, fragmentShader: particleFrag,
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
});
// 树身：亮背景下垫在发光的树下面的一层实色（颜色和不透明度按场景调，小屋里是深绿的“真树”）
const bodyUni = Object.assign({}, uniforms, { uBodyK: { value: new THREE.Vector3(0.75, 0.75, 0.75) }, uBodyA: { value: 0.75 } });
const treeBody = new THREE.Points(treeGeo, new THREE.ShaderMaterial({
  uniforms: bodyUni, vertexShader: particleVert,
  fragmentShader: particleFrag.replace('varying vec3 vColor;', 'uniform vec3 uBodyK;\n  uniform float uBodyA;\n  varying vec3 vColor;').replace('vAlpha * glow);', 'vAlpha * glow * uBodyA);').replace('vColor * (glow * 0.55 + core * 0.9)', 'vColor * uBodyK'),
  transparent: true, depthWrite: false,
}));
treeBody.visible = false;
treeBody.renderOrder = -1;
tree.add(treeBody);
const core = treeCore(envelope, TREE_H, BASE); core.userData.mirror = tree.userData.holdsTree = true;      // 水面要映出树时用（pool.js）
tree.add(core); core.traverse((o) => { if (o.material) o.material.defines = { ...o.material.defines, VANISH: 1 }; });      // 散开时一片片化掉（anime.js 的 VANISH）
const topper = new THREE.Group(); topper.position.y = BASE + TREE_H + 0.5; tree.add(topper);   // 树顶的装饰，换主题时重做
treePoints = new THREE.Points(treeGeo, treeMat);
tree.add(treePoints);
// 树在地板/冰面上的倒影：同一份粒子上下翻转，画得很淡（只在小屋里出现）
const reflUniforms = Object.assign({}, uniforms, { uRefl: { value: 0 } });
const reflection = new THREE.Points(treeGeo, new THREE.ShaderMaterial({
  uniforms: reflUniforms, vertexShader: particleVert,
  fragmentShader: particleFrag.replace('uniform float', 'uniform float uRefl;\n  uniform float').replace('varying vec3 vColor;', 'uniform float uRefl;\n  varying vec3 vColor;').replace('vAlpha * glow);', 'vAlpha * glow) * uRefl;'),
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
}));
reflection.scale.y = -1;
reflection.position.y = 2 * (BASE - 0.15);
reflection.visible = false;
tree.add(reflection);

// ---------- 场景：每个节日一处地方，跟着主题换 ----------
const scenes = new SceneSet(uniforms, isSmall);
scene.add(scenes.group);
scene.fog = scenes.fog;
renderer.toneMapping = THREE.NoToneMapping;   // 颜色就是画出来的颜色，不再套电影感的色调
polaroids.setLit(true);
let lastSceneG = null;

// ---------- 照片 ----------
// 照片单独放一个场景，最后画在画面上，不会被辉光冲淡；背后的风景换成柔化过的一张
const photos = new Wall(isSmall, renderer), backdrop = new Backdrop(isSmall);
let photosOn = true;
let store = null, items = [], allItems = [];

// ---------- 辉光后期 ----------
const composer = new EffectComposer(renderer);
// 多重采样抗锯齿：窗棂、树枝这些细线不再一格一格地闪
composer.renderTarget1.samples = composer.renderTarget2.samples = 4;
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.7, 0.4, 0.18);
composer.addPass(bloom);
// 保险：万一哪个像素算出无效值或大得离谱，辉光的模糊会把它摊成整屏的白或黑（夏日的灯塔光柱出过这个问题）。
// 取亮部之前先把无效的去掉、把过亮的压到 12（各场景正常的灯和火都在 8 以内）
{
  const m = bloom.materialHighPassFilter, line = 'float v = luminance( texel.xyz );';
  if (m.fragmentShader.includes(line)) m.fragmentShader = m.fragmentShader.replace(line, `if (any(isnan(texel)) || any(isinf(texel))) texel = vec4(0.0);
    texel = clamp(texel, 0.0, 12.0); ${line}`);
  else console.warn('辉光的着色器变了，去掉无效像素的保险没有装上');
}
const grade = gradePass(); composer.addPass(grade);
composer.addPass(new OutputPass());
const DEBUG = new URLSearchParams(location.search).has('debug');
if (DEBUG) window.__t = { scene, renderer, bloom, scenes, THREE, camera, interact, sfx, useAudioContext, uniforms, get greeting() { return greeting; }, frame: () => frame(), get photos() { return photos; }, get pager() { return pager; }, get ceremony() { return ceremony; }, party: () => { partyUntil = uniforms.uTime.value + 40; }, get state() { return state; }, maxDist, setDist: (d) => { camDist = d; } };
if (isSmall) bloom.resolution.set(innerWidth / 2, innerHeight / 2);

// ---------- 主题 ----------
const state = { scattered: false, prog: 0, rotY: 0, targetRotY: 0, viewRot: 0, targetViewRot: 0, tilt: 0, targetTilt: 0, spin: 0, lastInput: 0, theme: null, pending: null };

const SNOWY = new Set(['shengdan', 'chunjie', 'dongzhi', 'winter']);
const TREE_COL = { shengdan: '#3f9a86', yuandan: '#3a8c94', chunjie: '#3f8f74', yuanxiao: '#3f8f80', qingming: '#6fae84', duanwu: '#4aa86a', qixi: '#6a86c0', zhongqiu: '#3f8a88', guoqing: '#4f9e62', chongyang: '#6a9a62', dongzhi: '#4a9490', spring: '#7ab87c', summer: '#3f9c7c', autumn: '#7a9850', winter: '#3f94a0' };
const BALLS = { yuandan: ['#f4c85a', '#e85a8a', '#6a8af4', '#f8ecd8'], chunjie: ['#e8303a', '#f4b63c', '#e8303a', '#ffd87a'], yuanxiao: ['#ff8a4a', '#f4c04a', '#e8404a', '#f8e4c0'], qingming: ['#f8d0dc', '#eaf4e0', '#b8e0b0', '#fff4d8'], duanwu: ['#e84a4a', '#f4c63c', '#4aa0e8', '#f4f4ec', '#8a5ad0'], qixi: ['#ff8ac8', '#ffd0ec', '#a8a0ff', '#ffe08a'], zhongqiu: ['#f4c85a', '#fff0c8', '#e8963c', '#8ab0e8'], guoqing: ['#e8303a', '#f8c83a', '#e8303a', '#ffe08a'], chongyang: ['#f4b63c', '#e8703a', '#c87ad0', '#ffe4a0'], spring: ['#ff9ac0', '#ffd0e0', '#fff4e8', '#ffb0a0', '#f8e08a'], summer: ['#ff7a5a', '#3ab0b8', '#ffd05a', '#fff0dc'], autumn: ['#e8702c', '#f0b83c', '#c8482a', '#f4dca0'], winter: ['#a8d0ff', '#f0f8ff', '#5a90e8', '#ffd88a'] };
function applyTheme(t) {
  const d = buildTreeData(t, N), a = treeGeo.attributes;
  a.aTree.array.set(d.tree); a.aColor.array.set(d.color); a.aSize.array.set(d.size);
  a.aSeed.array.set(d.seed); a.aTwinkle.array.set(d.twinkle); a.aFace.array.set(d.face);
  for (const k of ['aTree', 'aColor', 'aSize', 'aSeed', 'aTwinkle', 'aFace']) a[k].needsUpdate = true;

  scenes.setTheme(t);
  // 针叶：偏青的松绿打底，带一点主题色；下雪的场景枝头有积雪；彩球用主题的灯色
  const [leafM, cap, balls] = core.children; leafM.material.color.set(TREE_COL[t.id] || '#3f9a86'); cap.visible = SNOWY.has(t.id);
  { const cs = [...(BALLS[t.id] || ['#e8364a', '#f4b63c', '#4f7df0', '#f6e6d2', '#e8364a', '#f08a5a'])].map((c) => new THREE.Color(c)); for (let i = 0; i < balls.count; i++) balls.setColorAt(i, cs[i % cs.length]); balls.instanceColor.needsUpdate = true; }
  core.material.color.copy(leafM.material.color).multiplyScalar(0.16);
  { const b = scenes.current.userData.body; if (b) { bodyUni.uBodyK.value.set(...b[0]); bodyUni.uBodyA.value = b[1]; } }
  topper.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.map?.dispose(); o.material.dispose(); } }); topper.clear(); topper.add(buildTopper(t));
  bloom.strength = 0.22;

  document.documentElement.style.setProperty('--accent', t.topper?.kind === 'none' ? t.leaf[2] : (t.topper?.color || t.lights[0]));
  $('titleMain').textContent = t.title;
  $('titleMain').classList.toggle('long', t.title.length > 3);
  $('titleSub').textContent = innerWidth < 600 ? t.sub.replace(' · ', '\n') : t.sub;
  $('titleSub').className = /^[\x20-\x7e]+$/.test(t.sub) ? 'latin' : '';
  document.title = `${t.title} · 四季粒子树`;
  state.theme = t;
  updateCountdown();
  renderThemeMenu();
  document.body.classList.toggle('festive', canGreet(t));
  document.body.dataset.scene = t.id;
  if (!celebrating && !ceremony.running) {
    greeting.stop();
    greetReady.then(() => { if (state.theme === t && !offerGift(greetedOnce ? 300 : 1500)) greet(greetedOnce ? 600 : 1800); });
  }
  greetedOnce = true;
}
let greetedOnce = false;

// ---------- 节日粒子祝福 ----------
// 节日打开网站（或切到某个节日主题）时，光点飞来拼成祝福语，停一会儿后散开落回树上；点标题可以再看一遍。
// 清明不放（不是喜庆的日子），四季主题也不放。
// ---------- 场景素材的下载进度 ----------
let sceneOpen = false, stockT = 0, stockBase = 0;
const busy = () => stock.got + stock.bad < stock.want;
function settled(max) {
  return new Promise((ok) => { const t0 = performance.now(), look = () => { if ((performance.now() - t0 > 250 && !busy()) || performance.now() - t0 > max) ok(); else setTimeout(look, 80); }; look(); });
}
function showStock() {
  const all = stock.want - stockBase, got = stock.got + stock.bad - stockBase, el = $('stock');
  if (!sceneOpen) { if (all) $('loadingText').textContent = `正在布置场景 ${Math.round(got / all * 100)}%`; return; }
  clearTimeout(stockT);
  if (busy()) { stockT = setTimeout(() => { el.textContent = `正在布置场景 ${got}/${all}`; el.disabled = true; el.hidden = false; }, el.hidden ? 400 : 0); return; }
  stockBase = stock.got + stock.bad;
  if (stock.bad) { el.textContent = `有 ${stock.bad} 件没加载出来，点这里再试`; el.disabled = false; el.hidden = false; } else el.hidden = true;
}
stock.change = showStock;
$('stock').addEventListener('click', () => { stockBase -= stock.bad; stock.want -= stock.bad; stock.bad = 0; stockBase = stock.got; scenes.retry(); showStock(); });

const greeting = new Greeting(uniforms, isSmall);
setBuiltinText(Object.values(THEMES).map((t) => t.title + t.sub).join('') + Object.values(CALENDAR).map((y) => y.ganzhi + y.zodiac).join('') + '0123456789');
scene.add(greeting.points);
const canGreet = (t) => t && FESTIVAL_IDS.includes(t.id) && t.id !== 'qingming' && !reduceMotion;
let greetTimer = 0, customGreet = {};
const greetText = (t) => customGreet[t.id] ? giftLine(t, customGreet[t.id]) : { l1: t.title, l2: t.sub };   // 只写了名字或信、没写祝福语的，用默认那句
// 一打开就去取自己写的祝福（服务器上的，没有服务器就用这台设备上存的），取到了再放动画
const greetReady = (async () => {
  try {
    const r = location.protocol.startsWith('http') ? await fetch('api/greetings', { cache: 'no-cache' }) : null;
    if (r?.ok && (r.headers.get('content-type') || '').includes('json')) { customGreet = (await r.json()).greetings || {}; return; }
  } catch {}
  try { customGreet = JSON.parse(localStorage.getItem('tree-greetings') || '{}'); } catch {}
})();
function playGreeting(t, txt, opts) {
  return greeting.play(txt.l1, txt.l2, [t.topper?.color || t.lights[0], ...t.lights], camera, tree, opts);
}
function greet(delay = 0) {
  clearTimeout(greetTimer);
  const t = state.theme;
  if (!canGreet(t)) return;
  const tryPlay = async () => {
    await Promise.race([greetReady, new Promise((r) => setTimeout(r, 2500))]);
    if (state.theme !== t || greeting.playing) return;
    // 主题菜单还开着（刚在菜单里选了节日）、照片散开着，就等关掉、聚回来再放
    if (!sceneOpen || !menu.hidden || state.scattered || state.pending) { greetTimer = setTimeout(tryPlay, 400); return; }
    playGreeting(t, greetText(t));
  };
  greetTimer = setTimeout(tryPlay, delay);
}

// ---------- 拆礼物仪式 ----------
// 写了“给谁”或信的节日：树下浮着一封写着对方名字的信，点开后走完整的仪式（见 ceremony.js）；没写的节日只放粒子祝福
const ceremony = new Ceremony();
const hasGift = (d) => !!(d && (d.to || d.letter));
// 一层贴着镜头的暗幕：盖住屋子和星空，树、粒子字、烟花画在它上面
const veil = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, depthTest: false, depthWrite: false }));
veil.position.z = -0.5; veil.renderOrder = 100; veil.visible = false; veil.frustumCulled = false;
camera.add(veil); scene.add(camera);
// 祝福的光字出现时，把风景压暗一点，字在雪地、屋檐、白天的天空前面都看得清
const hush = new THREE.Mesh(veil.geometry, veil.material.clone()); hush.material.color.set('#060818'); hush.position.z = -0.5; hush.renderOrder = 49; hush.visible = false; hush.frustumCulled = false; camera.add(hush);
const fade = { from: 0, to: 0, t0: 0, dur: 1 }, revealTw = { on: false, t0: 0, dur: 1 };
const nowS = () => performance.now() / 1000;
function setVeil(v, ms) { fade.from = veil.material.opacity; fade.to = v; fade.t0 = nowS(); fade.dur = Math.max(0.01, ms / 1000); }
let raised = null;
function raiseTree(on) {   // 树和它上面的东西画到暗幕之上
  if (on && !raised) { raised = []; tree.traverse((o) => { raised.push([o, o.renderOrder]); o.renderOrder = o === treeBody ? 101 : 102; }); greeting.points.renderOrder = 110; party.points.renderOrder = 110; }
  if (!on && raised) { for (const [o, r] of raised) o.renderOrder = r; raised = null; greeting.points.renderOrder = 50; party.points.renderOrder = 0; }
}
let hiddenOrn = null;
function hideOrnaments(on) {   // 照片光球等挂件：树亮完之前先藏起来
  if (on && !hiddenOrn) { hiddenOrn = tree.children.filter((o) => o !== treePoints && o !== treeBody && o !== polaroids.group && o.visible); for (const o of hiddenOrn) o.visible = false; }
  if (!on && hiddenOrn) { for (const o of hiddenOrn) o.visible = true; hiddenOrn = null; }
}
function updateCeremonyFx() {
  const k = Math.min(1, (nowS() - fade.t0) / fade.dur), e = k * k * (3 - 2 * k);
  veil.material.opacity = fade.from + (fade.to - fade.from) * e;
  veil.visible = veil.material.opacity > 0.003;
  if (revealTw.on) {
    const r = Math.min(1, (nowS() - revealTw.t0) / revealTw.dur);
    uniforms.uReveal.value = -0.05 + 1.2 * r;
    if (r >= 1) { revealTw.on = false; uniforms.uReveal.value = 9; photosOn = true; polaroids.hold = false; hideOrnaments(false); }
  }
}
// 照片的大图地址：服务器上的直接用，本机存的转成临时地址，示例照片现画一张
async function photoUrl(it) {
  if (it.sample) return it.draw(900).toDataURL('image/jpeg', 0.85);
  if (it.type === 'video' || it.type === 'gif') return thumbCache.url(it);
  try { return it.viewUrl || (await store?.url(it)) || thumbCache.url(it); } catch { return thumbCache.url(it); }
}
async function giftPhotos(d) {
  let list = (d.photos || []).map((id) => allItems.find((x) => x.id === id)).filter(Boolean);
  if (!list.length) {   // 没挑照片：先拿收藏的，不够再随机补，最多 4 张
    const pool = allItems.slice(), fav = pool.filter((x) => x.fav);
    list = fav.slice(0, 4);
    while (list.length < Math.min(4, pool.length)) { const x = pool[Math.floor(Math.random() * pool.length)]; if (!list.includes(x)) list.push(x); }
  }
  return Promise.all(list.slice(0, 6).map(async (it) => ({ url: await photoUrl(it), caption: it.caption || '', date: it.taken ? fmtDate(it.taken).split(' · ')[0] : '' })));
}
function giftLine(t, d) {
  if (d.l1) return { l1: d.l1, l2: d.l2 || '' };
  const l1 = d.to && (d.to.length + t.title.length) <= 11 ? `${d.to}，${t.title}` : t.title;
  return { l1, l2: d.l2 || t.sub };
}
async function startCeremony(t, d) {
  if (ceremony.running) return;
  if (state.scattered) setScattered(false);
  closeMenu(); clearTimeout(greetTimer); greeting.stop();
  const pics = await giftPhotos(d);
  const txt = giftLine(t, d);
  await ceremony.run(d, t, pics, {
    dim: (v, ms) => setVeil(v, ms),
    reveal: (ms, sig) => new Promise((res, rej) => {
      raiseTree(true); photosOn = false; polaroids.hold = true; hideOrnaments(true);
      uniforms.uReveal.value = -0.05; revealTw.on = true; revealTw.t0 = nowS(); revealTw.dur = ms / 1000;
      const tm = setTimeout(res, ms);
      sig.addEventListener('abort', () => { clearTimeout(tm); rej(new DOMException('skip', 'AbortError')); }, { once: true });
    }),
    treePoint: () => { const v = new THREE.Vector3(0, 0.8, 0).applyMatrix4(tree.matrixWorld).project(camera); return { x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight }; },
    fireworks: () => { partyUntil = uniforms.uTime.value + 24; },
    particles: async (sig) => {
      celebrating = true;
      await playGreeting(t, txt, { hold: 8, size: 1.3 });
      while (greeting.playing) {
        if (sig.aborted) throw new DOMException('skip', 'AbortError');
        await new Promise((r) => setTimeout(r, 300));
      }
    },
    end: () => {
      revealTw.on = false; uniforms.uReveal.value = 9; photosOn = true; polaroids.hold = false; hideOrnaments(false);
      setVeil(0, 1400); greeting.stop(); celebrating = false;
      setTimeout(() => { if (!ceremony.running) raiseTree(false); }, 1500);
      offerGift();
    },
  });
}
// 今天的节日有礼物，就把信放到树下
function offerGift(delay = 0) {
  const t = state.theme, d = t && customGreet[t.id];
  if (!canGreet(t) || !hasGift(d)) { ceremony.hideEnvelope(); return false; }
  setTimeout(() => { if (state.theme === t && !ceremony.running) ceremony.showEnvelope(d, t, () => startCeremony(t, d)); }, delay);
  return true;
}

// ---------- 零点倒数：圣诞夜（24 日到 25 日）、跨年、除夕到春节 ----------
// 最后 10 秒，光点拼出 10、9、8……一个数字变成下一个；到零点变成祝福语，屋里屋外放烟花
const party = new Fireworks(uniforms, 2);
party.points.visible = false;
scene.add(party.points);
let celebrating = false, countdownLast = null, partyUntil = -1;
const pad2 = (n) => String(n).padStart(2, '0');
// 网址加 ?countdown 可以提前看效果：打开后十几秒就倒数一次
const fakeMidnight = new URLSearchParams(location.search).has('countdown') ? Date.now() + 14000 : 0;
function midnightEvent(now) {
  if (fakeMidnight && now < fakeMidnight + 3000) return { at: new Date(fakeMidnight), id: GREET_IDS.includes(state.theme?.id) ? state.theme.id : 'shengdan' };
  const m = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1), md = `${pad2(m.getMonth() + 1)}-${pad2(m.getDate())}`;
  const id = md === '12-25' ? 'shengdan' : md === '01-01' ? 'yuandan' : CALENDAR[m.getFullYear()]?.chunjie === md ? 'chunjie' : null;
  return id && { at: m, id };
}
let lastEvent = null;
setInterval(() => {
  if (reduceMotion || !state.theme) return;
  const now = new Date(), ev = midnightEvent(now);
  if (ev) lastEvent = ev;
  const left = ev ? (ev.at - now) / 1000 : Infinity;
  const t = state.theme, colors = [t.topper?.color || t.lights[0], ...t.lights];
  if (left <= 10 && left > 0 && !document.hidden) {
    const n = Math.ceil(left);
    if (n !== countdownLast) {
      celebrating = true; clearTimeout(greetTimer);
      greeting.play(String(n), '', colors, camera, tree, { morph: countdownLast !== null, quick: true, hold: 1e5 });
      countdownLast = n;
    }
  } else if (countdownLast !== null && lastEvent && now >= lastEvent.at) {
    countdownLast = null;
    const ft = themeById(lastEvent.id) || t;
    playGreeting(ft, greetText(ft), { morph: true, quick: true, hold: 8 });
    partyUntil = uniforms.uTime.value + 40;
    setTimeout(() => offerGift(), 13000);
  }
}, 100);

// 写节日祝福：每个节日可以换成自己的话，存在服务器上（要管理码），没有服务器时存在这台设备上
const GREET_IDS = FESTIVAL_IDS.filter((id) => id !== 'qingming');
let greetPick = [];
function renderGreetPhotos() {
  const box = $('greetPhotos'), list = allItems.filter((x) => !x.sample || allItems.every((y) => y.sample)).slice(-120).reverse();
  box.innerHTML = '';
  for (const it of list) {
    const b = document.createElement('button');
    b.type = 'button'; b.style.backgroundImage = `url("${thumbCache.url(it)}")`;
    b.title = it.caption || fmtDate(it.taken);
    const n = greetPick.indexOf(it.id); if (n >= 0) b.dataset.n = n + 1;
    b.onclick = () => {
      const i = greetPick.indexOf(it.id);
      if (i >= 0) greetPick.splice(i, 1); else if (greetPick.length < 6) greetPick.push(it.id); else return toast('最多挑 6 张', 2000);
      renderGreetPhotos();
    };
    box.append(b);
  }
  if (!list.length) box.textContent = '还没有照片。';
}
function fillGreetForm() {
  const id = $('greetFest').value, t = themeById(id), c = customGreet[id] || {};
  $('greetTo').value = c.to || ''; $('greetFrom').value = c.from || ''; $('greetLetter').value = c.letter || '';
  $('greetL1').value = c.l1 || ''; $('greetL2').value = c.l2 || '';
  $('greetL1').placeholder = '比如：小雨，' + t.title; $('greetL2').placeholder = t.sub;
  greetPick = (c.photos || []).filter((pid) => allItems.some((x) => x.id === pid));
  renderGreetPhotos();
}
const greetFormData = () => ({
  to: $('greetTo').value.trim(), from: $('greetFrom').value.trim(), letter: $('greetLetter').value.trim(),
  photos: greetPick.slice(), l1: $('greetL1').value.trim(), l2: $('greetL2').value.trim(),
});
function openGreetDialog() {
  closeMenu();
  const cur = state.theme && GREET_IDS.includes(state.theme.id) ? state.theme.id : nextFestival()?.id;
  $('greetFest').innerHTML = GREET_IDS.map((id) => `<option value="${id}"${id === cur ? ' selected' : ''}>${THEMES[id].name}${hasGift(customGreet[id]) ? ' · 已准备' : ''}</option>`).join('');
  fillGreetForm();
  $('greetDialog').hidden = false;
}
$('greetEdit').addEventListener('click', openGreetDialog);
$('greetFest').addEventListener('change', fillGreetForm);
$('greetCancel').addEventListener('click', () => { $('greetDialog').hidden = true; });
$('greetPreview').addEventListener('click', async () => {
  const id = $('greetFest').value, t = themeById(id), d = greetFormData();
  $('greetDialog').hidden = true;
  if (hasGift(d)) await startCeremony(t, d);
  else { if (state.scattered) setScattered(false); await playGreeting(state.theme, d.l1 ? d : { l1: t.title, l2: t.sub }); }
  $('greetDialog').hidden = false;
});
$('greetForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!store?.setGreeting) return toast('照片还在加载，请稍等一下再保存');
  const id = $('greetFest').value, d = greetFormData();
  try {
    customGreet = await store.setGreeting(id, d);
    $('greetDialog').hidden = true;
    toast(hasGift(d) ? `${THEMES[id].name}的礼物准备好了。那天打开这棵树，树下会有一封写给${d.to || 'TA'}的信。` : d.l1 ? `${THEMES[id].name}的祝福已保存` : `${THEMES[id].name}已恢复成默认祝福`, 6000);
    if (state.theme?.id === id) offerGift();
  } catch (err) { if (!err.cancelled) toast(err.message || '没保存成功'); }
});
$('titleMain').addEventListener('click', () => {
  const t = state.theme, d = t && customGreet[t.id];
  if (canGreet(t) && hasGift(d)) startCeremony(t, d);
  else if (!greeting.playing) greet();
});

function switchTheme(t) {
  if (!t || (state.theme && t.id === state.theme.id && t.title === state.theme.title)) return;
  if (!state.theme || reduceMotion) { applyTheme(t); return; }
  state.pending = t;                      // 帧循环里：散开到位后再替换
}

function updateCountdown() {
  const nf = nextFestival();
  const c = $('countdown');
  c.innerHTML = '';
  if (!nf) return;                        // 节日前几天已经换上节日主题时也照样数（比如 24 日显示“距圣诞 1 天”）
  c.setAttribute('aria-label', `距${nf.name}还有 ${nf.days} 天`);
  c.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47"/><circle cx="50" cy="50" r="42.5" stroke-width=".8"/>
    <text x="50" y="30" font-size="14">距${nf.name}</text><text class="n" x="50" y="66" font-size="${nf.days > 99 ? 36 : 42}">${nf.days}</text><text x="50" y="83" font-size="13">天</text></svg>`;
}

// 主题菜单
const btnTheme = $('btnTheme'), menu = $('themeMenu');
let manual = THEMES[location.hash.slice(1)] ? location.hash.slice(1) : null;
function renderThemeMenu() {
  const auto = pickTheme();
  const chip = (id, note = '') => `<button type="button" data-theme="${id}" class="${auto.id === id ? 'now' : ''}" aria-pressed="${manual === id}"><img src="vendor/ui/scene-${id}.jpg" alt="" loading="lazy" width="360" height="225"><span><b>${THEMES[id].name}</b><i>${placeName(id)}</i></span>${note && `<small>${note}</small>`}</button>`;
  $('themeAuto').innerHTML = `<button type="button" data-theme="" aria-pressed="${!manual}"><span>跟着日子自动换</span><small>今天是${auto.name}</small></button>`;
  $('seasonChips').innerHTML = SEASON_IDS.map((id) => chip(id)).join('');
  // 节日按接下来先到哪个排
  const fest = FESTIVAL_IDS.map((id) => [id, festivalDate(id)]).sort((a, b) => a[1] - b[1]);
  $('festChips').innerHTML = fest.map(([id, d]) => chip(id, `${d.getMonth() + 1}.${d.getDate()}`)).join('');
}
function closeMenu() { menu.hidden = true; btnTheme.setAttribute('aria-expanded', 'false'); }
$('themeClose').addEventListener('click', closeMenu);
btnTheme.addEventListener('click', () => {
  if (!book.hidden) closeBook();
  menu.hidden = !menu.hidden;
  btnTheme.setAttribute('aria-expanded', String(!menu.hidden));
});
menu.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-theme]');
  if (!b) return;
  manual = b.dataset.theme || null;
  try { history.replaceState(history.state, '', manual ? '#' + manual : location.pathname + location.search); } catch {}
  switchTheme(manual ? themeById(manual) : pickTheme());
  renderThemeMenu();
});
addEventListener('hashchange', () => {
  const id = location.hash.slice(1);
  manual = THEMES[id] ? id : null;
  switchTheme(manual ? themeById(manual) : pickTheme());
});

// ---------- 散开 / 聚合 ----------
const btnScatter = $('btnScatter');
let hinted = false;
function setScattered(v) {
  if (v && !state.scattered) { camDist = fitDistance(); pan.set(0, 0); fitWall(); if (!celebrating) greeting.leave(); }
  state.scattered = v;
  document.body.classList.toggle('scattered', v);
  if (!v) { camDist = Math.max(camDist, fitDistance()); pan.set(0, 0); }   // 聚合时镜头回到原位
  updateBatchNav();
  btnScatter.querySelector('.lbl').textContent = v ? '聚合' : '散开';
  btnScatter.setAttribute('aria-pressed', String(v));
  if (v && !hinted) { hinted = true; showHint(photos.canTurn ? '左右拨一拨，看更多照片 · 点开看大图' : '点开一张，看大图'); }
  backSync?.();
}
let backSync = null;
btnScatter.addEventListener('click', () => setScattered(!state.scattered));

// ---------- 散开时一圈照片：中间写着正看到哪年哪月，两边的箭头和左右键也能转 ----------
let navText = '';
function updateBatchNav() {
  const nav = $('batchNav'), it = state.scattered ? items[photos.near()] : null; nav.hidden = !it || !photos.canTurn;
  const d = it && new Date(it.taken || 0), t = d && it.taken ? `${d.getFullYear()} 年 ${d.getMonth() + 1} 月` : ''; if (t !== navText) $('batchLabel').textContent = navText = t;
}
function turnBatch(d) { photos.turn(d); state.lastInput = performance.now(); }
$('batchPrev').addEventListener('click', () => turnBatch(-1));
$('batchNext').addEventListener('click', () => turnBatch(1));
// 上面留一条边，下面让开底栏和日期
function fitWall() { photos.fit(camera.aspect, fitDistance(), camera.aspect < 0.8 ? 0.035 : 0.05, 1 - Math.max(0.55, ($('bar').offsetTop - (camera.aspect < 0.8 ? 44 : 40)) / innerHeight)); }

// ---------- 鼠标 / 触屏 ----------
const el = renderer.domElement;
const pointers = new Map();
let down = null, pinchStart = 0, pinchMid = null, lastSpot = null;
const spot = () => lastSpot && { left: lastSpot.x - 28, top: lastSpot.y - 28, right: lastSpot.x + 28, bottom: lastSpot.y + 28, width: 56, height: 56 };   // 刚才在画面上点的地方
// 屋里视角最多转到多少（弧度）；0 = 不限（星空）
const viewLimit = () => scenes.current?.userData.viewLimit || 0;
// 点到的是不是树附近：屋里点空地不再把树散开，只有点树才散开
const treeHit = new THREE.Vector3();
function nearTree(x, y) {
  if (state.scattered) return true;
  const r = el.getBoundingClientRect();
  const P = (px, py) => { treeHit.set(px, py, 0).applyMatrix4(tree.matrixWorld).project(camera); return { x: r.left + (treeHit.x + 1) / 2 * r.width, y: r.top + (1 - treeHit.y) / 2 * r.height }; };
  const top = P(0, BASE + TREE_H), bot = P(0, BASE), side = P(TREE_R, BASE);
  const hw = Math.abs(side.x - bot.x) * 1.1, t = (y - top.y) / Math.max(1, bot.y - top.y);
  return t > -0.05 && t < 1.08 && Math.abs(x - (top.x + (bot.x - top.x) * t)) < hw * Math.max(0.25, Math.min(1, t + 0.15));
}
const zoomedIn = () => state.scattered && camDist < fitDistance() * 0.75;
el.addEventListener('pointerdown', (e) => {
  el.setPointerCapture(e.pointerId); lastSpot = { x: e.clientX, y: e.clientY };
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 1) down = { x: e.clientX, y: e.clientY, t: e.timeStamp, moved: 0, drag: false };
  if (pointers.size === 2) { pinchStart = pinchSpan(); pinchMid = pinchCenter(); down = null; }
  if (!menu.hidden) closeMenu();
});
// 点小屋里的东西时能用到的：金光、随机打开一张照片
let lastGift = null;
const tapCtx = {
  scenes, burst: interact.burst, camera,
  // 礼物盒里升起来的那张：从所有照片里抽一张，不和上次一样。show(贴图) 在图到了以后调；open(画面上的位置) 从那里放大，收起时飞回点过的盒子
  pickPhoto(show) {
    const n = allItems.length; if (!n) return null; let i = Math.floor(Math.random() * n); if (n > 1 && allItems[i].id === lastGift) i = (i + 1) % n; lastGift = allItems[i].id; const home = spot();
    const t = new THREE.TextureLoader().load(thumbCache.url(allItems[i]), () => { square(t); show(t); }); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return { open: (r) => openViewer(i, allItems, r || home, home), done: () => t.dispose() };
  },
  openPhoto() { if (allItems.length) openViewer(Math.floor(Math.random() * allItems.length), allItems, spot()); },
};
el.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse' && !pointers.size && state.scattered) { photos.hot = photos.pick(e.clientX, e.clientY, camera); el.style.cursor = photos.hot >= 0 ? 'pointer' : ''; }
  else if (e.pointerType === 'mouse' && !pointers.size) interact.hover(!state.scattered && state.prog < 0.05 ? scenes.current : null, e.clientX, e.clientY, camera, el);
  const p = pointers.get(e.pointerId);
  if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  p.x = e.clientX; p.y = e.clientY;
  if (pointers.size === 2) {
    // 双指：捏合缩放（以两指中点为中心），同时两指一起移动可以平移
    const span = Math.max(pinchSpan(), 1), mid = pinchCenter();
    zoomAt(pinchStart / span, mid.x, mid.y);
    if (state.scattered || free()) panBy(mid.x - pinchMid.x, mid.y - pinchMid.y);
    pinchStart = span; pinchMid = mid;
    state.lastInput = performance.now();
  } else if (down) {
    // 手指/鼠标离按下的地方超过一小段距离才算拖动；之前的细小抖动不转树，松手时仍算“点”
    down.moved = Math.max(down.moved, Math.hypot(e.clientX - down.x, e.clientY - down.y));
    if (!down.drag) {
      if (down.moved < (e.pointerType === 'mouse' ? 8 : 16)) return;
      down.drag = true;
      return;
    }
    if (state.scattered) { const n = performance.now(); photos.drag(dx, Math.min(0.1, (n - state.lastInput) / 1000)); if (zoomedIn()) panBy(0, dy); }
    else if (free() && (e.shiftKey || e.buttons === 2)) panBy(dx, dy);                 // 拉近以后，拖动是平移，方便看旁边的照片
    else {
      // 屋里：拖动=整个视角绕着树转（房间和树一起转），转到墙角附近停住；星空里照旧整圈转
      const lim = viewLimit();
      const v0 = state.targetViewRot, d = lim ? dx * 2.2 / Math.max(320, el.clientWidth) : dx * (free() ? 3.4 / Math.max(420, el.clientWidth * 0.75) : 0.008);   // 屋里：划过整个屏幕宽转约 2.2 弧度（墙角到墙角）
      const v1 = lim ? THREE.MathUtils.clamp(v0 + d, -lim, lim) : v0 + d;
      if (!e.shiftKey) spinV = spinV * 0.6 + (v1 - v0) * 0.4;
      state.targetRotY += v1 - v0;
      state.targetViewRot = v1;
      state.targetTilt = THREE.MathUtils.clamp(state.targetTilt + dy * 0.004, tiltMin(), free() ? 0.86 : 0.5);
    }
    state.lastInput = performance.now();
  }
});
let wheelT = 0, spinV = 0;      // 松手时还带着的转速：顺着惯性再滑一小段
el.addEventListener('contextmenu', (e) => e.preventDefault());
const up = (e) => {
  pointers.delete(e.pointerId); if (state.scattered) photos.release(zoomedIn());
  if (!state.scattered && free() && down?.drag && performance.now() - state.lastInput < 60 && !reduceMotion) { const v = THREE.MathUtils.clamp(spinV * 7, -0.9, 0.9); state.targetViewRot += v; state.targetRotY += v; } spinV = 0;
  if (wakeTap) { wakeTap = false; down = null; }          // 界面退场时点的第一下只是叫醒它
  if (down && pointers.size === 0 && !down.drag && e.timeStamp - down.t < 700) {
    const hit = photos.pick(e.clientX, e.clientY, camera);
    if (hit >= 0) { photos.hot = -1; openViewer(hit, items, photos.rect(hit, camera)); }
    else if (!state.scattered && state.prog < 0.05 && interact.tap(scenes.current, e.clientX, e.clientY, camera, tapCtx, e.pointerType !== 'mouse')) state.lastInput = performance.now();
    else if (nearTree(e.clientX, e.clientY)) setScattered(!state.scattered);
  }
  if (pointers.size === 0) down = null;
};
el.addEventListener('pointerup', up);
el.addEventListener('pointercancel', up);
el.addEventListener('wheel', (e) => {
  e.preventDefault();
  const dy = e.deltaMode === 1 ? e.deltaY * 30 : e.deltaY;
  if (state.scattered && Math.abs(e.deltaX) > Math.abs(e.deltaY)) { photos.drag(-e.deltaX, 0.016); clearTimeout(wheelT); wheelT = setTimeout(() => photos.release(zoomedIn()), 90); state.lastInput = performance.now(); return; }
  zoomAt(Math.exp(THREE.MathUtils.clamp(dy, -200, 200) * 0.0018), e.clientX, e.clientY);
  state.lastInput = performance.now();
}, { passive: false });
function pinchSpan() { const [a, b] = [...pointers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }
function pinchCenter() { const [a, b] = [...pointers.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }

addEventListener('keydown', (e) => {
  if (!$('memoDialog').hidden) return;
  if (!$('postcard').hidden) { if (e.key === 'Escape') closeCard(); return; }
  if (film.open) { film.key(e); return; }
  if (!viewer.hidden) {
    if (e.target.id === 'viewerCaption' || e.target.tagName === 'INPUT') return;
    if (e.key === 'Escape') { if (!$('viewerMenu').hidden) viewerMenu(false); else closeViewer(); }
    if (e.key === 'ArrowLeft') stepViewer(-1);
    if (e.key === 'ArrowRight') stepViewer(1);
    return;
  }
  if (e.key === 'Escape' && !book.hidden) { closeBook(); return; }
  if (e.key === 'Escape' && !menu.hidden) closeMenu();
  if (state.scattered && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && e.target.tagName !== 'INPUT') turnBatch(e.key === 'ArrowRight' ? 1 : -1);
  if (e.code === 'Space' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'INPUT') { e.preventDefault(); setScattered(!state.scattered); }
});

// ---------- 照片：上传、显示、查看 ----------
async function loadPhotos() {
  const real = store ? await store.list() : [];
  allItems = real.length ? real : samplePhotos();
  items = pickForTree(allItems, treeMax(isSmall));
  await photos.setPhotos(items); fitWall();
  polaroids.set(photos);
  fillScenePhotos();
  updateBatchNav();
  thumbCache.sweep(allItems);
  showOnThisDay();
  if (!book.hidden) renderBook();
}

// 场景里的相框和拍立得：优先放收藏的、写了字的，点一下打开那张照片
const sceneTex = new Map();
const square = (t) => { const a = t.image.width / t.image.height; if (a > 1) { t.repeat.x = 1 / a; t.offset.x = (1 - 1 / a) / 2; } else { t.repeat.y = a; t.offset.y = (1 - a) / 2; } };      // 裁成正方形
function fillScenePhotos() {
  const pick = [...allItems].sort((a, b) => (b.fav ? 2 : 0) + (b.caption ? 1 : 0) - (a.fav ? 2 : 0) - (a.caption ? 1 : 0)).slice(0, 9);
  for (const [id, t] of sceneTex) if (!pick.some((p) => p.id === id)) { t.dispose(); sceneTex.delete(id); }
  scenes.setPhotos(pick.map((it) => {
    if (!sceneTex.has(it.id)) {
      const t = new THREE.TextureLoader().load(thumbCache.url(it), () => { square(t); scenes.setPhotos(scenes.photos); });
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; sceneTex.set(it.id, t);
    }
    return { map: sceneTex.get(it.id), tap: () => { const i = allItems.findIndex((x) => x.id === it.id); if (i >= 0) openViewer(i, allItems, spot()); } };
  }));
}

// 缩略图地址：服务器版直接用图片地址，本地版把存着的图片转成临时地址
const thumbCache = {
  map: new Map(),
  url(it) {
    if (it.thumbUrl) return it.thumbUrl;
    if (!this.map.has(it.id)) {
      this.map.set(it.id, it.sample ? it.draw(256).toDataURL('image/jpeg', 0.8) : URL.createObjectURL(it.thumb));
    }
    return this.map.get(it.id);
  },
  sweep(list) {
    const keep = new Set(list.map((x) => x.id));
    for (const [id, u] of this.map) if (!keep.has(id)) { if (u.startsWith('blob:')) URL.revokeObjectURL(u); this.map.delete(id); }
  },
};

// 心情按钮组。selected 是当前心情 id，onPick(id) 在点击时调用（再点一次已选的 = 取消）
function moodButtons(box, selected, onPick, counts) {
  box.innerHTML = '';
  for (const m of MOODS) {
    if (counts && !counts[m.id]) continue;
    const b = document.createElement('button');
    b.type = 'button';
    b.style.setProperty('--m', m.color);
    b.setAttribute('aria-pressed', String(selected === m.id));
    b.innerHTML = `<i></i>${m.name}`;
    if (counts) b.insertAdjacentHTML('beforeend', `<small>${counts[m.id]}</small>`);
    b.addEventListener('click', () => onPick(selected === m.id ? '' : m.id));
    box.append(b);
  }
}

// 上传前：记录日期、心情、一句话
function askMemo(files, firstDate) {
  const dlg = $('memoDialog');
  let mood = '';
  const date = $('memoDate'), cap = $('memoCaption');
  date.value = toInputDate(firstDate);
  date.max = toInputDate(Date.now());
  date.dataset.touched = '';
  cap.value = '';
  $('memoAlbum').value = '';
  $('albumList').innerHTML = '';
  for (const a of albumNames()) { const o = document.createElement('option'); o.value = a; $('albumList').append(o); }
  $('memoHelp').textContent = files.length > 1
    ? `${files.length} 个照片或视频会一起挂到树上。日期默认用每张照片自己的拍摄日期，改了就统一用你选的日期。`
    : '日期默认是照片的拍摄日期。以后在“回忆”里，可以按日期找回这一刻。';
  const draw = () => moodButtons($('memoMoods'), mood, (id) => { mood = id; draw(); });
  draw();
  dlg.hidden = false;
  setTimeout(() => cap.focus(), 50);
  return new Promise((done) => {
    const finish = (v) => { dlg.hidden = true; $('memoForm').onsubmit = null; $('memoCancel').onclick = null; done(v); };
    date.oninput = () => { date.dataset.touched = '1'; };
    $('memoForm').onsubmit = (e) => {
      e.preventDefault();
      finish({ mood, caption: cap.value.trim(), album: $('memoAlbum').value.trim().slice(0, 20), taken: date.dataset.touched ? fromInputDate(date.value) : null });
    };
    $('memoCancel').onclick = () => finish(null);
  });
}

const albumNames = () => [...new Set(allItems.map((x) => x.album).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'zh'));

$('btnPhotos').addEventListener('click', () => $('fileInput').click());
$('fileInput').addEventListener('change', async (e) => {
  const files = [...e.target.files].filter((f) => f.type.startsWith('image/') || isVideoFile(f));
  e.target.value = '';
  if (!files.length || !store) return;
  let ok = 0;
  let failMsg = '';
  if (store.ensureCode) { try { await store.ensureCode(); } catch { toast('已取消上传'); return; } }
  const recs = [];
  for (const [i, f] of files.entries()) {
    toast(`正在读取 ${i + 1} / ${files.length}…`, 0);
    try { recs.push(await processFile(f)); } catch (err) { console.error(err); failMsg = err.message; }
  }
  $('toast').hidden = true;
  if (!recs.length) { toast(failMsg || '这些文件读不出来，换几张 JPG、PNG、GIF 或 MP4 试试。'); return; }
  const memo = await askMemo(recs, recs[0].taken);
  if (!memo) { toast('已取消'); return; }
  for (const [i, rec] of recs.entries()) {
    const what = rec.type === 'video' ? '视频' : rec.type === 'gif' ? '动图' : '照片';
    const mb = rec.type === 'image' ? '' : `（${(rec.full.size / 1048576).toFixed(1)} MB）`;
    toast(`正在${store.kind === 'remote' ? '上传' : '保存'}${what} ${i + 1} / ${recs.length}${mb}…`, 0);
    Object.assign(rec, { mood: memo.mood, caption: memo.caption, album: memo.album });
    if (memo.taken) rec.taken = memo.taken;
    try {
      await store.add(rec, (p) => toast(`正在上传${what} ${i + 1} / ${recs.length}${mb}… ${Math.round(p * 100)}%`, 0));
      ok++;
    } catch (err) {
      console.error(err);
      failMsg = err.message;
      if (err.cancelled || /邀请码/.test(err.message)) break;
    }
  }
  await loadPhotos();
  const note = store.kind === 'memory' ? '（当前环境不能长期保存，刷新后会消失）' : '';
  toast(ok ? `已添加 ${ok} 个${note}。散开就能看到，也可以在“回忆”里翻看。${failMsg ? `另有 ${recs.length - ok} 个没传上：${failMsg}` : ''}` : failMsg === '已取消' ? '已取消上传' : (failMsg || '上传失败，请稍后再试。'));
  if (ok) {                                             // 散开，并翻到刚传的那一批
    const at = items.reduce((b, x, i) => ((x.added || 0) > (items[b].added || 0) ? i : b), 0);
    setScattered(true); photos.goto(at); photos.moved = true; updateBatchNav();
  }
});

// ---------- 查看器：照片、动图、视频；缩放、全屏、幻灯片、收藏、下载、相框 ----------
const viewer = $('viewer'), vVid = $('viewerVideo'), vCap = $('viewerCaption');
let vIndex = -1, vList = [], delArmed = 0, vFrom = null;
const pager = new Pager(viewer, $('viewerStage'), $('viewerBg'), vVid, {
  thumb: (it) => thumbCache.url(it),
  full: async (it) => (it.sample ? URL.createObjectURL(await new Promise((r) => it.draw(900).toBlob(r, 'image/jpeg', 0.9))) : it.viewUrl || store.url(it)),
  raw: (it) => it.viewUrl && it.fullUrl,
  frameOf,
  onShow: showInfo,
  onClose: () => closeViewer(),
  onTap: () => viewer.classList.toggle('bare'),
  onVideo: (v) => { if (slideshow) v.play().catch(() => {}); },
  onGone: () => { vFrom = null; veilThumb(null); crispSoon(); },
});
const growCaption = () => { if (CSS.supports('field-sizing', 'content')) return; vCap.style.height = 'auto'; vCap.style.height = `${vCap.scrollHeight}px`; };
vCap.addEventListener('input', growCaption);
vCap.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); vCap.blur(); } if (e.key === 'Escape') vCap.blur(); });
// from：从哪张小图点开的（页面上的元素，或屏幕上的一块地方），照片就从那里长出来
function openViewer(i, list, from = null, home = from) {
  if (!list?.length) return;
  const it = list[(i + list.length) % list.length];
  vFrom = home && { id: it.id, at: home };
  veilThumb(it);
  pager.open(list, i, from);
}
// 翻到哪一张，下面的说明、日期、心情就换成哪一张的
function showInfo(it, i, d = 0) {
  vIndex = i; vList = pager.list;
  const isVid = it.type === 'video';
  if (d && !reduceMotion) viewer.querySelector('figcaption').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
  viewerMenu(false);
  vCap.value = it.caption || '';
  growCaption();
  vCap.disabled = !!it.sample;
  for (const id of ['viewerDelete', 'viewerFav', 'viewerDownload', 'viewerEditDate']) $(id).hidden = !!it.sample;
  $('viewerDelete').querySelector('.lbl').textContent = '删除'; delArmed = 0;
  $('viewerFav').setAttribute('aria-pressed', String(!!it.fav));
  $('viewerFav').querySelector('.lbl').textContent = it.fav ? '已收藏' : '收藏';
  const rel = ago(it.taken);
  $('viewerDate').textContent = fmtDate(it.taken) + (rel && rel !== '今天' ? ` · ${rel}` : '');
  drawViewerMood(it);
  const ab = $('viewerAlbum');
  ab.hidden = !!it.sample;
  ab.textContent = it.album ? `「${it.album}」` : '＋ 放进相册';
  $('viewerMoods').hidden = true; $('viewerFrames').hidden = true;
  const kind = isVid ? `视频 ${fmtDur(it.dur)} · ` : it.type === 'gif' ? '动图 · ' : '';
  $('viewerMeta').textContent = `${vIndex + 1} / ${vList.length}${kind && ' · ' + kind.replace(/ · $/, '')}${it.sample ? ' · 示例' : ''}`;
  if (slideshow) scheduleSlide();
}
const fmtDur = (d) => (d ? `${Math.floor(d / 60)}:${String(Math.round(d % 60)).padStart(2, '0')}` : '');
function drawViewerMood(it) {
  const m = moodOf(it.mood), b = $('viewerMood');
  b.style.setProperty('--m', m ? m.color : 'transparent');
  b.innerHTML = m ? `<i></i>${m.name}` : '＋ 心情';
  b.disabled = !!it.sample;
  b.hidden = !m && !!it.sample;
}
async function saveField(it, patch, failMsg) {
  Object.assign(it, patch);
  try { await store.update(it.id, patch); if (!book.hidden) renderBook(); } catch (err) { toast(err.cancelled ? failMsg : err.message); }
}
$('viewerMood').addEventListener('click', () => {
  const box = $('viewerMoods'), it = vList[vIndex];
  if (!it || it.sample) return;
  $('viewerFrames').hidden = true;
  box.hidden = !box.hidden;
  $('viewerMood').setAttribute('aria-expanded', String(!box.hidden));
  if (box.hidden) return;
  moodButtons(box, it.mood || '', (id) => { box.hidden = true; saveField(it, { mood: id }, '心情没有保存').then(() => drawViewerMood(it)); drawViewerMood({ ...it, mood: id }); });
});
$('viewerAlbum').addEventListener('click', () => {
  const it = vList[vIndex];
  if (!it || it.sample) return;
  const b = $('viewerAlbum'), input = document.createElement('input');
  input.className = 'albumEdit'; input.maxLength = 20; input.value = it.album || ''; input.placeholder = '相册名，留空=不放进相册';
  input.setAttribute('list', 'albumList');
  $('albumList').innerHTML = albumNames().map((a) => `<option value="${a.replace(/"/g, '&quot;')}">`).join('');
  b.replaceWith(input); input.focus();
  const done = async () => {
    input.replaceWith(b);
    const v = input.value.trim().slice(0, 20);
    if (v !== (it.album || '')) await saveField(it, { album: v }, '相册没有保存');
    b.textContent = it.album ? `「${it.album}」` : '＋ 放进相册';
  };
  input.addEventListener('blur', done, { once: true });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === 'Escape') input.blur(); e.stopPropagation(); });
});
// 相框：这张照片用哪款；也可以设成所有照片的默认
$('viewerFrameBtn').addEventListener('click', () => {
  const box = $('viewerFrames'), it = vList[vIndex];
  if (!it) return;
  $('viewerMoods').hidden = true;
  box.hidden = !box.hidden;
  if (box.hidden) return;
  const cur = frameOf(it), def = defaultFrame();
  box.innerHTML = '';
  const add = (label, pressed, fn, cls = '') => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label; b.className = cls;
    b.setAttribute('aria-pressed', String(pressed));
    b.addEventListener('click', fn);
    box.append(b);
  };
  for (const f of FRAMES) add(f.name, cur === f.id, () => {
    if (it.sample) it.frame = f.id; else saveField(it, { frame: f.id }, '相框没有保存');
    pager.relook();
    photos.refreshFrames();
    box.hidden = true;
  }, `fr fr-${f.id}`);
  const br = document.createElement('i'); br.className = 'brk'; box.append(br);
  add('所有照片随机搭配', def === 'random', () => { setDefaultFrame('random'); clearFrames(); }, 'all');
  add(`所有照片都用「${FRAMES.find((f) => f.id === cur).name}」`, def === cur, () => { setDefaultFrame(cur); clearFrames(); }, 'all');
  function clearFrames() {
    // 全局设置只影响没单独选过相框的照片；这张照片也跟着全局走
    if (it.frame) { if (it.sample) it.frame = ''; else saveField(it, { frame: '' }, '相框没有保存'); }
    pager.relook();
    photos.refreshFrames();
    box.hidden = true;
    toast(defaultFrame() === 'random' ? '没单独选过相框的照片会随机搭配相框' : '没单独选过相框的照片都会用这款相框', 2500);
  }
});
$('viewerFav').addEventListener('click', () => {
  const it = vList[vIndex];
  if (!it || it.sample) return;
  saveField(it, { fav: !it.fav }, '收藏没有保存');
  $('viewerFav').setAttribute('aria-pressed', String(it.fav));
  $('viewerFav').querySelector('.lbl').textContent = it.fav ? '已收藏' : '收藏';
});
$('viewerDownload').addEventListener('click', async () => {
  const it = vList[vIndex];
  if (!it || it.sample) return;
  const blob = await store.full(it);
  const a = document.createElement('a'), d = new Date(it.taken), p = (n) => String(n).padStart(2, '0');
  const ext = it.ext || (it.type === 'video' ? (blob.type.split('/')[1] || 'mp4').replace('quicktime', 'mov') : it.type === 'gif' ? 'gif' : 'jpg');
  a.href = URL.createObjectURL(blob);
  a.download = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}${it.caption ? '-' + it.caption.replace(/[\\/:*?"<>|]/g, '').slice(0, 20) : ''}.${ext}`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
});
$('viewerFull').addEventListener('click', () => {
  if (document.fullscreenElement) document.exitFullscreen?.();
  else (viewer.requestFullscreen || viewer.webkitRequestFullscreen)?.call(viewer);
});
// “更多”小菜单：改日期、全屏、下载、删除
function viewerMenu(v) { $('viewerMenu').hidden = !v; $('viewerMore').setAttribute('aria-expanded', String(v)); }
$('viewerMore').addEventListener('click', () => viewerMenu($('viewerMenu').hidden));
$('viewerMenu').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && b.id !== 'viewerDelete') viewerMenu(false); });
viewer.addEventListener('pointerdown', (e) => { if (!$('viewerMenu').hidden && !e.target.closest('#viewerMenu,#viewerMore')) viewerMenu(false); });
$('viewerEditDate').addEventListener('click', () => {
  const it = vList[vIndex], span = $('viewerDate');
  if (!it || it.sample || span.querySelector('input')) return;
  const old = span.textContent, input = document.createElement('input');
  input.type = 'date'; input.value = toInputDate(it.taken); input.max = toInputDate(Date.now());
  span.textContent = ''; span.append(input); input.focus();
  if (isSmall) try { input.showPicker?.(); } catch {}      // 手机直接弹出系统的日历
  let done = false;
  const finish = async (save) => {
    if (done) return; done = true;
    const ms = save && fromInputDate(input.value);
    if (!ms || ms < Date.UTC(1900, 0) || input.value === toInputDate(it.taken)) { if (vList[vIndex] === it) span.textContent = old; return; }
    if (vList[vIndex] === it) span.textContent = fmtDate(ms);
    await saveField(it, { taken: ms }, '日期没有保存');
    allItems.sort((a, b) => a.taken - b.taken);
    showOnThisDay();
    if (!book.hidden) renderBook();
  };
  input.addEventListener('blur', () => finish(true));
  if (isSmall) input.addEventListener('change', () => finish(true));   // 手机选完日期不会离开输入框；电脑上还在一位一位地敲，等回车或点别处
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') input.blur(); if (e.key === 'Escape') finish(false); e.stopPropagation(); });
});
// 明信片
let cardUrl = '', cardName = '';
async function showCard(opts, file) {
  toast('正在做明信片…', 0);
  try {
    const cv = await makeCard(opts), blob = await new Promise((r) => cv.toBlob(r, 'image/jpeg', 0.92));
    if (!blob) throw new Error('empty');
    URL.revokeObjectURL(cardUrl);
    cardUrl = URL.createObjectURL(blob); cardName = file;
    $('cardImg').src = cardUrl;
    const f = new File([blob], file, { type: 'image/jpeg' });
    const can = !!navigator.canShare?.({ files: [f] });      // 只有 https 网站才有系统分享；没有时长按图片也能存、能转发
    $('cardShare').hidden = !can;
    $('cardShare').onclick = () => navigator.share({ files: [f] }).catch(() => {});
    $('cardHelp').textContent = isSmall ? '长按图片，也能保存或发给朋友' : '';
    $('postcard').hidden = false;
    $('toast').hidden = true;
  } catch (err) { console.error(err); toast('明信片没做成，再试一次'); }
}
function closeCard() { $('postcard').hidden = true; }
$('cardClose').addEventListener('click', closeCard);
$('postcard').addEventListener('click', (e) => { if (e.target.id === 'postcard') closeCard(); });
$('cardSave').addEventListener('click', () => { const a = document.createElement('a'); a.href = cardUrl; a.download = cardName; document.body.append(a); a.click(); a.remove(); });
$('viewerCard').addEventListener('click', async () => {
  const it = vList[vIndex];
  if (!it) return;
  let im;
  if (it.type === 'video' || it.type === 'gif') { im = new Image(); im.src = thumbCache.url(it); try { await im.decode(); } catch { return toast('照片还没加载好，等一下再试'); } }
  else { toast('正在做明信片…', 0); im = await pager.best(); }
  const d = new Date(it.taken);
  showCard({ src: im, sw: im.naturalWidth, sh: im.naturalHeight, text: it.caption || '', title: '那一天', date: d, name: pickTheme(d).name }, `明信片-${toInputDate(d)}.jpg`);
});
// 给树拍一张：画完一帧马上把画布抄下来（晚一步浏览器就清空了），取树周围竖着的一块
$('treeCard').addEventListener('click', () => {
  closeMenu();
  composer.render(); greeting.render(renderer);
  const c = renderer.domElement, w = Math.min(c.width, c.height * 0.8), h = w / 0.8, snap = document.createElement('canvas');
  snap.width = w; snap.height = h;
  const v = new THREE.Vector3(0, 0.3, 0).applyMatrix4(tree.matrixWorld).project(camera), cy = (1 - v.y) / 2 * c.height;
  snap.getContext('2d').drawImage(c, (c.width - w) / 2, THREE.MathUtils.clamp(cy - h / 2, 0, c.height - h), w, h, 0, 0, w, h);
  const now = new Date();
  showCard({ src: snap, sw: w, sh: h, title: state.theme.title, date: now, name: state.theme.name }, `${state.theme.title}-${toInputDate(now)}.jpg`);
});

// 幻灯片：照片停 5 秒，视频播完再换
let slideshow = false, slideTimer = 0;
function scheduleSlide() {
  clearTimeout(slideTimer);
  const it = vList[vIndex];
  if (!slideshow || !it) return;
  if (it.type === 'video' && !it.sample) return;          // 等视频播完（ended 事件）
  slideTimer = setTimeout(() => stepViewer(1), it.type === 'gif' ? 7000 : 5000);
}
function setSlideshow(v) {
  slideshow = v;
  $('viewerPlay').setAttribute('aria-pressed', String(v));
  $('viewerPlay').querySelector('.lbl').textContent = v ? '暂停' : '幻灯片';
  if (v) { scheduleSlide(); if (!vVid.hidden) vVid.play().catch(() => {}); } else clearTimeout(slideTimer);
}
$('viewerPlay').addEventListener('click', () => setSlideshow(!slideshow));
vVid.addEventListener('ended', () => { if (slideshow) stepViewer(1); });

function closeViewer() {
  if (!pager.opened) return;
  const it = pager.it, to = homeOf(it);
  vIndex = -1;
  viewerMenu(false);
  setSlideshow(false);
  if (document.fullscreenElement) document.exitFullscreen?.();
  pager.close(to);
}
// 照片从哪里来，就飞回哪里去：回忆册里对应的那张、树上散开的那张，或者刚才点开它的地方
const bookCard = (it) => (book.hidden ? null : [...book.querySelectorAll('.ph')].find((b) => b.dataset.id === it.id));
function homeOf(it) {
  if (!book.hidden) {
    const b = bookCard(it); if (!b) return null;
    const r = b.getBoundingClientRect(), v = $('bookBody').getBoundingClientRect();
    if (r.top < v.top || r.bottom > v.bottom) b.scrollIntoView({ block: 'center' });
    veilThumb(it);
    return b.querySelector('.pic');
  }
  const i = state.scattered ? items.indexOf(it) : -1;
  if (i >= 0) { photos.goto(i); updateBatchNav(); photos.hide(i); once(); return photos.rect(i, camera); }
  return vFrom?.id === it.id ? vFrom.at : null;
}
// 照片飞出来的时候，原来的位置空着；飞回去落稳了再显示
function veilThumb(it) {
  for (const b of document.querySelectorAll('.ph.out')) b.classList.remove('out');
  const b = it && bookCard(it); b?.classList.add('out');
  photos.hide(it && book.hidden && state.scattered ? items.indexOf(it) : -1);
  if (it && book.hidden && state.scattered) once();
}
// 背后的树停着的时候补画一帧
function once() { photos.update(0, state.prog, state.rotY, camZ, false); draw(); }
// 画一帧：平时是整个场景；照片散开落好以后，背后换成柔化过的那张，场景不再重画
function draw() {
  if (backdrop.k < 0.999) composer.render();
  if (backdrop.k > 0.001) backdrop.draw(renderer, photos.ring, photos.t);
  if (photosOn && photos.scene.visible) { photos.shared.uBack.value = backdrop.c.texture; photos.shared.uBackK.value = backdrop.ok ? 1 : 0; renderer.getDrawingBufferSize(photos.shared.uRes.value); photos.motes.material.uniforms.uPx.value = uniforms.uFocal.value; const a = renderer.autoClear; renderer.autoClear = false; renderer.setRenderTarget(null); renderer.render(photos.scene, camera); renderer.autoClear = a; }
  greeting.render(renderer);
}
let bdScene = null, bdSize = '';
function softenBack(dt) {
  const size = `${innerWidth}x${innerHeight}`, calm = !state.pending && scenes.current && scenes.u.uFade.value > 0.99 && !busy(); if (bdScene !== scenes.current || bdSize !== size) backdrop.ok = false;
  const want = state.scattered && !state.pending && state.prog > 0.40; if (want && !backdrop.ok && calm) { backdrop.grab(renderer, scene, camera, grade, uniforms.uProg, [tree, party.points, interact.burst.points, greeting.points]); bdScene = scenes.current; bdSize = size; }
  if (!state.scattered && state.prog < 0.05) backdrop.ok = false;      // 下次散开重新拍：那时可能换了角度
  const to = want && backdrop.ok ? 1 : 0; backdrop.k += THREE.MathUtils.clamp(to - backdrop.k, -dt * 1.7, dt * 1.5);
}
function stepViewer(d) { if (pager.opened) pager.step(d, 0, slideshow ? 0.009 : undefined); }
$('viewerClose').addEventListener('click', closeViewer);
$('viewerPrev').addEventListener('click', () => stepViewer(-1));
$('viewerNext').addEventListener('click', () => stepViewer(1));
viewer.addEventListener('click', (e) => { if (e.target === viewer) closeViewer(); });
vCap.addEventListener('change', async () => {
  const it = vList[vIndex];
  if (!it || it.sample) return;
  saveField(it, { caption: vCap.value.trim() }, '说明没有保存');
});
$('viewerDelete').addEventListener('click', async (e) => {
  const it = vList[vIndex];
  if (!it || it.sample) return;
  if (Date.now() - delArmed > 3000) { delArmed = Date.now(); e.currentTarget.querySelector('.lbl').textContent = '再点确认'; return; }
  try { await store.remove(it.id); } catch (err) { toast(err.cancelled ? '已取消' : err.message); return; }
  closeViewer();
  await loadPhotos();
  toast('已删除');
});
// ---------- 回忆：那年今天 ----------
const OTD_KEY = 'tree-otd-dismissed';
function showOnThisDay() {
  const card = $('otd'), list = onThisDay(allItems);
  let dismissed = '';
  try { dismissed = localStorage.getItem(OTD_KEY) || ''; } catch {}
  if (!list.length || dismissed === toInputDate(Date.now())) { card.hidden = true; return; }
  const years = [...new Set(list.map((x) => new Date().getFullYear() - new Date(x.taken).getFullYear()))];
  const CNY = ['', '一', '两', '三', '四', '五', '六', '七', '八', '九', '十'];
  $('otdTitle').textContent = years.length > 1 ? '往年的今天' : `${CNY[years[0]] || years[0]}年前的今天`;
  $('otdThumbs').innerHTML = '';
  for (const it of list.slice(0, 3).reverse()) {
    const img = new Image();
    img.alt = '';
    img.src = thumbCache.url(it);
    $('otdThumbs').append(img);
  }
  card.hidden = false;
}
$('otdOpen').addEventListener('click', () => openViewer(0, onThisDay(allItems), $('otdThumbs').lastElementChild));
$('otdClose').addEventListener('click', () => {
  $('otd').hidden = true;
  try { localStorage.setItem(OTD_KEY, toInputDate(Date.now())); } catch {}
});

// ---------- 回忆册：按年月翻看，可按收藏、相册、心情筛选 ----------
const book = $('book'), btnMemory = $('btnMemory');
let bookMood = '', bookKind = '', bookAlbum = '';
const KINDS = [['', '全部', () => true], ['fav', '收藏', (x) => x.fav], ['video', '视频', (x) => x.type === 'video'], ['gif', '动图', (x) => x.type === 'gif']];
const HEART = '<svg class="f" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg>';
let bookJump = null, bookObserver = null;
function bookList() {
  const kind = (KINDS.find((k) => k[0] === bookKind) || KINDS[0])[2];
  return allItems.filter((x) => kind(x) && (!bookAlbum || x.album === bookAlbum) && (!bookMood || x.mood === bookMood));
}
// 放大的那几张：先用缩略图，停下来以后再一张一张换成清楚的，不和滚动、看大图抢网速
const crisp = new Set();
let crispOn = false, crispT = 0;
const crispEyes = new IntersectionObserver((es) => { for (const e of es) e.isIntersecting ? crisp.add(e.target) : crisp.delete(e.target); crispSoon(); }, { root: $('bookBody'), rootMargin: '160px' });
function crispSoon() { clearTimeout(crispT); crispT = setTimeout(crispNext, 240); }
async function crispNext() {
  if (crispOn || book.hidden || !viewer.hidden || !crisp.size) return;
  const b = crisp.values().next().value, im = new Image();
  crisp.delete(b); crispEyes.unobserve(b); crispOn = true;
  im.alt = ''; im.src = b.dataset.full;
  try { await im.decode(); if (b.isConnected) { b.querySelector('.pic img').after(im); if (!reduceMotion) im.animate([{ opacity: 0 }, { opacity: 1 }], 260); } } catch { /* 取不到就还用缩略图 */ }
  crispOn = false; crispNext();
}
// 一张贴在纸上的照片。big / solo：放大的，下面写说明
function bookPhoto(it, list, { size = '', year = false } = {}) {
  const b = document.createElement('button'), d = new Date(it.taken), m = moodOf(it.mood);
  b.type = 'button'; b.className = `ph ${size}`;
  b.setAttribute('aria-label', [fmtDate(it.taken), m && m.name, it.caption].filter(Boolean).join(' · '));
  const badge = it.type === 'video' ? `<span class="k">▶ ${fmtDur(it.dur)}</span>` : it.type === 'gif' ? '<span class="k">GIF</span>' : '';
  b.innerHTML = `<span class="pic"><img alt="" loading="lazy" decoding="async">${badge}${it.fav ? HEART : ''}</span>${size ? '<span class="cap"><span class="t"></span><span class="d"></span></span>' : ''}`;
  const img = b.querySelector('img'), thumb = thumbCache.url(it);
  if (size && it.fullUrl && (!it.type || it.type === 'image')) {
    b.dataset.full = it.viewUrl || it.fullUrl;
    crispEyes.observe(b);
  }
  img.src = thumb;
  if (size) {
    b.querySelector('.t').textContent = it.caption || '';
    b.querySelector('.d').textContent = year ? d.getFullYear() : `${d.getMonth() + 1}.${d.getDate()}`;
  }
  b.dataset.id = it.id;
  b.addEventListener('click', () => openViewer(list.indexOf(it), list, b.querySelector('.pic')));
  return b;
}
function renderBook() {
  const all = allItems, albums = albumNames();
  if (bookAlbum && !albums.includes(bookAlbum)) bookAlbum = '';
  if (bookKind && !all.some((KINDS.find((k) => k[0] === bookKind) || KINDS[0])[2])) bookKind = '';
  const list = bookList(), filtered = !!(bookKind || bookAlbum || bookMood);

  const chipRow = (box, entries, cur, onPick) => {
    box.innerHTML = '';
    for (const [id, label, n] of entries) {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-pressed', String(cur === id));
      b.textContent = label;
      if (n !== undefined) b.insertAdjacentHTML('beforeend', `<small>${n}</small>`);
      b.addEventListener('click', () => { onPick(cur === id && id ? '' : id); renderBook(); $('bookBody').scrollTop = 0; });
      box.append(b);
    }
  };
  chipRow($('bookKinds'), KINDS.map(([id, label, t]) => [id, label, id ? all.filter(t).length : undefined]).filter(([id, , n]) => !id || n),
    filtered && !bookKind ? null : bookKind, (id) => { bookKind = id; if (!id) bookAlbum = bookMood = ''; });
  chipRow($('bookAlbums'), albums.map((a) => [a, a, all.filter((x) => x.album === a).length]), bookAlbum, (id) => { bookAlbum = id; });

  // 一句话统计
  const from = all.length ? new Date(Math.min(...all.map((x) => x.taken))) : null;
  $('bookStats').textContent = all.some((x) => x.sample) ? '现在放的是示例，添加照片后会自动消失'
    : from ? `从${from.getFullYear()}年${from.getMonth() + 1}月到今天，${all.length}个瞬间` : '';

  // 最上面：那年今天 + 心情的颜色
  const lead = $('bookLead');
  lead.innerHTML = '';
  const otd = filtered ? [] : onThisDay(all);
  if (otd.length) {
    const sec = document.createElement('section'), strip = document.createElement('div');
    sec.className = 'then'; strip.className = 'strip';
    sec.innerHTML = '<h3>那年今天</h3>';
    for (const it of otd) strip.append(bookPhoto(it, otd, { size: 'solo', year: true }));
    sec.append(strip); lead.append(sec);
  }
  const counts = {};
  for (const it of all) if (moodOf(it.mood)) counts[it.mood] = (counts[it.mood] || 0) + 1;
  if (Object.keys(counts).length > 1) {
    const box = document.createElement('section'), bar = document.createElement('div'), p = document.createElement('p');
    box.id = 'moodBand'; bar.className = bookMood ? 'picked' : '';
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    p.innerHTML = '<span></span>';
    p.firstChild.textContent = bookMood ? `${moodOf(bookMood).name}的 ${counts[bookMood] || 0} 个瞬间` : `大多数时候是${moodOf(top[0]).name}的。点一种颜色，只看那种心情`;
    if (bookMood) { const c = document.createElement('button'); c.type = 'button'; c.textContent = '看全部'; c.onclick = () => { bookMood = ''; renderBook(); }; p.append(c); }
    for (const m of MOODS) if (counts[m.id]) {
      const b = document.createElement('button');
      b.type = 'button'; b.title = m.name;
      b.setAttribute('aria-label', `${m.name}，${counts[m.id]} 张`);
      b.setAttribute('aria-pressed', String(bookMood === m.id));
      b.style.setProperty('--m', m.color); b.style.setProperty('--n', counts[m.id]);
      b.onclick = () => { bookMood = bookMood === m.id ? '' : m.id; renderBook(); };
      bar.append(b);
    }
    box.append(p, bar); lead.append(box);
  }

  const pages = $('bookPages'), body = $('bookBody'), rail = $('bookYears');
  pages.innerHTML = ''; rail.innerHTML = '';
  for (const b of [...crisp]) if (!b.isConnected) { crisp.delete(b); crispEyes.unobserve(b); }
  $('bookFoot').hidden = !list.length;
  bookObserver?.disconnect();
  if (!list.length) { pages.innerHTML = '<p class="empty">没有符合条件的照片</p>'; return; }
  // 照片可能有上万张：先画前面一部分，滚到底再接着画，不一次把所有缩略图都放进页面
  const steps = [], grouped = groupByMonth(list), years = [...grouped.keys()], heads = new Map();
  const ordered = [...list].sort((a, b) => b.taken - a.taken);       // 看大图时左右翻的顺序和页面上一致
  for (const [y, months] of grouped) {
    const n = [...months.values()].reduce((a, b) => a + b.length, 0);
    steps.push([0, () => { const h = document.createElement('h3'); h.innerHTML = `${y}<small>${n}个瞬间</small>`; heads.set(y, h); return h; }]);
    for (const [m, arr] of months) {
      for (let k = 0; k < arr.length; k += 60) {
        const chunk = arr.slice(k, k + 60);
        steps.push([chunk.length, () => {
          const sec = document.createElement('section'), g = document.createElement('div');
          sec.className = arr.length < 5 ? 'month few' : 'month';        // 照片少的月份在大屏幕上两个月并排
          if (!k) { const h4 = document.createElement('h4'); h4.textContent = monthName(m); sec.append(h4); } else g.style.marginTop = '10px';
          g.className = arr.length === 2 ? 'grid pair' : 'grid';
          // 每个月挑一张放大：收藏的、写过说明的优先；只有一张时整行都给它
          const hero = k || chunk.length < 3 ? null : chunk.find((x) => x.fav && x.caption) || chunk.find((x) => x.fav) || chunk.find((x) => x.caption);
          for (const it of chunk) g.append(bookPhoto(it, ordered, { size: arr.length === 1 ? 'solo' : it === hero ? 'big' : '' }));
          sec.append(g);
          return sec;
        }]);
      }
    }
  }
  let at = 0;
  const more = (untilYear) => {
    let drawn = 0;
    pages.querySelector('.sentinel')?.remove();
    bookObserver?.disconnect();
    while (at < steps.length && (drawn < 240 || (untilYear && !heads.has(untilYear)))) { const [cnt, make] = steps[at++]; pages.append(make()); drawn += cnt; }
    if (at < steps.length) {
      const sentinel = document.createElement('div');
      sentinel.className = 'sentinel'; sentinel.style.height = '1px';
      pages.append(sentinel);
      bookObserver = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) more(); }, { root: body, rootMargin: '600px' });
      bookObserver.observe(sentinel);
    }
  };
  more();
  // 右边的年份：点一下跳过去，滚动时跟着亮
  bookJump = null;
  if (years.length > 1) {
    for (const y of years) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = y;
      b.onclick = () => { if (!heads.has(y)) more(y); heads.get(y).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); };
      rail.append(b);
    }
    bookJump = () => {
      const line = body.getBoundingClientRect().top + 140;
      let cur = years[0];
      for (const [y, h] of heads) if (h.getBoundingClientRect().top < line) cur = y;
      [...rail.children].forEach((b, i) => b.setAttribute('aria-current', String(years[i] === cur)));
    };
    bookJump();
  }
}
let railT = 0;
$('bookBody').addEventListener('scroll', () => {
  crispSoon();
  bookJump?.();
  const rail = $('bookYears'); rail.classList.add('on'); clearTimeout(railT); railT = setTimeout(() => rail.classList.remove('on'), 1600);
}, { passive: true });
function openBook() {
  closeMenu();
  book.hidden = false;
  renderBook();
  btnMemory.setAttribute('aria-expanded', 'true');
  $('bookBody').scrollTop = 0;
}
function closeBook() { book.hidden = true; btnMemory.setAttribute('aria-expanded', 'false'); }
btnMemory.addEventListener('click', () => (book.hidden ? openBook() : closeBook()));
$('bookClose').addEventListener('click', closeBook);
$('bookRandom').addEventListener('click', () => {
  const list = bookList();
  if (list.length) openViewer(Math.floor(Math.random() * list.length), list);
});

// ---------- 回忆放映 ----------
const film = new Film({
  urlOf: (it) => (it.type === 'video' && !it.sample ? store.url(it) : it.type === 'gif' && !it.sample ? store.url(it) : photoUrl(it)),
  thumbOf: (it) => thumbCache.url(it),
});
const filmTune = () => (state.theme?.id === 'shengdan' ? 'shengdan' : 'lullaby');
function playFilm(all, title) {
  const list = pickForFilm(all, onThisDay(all));
  if (!list.length) return toast('先添加几张照片，就能放映了');
  const y = [...new Set(list.map((x) => new Date(x.taken).getFullYear()))];
  closeMenu();
  greeting.stop(); clearTimeout(greetTimer);
  film.play(list, { title: title || (y.length > 1 ? `${y[0]}–${String(y[y.length - 1]).slice(2)}` : String(y[0])), tune: filmTune() });
}
$('filmBack').addEventListener('click', closeBook);
$('btnFilm').addEventListener('click', () => playFilm(allItems));
$('bookFilm').addEventListener('click', () => playFilm(bookList(), bookAlbum || (bookMood && moodOf(bookMood)?.name) || (bookKind === 'fav' ? '最喜欢的' : '')));

// 邀请码 / 管理码输入框
function askCode(kind) {
  const dlg = $('codeDialog'), input = $('codeInput');
  $('codeTitle').textContent = kind === 'admin' ? '输入管理码' : '输入邀请码';
  $('codeHelp').textContent = kind === 'admin' ? '删除照片、写节日祝福需要管理码。' : '上传照片和写说明需要邀请码，向这棵树的主人要。输入一次后会记住。';
  input.value = '';
  dlg.hidden = false;
  input.focus();
  return new Promise((done) => {
    const finish = (v) => { dlg.hidden = true; $('codeForm').onsubmit = null; $('codeCancel').onclick = null; done(v); };
    $('codeForm').onsubmit = (e) => { e.preventDefault(); finish(input.value.trim() || null); };
    $('codeCancel').onclick = () => finish(null);
  });
}

let toastTimer;
function toast(msg, ms = 4500) {
  const t = $('toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer);
  if (ms) toastTimer = setTimeout(() => { t.hidden = true; }, ms);
}
$('toast').addEventListener('click', () => { $('toast').hidden = true; });

// ---------- 流畅度：手机跟不上时自动把画质降一档，宁可软一点也不要卡 ----------
let slowT = 0, slowN = 0, slowAt = 0, quality = 0;
function watchSpeed(now) {
  const d = now - slowAt; slowAt = now;
  if (RECORD || quality >= 3 || d > 400 || now < 5000) return;          // 刚打开、切回标签页时的停顿不算
  slowT += d; slowN++;
  if (slowN < 90) return;
  const avg = slowT / slowN; slowT = slowN = 0;
  if (avg < 27) return;                                                 // 低于约 37 帧才降
  quality++;
  const pr = Math.max(1, renderer.getPixelRatio() * 0.8);
  renderer.setPixelRatio(pr); composer.setPixelRatio(pr);
  if (isSmall) bloom.resolution.set(innerWidth / 2, innerHeight / 2);
  uniforms.uScale.value = pr * innerHeight * 0.5;
  updateFocal();
}

// ---------- 放着不动半分钟：界面退场，只留下树；碰一下就回来 ----------
let lastTouch = performance.now(), wakeTap = false;
const wake = (e) => {
  lastTouch = performance.now();
  if (document.body.classList.contains('calm')) { document.body.classList.remove('calm'); if (e?.type === 'pointerdown' && e.target === renderer.domElement) wakeTap = true; }
};
for (const t of ['pointerdown', 'keydown', 'wheel']) addEventListener(t, wake, { capture: true, passive: true });
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') wake(e); }, { capture: true, passive: true });
setInterval(() => {
  const busy = state.scattered || !menu.hidden || !book.hidden || !viewer.hidden || film.open || ceremony.running
    || ['postcard', 'memoDialog', 'codeDialog', 'greetDialog', 'toast'].some((id) => !$(id).hidden);
  if (busy) lastTouch = performance.now();
  else if (performance.now() - lastTouch > 30000) document.body.classList.add('calm');
}, 1000);

// ---------- 动画循环 ----------
const timer = new THREE.Timer();
let lastDay = new Date().getDate();
const sunV = new THREE.Vector3(), sunE = new THREE.Euler();
function frame() {
  const now0 = performance.now();
  timer.update();
  // 回忆册或照片铺满屏幕时，背后的树停止渲染，省电也让翻页更顺
  if (!book.hidden || !viewer.hidden || film.open) { nextFrame(); return; }
  watchSpeed(now0);
  const dt = Math.min(timer.getDelta(), RECORD ? 0.1 : 0.05);
  const now = performance.now();
  uniforms.uTime.value += dt;

  // 换主题：先散开，到位后替换，再按用户原来的状态聚合或保持散开
  const target = state.scattered || state.pending ? 1 : 0;
  const speed = state.pending ? 0.9 : target ? 0.46 : 0.62;
  state.prog += THREE.MathUtils.clamp(target - state.prog, -speed * dt, speed * dt);
  if (state.pending && state.prog > 0.98) { applyTheme(state.pending); state.pending = null; }
  uniforms.uProg.value = state.prog;

  polaroids.update(state.prog, uniforms.uTime.value);
  updateCeremonyFx();
  const greeting_on = greeting.update(uniforms.uTime.value);
  hush.material.opacity += ((greeting.playing && !celebrating ? 0.14 : 0) - hush.material.opacity) * Math.min(1, dt * 2.5); hush.visible = hush.material.opacity > 0.004;
  if (!greeting_on && countdownLast === null) celebrating = false;
  party.points.visible = uniforms.uTime.value < partyUntil + 2.5;
  if (uniforms.uTime.value < partyUntil) {
    party.colors = state.theme.lights;
    party.update(uniforms.uTime.value, null, scenes.current?.userData.party || [9, 1.5, 6, -6.5, -2], 2.5);
  }
  if (greeting_on !== document.body.classList.contains('greeting')) document.body.classList.toggle('greeting', greeting_on);
  interact.update(dt); interact.pulse(scenes.current, dt);

  const idle = now - state.lastInput > 2500 && !zoomedIn();
  state.targetRotY += (state.spin + (idle && !state.spin ? (reduceMotion ? 0.05 : 0.22) : 0)) * dt;
  state.targetViewRot += state.spin * dt;
  if (scenes.current !== lastSceneG) {            // 换场景：视角回到正面（屋里不能停在转出墙外的角度）
    lastSceneG = scenes.current;
    if (viewLimit() || free()) state.targetViewRot = state.viewRot = 0;
    if (free()) { state.targetTilt = scenes.current.userData.tilt0 ?? 0; state.tilt = state.targetTilt; }
  }
  { const lim = viewLimit(); if (lim) state.targetViewRot = THREE.MathUtils.clamp(state.targetViewRot, -lim, lim); }
  state.viewRot += (state.targetViewRot - state.viewRot) * Math.min(1, dt * 6);
  if (idle && !free()) state.targetTilt *= 0.98;
  state.rotY += (state.targetRotY - state.rotY) * Math.min(1, dt * 6);
  state.tilt += (state.targetTilt - state.tilt) * Math.min(1, dt * 4);
  tree.rotation.set(free() ? 0 : state.tilt * 0.6, state.rotY, 0);
  uniforms.uTreeRot.value = state.rotY;
  tree.updateMatrix();

  // 竖屏进屋：镜头拉近一点、抬高一点，让树占满画面（场景里 userData.portraitZoom 定拉近多少）
  const pz = scenes.current?.userData.portraitZoom ?? 0;
  const portraitBg = pz && camera.aspect < 0.8 ? (1 - state.prog) * scenes.u.uFade.value : 0;
  camDist = Math.min(camDist, maxDist());                    // 换到小屋时，原来拉得太远的镜头收回屋里
  state.targetTilt = Math.max(state.targetTilt, tiltMin());
  camZ += (camDist * (1 - pz * portraitBg) - camZ) * Math.min(1, dt * 5);
  panCur.lerp(pan, Math.min(1, dt * 6));
  const lift = (scenes.current?.userData.portraitLift ?? 0) * portraitBg + (camera.aspect >= 0.8 ? 0.22 * (1 - state.prog) : 0);   // 横屏：画面抬高一点，树顶的星星不压标题
  camera.position.x = panCur.x; camera.position.y = 0.6 + panCur.y + lift;
  camera.position.z = camZ;
  camera.lookAt(panCur.x, 0.2 + panCur.y + lift, 0);
  if (free()) {      // 俯仰是镜头真的绕着树上下走；散开看照片时回到正前方。镜头不钻进雪地里
    const a = Math.asin(0.4 / camZ) + state.tilt * (1 - state.prog), ty = 0.2 + panCur.y + lift, c = Math.cos(state.viewRot), s = Math.sin(state.viewRot), y = ty + Math.sin(a) * camZ, z = Math.cos(a) * camZ, g = scenes.current.userData.floor?.(panCur.x * c - z * s, panCur.x * s + z * c) ?? -9;
    const aim = (scenes.current.userData.aim ?? 0) * (1 - state.prog) * camZ / 19.2 * THREE.MathUtils.clamp(1 - (state.tilt - 0.06) * 3, 0, 1);      // 有的场景默认多看一点天（春节看烟花）
    camera.position.set(panCur.x, Math.max(y, g + 0.75), z); camera.lookAt(panCur.x, ty + aim, 0);
  }
  if (DEBUG && window.__t.view) { const [p, q, f] = window.__t.view; camera.position.set(...p); camera.lookAt(...q); if (f && camera.fov !== f) { camera.fov = f; camera.updateProjectionMatrix(); } }   // 调试：把镜头搬到某件东西跟前
  const tilt = free() ? 0 : state.tilt * 0.6;
  if (backdrop.k < 0.999) scenes.update(dt, state.viewRot, tilt, camera);
  {
    // 太阳在屏幕上的位置：光束从那里散开
    const v = sunDir(sunV).multiplyScalar(150).applyEuler(sunE.set(tilt, state.viewRot, 0)).add(camera.position); camera.updateMatrixWorld(); v.project(camera);
    grade.uniforms.uS.value.set(v.x * 0.5 + 0.5, v.y * 0.5 + 0.5); grade.uniforms.uAsp.value = camera.aspect; grade.uniforms.uK.value = (v.z < 1 ? look().rays * THREE.MathUtils.smoothstep(1.7 - Math.max(Math.abs(v.x), Math.abs(v.y)), 0, 0.6) : 0) * scenes.u.uFade.value * (1 - state.prog * 0.7);
  }
  {
    const r = (scenes.current?.userData.reflect || 0) * scenes.u.uFade.value * (1 - state.prog);
    reflUniforms.uRefl.value = r;
    reflection.visible = r > 0.01;
    bloom.threshold = look().bloom;   // 辉光只留给真正亮的灯
    // 明亮的房间里，发光粒子叠加会把树冲成一片白：在下面垫一层普通混合的“树身”，让树的颜色和形状立得住
    core.visible = state.prog < 0.5 && !polaroids.hold; core.material.opacity = Math.max(0, 1 - state.prog * 2); core.castShadow = state.prog < 0.02; for (const c of core.children) { c.material.opacity = core.material.opacity; c.castShadow = core.castShadow; }
    { const k = Math.max(0, 1 - state.prog * 3); topper.rotation.y = -state.rotY; topper.scale.setScalar(Math.max(0.001, k)); topper.visible = core.visible && k > 0.01; }
    treeBody.visible = state.prog > 0.05 && state.prog < 0.99;
  }
  photos.update(dt, state.prog, state.rotY, camZ, state.scattered); if (state.scattered) updateBatchNav(); softenBack(dt); draw();
  nextFrame();
}
// 网址带 ?debug&record 时由录像脚本一帧一帧地推（录演示视频用）
const RECORD = new URLSearchParams(location.search).has('record') && new URLSearchParams(location.search).has('debug');
function nextFrame() { if (!RECORD) requestAnimationFrame(frame); }

// 过了午夜，自动主题可能要换
setInterval(() => {
  const d = new Date().getDate();
  if (d !== lastDay) { lastDay = d; if (!manual) switchTheme(pickTheme()); updateCountdown(); renderThemeMenu(); }
}, 60000);

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  composer.setSize(innerWidth, innerHeight);
  if (isSmall) bloom.resolution.set(innerWidth / 2, innerHeight / 2);
  uniforms.uScale.value = renderer.getPixelRatio() * innerHeight * 0.5;
  updateFocal();
  scenes.resize();
  camDist = fitDistance(); pan.set(0, 0); fitWall();
});

// ---------- 手机的返回键：一次收起一层 ----------
backSync = initBack([
  [() => state.scattered && !state.pending, () => setScattered(false)],
  [() => !menu.hidden, closeMenu],
  [() => ceremony.running, () => ceremony.abort?.abort()],
  [() => !book.hidden, closeBook],
  [() => film.open, () => film.close()],
  [() => pager.opened, closeViewer],
  [() => !$('postcard').hidden, closeCard],
  ...['greet', 'memo', 'code'].map((k) => [() => !$(`${k}Dialog`).hidden, () => $(`${k}Cancel`).click()]),
]);

// ---------- 启动 ----------
initJournal();
// 先等标题字体加载好（树顶的“福”“粽”等字也用它来画），最多等 1.5 秒
const fontsReady = Promise.race([
  document.fonts ? document.fonts.load('700 100px "Tree Serif"', '福粽') : Promise.resolve(),
  new Promise((r) => setTimeout(r, 1500)),
]).catch(() => {});
fontsReady.then(() => {
  applyTheme(manual ? themeById(manual) : pickTheme());
  requestAnimationFrame(frame);
  settled(9000).then(() => { sceneOpen = true; $('loading').classList.add('done'); showStock(); });   // 模型到齐再揭幕；网络慢就最多等 9 秒，剩下的边看边到
});
const hint = $('hint');
let hintT = 0;
function showHint(text) { hint.textContent = text; hint.classList.remove('fade'); clearTimeout(hintT); hintT = setTimeout(() => hint.classList.add('fade'), 7000); }
showHint(hint.textContent);
openStore(askCode).then(async (s) => {
  store = s;
  await loadPhotos();
  // 服务器模式：每分钟看看有没有别人新传的照片
  if (store.kind === 'remote') setInterval(async () => {
    if (!viewer.hidden || state.pending) return;
    const fresh = await store.list().catch(() => null);
    const ids = (list) => list.filter((x) => !x.sample).map((x) => x.id).join();
    if (fresh && ids(fresh) !== ids(allItems)) await loadPhotos();
  }, 60000);
}).catch((err) => { console.error(err); loadPhotos(); });
