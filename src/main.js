// 四季粒子树 — 主程序
// 每个粒子有“树上位置”和“散开位置”两个坐标，在着色器里按进度插值。
// 换主题时：先散开 → 替换颜色和形状 → 再聚合，切换本身就是一段动画。
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Interact, sfx, useAudioContext } from './interact.js';
import { THEMES, SEASON_IDS, FESTIVAL_IDS, pickTheme, themeById, nextFestival } from './themes.js';
import { buildTreeData, scatterPoint, BASE, H as TREE_H, R as TREE_R } from './tree.js';
import { Falling, Fireworks, makeMoon, makeMilkyWay } from './effects.js';
import { Greeting } from './greeting.js';
import { Ceremony, LETTER_FONT, loadLetterFont } from './ceremony.js';
import { CALENDAR } from './calendar.js';
import { Sky, Stars, makeGround, makeGroundDust } from './sky.js';
import { SceneSet, SCENES, SCENE_IDS } from './scenes.js';
import { openStore, processFile, samplePhotos, PhotoLayer, Polaroids, treeMax, isVideoFile } from './photos.js';
import { FRAMES, frameOf, defaultFrame, setDefaultFrame } from './frames.js';
import { MOODS, moodOf, fmtDate, ago, onThisDay, groupByMonth, monthName, toInputDate, fromInputDate, pickForTree } from './memories.js';

const $ = (id) => document.getElementById(id);
const isSmall = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 600;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const N = isSmall ? 14000 : 26000;

// ---------- 渲染器 / 场景 ----------
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, isSmall ? 1.75 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;          // 只有小屋里的灯投影，其它场景没有投影灯，不花这个开销
renderer.shadowMap.type = THREE.PCFShadowMap;
$('stage').appendChild(renderer.domElement);

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 200);
const fitDistance = () => { const a = innerWidth / innerHeight; return a < 0.8 ? 15 / Math.max(a, 0.42) * 0.78 : 15; };
let camDist = fitDistance();
camera.position.set(0, 0.6, camDist);
// 散开时可以拉近看照片：pan 是镜头对准的位置（缩放时让鼠标/手指下的照片保持不动）
const pan = new THREE.Vector2(), panCur = new THREE.Vector2();
const CARD_Z = 1.5;
const minDist = () => (state.scattered ? 3 : 8);
const maxDist = () => { const k = scenes?.current?.userData.maxZoom; return k ? fitDistance() * k : Math.max(30, fitDistance() * 1.3); };
const tiltMin = () => scenes?.current?.userData.tiltMin ?? -0.5;
function panLimit(d) { return THREE.MathUtils.clamp((fitDistance() - d) / (fitDistance() - 3), 0, 1) * 7; }
function zoomAt(factor, sx, sy) {
  const d0 = camDist, d1 = THREE.MathUtils.clamp(d0 * factor, minDist(), maxDist());
  if (d1 === d0) return;
  const k = Math.tan(THREE.MathUtils.degToRad(22.5)), a = innerWidth / innerHeight;
  const nx = sx / innerWidth * 2 - 1, ny = 1 - sy / innerHeight * 2;
  const h0 = Math.max(d0 - CARD_Z, 0.5) * k, h1 = Math.max(d1 - CARD_Z, 0.5) * k;
  const px = pan.x + nx * h0 * a, py = pan.y + ny * h0;
  pan.set(px - nx * h1 * a, py - ny * h1);
  camDist = d1;
  clampPan();
}
function clampPan() { const L = panLimit(camDist); if (pan.length() > L) pan.setLength(L); }
function panBy(dx, dy) {
  const s = 2 * Math.max(camDist - CARD_Z, 0.5) * Math.tan(THREE.MathUtils.degToRad(22.5)) / innerHeight;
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
    vAlpha = 1.0 - 0.35 * e;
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

// ---------- 背景和氛围 ----------
const sky = new Sky(isSmall);
const stars = new Stars(uniforms, isSmall);
const ground = makeGround(uniforms);
const groundDust = makeGroundDust(uniforms, isSmall ? 260 : 520);
scene.add(sky.mesh, stars.group, ground);
tree.add(groundDust);
const fallScale = isSmall ? 0.5 : 1;
const falling = new Falling(uniforms, 2600);
const skyLanterns = new Falling(uniforms, 120);
const moon = makeMoon();
const milky = makeMilkyWay(isSmall ? 4000 : 8000);
const fireworks = new Fireworks(uniforms);
// 背景分层：越近转得越多。用户拖动 = 镜头绕树转，近处的雪和烟花跟着整圈转，
// 远处的孔明灯、月亮、银河、星空按距离只转一部分（视差），这样背景有纵深，不像一张贴图。
// 树自己慢慢自转（无人操作时）只转树，背景不动。
const weather = new THREE.Group(), lanternLayer = new THREE.Group(), moonLayer = new THREE.Group(), milkyLayer = new THREE.Group();
weather.add(falling.points, fireworks.points);
lanternLayer.add(skyLanterns.points);
moonLayer.add(moon);
milkyLayer.add(milky);
scene.add(weather, lanternLayer, moonLayer, milkyLayer);
// ---------- 场景（星空 / 小屋） ----------
const scenes = new SceneSet(uniforms, isSmall);
scene.add(scenes.group);
scene.fog = scenes.fog;
const SCENE_ICON = { space: '#9fb8ff', room: '#ffb04a' };
let roomEnv = null;
// 默认场景：圣诞期间（12 月 20 日到 26 日，和圣诞主题同一段，冬至落在里面也算）进小屋，其它时间是星空。
// 自己点过的场景只在同一段时间里记住：圣诞时点了星空，过完圣诞照常；平时点了小屋，到圣诞照常进小屋。
const isXmas = (d = new Date()) => d.getMonth() === 11 && d.getDate() >= 20 && d.getDate() <= 26;
const defaultScene = () => (isXmas() ? 'room' : 'space');
const urlScene = new URLSearchParams(location.search).get('scene');
function pickedScene() {
  try { const p = JSON.parse(localStorage.getItem('tree-scene-pick') || 'null'); if (p && p.xmas === isXmas()) return p.id; } catch {}
  return null;
}
function applyScene(id, remember = false) {
  scenes.set(id);
  if (remember) try { localStorage.setItem('tree-scene-pick', JSON.stringify({ id: scenes.id, xmas: isXmas() })); } catch {}
  const indoor = !!scenes.info.indoor;
  // 屋里看不到星空、银河、月亮，也不下雪（雪在窗外）
  for (const o of [sky.mesh, stars.group, weather, lanternLayer, moonLayer, milkyLayer, ground, groundDust]) o.visible = !indoor;
  // 小屋：室内环境反光 + 电影感色调，让木头、丝绒、金属有质感
  const real = !!scenes.current?.userData.realistic;
  if (real && !roomEnv) roomEnv = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = real ? roomEnv : null;
  polaroids.setLit(real);
  scene.environmentIntensity = real ? 0.1 : 1;
  renderer.toneMapping = real ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping;
  renderer.toneMappingExposure = real ? 1.25 : 1;
  const body = scenes.current?.userData.body;
  bodyUni.uBodyK.value.set(...(body ? body[0] : [0.75, 0.75, 0.75])); bodyUni.uBodyA.value = body ? body[1] : 0.75;
}
const wantScene = () => urlScene || pickedScene() || defaultScene();
applyScene(wantScene());
let lastSceneG = null;
const softLimit = (x, m) => m * Math.tanh(x / m);     // 月亮、孔明灯转到一定角度就慢下来，不会整个转出画面
const fwInv = new THREE.Quaternion();

// ---------- 照片 ----------
// 照片单独放一个场景，在辉光之后再画，这样照片不会被辉光冲淡
const photoScene = new THREE.Scene();
const photoGroup = new THREE.Group();
photoGroup.matrixAutoUpdate = false;
photoScene.add(photoGroup);
const photos = new PhotoLayer(uniforms, isSmall);
let store = null, items = [], allItems = [];

// ---------- 辉光后期 ----------
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.7, 0.4, 0.18);
composer.addPass(bloom);
const photoPass = new RenderPass(photoScene, camera);
photoPass.clear = false;
photoPass.clearDepth = true;           // 照片层自己比较远近，近的挡住远的
composer.addPass(photoPass);
composer.addPass(new OutputPass());
if (new URLSearchParams(location.search).has('debug')) window.__t = { scene, renderer, bloom, scenes, THREE, camera, interact, sfx, useAudioContext, uniforms, get greeting() { return greeting; }, frame: () => frame(), get ceremony() { return ceremony; }, party: () => { partyUntil = uniforms.uTime.value + 40; }, get state() { return state; }, maxDist, setDist: (d) => { camDist = d; } };
if (isSmall) bloom.resolution.set(innerWidth / 2, innerHeight / 2);

