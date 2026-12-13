// 背景：天空渐变 + 星云 + 分层星空 + 流星 + 树下的光晕。颜色都跟着主题走。
import * as THREE from 'three';
import { BASE } from './tree.js';

const rand = Math.random;

// ---------- 天空（铺满屏幕的一块面，在最底层画） ----------
// 用视线方向采样三维噪声画星云，所以树转动时星云也会跟着慢慢转，有纵深感。
const skyVert = /* glsl */`
  varying vec2 vNdc;
  void main(){ vNdc = position.xy; gl_Position = vec4(position.xy, 0.9999, 1.0); }
`;
const skyFrag = (octaves) => /* glsl */`
  uniform mat4 uInvProj;
  uniform float uTime, uRot, uTilt, uAspect;
  uniform vec3 uBg, uNeb1, uNeb2, uHorizon;
  uniform float uNebAmt;
  uniform vec4 uShoot;          // 流星：起点 xy、角度、进度（0~1，<0 表示没有）
  varying vec2 vNdc;

  float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float n3(vec3 x){
    vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p){ float s = 0.0, a = 0.5; for (int i = 0; i < ${octaves}; i++){ s += a * n3(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }

  void main(){
    vec4 v = uInvProj * vec4(vNdc, 1.0, 1.0);
    vec3 d = normalize(v.xyz / v.w);
    float ct = cos(uTilt), st = sin(uTilt);
    d = vec3(d.x, ct * d.y + st * d.z, -st * d.y + ct * d.z);
    float c = cos(uRot), s = sin(uRot);
    vec3 q = vec3(c * d.x - s * d.z, d.y, s * d.x + c * d.z);

    // 底色：上深下浅，靠近地平线带一点主题色
    float y = vNdc.y * 0.5 + 0.5;
    vec3 col = mix(uBg * 0.4, uBg * 0.9 + uHorizon * 0.018, pow(1.0 - y, 2.6));

    // 星云：两层噪声，一层给形状，一层给暗色尘埃带
    vec3 p = q * 2.2 + vec3(0.0, 0.0, uTime * 0.008);
    float shape = fbm(p + fbm(p * 0.6) * 1.2);
    float band = exp(-pow((q.y - q.x * 0.35 - 0.12) * 2.3, 2.0));        // 斜着的一条光带
    float neb = smoothstep(0.38, 0.85, shape) * (0.35 + 0.65 * band);
    float dust = smoothstep(0.5, 0.75, fbm(p * 2.4 + 5.0));
    vec3 nebCol = mix(uNeb1, uNeb2, smoothstep(0.3, 0.8, fbm(p * 0.8 + 3.0)));
    col += nebCol * neb * (1.0 - dust * 0.7) * uNebAmt;

    // 流星
    if (uShoot.w >= 0.0) {
      vec2 uv = vec2(vNdc.x * uAspect, vNdc.y);
      vec2 dir = vec2(cos(uShoot.z), sin(uShoot.z));
      vec2 head = uShoot.xy + dir * uShoot.w * 0.9;
      vec2 rel = uv - head;
      float along = dot(rel, -dir), across = abs(dot(rel, vec2(-dir.y, dir.x)));
      float len = 0.32;
      float trail = step(0.0, along) * (1.0 - smoothstep(0.0, len, along)) * exp(-across * 520.0);
      float glow = exp(-dot(rel, rel) * 1800.0);
      float life = sin(3.14159 * clamp(uShoot.w, 0.0, 1.0));
      col += vec3(0.85, 0.92, 1.0) * (trail * 0.9 + glow * 0.8) * life;
    }

    // 轻微抖动，避免暗部出现色带
    col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export class Sky {
  constructor(small) {
    this.uniforms = {
      uInvProj: { value: new THREE.Matrix4() }, uTime: { value: 0 }, uRot: { value: 0 }, uTilt: { value: 0 }, uAspect: { value: 1 },
      uBg: { value: new THREE.Color('#050a1c') }, uNeb1: { value: new THREE.Color('#2a4b8f') }, uNeb2: { value: new THREE.Color('#6b3f8f') },
      uHorizon: { value: new THREE.Color('#7fb8e6') }, uNebAmt: { value: 0.1 }, uShoot: { value: new THREE.Vector4(0, 0, 0, -1) },
    };
    this.target = { bg: new THREE.Color(), n1: new THREE.Color(), n2: new THREE.Color(), hz: new THREE.Color() };
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: skyVert, fragmentShader: skyFrag(small ? 4 : 5), depthWrite: false, depthTest: false,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -10;
    this.nextShoot = 4 + rand() * 6;
    this.shootT = -1;
  }
  setTheme(t) {
    const tg = this.target;
    tg.bg.set(t.bg);
    // 星云颜色：树的主色压暗，再和主题背景混一点，避免喧宾夺主
    // 以深蓝、深紫为底，只带一点主题色，这样各个主题的夜空都干净通透
    tg.n1.set('#1b2f78').lerp(new THREE.Color(t.leaf[0]), 0.3);
    tg.n2.set('#4a2878').lerp(new THREE.Color(t.leaf[1]), 0.22);
    tg.hz.set(t.leaf[1]);
    this.nebAmt = t.calm ? 0.06 : 0.1;
  }
  // rot / tilt：背景的视角转动（已乘过视差系数前的值），星云离得最远，只转一点点
  update(dt, camera, rotY, calm, tilt = 0) {
    const u = this.uniforms, k = Math.min(1, dt * 2), tg = this.target;
    u.uTime.value += dt;
    u.uRot.value = rotY * 0.05;
    u.uTilt.value = tilt * 0.05;
    u.uAspect.value = camera.aspect;
    u.uInvProj.value.copy(camera.projectionMatrixInverse);
    u.uBg.value.lerp(tg.bg, k); u.uNeb1.value.lerp(tg.n1, k); u.uNeb2.value.lerp(tg.n2, k); u.uHorizon.value.lerp(tg.hz, k);
    u.uNebAmt.value += ((this.nebAmt ?? 0.1) - u.uNebAmt.value) * k;
    // 流星：每隔 8~20 秒划过一颗，安静的主题和“减少动态效果”时不出现
    if (this.shootT >= 0) {
      this.shootT += dt / 1.1;
      if (this.shootT > 1) this.shootT = -1;
    } else if (!calm && (this.nextShoot -= dt) < 0) {
      this.nextShoot = 8 + rand() * 12;
      this.shootT = 0;
      const a = camera.aspect;
      u.uShoot.value.x = (rand() * 1.2 - 0.3) * a;
      u.uShoot.value.y = 0.55 + rand() * 0.35;
      u.uShoot.value.z = Math.PI + 0.35 + rand() * 0.4;          // 向左下方划
      if (rand() < 0.5) { u.uShoot.value.x *= -1; u.uShoot.value.z = -0.35 - rand() * 0.4; } // 或向右下方
    }
    u.uShoot.value.w = this.shootT;
  }
}

// ---------- 分层星空 ----------
// 三层：远处细密的星尘、中间的星星、少数带十字星芒的亮星。各层转动速度不同，形成视差。
const starVert = /* glsl */`
  attribute float aSeed;
  attribute float aSize;
  attribute vec3 aColor;
  uniform float uTime, uScale, uFade;
  varying vec3 vColor;
  varying float vA;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uScale / -mv.z;
    float tw = 0.65 + 0.35 * sin(uTime * (0.6 + aSeed * 1.8) + aSeed * 60.0);
    vColor = aColor;
    vA = tw * uFade;
  }
