// 搭场景的台子：灯、照片、收尾，以及铺地、远山、花草、灯柱这些各处都用得上的零件。场景本身在 places.js（圣诞）和 vistas.js（其余）。
import * as THREE from 'three';
import { FLOOR, C, PB, envUniforms, TEX, std, glow, box, roundBox, cyl, sphere, canvasTex } from './scenekit.js';
import { asset, scatter, woods, wind } from './models.js';
import { tween, sfx, hop } from './interact.js';
import { atmosphere, pines, terrain, forest, pineGeo, ridged, fbm, noise, sstep, lerp, lowest, level, mixC, seeded, polar, drift, rain, glows, aurora, moonDisc, vcMat, mergeGeos, water, mirror, pyro, skyLanterns, flames } from './world.js';
import { hall, pavilion, pagoda, whiteHouses, windows, archBridge, lanterns, lanternGlow } from './cn.js';
import { snowValley, finish, worldUV, woodMat, stoneMat } from './chalet.js';
import { blob, floorLantern, bookStack } from './furniture.js';
import * as memo from './memo.js';
import { gift, stringLights, catenary, redPaper, plate, vase, branch, mug, steam, teapot, cup, pumpkin, fruitPile } from './props.js';

export const PI = Math.PI;

// ---------- 每个场景都要的：灯、照片、收尾 ----------
export class Stage {
  constructor(u, small, portrait) {
    Object.assign(this, { u, small, portrait, g: new THREE.Group(), out: new THREE.Group(), pb: new PB(), slots: [], ticks: [], lights: {}, lan: [], lands: [], wait: [] });
    this.out.userData.keep = true; this.out.userData.noTap = true; this.g.add(this.out);
  }
  p(a, b) { return this.portrait ? a : b; }
  add(...o) { this.g.add(...o); return o[0]; }
  far(...o) { this.out.add(...o); return o[0]; }
  // Blender 里长好的树；col 给叶子染色
  tree(name, x, y, z, ry = 0, h = 7, col = null) { return this.at(asset('flora', name, { tint: col ? { ['leaf_' + name]: col } : {}, onLoad: col === 'none' ? (g) => g.children.forEach((o) => { if (o.material.name.startsWith('leaf_')) o.visible = false; }) : undefined }), x, y, z, ry, h / 7, true); }
  // 站在地上的东西跟着地面的起伏走，不浮空也不陷进去；院子还没铺好时先记着，铺好再补
  at(o, x, y, z, ry = 0, s = 1, land = Math.abs(y) <= 0.1) { o.position.set(x, FLOOR + y, z); o.rotation.y = ry; if (s !== 1) o.scale.setScalar(s); this.g.add(o); if (land) { if (this.laid) o.position.y += this.up(x, z); else this.wait.push([o, x, z]); } return o; }
  // 地面在 (x, z) 有多高（几块地叠着时取最上面的），up 是比院子中心高多少
  ground(x, z) { let m = null; for (const f of this.lands) { const y = f(x, z); if (y !== null && (m === null || y > m)) m = y; } return m; }
  up(x, z) { const y = this.laid ? this.ground(x, z) : null; return y === null ? 0 : y - FLOOR; }
  sky(over, opt) { this.atm = atmosphere(this.out, this.u, over, { shadow: 18, small: this.small, stars: this.small ? 420 : 800, ...opt }); return this.atm; }
  moon(o) { const m = this.far(moonDisc(this.u, o)); this.dayFade = [...(this.dayFade || []), m]; return m; }
  light(key, col, i, dist, x, y, z, decay = 1.5) { const l = new THREE.PointLight(C(col), i, dist, decay); l.position.set(x, FLOOR + y, z); this.g.add(l); this.lights[key] = [l, i]; return l; }
  red(pts, o = {}) { this.add(lanterns(this.atm, pts, o)); this.lan.push(...lanternGlow(pts, o.glow || '#ff5a28', o.gk || 5.5)); }
  get boom() { return this.boomL ??= new THREE.HemisphereLight(0, 0, 0); }      // 烟花闪一下的光，平时是黑的
  tick(f) { this.ticks.push(f); }
  // 照片：每个场景换一种自然的摆法，写法见 memo.js。shade 是脚下影子的大小，y 是离地多高
  show(kind, x, z, { y = 0, shade = 2, ...o } = {}) { if (shade) this.shade(x, z, shade * (o.s || 1), 0.42); return memo[kind](this.slots, this.g, x, FLOOR + y, z, { onLoad: (g) => g.children.forEach((m) => { if (m.material.name === 'glow') this.atm.lamp(m.material); }), ...o }); }
  // 零散的几张：平放在桌上、靠在东西旁边、别在摊子上。at 是参照物 [x, z, 朝向, 大小]，照片的位置都相对它
  snaps([x, z, ry = 0, s = 1], list, y = 0) { const g = new THREE.Group(); g.position.set(x, FLOOR + y, z); g.rotation.y = ry; g.scale.setScalar(s); g.userData.keep = g.userData.noTap = true; this.g.add(g); for (const a of list) memo.snap(this.slots, g, a); return g; }
  // 两层的小圆台，把东西托高一点，手机上不会被树脚挡住。台面高 0.8k
  podium(x, z, ry, k, [low, top], trim = '#e0b85a') { const gold = std(trim, { metalness: 0.6, roughness: 0.35 }), g = new THREE.Group(); [[1.25, 1.3, 0.42, 0.21, low], [1.27, 1.27, 0.05, 0.42], [1.05, 1.08, 0.36, 0.6, top], [1.07, 1.07, 0.05, 0.78]].forEach(([a, b, h, y, c]) => { const m = cyl(a, b, h, c ? std(c, { roughness: 0.6 }) : gold, 48); m.position.y = y; g.add(m); }); g.userData.noTap = true; this.shade(x, z, 3.6 * k, 0.42); return this.at(g, x, 0, z, ry, k); }
  thing(name, x, y, z, o = {}) { if (o.shade) this.shade(x, z, o.shade, 0.42); return memo.thing(this.g, name, x, FLOOR + y, z, o); }
  // 桌边的座位：a 是绕桌子的方向（0 朝镜头），都面向桌子
  seats(T, kind, list, { d = 1.5, s = 1, wood = '#6b4630', cushion = '#a8323a' } = {}) { for (const a of list) { const x = T.x + Math.sin(a) * d, z = T.z + Math.cos(a) * d; this.at(asset('memo', kind, { tint: { wood, cushion } }), x, 0, z, a + PI, s); this.shade(x, z, 1.7 * s, 0.4); } }
  gifts(list) { for (const [x, z, w, h, p, r, pat, ry] of list) this.at(gift(w, h, w * 0.9, p, r, pat), x, 0.02, z, ry); }
  table(x, z, r = 1.1, h = 0.95, tint = '#6b4630') { const t = asset('treats', 'table', { tint: { wood: tint } }); this.at(t, x, 0, z); t.scale.set(r, h, r); this.shade(x, z, r * 2.8); return new THREE.Vector3(x, FLOOR + h, z); }
  on(o, T, x, y, z, ry = 0, s = 1) { o.position.set(T.x + x, T.y + y, T.z + z); o.rotation.y = ry; if (s !== 1) o.scale.setScalar(s); this.g.add(o); return o; }
  shade(x, z, w, k = 0.5) { const b = blob(w, w, k); b.position.set(x, FLOOR + 0.03 + this.up(x, z), z); this.g.add(b); }
  end(data = {}) {
    const { g, u, atm } = this; this.shade(0, 0, 7.6, 0.55);
    if (!this.lights.tree) this.light('tree', '#ffd09a', data.treeI ?? 15, 20, 0, 3.4, 2.6, 1.55);
    if (this.lan.length) g.add(glows(u, this.lan, { k: 0.24, day: 0.15, cut: !!data.free }));
    if (data.free) this.out.add(this.boom);   // 有第二盏半球光，就打开“挡住镜头就淡出”（anime.js）
    finish(g); if (this.pb.size) g.add(this.pb.build(envUniforms(u)));
    const base = Object.fromEntries(Object.entries(this.lights).map(([k, v]) => [k, v[1]]));
    g.userData = { portraitZoom: 0.25, portraitLift: 0.5, maxZoom: 1.15, tiltMin: -0.04, viewLimit: 0.8, reflect: 0, bloom: 0.72, bright: true, fire: 0, body: [[0.16, 0.3, 0.2], 1.0], party: [16, 4, 14, -22, -34], ...data, slots: this.slots, lights: this.lights, fog: atm.fog,
      daylight: (day, dusk, k) => { const lk = atm.update(day, dusk, k); for (const m of this.dayFade || []) m.userData.set(Math.max(0, 1 - day * 1.5 - dusk * 0.5)); for (const n in this.lights) this.lights[n][0].intensity *= n === 'tree' ? 1 - 0.55 * day : lk; void base; },
      tick: (dt, t) => { wind.value = t; for (const f of this.ticks) f(dt, t); } };
    return g;
  }
}
// 铺地：以树为中心的一块圆地，带一点起伏和颜色变化
export const yard = (S, { pow = 1, r = 16, h = () => 0, col, na = 96, nr = 40, tex = null, k = 0.25, rough = 0.95 }) => {
  const m = terrain({ r0: 0.01, r1: r, a0: -PI, a1: PI, na, nr, pow, h: (a, d, x, z) => FLOOR + h(x, z, d), col: (y, s, a, d, n) => col(Math.sin(a) * d, -Math.cos(a) * d, d, n, y - FLOOR), mat: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, map: tex }) });
  if (tex) { const p = m.geometry.attributes.position, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) * k; uv[i * 2 + 1] = p.getZ(i) * k; } m.geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); }
  m.renderOrder = -4; m.userData.noTap = true; S.g.add(m); S.lands.push(m.userData.y); S.laid = true; for (const [o, x, z] of S.wait.splice(0)) o.position.y += S.up(x, z); return m;
};
export const paving = (key = 'pave', base = [205, 200, 192]) => { const t = canvasTex(key, [1024, 1024], (c, W) => {
  const r = seeded(6); c.fillStyle = `rgb(${base.map((v) => v * 0.5).join()})`; c.fillRect(0, 0, W, W); const n = 6, h = W / n;
  for (let j = 0; j < n; j++) { let x = -r() * h; while (x < W) { const w = h * (1 + r() * 1.1), l = 0.78 + r() * 0.24; for (const o of [0, W]) { c.fillStyle = `rgb(${base.map((v) => v * l).join()})`; c.beginPath(); c.roundRect(x + 5 - (x + w > W ? o : 0), j * h + 5, w - 10, h - 10, 7); c.fill(); } x += w; } }
  for (let i = 0; i < 26000; i++) { const v = r() < 0.5 ? 0 : 255; c.fillStyle = `rgba(${v},${v},${v},${r() * 0.07})`; const s = 1 + r() * 4; c.fillRect(r() * W, r() * W, s, s); }
}); t.anisotropy = 8; return t; };
// 连绵的山：一圈有明暗的高度图
export const hills = (S, { r0 = 40, r1 = 120, base = -4, amp = 22, freq = 0.02, sharp = 1.5, start = 45, col, seed = 0, nr, bias = () => 1, arc = 1.75, ridge = true }) => {
  const h = (a, r, x, z) => FLOOR + base + sstep(start, start + 40, r) * amp * bias(a) * Math.pow(Math.max(0, (ridge ? ridged : fbm)(x * freq + 3 + seed, z * freq + 7 + seed, 4)), sharp) + (fbm(x * 0.1, z * 0.1, 3) - 0.5) * 1.6;
  const m = terrain({ r0, r1, a0: -arc, a1: arc, na: S.small ? 150 : 230, nr: nr || (S.small ? 40 : 60), pow: 1.15, h, col }); m.renderOrder = -10; m.userData.h = (p) => m.userData.y(p.x, p.z); S.lands.push(m.userData.y); S.out.add(m); return m; };