// ---------- 主题 ----------
const state = { scattered: false, prog: 0, rotY: 0, targetRotY: 0, viewRot: 0, targetViewRot: 0, tilt: 0, targetTilt: 0, spin: 0, lastInput: 0, theme: null, pending: null };

function applyTheme(t) {
  const d = buildTreeData(t, N), a = treeGeo.attributes;
  a.aTree.array.set(d.tree); a.aColor.array.set(d.color); a.aSize.array.set(d.size);
  a.aSeed.array.set(d.seed); a.aTwinkle.array.set(d.twinkle); a.aFace.array.set(d.face);
  for (const k of ['aTree', 'aColor', 'aSize', 'aSeed', 'aTwinkle', 'aFace']) a[k].needsUpdate = true;

  sky.setTheme(t);
  scenes.setTheme(t);
  ground.userData.target.set(t.leaf[1]).lerp(new THREE.Color(t.lights[0]), 0.3);
  groundDust.userData.target.set(t.leaf[2]);
  falling.set(t.fall, fallScale);
  (t.fall?.kind === 'lantern' ? lanternLayer : weather).add(falling.points);   // 孔明灯在远处，雪花在近处
  skyLanterns.set(null);
  if (t.extras.includes('skylanterns')) skyLanterns.set({ kind: 'lantern', colors: ['#ff9a3c', '#ffcf6b'], count: 60, speed: 0.22 });
  moon.visible = t.extras.includes('moon');
  milky.visible = t.extras.includes('milkyway');
  fireworks.points.visible = t.extras.includes('fireworks') && !reduceMotion;
  fireworks.colors = t.lights;
  bloom.strength = t.calm ? 0.5 : 0.7;

  document.documentElement.style.setProperty('--accent', t.topper?.kind === 'none' ? t.leaf[2] : (t.topper?.color || t.lights[0]));
  $('titleMain').textContent = t.title;
  $('titleSub').textContent = t.sub;
  $('titleSub').className = /^[\x20-\x7e]+$/.test(t.sub) ? 'latin' : '';
  document.title = `${t.title} · 四季粒子树`;
  state.theme = t;
  updateCountdown();
  renderThemeMenu();
  document.body.classList.toggle('festive', canGreet(t));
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
const greeting = new Greeting(uniforms, isSmall);
scene.add(greeting.points);
const canGreet = (t) => t && FESTIVAL_IDS.includes(t.id) && t.id !== 'qingming' && !reduceMotion;
let greetTimer = 0, customGreet = {};
const greetText = (t) => customGreet[t.id] || { l1: t.title, l2: t.sub };
// 一打开就去取自己写的祝福（服务器上的，没有服务器就用这台设备上存的），取到了再放动画
const greetReady = (async () => {
  try {
    const r = location.protocol.startsWith('http') ? await fetch('api/greetings', { cache: 'no-cache' }) : null;
    if (r?.ok && (r.headers.get('content-type') || '').includes('json')) { customGreet = (await r.json()).greetings || {}; return; }
  } catch {}
  try { customGreet = JSON.parse(localStorage.getItem('tree-greetings') || '{}'); } catch {}
})();
function playGreeting(t, txt, opts) {
  return greeting.play(txt.l1, txt.l2, [t.topper?.color || t.lights[0], ...t.lights], camera, tree, uniforms.uTime.value, opts);
}
function greet(delay = 0) {
  clearTimeout(greetTimer);
  const t = state.theme;
  if (!canGreet(t)) return;
  const tryPlay = async () => {
    await Promise.race([greetReady, new Promise((r) => setTimeout(r, 2500))]);
    if (state.theme !== t || greeting.playing) return;
    // 主题菜单还开着（刚在菜单里选了节日）、照片散开着，就等关掉、聚回来再放
    if (!menu.hidden || state.scattered || state.pending) { greetTimer = setTimeout(tryPlay, 400); return; }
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
    if (r >= 1) { revealTw.on = false; uniforms.uReveal.value = 9; photoPass.enabled = true; polaroids.hold = false; hideOrnaments(false); }
  }
}
// 照片的大图地址：服务器上的直接用，本机存的转成临时地址，示例照片现画一张
async function photoUrl(it) {
  if (it.sample) return it.draw(900).toDataURL('image/jpeg', 0.85);
  if (it.type === 'video' || it.type === 'gif') return thumbCache.url(it);
  try { return (await store?.url(it)) || thumbCache.url(it); } catch { return thumbCache.url(it); }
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
      raiseTree(true); photoPass.enabled = false; polaroids.hold = true; hideOrnaments(true);
      uniforms.uReveal.value = -0.05; revealTw.on = true; revealTw.t0 = nowS(); revealTw.dur = ms / 1000;
      const tm = setTimeout(res, ms);
      sig.addEventListener('abort', () => { clearTimeout(tm); rej(new DOMException('skip', 'AbortError')); }, { once: true });
    }),
    treePoint: () => { const v = new THREE.Vector3(0, 0.8, 0).applyMatrix4(tree.matrixWorld).project(camera); return { x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight }; },
    fireworks: () => { partyUntil = uniforms.uTime.value + 24; },
    particles: async (sig) => {
      celebrating = true;
      await loadLetterFont(txt.l1 + txt.l2);
      await playGreeting(t, txt, { hold: 7, size: 1.3, font: LETTER_FONT });
      while (greeting.playing) {
        if (sig.aborted) throw new DOMException('skip', 'AbortError');
        await new Promise((r) => setTimeout(r, 300));
      }
    },
    end: () => {
      revealTw.on = false; uniforms.uReveal.value = 9; photoPass.enabled = true; polaroids.hold = false; hideOrnaments(false);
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
      greeting.play(String(n), '', colors, camera, tree, uniforms.uTime.value, { morph: countdownLast !== null, quick: true, hold: 1e5 });
      countdownLast = n;
    }
  } else if (countdownLast !== null && lastEvent && now >= lastEvent.at) {
    countdownLast = null;
    const ft = themeById(lastEvent.id) || t;
    playGreeting(ft, customGreet[lastEvent.id] || { l1: ft.title, l2: ft.sub }, { morph: true, quick: true, hold: 8 });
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
  c.textContent = '';
  if (nf) {                               // 节日前几天已经换上节日主题时也照样数（比如 24 日显示“距圣诞 1 天”）
    const b = document.createElement('b');
    b.textContent = nf.days;
    c.append(`距${nf.name}`, b, '天');
  }
}

