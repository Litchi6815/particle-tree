// 户外场景：雪夜小镇、雪林。立体的房子、松树、雪人、路灯，远处有山和雾，树和路灯把雪地照亮。
import * as THREE from 'three';
import { FLOOR, C, PB, envUniforms, bulb, TEX, std, glow, box, roundBox, cyl, sphere, canvasTex } from './scenekit.js';

const rand = Math.random;

// ---------- 地面：起伏的雪地（不同季节换颜色） ----------
function ground(u, size = 160) {
  const geo = new THREE.PlaneGeometry(size, size, 120, 120), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), r = Math.hypot(x, y);
    const h = (Math.sin(x * 0.11) * Math.cos(y * 0.13) * 0.6 + Math.sin(x * 0.31 + y * 0.17) * 0.2) * THREE.MathUtils.smoothstep(r, 6, 16) + Math.max(0, r - 30) * 0.08;
    p.setZ(i, h);
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, std('#ffffff', { roughness: 0.82, normalMap: TEX.snowNormal([size / 6, size / 6]), normalScale: new THREE.Vector2(0.6, 0.6) }));
  m.rotation.x = -Math.PI / 2;
  m.position.y = FLOOR - 0.02;
  m.userData.tint = true;
  return m;
}

// ---------- 远山：一圈环形的山影，带雪顶，会被雾吞掉一部分 ----------
function mountains(u, R = 75) {
  const geo = new THREE.CylinderGeometry(R, R, 40, 128, 1, true);
  const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, depthWrite: false,
    uniforms: { uWinter: u.uWinter, uFog: { value: C('#0b1224') }, uProg: u.uProg },
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */`
      uniform float uWinter, uProg; uniform vec3 uFog;
      varying vec3 vP;
      float hh(float x){ return fract(sin(x * 127.1) * 43758.5453); }
      float nn(float x){ float i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f); return mix(hh(i), hh(i + 1.0), f); }
      void main(){
        float a = atan(vP.z, vP.x), y = vP.y + 20.0;        // 0..40
        float h1 = 9.0 + 6.0 * nn(a * 3.0) + 3.0 * nn(a * 9.0) + 1.0 * nn(a * 27.0);
        float h2 = 5.0 + 3.5 * nn(a * 5.0 + 7.0) + 1.5 * nn(a * 17.0);
        if (y > h1) discard;
        float near = step(y, h2);
        float snow = smoothstep(h1 - 2.5, h1 - 0.8, y) * (1.0 - near) + smoothstep(h2 - 1.2, h2 - 0.3, y) * near;
        vec3 rock = near > 0.5 ? vec3(0.012, 0.02, 0.03) : vec3(0.02, 0.03, 0.055);
        vec3 col = mix(rock, mix(vec3(0.03, 0.045, 0.04), vec3(0.09, 0.11, 0.16), uWinter) * (near > 0.5 ? 0.75 : 1.0), snow * mix(0.3, 1.0, uWinter));
        // 远处的人家亮着灯
        float lx = floor(a * 160.0), ly = floor(y * 2.0);
        float lamp = step(0.993, hh(lx * 13.1 + ly * 7.7)) * near * step(1.0, y);
        col += vec3(1.0, 0.65, 0.25) * lamp * 0.8;
        col = mix(col, uFog, 0.45);
        gl_FragColor = vec4(col * (1.0 - uProg * 0.4), 1.0);
      }`,
  }));
  m.position.y = FLOOR + 19.5;
  m.renderOrder = -9;
  return m;
}