`;
const starFrag = (spikes) => /* glsl */`
  varying vec3 vColor;
  varying float vA;
  void main(){
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p);
    float core = exp(-d * d * ${spikes ? '900.0' : '60.0'});
    float a = core;
    ${spikes ? `
    float sx = exp(-abs(p.y) * 160.0) * exp(-abs(p.x) * 7.0);
    float sy = exp(-abs(p.x) * 160.0) * exp(-abs(p.y) * 7.0);
    a += (sx + sy) * 0.55 + exp(-d * 14.0) * 0.18;` : ''}
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor * a, a * vA);
  }
`;
const TEMPS = ['#9fc0ff', '#cfe0ff', '#ffffff', '#fff4e0', '#ffd9a8'].map((h) => new THREE.Color(h));

function starLayer(uniforms, n, rMin, rMax, size, spikes) {
  const pos = new Float32Array(n * 3), seed = new Float32Array(n), sz = new Float32Array(n), col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    // 均匀分布在球壳上，下半球少放一些（地平线以下暗一点）
    let y = rand() * 2 - 1;
    if (y < -0.2 && rand() < 0.6) y = -y;
    const a = rand() * Math.PI * 2, k = Math.sqrt(1 - y * y), r = rMin + rand() * (rMax - rMin);
    pos.set([Math.cos(a) * k * r, y * r, Math.sin(a) * k * r], i * 3);
    seed[i] = rand();
    sz[i] = size * (0.4 + Math.pow(rand(), 3) * 1.6) * r / 40;
    const c = TEMPS[Math.floor(Math.pow(rand(), 0.7) * TEMPS.length)], b = (0.45 + rand() * 0.55) * (spikes ? 1 : rMin > 60 ? 0.55 : 0.8);
    col.set([c.r * b, c.g * b, c.b * b], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  g.setAttribute('aSize', new THREE.BufferAttribute(sz, 1));
  g.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms, vertexShader: starVert, fragmentShader: starFrag(spikes),
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  pts.frustumCulled = false;
  return pts;
}

export class Stars {
  constructor(base, small) {
    this.uniforms = { uTime: base.uTime, uScale: base.uScale, uFade: { value: 1 } };
    this.group = new THREE.Group();
    this.layers = [
      [starLayer(this.uniforms, small ? 1400 : 2800, 70, 90, 0.22, false), 0.06],
      [starLayer(this.uniforms, small ? 360 : 700, 50, 65, 0.42, false), 0.09],
      [starLayer(this.uniforms, small ? 22 : 40, 45, 55, 2.6, true), 0.12],
    ];
    for (const [p] of this.layers) this.group.add(p);
  }
  update(rotY, tilt = 0) { for (const [p, k] of this.layers) p.rotation.set(tilt * k, rotY * k, 0); }
}

// ---------- 树下的光晕和地面反光 ----------
const groundVert = /* glsl */`
  varying vec2 vP;
  void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