// 主题菜单
const btnTheme = $('btnTheme'), menu = $('themeMenu');
let manual = THEMES[location.hash.slice(1)] ? location.hash.slice(1) : null;
function renderThemeMenu() {
  const auto = pickTheme();
  const chip = (id, label) => {
    const [a, b, c] = THEMES[id].leaf;
    return `<button type="button" data-theme="${id}" aria-pressed="${manual === id}"><i style="background:linear-gradient(135deg,${a},${b} 60%,${c});color:${b}"></i>${label}</button>`;
  };
  $('sceneChips').innerHTML = SCENE_IDS.map((id) => `<button type="button" data-scene="${id}" aria-pressed="${scenes.id === id}" title="${SCENES[id].desc}"><i style="background:${SCENE_ICON[id]};color:${SCENE_ICON[id]}"></i>${SCENES[id].name}</button>`).join('');
  $('themeAuto').innerHTML = `<button type="button" data-theme="" aria-pressed="${!manual}"><span>跟随日期自动变化</span><small>今天 · ${auto.title}</small></button>`;
  $('seasonChips').innerHTML = SEASON_IDS.map((id) => chip(id, THEMES[id].name)).join('');
  $('festChips').innerHTML = FESTIVAL_IDS.map((id) => chip(id, THEMES[id].name)).join('');
}
function closeMenu() { menu.hidden = true; btnTheme.setAttribute('aria-expanded', 'false'); }
btnTheme.addEventListener('click', () => {
  if (!book.hidden) closeBook();
  menu.hidden = !menu.hidden;
  btnTheme.setAttribute('aria-expanded', String(!menu.hidden));
});
menu.addEventListener('click', (e) => {
  const sb = e.target.closest('button[data-scene]');
  if (sb) { applyScene(sb.dataset.scene, true); renderThemeMenu(); return; }
  const b = e.target.closest('button[data-theme]');
  if (!b) return;
  manual = b.dataset.theme || null;
  try { history.replaceState(null, '', manual ? '#' + manual : location.pathname + location.search); } catch {}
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
function setScattered(v) {
  state.scattered = v;
  document.body.classList.toggle('scattered', v);
  if (!v) { camDist = Math.max(camDist, fitDistance()); pan.set(0, 0); }   // 聚合时镜头回到原位
  updateBatchNav();
  btnScatter.querySelector('.lbl').textContent = v ? '聚合' : '散开';
  btnScatter.setAttribute('aria-pressed', String(v));
}
btnScatter.addEventListener('click', () => setScattered(!state.scattered));

// ---------- 散开时分批看照片 ----------
function updateBatchNav() {
  const nav = $('batchNav');
  if (!nav) return;
  nav.hidden = !state.scattered || photos.pages < 2;
  $('batchLabel').textContent = `${photos.page + 1} / ${photos.pages || 1}`;
}
function turnBatch(d) {
  if (photos.turnPage(d)) { updateBatchNav(); state.lastInput = performance.now(); }
}
$('batchPrev').addEventListener('click', () => turnBatch(-1));
$('batchNext').addEventListener('click', () => turnBatch(1));

// ---------- 鼠标 / 触屏 ----------
const el = renderer.domElement;
const pointers = new Map();
let down = null, pinchStart = 0, pinchMid = null;
// 屋里视角最多转到多少（弧度）；0 = 不限（星空）
const viewLimit = () => scenes.current?.userData.viewLimit || 0;
// 点到的是不是树附近：屋里点空地不再把树散开，只有点树才散开
const treeHit = new THREE.Vector3();
function nearTree(x, y) {
  if (!scenes.info.indoor || state.scattered) return true;
  const r = el.getBoundingClientRect();
  const P = (px, py) => { treeHit.set(px, py, 0).applyMatrix4(tree.matrixWorld).project(camera); return { x: r.left + (treeHit.x + 1) / 2 * r.width, y: r.top + (1 - treeHit.y) / 2 * r.height }; };
  const top = P(0, BASE + TREE_H), bot = P(0, BASE), side = P(TREE_R, BASE);
  const hw = Math.abs(side.x - bot.x) * 1.1, t = (y - top.y) / Math.max(1, bot.y - top.y);
  return t > -0.05 && t < 1.08 && Math.abs(x - (top.x + (bot.x - top.x) * t)) < hw * Math.max(0.25, Math.min(1, t + 0.15));
}
const zoomedIn = () => state.scattered && camDist < fitDistance() * 0.75;
el.addEventListener('pointerdown', (e) => {
  el.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 1) down = { x: e.clientX, y: e.clientY, t: e.timeStamp, moved: 0, drag: false };
  if (pointers.size === 2) { pinchStart = pinchSpan(); pinchMid = pinchCenter(); down = null; }
  if (!menu.hidden) closeMenu();
});
// 点小屋里的东西时能用到的：金光、随机打开一张照片
const tapCtx = {
  scenes, burst: interact.burst,
  openPhoto() { if (allItems.length) openViewer(Math.floor(Math.random() * allItems.length), allItems); },
};
el.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse' && !pointers.size) interact.hover(!state.scattered && state.prog < 0.05 ? scenes.current : null, e.clientX, e.clientY, camera, el);
  const p = pointers.get(e.pointerId);
  if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  p.x = e.clientX; p.y = e.clientY;
  if (pointers.size === 2) {
    // 双指：捏合缩放（以两指中点为中心），同时两指一起移动可以平移
    const span = Math.max(pinchSpan(), 1), mid = pinchCenter();
    zoomAt(pinchStart / span, mid.x, mid.y);
    if (state.scattered) panBy(mid.x - pinchMid.x, mid.y - pinchMid.y);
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
    if (zoomedIn()) panBy(dx, dy);                 // 拉近以后，拖动是平移，方便看旁边的照片
    else {
      // 屋里：拖动=整个视角绕着树转（房间和树一起转），转到墙角附近停住；星空里照旧整圈转
      const lim = viewLimit();
      const v0 = state.targetViewRot, d = lim ? dx * 2.2 / Math.max(320, el.clientWidth) : dx * 0.008;   // 屋里：划过整个屏幕宽转约 2.2 弧度（墙角到墙角）
      const v1 = lim ? THREE.MathUtils.clamp(v0 + d, -lim, lim) : v0 + d;
      state.targetRotY += v1 - v0;
      state.targetViewRot = v1;
      state.targetTilt = THREE.MathUtils.clamp(state.targetTilt + dy * 0.004, tiltMin(), 0.5);
    }
    state.lastInput = performance.now();
  }
});
const up = (e) => {
  pointers.delete(e.pointerId);
  if (down && pointers.size === 0 && !down.drag && e.timeStamp - down.t < 700) {
    const hit = photos.pick(e.clientX, e.clientY, camera);
    if (hit >= 0) openViewer(hit, items);
    else if (!state.scattered && state.prog < 0.05 && interact.tap(scenes.current, e.clientX, e.clientY, camera, tapCtx)) state.lastInput = performance.now();
    else if (nearTree(e.clientX, e.clientY)) setScattered(!state.scattered);
  }
  if (pointers.size === 0) down = null;
};
el.addEventListener('pointerup', up);
el.addEventListener('pointercancel', up);
el.addEventListener('wheel', (e) => {
  e.preventDefault();
  const dy = e.deltaMode === 1 ? e.deltaY * 30 : e.deltaY;
  zoomAt(Math.exp(THREE.MathUtils.clamp(dy, -200, 200) * 0.0018), e.clientX, e.clientY);
  state.lastInput = performance.now();
}, { passive: false });
function pinchSpan() { const [a, b] = [...pointers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }
function pinchCenter() { const [a, b] = [...pointers.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }

addEventListener('keydown', (e) => {
  if (!$('memoDialog').hidden) return;
  if (!viewer.hidden) {
    if (e.target.id === 'viewerCaption') return;
    if (e.key === 'Escape') closeViewer();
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
  await photos.setPhotos(items, photoGroup, tree);
  polaroids.set(photos);
  updateBatchNav();
  thumbCache.sweep(allItems);
  showOnThisDay();
  if (!book.hidden) renderBook();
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
  if (ok) setScattered(true);
});

// ---------- 查看器：照片、动图、视频；缩放、全屏、幻灯片、收藏、下载、相框 ----------
const viewer = $('viewer'), vImg = $('viewerImg'), vVid = $('viewerVideo'), vCap = $('viewerCaption'), vFrame = $('viewerFrame');
let vIndex = -1, vList = [], vUrl = null, delArmed = 0, openSeq = 0;
const zoom = { s: 1, x: 0, y: 0 };
function applyZoom() {
  vFrame.style.transform = zoom.s === 1 ? '' : `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.s})`;
  viewer.classList.toggle('zoomed', zoom.s > 1);
}
// 小图（比如动图）放大到合适大小再显示，大图缩小到屏幕内
function fitMedia(el, nw, nh) {
  if (!nw || !nh) return;
  const small = innerWidth < 600;
  const maxW = innerWidth - (small ? 32 : 200) - 60, maxH = innerHeight - (small ? 330 : 290) - 60;
  const k = Math.min(maxW / nw, maxH / nh, nw < 600 && nh < 600 ? 3 : 1);
  el.style.width = `${Math.round(nw * k)}px`; el.style.height = `${Math.round(nh * k)}px`;
}
vImg.addEventListener('load', () => fitMedia(vImg, vImg.naturalWidth, vImg.naturalHeight));
vVid.addEventListener('loadedmetadata', () => fitMedia(vVid, vVid.videoWidth, vVid.videoHeight));
function resetZoom() { zoom.s = 1; zoom.x = 0; zoom.y = 0; applyZoom(); }
function zoomViewer(f, cx, cy) {
  const r = vFrame.getBoundingClientRect();
  const ox = r.left + r.width / 2 - zoom.x, oy = r.top + r.height / 2 - zoom.y;   // 没缩放时的中心
  const s1 = THREE.MathUtils.clamp(zoom.s * f, 1, 6), k = s1 / zoom.s;
  zoom.x = (cx - ox) - (cx - ox - zoom.x) * k; zoom.y = (cy - oy) - (cy - oy - zoom.y) * k;
  zoom.s = s1;
  if (s1 === 1) { zoom.x = 0; zoom.y = 0; }
  applyZoom();
}

async function openViewer(i, list) {
  if (list) vList = list;
  if (!vList.length) return;
  vIndex = (i + vList.length) % vList.length;
  const it = vList[vIndex], seq = ++openSeq;
  if (vUrl && vUrl.startsWith('blob:')) URL.revokeObjectURL(vUrl);
  vUrl = null;
  resetZoom();
  vVid.pause(); vVid.removeAttribute('src'); vVid.load();
  const isVid = it.type === 'video';
  vVid.hidden = !isVid; vImg.hidden = isVid;
  vImg.style.width = vImg.style.height = vVid.style.width = vVid.style.height = '';
  vFrame.className = `frame-${frameOf(it)}`;
  viewer.hidden = false;
  vImg.alt = it.caption || '照片';
  if (it.sample) vImg.src = it.draw(900).toDataURL('image/jpeg', 0.85);
  else {
    const url = await store.url(it);
    if (seq !== openSeq) { if (url && url.startsWith('blob:')) URL.revokeObjectURL(url); return; }
    vUrl = url;
    if (isVid) { vVid.poster = thumbCache.url(it); vVid.src = url; if (slideshow) vVid.play().catch(() => {}); }
    else vImg.src = url;
  }
  vCap.value = it.caption || '';
  vCap.disabled = !!it.sample;
  for (const id of ['viewerDelete', 'viewerFav', 'viewerDownload']) $(id).hidden = !!it.sample;
  $('viewerDelete').querySelector('.lbl').textContent = '删除'; delArmed = 0;
  $('viewerFav').setAttribute('aria-pressed', String(!!it.fav));
  $('viewerFav').querySelector('.lbl').textContent = it.fav ? '已收藏' : '收藏';
  const rel = ago(it.taken);
  $('viewerDate').textContent = fmtDate(it.taken) + (rel && rel !== '今天' ? ` · ${rel}` : '');
  drawViewerMood(it);
  const ab = $('viewerAlbum');
  ab.hidden = !!it.sample;
  ab.textContent = it.album ? `相册 · ${it.album}` : '＋ 相册';
  $('viewerMoods').hidden = true; $('viewerFrames').hidden = true;
  const kind = isVid ? `视频 ${fmtDur(it.dur)} · ` : it.type === 'gif' ? '动图 · ' : '';
  $('viewerMeta').textContent = `${it.sample ? '示例 · ' : ''}${kind}第 ${vIndex + 1} / ${vList.length} 张`;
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
    b.textContent = it.album ? `相册 · ${it.album}` : '＋ 相册';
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
    vFrame.className = `frame-${f.id}`;
    if (it.sample) it.frame = f.id; else saveField(it, { frame: f.id }, '相框没有保存');
    photos.refreshFrames();
    box.hidden = true;
  }, `fr fr-${f.id}`);
  const br = document.createElement('i'); br.className = 'brk'; box.append(br);
  add('所有照片随机搭配', def === 'random', () => { setDefaultFrame('random'); clearFrames(); }, 'all');
  add(`所有照片都用「${FRAMES.find((f) => f.id === cur).name}」`, def === cur, () => { setDefaultFrame(cur); clearFrames(); }, 'all');
  function clearFrames() {
    // 全局设置只影响没单独选过相框的照片；这张照片也跟着全局走
    if (it.frame) { if (it.sample) it.frame = ''; else saveField(it, { frame: '' }, '相框没有保存'); }
    vFrame.className = `frame-${frameOf(it)}`;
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
  viewer.hidden = true; vIndex = -1;
  setSlideshow(false);
  vVid.pause();
  if (document.fullscreenElement) document.exitFullscreen?.();
}
function stepViewer(d) { if (vIndex >= 0) openViewer(vIndex + d); }
$('viewerClose').addEventListener('click', closeViewer);
$('viewerPrev').addEventListener('click', () => stepViewer(-1));
$('viewerNext').addEventListener('click', () => stepViewer(1));
viewer.addEventListener('click', (e) => { if (e.target === viewer || e.target.id === 'viewerStage') closeViewer(); });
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
// 缩放：滚轮、双指捏合、双击；放大后拖动平移；没放大时左右滑动切换
{
  const pts = new Map();
  let sx = null, last = null, span0 = 0, lastTap = 0;
  const stage = $('viewerStage');
  stage.addEventListener('wheel', (e) => { if (vImg.hidden) return; e.preventDefault(); zoomViewer(Math.exp(-e.deltaY * 0.0022), e.clientX, e.clientY); }, { passive: false });
  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button,input,video')) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    stage.setPointerCapture(e.pointerId);
    if (pts.size === 1) { sx = e.clientX; last = { x: e.clientX, y: e.clientY }; }
    if (pts.size === 2) { const [a, b] = [...pts.values()]; span0 = Math.hypot(a.x - b.x, a.y - b.y); sx = null; }
  });
  stage.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2 && !vImg.hidden) {
      const [a, b] = [...pts.values()], span = Math.hypot(a.x - b.x, a.y - b.y);
      zoomViewer(span / Math.max(span0, 1), (a.x + b.x) / 2, (a.y + b.y) / 2); span0 = span;
    } else if (pts.size === 1 && zoom.s > 1 && last) {
      zoom.x += e.clientX - last.x; zoom.y += e.clientY - last.y; applyZoom();
      last = { x: e.clientX, y: e.clientY };
    }
  });
  const end = (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.delete(e.pointerId);
    if (pts.size) return;
    const now = performance.now();
    if (sx !== null && zoom.s === 1 && Math.abs(e.clientX - sx) > 60) stepViewer(e.clientX < sx ? 1 : -1);
    else if (sx !== null && Math.abs(e.clientX - sx) < 8 && !vImg.hidden) {
      if (now - lastTap < 300) { zoom.s > 1 ? resetZoom() : zoomViewer(2.5, e.clientX, e.clientY); lastTap = 0; } else lastTap = now;
    }
    sx = null; last = null;
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
}