// ---------- 极光 ----------
function aurora(u) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(140, 40, 1, 1), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: u.uTime, uProg: u.uProg, uFade: u.uFade },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */`
      uniform float uTime, uProg, uFade;
      varying vec2 vUv;
      float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hh(i), hh(i+vec2(1,0)), f.x), mix(hh(i+vec2(0,1)), hh(i+vec2(1,1)), f.x), f.y); }
      void main(){
        vec2 p = vUv;
        float t = uTime * 0.04;
        float a = 0.0;
        for (int i = 0; i < 3; i++) {
          float fi = float(i);
          float c = 0.45 + 0.12 * sin(p.x * (5.0 + fi * 2.3) + t * (1.0 + fi) + fi * 2.0) + 0.06 * nn(vec2(p.x * 8.0 + t * 3.0, fi));
          float band = exp(-pow((p.y - c) * (9.0 - fi * 2.0), 2.0));
          float rays = 0.55 + 0.45 * nn(vec2(p.x * 90.0 + t * 20.0 + fi * 13.0, 0.0));
          a += band * rays * (0.9 - fi * 0.25) * smoothstep(c - 0.25, c, p.y);
        }
        vec3 col = mix(vec3(0.1, 0.9, 0.55), vec3(0.45, 0.3, 0.9), smoothstep(0.45, 0.8, p.y));
        float edge = smoothstep(0.0, 0.2, p.x) * smoothstep(1.0, 0.8, p.x);
        gl_FragColor = vec4(col * a * edge * 0.1 * uFade * (1.0 - uProg * 0.6), 1.0);
      }`,
  }));
  m.position.set(0, FLOOR + 30, -62);
  m.rotation.x = 0.25;
  m.renderOrder = -8;
  return m;
}

// ---------- 松树（成片的用 InstancedMesh：深绿的层叠圆锥 + 冬天的雪顶） ----------
function pineGeos() {
  const tiers = [[1.0, 0.0, 0.5], [0.8, 0.28, 0.42], [0.6, 0.52, 0.34], [0.38, 0.72, 0.28]];
  const green = [], snow = [];
  for (const [r, y, h] of tiers) {
    const c = new THREE.ConeGeometry(r * 0.42, h, 9, 1); c.translate(0, 0.1 + y + h / 2, 0); green.push(c);
    const s = new THREE.ConeGeometry(r * 0.3, h * 0.55, 9, 1); s.translate(0, 0.1 + y + h * 0.72, 0); snow.push(s);
  }
  const trunk = new THREE.CylinderGeometry(0.04, 0.06, 0.25, 6); trunk.translate(0, 0.12, 0); green.push(trunk);
  return [mergeGeos(green), mergeGeos(snow)];
}
function mergeGeos(list) {
  // 简单合并（都是非索引化后拼起来），避免引入额外的工具库
  const parts = list.map((g) => g.index ? g.toNonIndexed() : g);
  let n = 0; for (const g of parts) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
  let o = 0;
  for (const g of parts) { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); o += g.attributes.position.count; }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  return out;
}
function pines(list) {
  const [gGeo, sGeo] = pineGeos();
  const green = new THREE.InstancedMesh(gGeo, std('#1c3a2a', { roughness: 0.9, flatShading: true }), list.length);
  const snow = new THREE.InstancedMesh(sGeo, std('#e8eef8', { roughness: 0.75, flatShading: true }), list.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color();
  list.forEach(([x, z, h], i) => {
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rand() * 6.28);
    m.compose(new THREE.Vector3(x, FLOOR - 0.1, z), q, new THREE.Vector3(h * (0.85 + rand() * 0.3), h, h * (0.85 + rand() * 0.3)));
    green.setMatrixAt(i, m); snow.setMatrixAt(i, m);
    green.setColorAt(i, col.setHSL(0.38 + rand() * 0.06, 0.35 + rand() * 0.2, 0.55 + rand() * 0.3));
  });
  snow.userData.winterOnly = true;
  const g = new THREE.Group(); g.add(green, snow);
  return g;
}