// 山坡上长树：远山不再光秃秃
export const wooded = (S, h, n, { d0 = 40, d1 = 90, y0 = -9, y1 = 14, size = [2.4, 4.2], names = ['broadtiny'], cols = ['#6f9a50', '#8fb060', '#5a8448'], w = 1.2, seed = 3, arc = 1.6 } = {}) => {
  const r = seeded(seed), l = []; n = Math.round(n * (S.small ? 0.6 : 1)); for (let i = 0; i < n * 8 && l.length < n; i++) { const p = polar((r() * 2 - 1) * arc, lerp(d0, d1, r())), y = h(p); if (y === null || y < FLOOR + y0 || y > FLOOR + y1 || noise(p.x * 0.09 + seed, p.z * 0.09) < 0.36) continue; l.push([p.x, y - 0.5, p.z, lerp(...size, r()), w, cols[Math.floor(r() * cols.length)]]); }
  return S.far(woods(names, l)); };
// 地面的起伏：站人放东西的一圈几乎是平的，往外才慢慢高低不平
export const rough = (d) => 0.22 * sstep(4, 8, d) + 0.78 * sstep(8.5, 13, d);
// 岸：水只在树的后面，两侧的地一直连出去，不再是漂在水上的一个圆盘
export const bank = (S, { front = 8, curve = 0.012, drop = 2, r = 36, bump = 0.4, col, wet = '#7d7050' }) => {
  const shore = (x) => -front + curve * x * x + Math.sin(x * 0.42) * 0.55 + Math.sin(x * 1.1 + 2) * 0.2;
  yard(S, { r, na: S.small ? 120 : 160, nr: S.small ? 50 : 66, pow: 1.5, h: (x, z, d) => (fbm(x * 0.4, z * 0.4, 3) - 0.5) * bump * rough(d) + sstep(13, 30, Math.abs(x)) * 2.2 * fbm(x * 0.12 + 5, z * 0.12, 3) - sstep(1.1, -2.4, z - shore(x)) * drop, col: (x, z, d, n, y) => mixC(col(x, z, d, n, y), wet, sstep(1.0, -0.5, z - shore(x) + (n - 0.5))) }); return shore; };