// ---------- 回忆：那年今天 ----------
const OTD_KEY = 'tree-otd-dismissed';
function showOnThisDay() {
  const card = $('otd'), list = onThisDay(allItems);
  let dismissed = '';
  try { dismissed = localStorage.getItem(OTD_KEY) || ''; } catch {}
  if (!list.length || dismissed === toInputDate(Date.now())) { card.hidden = true; return; }
  const years = [...new Set(list.map((x) => new Date().getFullYear() - new Date(x.taken).getFullYear()))];
  const CNY = ['', '一', '两', '三', '四', '五', '六', '七', '八', '九', '十'];
  const y = (n) => (n < CNY.length ? CNY[n] : n);
  $('otdTitle').textContent = years.length > 2 ? `过去 ${years.length} 年的今天` : `${years.map((n) => `${y(n)}年前`).join('、')}的今天`;
  const first = list[0], m = moodOf(first.mood);
  $('otdSub').textContent = [list.length > 1 ? `${list.length} 张照片` : '', m ? `心情：${m.name}` : '', first.caption].filter(Boolean).join(' · ');
  $('otdThumbs').innerHTML = '';
  for (const it of list.slice(0, 3).reverse()) {
    const img = new Image();
    img.alt = '';
    img.src = thumbCache.url(it);
    $('otdThumbs').append(img);
  }
  card.hidden = false;
}
$('otdOpen').addEventListener('click', () => openViewer(0, onThisDay(allItems)));
$('otdClose').addEventListener('click', () => {
  $('otd').hidden = true;
  try { localStorage.setItem(OTD_KEY, toInputDate(Date.now())); } catch {}
});