// ---------- 雪人 ----------
function snowman(pb, scarf = '#c8202a') {
  const g = new THREE.Group(), snowM = std('#f2f6ff', { roughness: 0.75, normalMap: TEX.snowNormal([2, 2]), normalScale: new THREE.Vector2(0.4, 0.4) });
  for (const [r, y] of [[0.78, 0.7], [0.56, 1.75], [0.4, 2.55]]) { const s = sphere(r, snowM, 28); s.position.y = y; s.scale.y = 0.94; g.add(s); }
  const coal = std('#141418', { roughness: 0.5 });
  for (const s of [-1, 1]) { const e = sphere(0.05, coal, 8); e.position.set(s * 0.13, 2.65, 0.35); g.add(e); }
  for (let i = 0; i < 5; i++) { const a = -0.55 + i * 0.27, m = sphere(0.032, coal, 6); m.position.set(Math.sin(a) * 0.25, 2.4 - Math.cos(a) * 0.08 - 0.05, 0.34 + Math.cos(a) * 0.02); g.add(m); }
  for (const y of [1.95, 1.7, 1.45]) { const b = sphere(0.06, coal, 8); b.position.set(0, y, 0.52 + (y - 1.7) * -0.1); g.add(b); }
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.4, 10), std('#ff7a1a', { roughness: 0.5 })); nose.rotation.x = Math.PI / 2; nose.position.set(0, 2.55, 0.55); g.add(nose);
  const sc = std(scarf, { roughness: 0.95 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.1, 10, 28), sc); ring.rotation.x = Math.PI / 2; ring.position.y = 2.2; g.add(ring);
  const tail = roundBox(0.22, 0.65, 0.08, 0.03, sc); tail.position.set(0.25, 1.92, 0.42); tail.rotation.z = 0.2; g.add(tail);
  const hat = std('#1a1a22', { roughness: 0.6 });
  const brim = cyl(0.48, 0.48, 0.05, hat, 24); brim.position.y = 2.88; g.add(brim);
  const crown = cyl(0.3, 0.32, 0.5, hat, 24); crown.position.y = 3.13; g.add(crown);
  const band = cyl(0.325, 0.325, 0.09, std('#a01020'), 24); band.position.y = 2.96; g.add(band);
  const holly = sphere(0.05, std('#d01020', { roughness: 0.3 }), 6); holly.position.set(0.2, 3.0, 0.25); g.add(holly);
  const stick = std('#3a2818', { roughness: 0.9 });
  for (const s of [-1, 1]) {
    const arm = cyl(0.025, 0.035, 1.3, stick, 5); arm.position.set(s * 0.95, 1.95, 0); arm.rotation.z = s * -1.1; g.add(arm);
    const f = cyl(0.015, 0.02, 0.3, stick, 4); f.position.set(s * 1.45, 2.3, 0); f.rotation.z = s * -0.4; g.add(f);
  }
  g.userData.winterOnly = true;
  return g;
}