// 临水的石砌码头：笔直的岸线，两头伸到画面外
export const quay = (S, { z = -7, w = 52, wall = 1.7, tex, top = '#a8a094', stone = '#b8aea0', rail = '#b8b0a4', gap = 0, step = 1.9 }) => {
  const g = new THREE.PlaneGeometry(w, 34).rotateX(-PI / 2), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, g.attributes.position.getX(i) * 0.2, g.attributes.position.getZ(i) * 0.2);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, color: C(top), roughness: 0.95 })); m.position.set(0, FLOOR, z + 17); m.renderOrder = -4; m.userData.noTap = m.userData.keep = true; S.g.add(m);
  const q = new THREE.Group(), st = std(rail, { roughness: 0.92 }); q.userData.noTap = true; q.add(worldUV(box(w, wall, 0.5, stoneMat(stone), 0, -wall / 2 - 0.12, 0.2), 0.28), box(w, 0.2, 0.75, st, 0, -0.02, 0.2));
  if (rail) for (let x = -w / 2 + 6; x <= w / 2 - 6; x += step) { if (Math.abs(x + step / 2) < gap) continue; q.add(roundBox(0.24, 1.05, 0.24, 0.05, st)); q.children.at(-1).position.set(x, 0.52, 0.25); const b = sphere(0.14, st, 10); b.position.set(x, 1.1, 0.25); q.add(b, box(step, 0.14, 0.14, st, x + step / 2, 0.85, 0.25), box(step - 0.2, 0.42, 0.07, st, x + step / 2, 0.42, 0.25)); }
  S.at(q, 0, 0, z); };