// ---------- 回忆册：按年月翻看，可按心情筛选 ----------
const book = $('book'), btnMemory = $('btnMemory');
let bookMood = '', bookKind = '', bookAlbum = '';
function renderBook() {
  const all = allItems;
  const counts = {};
  for (const it of all) if (it.mood) counts[it.mood] = (counts[it.mood] || 0) + 1;
  const KINDS = [['', '全部', () => true], ['fav', '收藏', (x) => x.fav], ['video', '视频', (x) => x.type === 'video'], ['gif', '动图', (x) => x.type === 'gif'], ['image', '照片', (x) => !x.type || x.type === 'image']];
  const kindTest = (KINDS.find((k) => k[0] === bookKind) || KINDS[0])[2];
  const albums = albumNames();
  if (bookAlbum && !albums.includes(bookAlbum)) bookAlbum = '';
  const list = all.filter((x) => kindTest(x) && (!bookAlbum || x.album === bookAlbum) && (!bookMood || x.mood === bookMood));
  const filtered = !!(bookKind || bookAlbum || bookMood);

  // 类型、相册筛选
  const chipRow = (box, entries, cur, onPick) => {
    box.innerHTML = '';
    for (const [id, label, n] of entries) {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-pressed', String(cur === id));
      b.textContent = label;
      if (n !== undefined) b.insertAdjacentHTML('beforeend', `<small>${n}</small>`);
      b.addEventListener('click', () => onPick(cur === id && id ? '' : id));
      box.append(b);
    }
  };
  chipRow($('bookKinds'), KINDS.map(([id, label, t]) => [id, label, all.filter(t).length]).filter(([id, , n]) => !id || n), bookKind, (id) => { bookKind = id; renderBook(); });
  $('bookAlbums').hidden = !albums.length;
  chipRow($('bookAlbums'), albums.map((a) => [a, `相册 · ${a}`, all.filter((x) => x.album === a).length]), bookAlbum, (id) => { bookAlbum = id; renderBook(); });

  // 统计：几张、跨越几年、最常见的心情
  const yearsSet = new Set(all.map((x) => new Date(x.taken).getFullYear()));
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  const stats = $('bookStats');
  stats.innerHTML = '';
  const add = (pre, n, post) => { stats.append(pre); const b = document.createElement('b'); b.textContent = n; stats.append(b, post); };
  add('共', all.length, '张');
  add(' · 跨越', yearsSet.size, '年');
  if (top) stats.append(` · 最常的心情：${moodOf(top[0]).name}`);
  if (all.some((x) => x.sample)) stats.append(' · 现在是示例');

  // 心情光谱：每种心情占的比例
  const spec = $('bookSpectrum'), total = Object.values(counts).reduce((a, b) => a + b, 0);
  spec.innerHTML = '';
  spec.hidden = !total;
  for (const m of MOODS) if (counts[m.id]) {
    const i = document.createElement('i');
    i.style.setProperty('--m', m.color);
    i.style.width = `${(counts[m.id] / total) * 100}%`;
    spec.append(i);
  }
  moodButtons($('bookMoods'), bookMood, (id) => { bookMood = id; renderBook(); }, counts);

  const body = $('bookBody');
  body.innerHTML = '';
  const grid = (arr, showYear, list = arr) => {
    const g = document.createElement('div');
    g.className = 'grid';
    for (const it of arr) {
      const b = document.createElement('button'), d = new Date(it.taken), m = moodOf(it.mood);
      b.type = 'button';
      b.title = [fmtDate(it.taken), m && m.name, it.caption].filter(Boolean).join(' · ');
      const badge = it.type === 'video' ? `<span class="k">▶ ${fmtDur(it.dur)}</span>` : it.type === 'gif' ? '<span class="k">GIF</span>' : '';
      b.innerHTML = `<img alt="" loading="lazy"><span class="d">${showYear ? `${d.getMonth() + 1}.${d.getDate()}` : d.getDate()}</span>${showYear ? `<span class="y">${d.getFullYear()}</span>` : ''}${m ? `<i class="m" style="--m:${m.color}"></i>` : ''}${badge}${it.fav ? '<span class="f">♥</span>' : ''}`;
      b.querySelector('img').src = thumbCache.url(it);
      b.addEventListener('click', () => openViewer(list.indexOf(it), list));
      g.append(b);
    }
    return g;
  };
  const otd = filtered ? [] : onThisDay(all);
  if (otd.length) {
    const sec = document.createElement('section');
    sec.className = 'special';
    sec.innerHTML = '<h3>那年今天</h3>';
    sec.append(grid(otd, true));
    body.append(sec);
  }
  if (!list.length) { body.insertAdjacentHTML('beforeend', '<p class="empty">没有符合条件的照片</p>'); return; }
  // 照片可能有上万张：先画前面一部分，滚到底再接着画，不一次把所有缩略图都放进页面
  const steps = [];
  for (const [y, months] of groupByMonth(list)) {
    const n = [...months.values()].reduce((a, b) => a + b.length, 0);
    steps.push([0, () => { const h = document.createElement('h3'); h.innerHTML = `${y}<small>${n} 张</small>`; return h; }]);
    for (const [m, arr] of months) {
      steps.push([0, () => { const h4 = document.createElement('h4'); h4.textContent = monthName(m); return h4; }]);
      for (let k = 0; k < arr.length; k += 60) {
        const chunk = arr.slice(k, k + 60);
        steps.push([chunk.length, () => { const g = grid(chunk, false, list); if (k) g.style.marginTop = '10px'; return g; }]);
      }
    }
  }
  bookObserver?.disconnect();
  let at = 0;
  const more = () => {
    let drawn = 0;
    while (at < steps.length && drawn < 240) { const [cnt, make] = steps[at++]; body.append(make()); drawn += cnt; }
    if (at < steps.length) {
      const sentinel = document.createElement('div');
      sentinel.style.height = '1px';
      body.append(sentinel);
      bookObserver = new IntersectionObserver((es) => {
        if (es.some((e) => e.isIntersecting)) { bookObserver.disconnect(); sentinel.remove(); more(); }
      }, { root: body, rootMargin: '600px' });
      bookObserver.observe(sentinel);
    }
  };
  more();
}
let bookObserver = null;
function bookList() {
  return allItems.filter((x) => (!bookKind || (bookKind === 'fav' ? x.fav : bookKind === 'image' ? (!x.type || x.type === 'image') : x.type === bookKind))
    && (!bookAlbum || x.album === bookAlbum) && (!bookMood || x.mood === bookMood));
}
function openBook() {
  closeMenu();
  renderBook();
  book.hidden = false;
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

// ---------- 动画循环 ----------
const timer = new THREE.Timer();
let lastDay = new Date().getDate();
function frame() {
  timer.update();
  // 回忆册或照片铺满屏幕时，背后的树停止渲染，省电也让翻页更顺
  if (!book.hidden || !viewer.hidden) { nextFrame(); return; }
  const dt = Math.min(timer.getDelta(), RECORD ? 0.1 : 0.05);
  const now = performance.now();
  uniforms.uTime.value += dt;

  // 换主题：先散开，到位后替换，再按用户原来的状态聚合或保持散开
  const target = state.scattered || state.pending ? 1 : 0;
  const speed = target ? 0.9 : 0.6;
  state.prog += THREE.MathUtils.clamp(target - state.prog, -speed * dt, speed * dt);
  if (state.pending && state.prog > 0.98) { applyTheme(state.pending); state.pending = null; }
  uniforms.uProg.value = state.prog;

  if (fireworks.points.visible) fireworks.update(uniforms.uTime.value, fwInv.copy(weather.quaternion).invert());
  photos.update(dt);
  polaroids.update(state.prog, uniforms.uTime.value);
  updateCeremonyFx();
  const greeting_on = greeting.update(uniforms.uTime.value);
  if (!greeting_on && countdownLast === null) celebrating = false;
  party.points.visible = uniforms.uTime.value < partyUntil + 2.5;
  if (uniforms.uTime.value < partyUntil) {
    party.colors = state.theme.lights;
    party.update(uniforms.uTime.value, null, scenes.info.indoor ? [9, 1.5, 6, -6.5, -2] : [11, 1, 7, -16, -6], 2.5);
  }
  if (greeting_on !== document.body.classList.contains('greeting')) document.body.classList.toggle('greeting', greeting_on);
  interact.update(dt); interact.pulse(scenes.current, dt);

  const idle = now - state.lastInput > 2500 && !zoomedIn();
  state.targetRotY += (state.spin + (idle && !state.spin ? (reduceMotion ? 0.05 : 0.22) : 0)) * dt;
  state.targetViewRot += state.spin * dt;
  if (scenes.current !== lastSceneG) {            // 换场景：视角回到正面（屋里不能停在转出墙外的角度）
    lastSceneG = scenes.current;
    if (viewLimit()) state.targetViewRot = state.viewRot = 0;
  }
  { const lim = viewLimit(); if (lim) state.targetViewRot = THREE.MathUtils.clamp(state.targetViewRot, -lim, lim); }
  state.viewRot += (state.targetViewRot - state.viewRot) * Math.min(1, dt * 6);
  if (idle) state.targetTilt *= 0.98;
  state.rotY += (state.targetRotY - state.rotY) * Math.min(1, dt * 6);
  state.tilt += (state.targetTilt - state.tilt) * Math.min(1, dt * 4);
  tree.rotation.set(state.tilt * 0.6, state.rotY, 0);
  uniforms.uTreeRot.value = state.rotY;
  tree.updateMatrix();
  photoGroup.matrix.copy(tree.matrix);
  photoGroup.matrixWorldNeedsUpdate = true;

  // 竖屏进屋：镜头拉近一点、抬高一点，让树占满画面（场景里 userData.portraitZoom 定拉近多少）
  const pz = scenes.current?.userData.portraitZoom ?? 0;
  const portraitBg = pz && camera.aspect < 0.8 ? (1 - state.prog) * scenes.u.uFade.value : 0;
  camDist = Math.min(camDist, maxDist());                    // 换到小屋时，原来拉得太远的镜头收回屋里
  state.targetTilt = Math.max(state.targetTilt, tiltMin());
  camera.position.z += (camDist * (1 - pz * portraitBg) - camera.position.z) * Math.min(1, dt * 5);
  panCur.lerp(pan, Math.min(1, dt * 6));
  const lift = (scenes.current?.userData.portraitLift ?? 0) * portraitBg;
  camera.position.x = panCur.x; camera.position.y = 0.6 + panCur.y + lift;
  camera.lookAt(panCur.x, 0.2 + panCur.y + lift, 0);
  // 背景转角：主要来自用户的转动，树自转只带一点点，让星空保持缓慢流动
  const tilt = state.tilt * 0.6, bg = state.viewRot + (state.rotY - state.viewRot) * 0.12;
  weather.rotation.set(tilt, state.viewRot, 0);
  lanternLayer.rotation.set(tilt * 0.35, softLimit(state.viewRot * 0.35, 0.8), 0);
  // 竖屏手机视野窄：月亮往中间收一点，能转动的角度也小一点，保证一直在画面里
  const halfW = Math.atan(Math.tan(THREE.MathUtils.degToRad(22.5)) * camera.aspect);
  moon.position.x = -Math.min(11, (camera.position.z + 30) * Math.tan(halfW) * 0.4);
  moonLayer.rotation.set(tilt * 0.15, softLimit(state.viewRot * 0.15, Math.min(0.3, halfW * 0.45)), 0);
  milkyLayer.rotation.set(tilt * 0.08, bg * 0.08, 0);
  sky.update(dt, camera, bg, reduceMotion || state.theme?.calm, tilt);
  stars.update(bg, tilt);
  scenes.update(dt, state.viewRot, tilt, camera);
  if (scene.environment) {
    // 白天：屋里环境光亮一点，但整体曝光和辉光收一收，不刺眼
    const day = scenes.u.uDay.value;
    scene.environmentIntensity = 0.1 + 0.12 * day;
    renderer.toneMappingExposure = 1.25 - 0.3 * day;
  }
  {
    const r = (scenes.current?.userData.reflect || 0) * scenes.u.uFade.value * (1 - state.prog);
    reflUniforms.uRefl.value = r;
    reflection.visible = r > 0.01;
    bloom.threshold = (scenes.current?.userData.bloom ?? 0.18) + (scene.environment ? 0.25 * scenes.u.uDay.value : 0);   // 白天辉光只留给真正亮的灯
    // 明亮的房间里，发光粒子叠加会把树冲成一片白：在下面垫一层普通混合的“树身”，让树的颜色和形状立得住
    treeBody.visible = !!scenes.current?.userData.bright && state.prog < 0.99;
  }
  ground.material.uniforms.uColor.value.lerp(ground.userData.target, Math.min(1, dt * 2));
  groundDust.material.uniforms.uColor.value.lerp(groundDust.userData.target, Math.min(1, dt * 2));
  composer.render();
  nextFrame();
}
// 网址带 ?debug&record 时由录像脚本一帧一帧地推（录演示视频用）
const RECORD = new URLSearchParams(location.search).has('record') && new URLSearchParams(location.search).has('debug');
function nextFrame() { if (!RECORD) requestAnimationFrame(frame); }

// 过了午夜，自动主题可能要换
setInterval(() => {
  const d = new Date().getDate();
  if (d !== lastDay) { lastDay = d; if (!manual) switchTheme(pickTheme()); if (wantScene() !== scenes.id) applyScene(wantScene()); updateCountdown(); renderThemeMenu(); }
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
  camDist = fitDistance(); pan.set(0, 0);
});

// ---------- 启动 ----------
// 先等标题字体加载好（树顶的“福”“粽”等字也用它来画），最多等 1.5 秒
const fontsReady = Promise.race([
  document.fonts ? document.fonts.load('700 100px "Tree Serif"', '福粽') : Promise.resolve(),
  new Promise((r) => setTimeout(r, 1500)),
]).catch(() => {});
fontsReady.then(() => {
  applyTheme(manual ? themeById(manual) : pickTheme());
  requestAnimationFrame(frame);
  requestAnimationFrame(() => $('loading').classList.add('done'));
});
const hint = $('hint');
const fadeHint = () => hint.classList.add('fade');
setTimeout(fadeHint, 9000);
el.addEventListener('pointerdown', () => setTimeout(fadeHint, 1500), { once: true });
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