// ---------- 小房子：正面是人字形山墙，有暖色的窗、门上挂花环、屋檐灯串、冬天屋顶积雪和冰柱 ----------
const WIN_TEX = () => canvasTex('housewin', [64, 64], (c, W, H) => {
  const gr = c.createRadialGradient(W / 2, H * 0.6, 4, W / 2, H / 2, W * 0.7); gr.addColorStop(0, '#fff0b8'); gr.addColorStop(1, '#ff9a3a');
  c.fillStyle = gr; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(150,40,30,.55)'; c.fillRect(0, 0, W * 0.18, H); c.fillRect(W * 0.82, 0, W * 0.18, H);    // 窗帘
});
function house(u, w, h, d, wallCol, roofCol, seed, lightsCols) {
  const g = new THREE.Group(), rh = w * 0.42, ov = 0.4, pb = new PB();   // 光晕、炊烟跟着房子一起摆放
  const wall = std(wallCol, { map: TEX.siding([w / 1.5, h / 1.5]), roughness: 0.85 });
  const trimM = std('#f0ece4', { roughness: 0.6 });
  const body = box(w, h, d, wall, 0, h / 2, 0); g.add(body);
  // 山墙三角
  const tri = new THREE.Shape(); tri.moveTo(-w / 2, 0); tri.lineTo(w / 2, 0); tri.lineTo(0, rh); tri.lineTo(-w / 2, 0);
  for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.ShapeGeometry(tri), wall); t.position.set(0, h, s * d / 2); if (s < 0) t.rotation.y = Math.PI; g.add(t); }
  // 屋顶两片 + 积雪
  const slope = Math.hypot(w / 2 + ov, rh + ov * rh / (w / 2)), ang = Math.atan2(rh, w / 2);
  const roofM = std(roofCol, { map: TEX.shingle([slope, d]), roughness: 0.8 });
  const snowM = std('#eef3fb', { roughness: 0.7 });
  for (const s of [-1, 1]) {
    const r = box(slope, 0.18, d + ov * 2, roofM); r.position.set(s * (w / 4 + ov / 4), h + rh / 2 - 0.02, 0); r.rotation.z = -s * ang; g.add(r);
    const sn = roundBox(slope * 0.96, 0.26, d + ov * 2 - 0.05, 0.1, snowM); sn.position.set(s * (w / 4 + ov / 4) - s * Math.sin(ang) * 0.17, h + rh / 2 + Math.cos(ang) * 0.17, 0); sn.rotation.z = -s * ang; sn.userData.winterOnly = true; g.add(sn);
    // 屋檐下的冰柱
    const ice = std('#cfe4ff', { roughness: 0.15, transparent: true, opacity: 0.85 });
    for (let k = 0; k < Math.round(d * 2.2); k++) {
      if (rand() < 0.3) continue;
      const len = 0.15 + rand() * 0.4, c = new THREE.Mesh(new THREE.ConeGeometry(0.04, len, 5), ice);
      c.rotation.x = Math.PI; c.position.set(s * (w / 2 + ov * 0.9), h - ov * rh / (w / 2) * 0.9 - len / 2, -d / 2 - ov + 0.2 + k * (d + ov * 2 - 0.4) / Math.round(d * 2.2)); c.userData.winterOnly = true; g.add(c);
    }
  }
  // 窗户（会发光）
  const winM = new THREE.MeshBasicMaterial({ map: WIN_TEX(), color: C('#ffffff').multiplyScalar(1.15) });
  const floors = h > 3.2 ? 2 : 1, cols = w > 3 ? 2 : 1;
  const z = d / 2 + 0.01;
  const addWin = (x, y, ww, hh) => {
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(ww, hh), winM); pane.position.set(x, y, z); g.add(pane);
    g.add(box(ww + 0.16, 0.08, 0.08, trimM, x, y + hh / 2 + 0.04, z), box(ww + 0.16, 0.08, 0.1, trimM, x, y - hh / 2 - 0.04, z));
    g.add(box(0.08, hh, 0.08, trimM, x - ww / 2 - 0.04, y, z), box(0.08, hh, 0.08, trimM, x + ww / 2 + 0.04, y, z));
    g.add(box(0.05, hh, 0.04, trimM, x, y, z + 0.02), box(ww, 0.05, 0.04, trimM, x, y + hh * 0.1, z + 0.02));
    const sill = box(ww + 0.25, 0.1, 0.12, snowM, x, y - hh / 2 - 0.1, z + 0.08); sill.userData.winterOnly = true; g.add(sill);
    pb.add(x, y, z + 0.4, C('#ffa040').multiplyScalar(0.18), ww * 2.6, 5);
  };
  for (let f = 0; f < floors; f++) for (let k = 0; k < cols; k++) {
    if (f === 0 && k === 0 && cols === 2) continue;       // 一楼左边是门
    const x = cols === 1 ? (f === 0 ? w * 0.22 : 0) : (k === 0 ? -w * 0.25 : w * 0.25);
    addWin(x, 1.4 + f * 1.6, 0.7, 0.85);
  }
  if (rand() < 0.8) addWin(0, h + rh * 0.38, 0.45, 0.45);    // 阁楼小窗
  // 门 + 花环
  const dx = cols === 2 ? -w * 0.25 : -w * 0.2;
  const door = roundBox(0.75, 1.45, 0.1, 0.03, std(seed > 0.5 ? '#5a2018' : '#1f3a4a', { roughness: 0.5 })); door.position.set(dx, 0.73, d / 2 + 0.03); g.add(door);
  const knob = sphere(0.04, std('#d9b04a', { metalness: 0.8, roughness: 0.3 }), 8); knob.position.set(dx + 0.25, 0.72, d / 2 + 0.1); g.add(knob);
  const wr = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.06, 8, 20), std('#1f4a2c', { roughness: 0.9 })); wr.position.set(dx, 1.12, d / 2 + 0.12); g.add(wr);
  const bow = sphere(0.05, std('#c01020', { roughness: 0.4 }), 6); bow.position.set(dx, 0.96, d / 2 + 0.16); g.add(bow);
  const lamp = box(0.14, 0.22, 0.14, glow('#ffc870', 1.1), dx + 0.6, 1.5, d / 2 + 0.12); g.add(lamp);
  pb.add(dx + 0.6, 1.5, d / 2 + 0.25, C('#ffb050').multiplyScalar(0.3), 1.6, 5);
  const step = box(1.1, 0.16, 0.5, std('#7a7a80', { roughness: 0.9 }), dx, 0.08, d / 2 + 0.25); g.add(step);
  // 烟囱和炊烟
  if (seed > 0.35) {
    const cx = w * 0.22, cy = h + rh * 0.55;
    g.add(box(0.45, rh * 0.9, 0.45, std('#ffffff', { map: TEX.brick([0.5, 1]), roughness: 0.9 }), cx, cy, -d * 0.15));
    const cap = box(0.58, 0.14, 0.58, snowM, cx, cy + rh * 0.45 + 0.07, -d * 0.15); cap.userData.winterOnly = true; g.add(cap);
    for (let i = 0; i < 40; i++) pb.add(cx, cy + rh * 0.5, -d * 0.15, C('#c8d4e8').multiplyScalar(0.3), 0.4, 3);
  }
  // 屋檐灯串（沿着正面的两条斜边）
  if (lightsCols) {
    for (let i = 0; i <= 16; i++) {
      const t = i / 16, x = -w / 2 - ov * 0.6 + t * (w + ov * 1.2), y = h + (1 - Math.abs(x) / (w / 2 + ov)) * (rh + ov * rh / (w / 2)) - 0.12;
      const c = lightsCols[i % lightsCols.length], b = sphere(0.05, glow(c, 1.4), 6); b.position.set(x, y, d / 2 + ov - 0.05); g.add(b);
      pb.add(x, y, d / 2 + ov, C(c).multiplyScalar(0.25), 0.7, 5);
    }
  }
  g.add(pb.build(envUniforms(u)));
  return g;
}