// 公共布景（fest 包）：shade 是脚下的影子大小
export const fest = (S, name, x, z, ry = 0, s = 1, { y = 0, shade = 2.6, ...o } = {}) => { const g = S.at(asset('fest', name, o), x, y, z, ry, s); if (shade) S.shade(x, z, shade * s, 0.4); return g; };
export const many = (S, name, l, mat, shadow = true) => l.length && S.add(scatter('fest', name, l.length, (i, M, c) => { const [x, z, s = 1, col, y = 0] = l[i]; M.makeRotationY(i * 2.4 + x).scale(new THREE.Vector3(s, s, s)).setPosition(x, FLOOR + y + S.up(x, z), z); c.set(col || '#ffffff'); }, { shadow, mat }));
export const shrubs = (S, l) => many(S, 'shrub', l, (m, n) => (/petal/.test(n) ? '' : 'plain'));
export const rocks = (S, l) => { many(S, 'rockA', l.filter((_, i) => i % 2 === 0)); many(S, 'rockB', l.filter((_, i) => i % 2)); };
export const stall = (S, x, z, ry, s, awn, light = true) => { fest(S, 'stall', x, z, ry, s, { tint: { awn }, shade: 5 }); const Y = FLOOR + S.up(x, z) + 1.94 * s; if (light) S.red([[x + Math.cos(ry) * 1.5 * s + Math.sin(ry) * 1.46 * s, Y, z - Math.sin(ry) * 1.5 * s + Math.cos(ry) * 1.46 * s, 0.24 * s], [x - Math.cos(ry) * 1.5 * s + Math.sin(ry) * 1.46 * s, Y, z + Math.sin(ry) * 1.5 * s + Math.cos(ry) * 1.46 * s, 0.24 * s]], { cord: 0.12 }); };
export const lampStone = (S, x, z, s = 1) => { const g = lit(S, 'fest', 'stonelamp', {}); S.at(g, x, 0, z, 0.3, s); S.shade(x, z, 1.8 * s, 0.4); S.lan.push([x, FLOOR + 1.3 * s, z, '#ffb060', 3]); };
// 山脚的薄雾
export const haze = (S, l, col, k = 0.16, day = 0.6) => S.far(glows(S.u, l.map(([a, d, y, s]) => { const p = polar(a, d); return [p.x, FLOOR + y, p.z, col, s]; }), { k, day }));
export const lampPost = (S, x, z, h = 3.2, col = '#ffc070') => { const g = new THREE.Group(), m = std('#23252b', { metalness: 0.5, roughness: 0.4 }); const p = cyl(0.05, 0.09, h, m, 10); p.position.y = h / 2; g.add(p); const b = sphere(0.24, S.atm.lamp(new THREE.MeshStandardMaterial({ color: '#fff2d8', emissive: C(col), emissiveIntensity: 1.2 })), 18); b.position.y = h + 0.2; g.add(b); const t = cyl(0.13, 0.13, 0.08, m, 12); t.position.y = h; g.add(t); S.at(g, x, 0, z); S.lan.push([x, FLOOR + h + 0.2, z, '#ffb060', 3]); };
export const tea = (S, T, col = '#e8ecea') => { S.on(teapot(col), T, 0.35, 0, -0.25, 0.5, 1.15); for (const [x, z] of [[-0.1, 0.5], [0.55, 0.35]]) S.on(cup(col), T, x, 0, z, 0, 1.2); steam(S.pb, T.x + 0.35, T.y + 0.5, T.z - 0.25, 8); };