const groundFrag = /* glsl */`
  uniform vec3 uColor;
  uniform float uTime, uProg;
  varying vec2 vP;
  void main(){
    float r = length(vP);
    float pool = exp(-r * r * 0.16) * 0.32;
    float ring = 0.0;
    for (int i = 0; i < 3; i++) {
      float t = fract(uTime * 0.06 + float(i) / 3.0);
      ring += exp(-pow((r - 1.5 - t * 7.0) * 3.2, 2.0)) * (1.0 - t) * t * 0.12;
    }
    float a = (pool + ring) * smoothstep(9.0, 4.0, r) * (1.0 - uProg * 0.75);
    gl_FragColor = vec4(uColor * a, a);
  }
`;
export function makeGround(base) {
  const uniforms = { uColor: { value: new THREE.Color('#7fb8e6') }, uTime: base.uTime, uProg: base.uProg };
  const m = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShaderMaterial({
    uniforms, vertexShader: groundVert, fragmentShader: groundFrag,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  m.rotation.x = -Math.PI / 2;
  m.position.y = BASE - 0.15;
  m.renderOrder = -5;
  m.userData.target = new THREE.Color();
  return m;
}

// 地面上一圈慢慢漂浮的细小光尘
export function makeGroundDust(base, n) {
  const pos = new Float32Array(n * 3), seed = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = rand() * Math.PI * 2, r = 0.8 + Math.pow(rand(), 0.6) * 7.5;
    pos.set([Math.cos(a) * r, BASE - 0.1 + Math.pow(rand(), 3) * 1.4, Math.sin(a) * r], i * 3);
    seed[i] = rand();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  const uniforms = { uTime: base.uTime, uScale: base.uScale, uProg: base.uProg, uColor: { value: new THREE.Color('#bfe0ff') } };
  const pts = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      attribute float aSeed;
      uniform float uTime, uScale, uProg;
      varying float vA;
      void main(){
        vec3 p = position;
        p.y += sin(uTime * (0.3 + aSeed * 0.5) + aSeed * 30.0) * 0.12;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (0.04 + aSeed * 0.06) * uScale / -mv.z;
        vA = (0.25 + 0.6 * pow(0.5 + 0.5 * sin(uTime * (0.8 + aSeed * 2.0) + aSeed * 90.0), 3.0)) * (1.0 - uProg * 0.8);
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor;
      varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(uColor, vA * smoothstep(0.5, 0.0, d)); }`,
  }));
  pts.userData.target = new THREE.Color();
  return pts;
}