function lampPost(pb) {
  const g = new THREE.Group(), iron = std('#1c1e24', { metalness: 0.6, roughness: 0.45 });
  const base = cyl(0.18, 0.24, 0.4, iron, 10); base.position.y = 0.2; g.add(base);
  const pole = cyl(0.06, 0.08, 3.2, iron, 8); pole.position.y = 1.9; g.add(pole);
  const head = cyl(0.26, 0.16, 0.12, iron, 6); head.position.y = 3.55; g.add(head);
  const glass = cyl(0.2, 0.15, 0.45, glow('#ffd59a', 1.2), 6); glass.position.y = 3.3; g.add(glass);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.3, 6), iron); roof.position.y = 3.75; g.add(roof);
  const snowCap = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.14, 6), std('#eef3fb', { roughness: 0.7 })); snowCap.position.y = 3.86; snowCap.userData.winterOnly = true; g.add(snowCap);
  return g;
}

// ---------- 雪夜小镇 ----------
export function buildTown(u, small) {
  const g = new THREE.Group(), pb = new PB();
  g.add(ground(u), mountains(u));
  const walls = ['#b84a3a', '#3a6a8a', '#e0d0a8', '#4a7a5a', '#8a5a7a', '#d0a060', '#5a5a7a'];
  const roofs = ['#3a2626', '#263240', '#2a3a2a', '#40302a'];
  const lightSets = [['#ff5a4a', '#ffd27a', '#5ad07a', '#5a9aff'], ['#ffe0a0'], ['#ffd27a', '#ffffff'], null];
  // 房子：后面一弧 + 左右两侧各一两栋，正面都朝着树
  const spots = small
    ? [[-9, -10], [-3.5, -14], [3.5, -14], [9, -10], [-13, -2.5], [13, -2.5]]
    : [[-15, -9], [-9.5, -12.5], [-3.6, -15], [2.4, -15.5], [8.2, -13], [14, -9.5], [-15.5, -1.5], [16, -1.0], [-20, -14], [19.5, -15]];
  spots.forEach(([x, z], i) => {
    const w = 2.8 + rand() * 1.4, h = rand() < 0.5 ? 2.6 + rand() * 0.5 : 3.4 + rand() * 0.6, d = 2.6 + rand() * 1.2;
    const hs = house(u, w, h, d, walls[i % walls.length], roofs[i % roofs.length], rand(), lightSets[i % lightSets.length]);
    hs.position.set(x, FLOOR - 0.05, z);
    hs.rotation.y = Math.atan2(-x, -z + 4);
    g.add(hs);
  });
  // 松树：房子之间和后面
  const list = [];
  for (let i = 0; i < (small ? 40 : 90); i++) {
    const a = rand() * Math.PI * 2, r = 9 + Math.pow(rand(), 0.7) * 30, x = Math.sin(a) * r, z = -Math.cos(a) * r;
    if (z > 0 || spots.some(([sx, sz]) => Math.hypot(sx - x, sz - z) < 3.2)) continue;
    list.push([x, z, 2.5 + rand() * 3.5 + r * 0.06]);
  }
  g.add(pines(list));
  // 路灯（两盏真的照亮雪地）
  const lamps = [[-6.2, 3.2], [6.4, -4.5], [-8.5, -6]];
  const lights = {};
  lamps.forEach(([x, z], i) => {
    const l = lampPost(pb); l.position.set(x, FLOOR, z); g.add(l);
    bulb(pb, x, FLOOR + 3.3, z, '#ffd59a', 0.4, 3.0);
    if (i < 2) { const pl = new THREE.PointLight(C('#ffc070'), 14, 16, 1.6); pl.position.set(x, FLOOR + 3.2, z); g.add(pl); lights['lamp' + i] = [pl, 14]; }
  });
  const sm = snowman(pb); sm.position.set(4.6, FLOOR, 2.6); sm.rotation.y = -0.5; g.add(sm);
  // 长椅
  const bench = new THREE.Group(), bw = std('#ffffff', { map: TEX.wood([1, 0.3]), color: C('#8a5a3a'), roughness: 0.7 }), bi = std('#1c1e24', { metalness: 0.5, roughness: 0.5 });
  for (let k = 0; k < 3; k++) bench.add(box(2.2, 0.06, 0.16, bw, 0, 0.62, -0.2 + k * 0.2));
  for (let k = 0; k < 2; k++) { const b = box(2.2, 0.16, 0.06, bw, 0, 0.95 + k * 0.22, -0.35); b.rotation.x = -0.15; bench.add(b); }
  for (const s of [-1, 1]) bench.add(box(0.08, 0.62, 0.5, bi, s * 0.95, 0.31, -0.05));
  const bs = box(2.25, 0.12, 0.55, std('#eef3fb', { roughness: 0.7 }), 0, 0.7, -0.02); bs.userData.winterOnly = true; bench.add(bs);
  bench.position.set(-6.0, FLOOR, -1.8); bench.rotation.y = 0.9; g.add(bench);
  // 雪地闪光
  for (let i = 0; i < (small ? 800 : 1600); i++) {
    const a = rand() * 6.28, r = 2 + Math.pow(rand(), 0.6) * 20;
    pb.add(Math.sin(a) * r, FLOOR + 0.05, -Math.cos(a) * r, C('#ffffff').multiplyScalar(0.5 + rand() * 0.5), 0.05, 1);
  }
  const tree = new THREE.PointLight(C('#ffe2b8'), 14, 26, 1.6); tree.position.set(0, FLOOR + 4.5, 2.5);
  const hemi = new THREE.HemisphereLight(C('#2a3a6a'), C('#0a0c14'), 0.3);
  const moon = new THREE.DirectionalLight(C('#9ab0ff'), 0.3); moon.position.set(-20, 30, -30);
  g.add(tree, hemi, moon);
  g.add(pb.build(envUniforms(u)));
  g.userData = { rotK: 0.6, rotMax: 0.7, reflect: 0, fog: [C('#0b1224'), 0.022], lights: Object.assign(lights, { tree: [tree, 14], hemi: [hemi, 0.3], moon: [moon, 0.3] }) };
  return g;
}