// 四道细长光芒的亮星
export const starTex = () => canvasTex('bigstar', [256, 256], (c, W) => { const h = W / 2, g = c.createRadialGradient(h, h, 0, h, h, h); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.06, 'rgba(255,255,255,.8)'); g.addColorStop(0.14, 'rgba(255,255,255,.2)'); g.addColorStop(0.35, 'rgba(255,255,255,.045)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, W, W); for (const r of [0, Math.PI / 2]) { c.save(); c.translate(h, h); c.rotate(r); const q = c.createLinearGradient(-h, 0, h, 0); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.5, 'rgba(255,255,255,.9)'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.beginPath(); c.moveTo(-h, 0); c.quadraticCurveTo(0, -5, h, 0); c.quadraticCurveTo(0, 5, -h, 0); c.fill(); c.restore(); } });
// 窗纸、灯罩要跟着昼夜亮起来的模型
// 雪屋和林间小屋的模型原点在门口，占地的中心在屋后 2.2 处，半宽半深 3.4
export const cabinSpot = (x, z, k, ry) => [x - Math.sin(ry) * 2.2 * k, z - Math.cos(ry) * 2.2 * k, 4.7 * k];
export const cabinSill = (y, x, z, k, ry) => { const [cx, cz] = cabinSpot(x, z, k, ry); return lowest(y, cx, cz, 3.4 * k, 3.4 * k, ry) - 0.06; };
export const LAMP = /^(paper|lampglass|glowskin|petal)$/, lit = (S, pack, name, o = {}) => asset(pack, name, { ...o, onLoad: (g) => { g.children.forEach((m) => { if (LAMP.test(m.material.name)) S.atm.lamp(m.material); }); o.onLoad?.(g); } });
// 一片花草：names 轮着用，places = [x, y, z, 大小, 颜色]
// 草叶按地面受光、提亮：一丛丛草和草地连成一片，不会一撮撮发黑
export const lawn = (m) => { m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n  normal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); nonPerturbedNormal = normal;').replace('#include <color_fragment>', '#include <color_fragment>\n  diffuseColor.rgb = pow(max(diffuseColor.rgb, 0.0), vec3(0.72));'); }; m.customProgramCacheKey = () => 'lawn'; };
// 旗面：只留一点点明暗，不出现一块块硬边的黑影
export const silk = (m) => { m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n  float fold = normal.x; normal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); nonPerturbedNormal = normal; diffuseColor.rgb *= 0.92 + 0.42 * fold;'); }; m.customProgramCacheKey = () => 'silk'; return m; };
export const bloom = (S, name, list, o = {}) => S.add(scatter('outdoor', name, list.length, (i, M, c) => { const [x, y, z, s, col] = list[i]; M.makeRotationY(i * 2.4).scale(new THREE.Vector3(s, s, s)).setPosition(x, y + S.up(x, z), z); c.set(col || '#ffffff'); }, { mat: (m, n) => { if (/grass/.test(n)) lawn(m); return /petal|grass/.test(n) ? '' : 'plain'; }, ...o }));