// ---------- 雪林 ----------
export function buildForest(u, small) {
  const g = new THREE.Group(), pb = new PB();
  g.add(ground(u), mountains(u, 80), aurora(u));
  const list = [];
  const N = small ? 120 : 260;
  for (let i = 0; i < N * 3 && list.length < N; i++) {
    const a = rand() * Math.PI * 2, r = 7 + Math.pow(rand(), 0.85) * 45, x = Math.sin(a) * r, z = -Math.cos(a) * r;
    if (z > 1 && r < 30) continue;                                   // 镜头这一侧空出来
    if (Math.abs(x) < 4 && z > -9) continue;
    if (list.some(([px, pz]) => Math.hypot(px - x, pz - z) < 1.6)) continue;
    list.push([x, z, 3 + rand() * 4 + r * 0.08]);
  }
  g.add(pines(list));
  // 一条灯笼小路，从镜头左前方弯进林子里
  const path = new THREE.CatmullRomCurve3([new THREE.Vector3(-3, 0, 6), new THREE.Vector3(-5, 0, 1), new THREE.Vector3(-6.5, 0, -5), new THREE.Vector3(-4, 0, -12), new THREE.Vector3(-6, 0, -20)]);
  const lanternM = glow('#ffcf80', 1.1), frameM = std('#1c1a18', { metalness: 0.5, roughness: 0.5 });
  const lights = {};
  for (let i = 2; i < 9; i++) {
    const p = path.getPoint(i / 8), side = i % 2 ? 0.9 : -0.9, x = p.x + side, z = p.z;
    const l = new THREE.Group();
    l.add(box(0.28, 0.34, 0.28, lanternM, 0, 0.2, 0));
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) l.add(box(0.03, 0.4, 0.03, frameM, sx * 0.14, 0.2, sz * 0.14));
    const top = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.16, 4), frameM); top.position.y = 0.45; top.rotation.y = Math.PI / 4; l.add(top);
    l.position.set(x, FLOOR, z); g.add(l);
    bulb(pb, x, FLOOR + 0.22, z, '#ffc060', 0.22, 1.2);
    if (i === 3 || i === 6) { const pl = new THREE.PointLight(C('#ffb060'), 4, 10, 1.7); pl.position.set(x, FLOOR + 0.6, z); g.add(pl); lights['l' + i] = [pl, 4]; }
  }
  // 远处林间一座小木屋，窗户亮着
  const cabin = house(u, 3.2, 2.6, 3, '#6a4a34', '#2a2020', 0.9, ['#ffe0a0']);
  cabin.position.set(7, FLOOR - 0.05, -18); cabin.rotation.y = -0.35; g.add(cabin);
  const sm = snowman(pb, '#2a6ac8'); sm.position.set(5.0, FLOOR, 2.2); sm.rotation.y = -0.6; sm.scale.setScalar(0.9); g.add(sm);
  // 积雪的石头
  const rockM = std('#3a3c44', { roughness: 0.9, flatShading: true }), capM = std('#eef3fb', { roughness: 0.7, flatShading: true });
  for (const [x, z, s] of [[3.2, -3.5, 0.8], [-3.6, -2.6, 0.55], [8.5, -2, 1.1], [-9, -4, 0.9]]) {
    const r = new THREE.Mesh(new THREE.IcosahedronGeometry(s, 1), rockM); r.scale.y = 0.6; r.position.set(x, FLOOR + s * 0.2, z); g.add(r);
    const c = new THREE.Mesh(new THREE.IcosahedronGeometry(s * 0.9, 1), capM); c.scale.set(1, 0.3, 1); c.position.set(x, FLOOR + s * 0.45, z); c.userData.winterOnly = true; g.add(c);
  }
  // 林间飘着的光点
  for (let i = 0; i < (small ? 160 : 320); i++) {
    const a = rand() * 6.28, r = 4 + rand() * 18;
    pb.add(Math.sin(a) * r, FLOOR + 0.4 + rand() * 4, -Math.cos(a) * r, C(['#ffe9a8', '#c8f0ff', '#d0ffe0'][i % 3]).multiplyScalar(0.7), 0.08, 1);
  }
  for (let i = 0; i < (small ? 800 : 1600); i++) {
    const a = rand() * 6.28, r = 2 + Math.pow(rand(), 0.6) * 20;
    pb.add(Math.sin(a) * r, FLOOR + 0.05, -Math.cos(a) * r, C('#ffffff').multiplyScalar(0.5 + rand() * 0.5), 0.05, 1);
  }
  const tree = new THREE.PointLight(C('#ffe2b8'), 14, 26, 1.6); tree.position.set(0, FLOOR + 4.5, 2.5);
  const hemi = new THREE.HemisphereLight(C('#24406a'), C('#0a0c14'), 0.3);
  const moon = new THREE.DirectionalLight(C('#a0c0ff'), 0.3); moon.position.set(15, 30, -30);
  g.add(tree, hemi, moon);
  g.add(pb.build(envUniforms(u)));
  g.userData = { rotK: 0.6, rotMax: 0.7, reflect: 0, fog: [C('#0a1424'), 0.03], lights: Object.assign(lights, { tree: [tree, 14], hemi: [hemi, 0.3], moon: [moon, 0.3] }) };
  return g;
}
