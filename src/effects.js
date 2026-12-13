// 背景和氛围：飘落粒子（雪、花瓣、落叶、雨、萤火虫、孔明灯…）、月亮、银河、烟花。
import * as THREE from 'three';

const rand = Math.random;
const FALL_KIND = { snow: 0, osmanthus: 0, confetti: 1, petal: 1, leaf: 1, rain: 2, firefly: 3, lantern: 4 };
const FALL_SIZE = { snow: 0.09, osmanthus: 0.06, confetti: 0.1, petal: 0.14, leaf: 0.18, rain: 0.16, firefly: 0.1, lantern: 0.5 };

// ---------- 飘落粒子 ----------
const fallVert = /* glsl */`
  attribute float aSeed;
  attribute float aIndex;
  uniform float uTime, uScale, uSpeed, uSize, uCount, uKind;
  varying float vA, vSeed, vAngle;
  void main(){
    vec3 p = position;
    float t = uTime * uSpeed * (0.6 + aSeed * 0.8);
    if (uKind < 2.5) {                        // 往下落
      p.y = mod(p.y - t + 12.0, 24.0) - 12.0;
      float sway = uKind > 0.5 && uKind < 1.5 ? 1.0 : 0.5;
      p.x += sin(uTime * 0.6 + aSeed * 30.0) * sway;
      p.z += cos(uTime * 0.5 + aSeed * 20.0) * sway * 0.8;
    } else if (uKind < 3.5) {                 // 萤火虫：在原地附近慢慢游走
      p *= 0.55;
      p += vec3(sin(uTime * 0.3 + aSeed * 50.0), sin(uTime * 0.23 + aSeed * 70.0) * 0.6, cos(uTime * 0.27 + aSeed * 40.0)) * 1.2;
    } else {                                  // 孔明灯：慢慢上升
      p.y = mod(p.y + t + 12.0, 24.0) - 12.0;
      p.x += sin(uTime * 0.2 + aSeed * 30.0) * 0.4;
      p.z = p.z * 0.5 - 6.0;
    }
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.6 + aSeed * 0.8) * uScale / -mv.z;
    vA = aIndex < uCount ? 0.45 + 0.5 * aSeed : 0.0;
    if (uKind > 2.5 && uKind < 3.5) vA *= 0.25 + 0.75 * pow(0.5 + 0.5 * sin(uTime * (1.0 + aSeed * 2.0) + aSeed * 90.0), 3.0);
    vSeed = aSeed;
    vAngle = uTime * (0.5 + aSeed) + aSeed * 20.0;
  }
`;
const fallFrag = /* glsl */`
  uniform vec3 uC1, uC2, uC3;
  uniform float uKind;
  varying float vA, vSeed, vAngle;
  void main(){
    if (vA <= 0.0) discard;
    vec2 q = gl_PointCoord - 0.5;
    float d;
    if (uKind > 0.5 && uKind < 1.5) {        // 花瓣、落叶、纸屑：会翻转的椭圆
      float c = cos(vAngle), s = sin(vAngle);
      q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
      q.y *= 2.0 + abs(sin(vAngle * 0.7)) * 1.5;
      d = length(q);
    } else if (uKind > 1.5 && uKind < 2.5) {  // 雨丝
      d = length(vec2(q.x * 8.0, q.y * 0.9));
    } else d = length(q);
    if (d > 0.5) discard;
    vec3 col = vSeed < 0.33 ? uC1 : (vSeed < 0.66 ? uC2 : uC3);
    float soft = uKind > 0.5 && uKind < 1.5 ? smoothstep(0.5, 0.35, d) : smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(col, vA * soft);
  }
`;

export class Falling {
  constructor(uniforms, max) {
    const pos = new Float32Array(max * 3), seed = new Float32Array(max), idx = new Float32Array(max);
    for (let i = 0; i < max; i++) {
      pos.set([(rand() - 0.5) * 26, (rand() - 0.5) * 24, (rand() - 0.5) * 18], i * 3);
      seed[i] = rand(); idx[i] = i;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    g.setAttribute('aIndex', new THREE.BufferAttribute(idx, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100);
    this.u = {
      uTime: uniforms.uTime, uScale: uniforms.uScale,
      uSpeed: { value: 0.6 }, uSize: { value: 0.09 }, uCount: { value: 0 }, uKind: { value: 0 },
      uC1: { value: new THREE.Color() }, uC2: { value: new THREE.Color() }, uC3: { value: new THREE.Color() },
    };
    this.max = max;
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: this.u, vertexShader: fallVert, fragmentShader: fallFrag,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
  }
  set(fall, scale = 1) {
    if (!fall) { this.u.uCount.value = 0; return; }
    const c = fall.colors;
    this.u.uKind.value = FALL_KIND[fall.kind] ?? 0;
    this.u.uSize.value = FALL_SIZE[fall.kind] ?? 0.09;
    this.u.uSpeed.value = fall.speed;
    this.u.uCount.value = Math.min(this.max, Math.round(fall.count * scale));
    this.u.uC1.value.set(c[0]); this.u.uC2.value.set(c[1] || c[0]); this.u.uC3.value.set(c[2] || c[0]);
  }
}

// ---------- 月亮 ----------
export function makeMoon() {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */`
      varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){
        vec2 p = (vUv - 0.5) * 2.0;
        float d = length(p);
        float disc = smoothstep(0.42, 0.40, d);
        float halo = exp(-max(d - 0.4, 0.0) * 5.0) * 0.35;
        float spots = n(p * 6.0) * 0.6 + n(p * 13.0) * 0.4;
        vec3 col = mix(vec3(1.0, 0.95, 0.8), vec3(0.93, 0.84, 0.62), smoothstep(0.45, 0.75, spots));
        gl_FragColor = vec4(col * (disc * 0.2 + halo * 0.14), max(disc, halo));
      }`,
  }));
  m.scale.setScalar(14);
  m.position.set(-11, 8, -30);
  return m;
}

// ---------- 银河 ----------
export function makeMilkyWay(n) {
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  const palette = ['#c9b8ff', '#9fc8ff', '#ffffff', '#ffc8ec'].map((h) => new THREE.Color(h));
  for (let i = 0; i < n; i++) {
    const x = (rand() - 0.5) * 110, w = (rand() + rand() + rand() - 1.5) * 6;
    pos.set([x, x * 0.35 + w + 4, -32 + (rand() - 0.5) * 6], i * 3);
    const c = palette[i % 4], k = 0.3 + rand() * 0.7;
    col.set([c.r * k, c.g * k, c.b * k], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ size: 0.16, vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }));
}

// ---------- 烟花 ----------
const B = 8, K = 110;
export class Fireworks {
  constructor(uniforms) {
    const dir = new Float32Array(B * K * 3), burst = new Float32Array(B * K), seed = new Float32Array(B * K);
    for (let b = 0; b < B; b++) for (let k = 0; k < K; k++) {
      const i = b * K + k, u = rand() * 2 - 1, a = rand() * 6.283, s = Math.sqrt(1 - u * u), sp = 0.8 + rand() * 0.25;
      dir.set([Math.cos(a) * s * sp, u * sp, Math.sin(a) * s * sp], i * 3);
      burst[i] = b; seed[i] = rand();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(dir, 3));
    g.setAttribute('aBurst', new THREE.BufferAttribute(burst, 1));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100);
    this.u = {
      uTime: uniforms.uTime, uScale: uniforms.uScale,
      uOrigin: { value: Array.from({ length: B }, () => new THREE.Vector3(0, -100, 0)) },
      uT0: { value: new Array(B).fill(-100) },
      uColor: { value: Array.from({ length: B }, () => new THREE.Color()) },
    };
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */`
        attribute float aBurst, aSeed;
        uniform float uTime, uScale, uT0[${B}];
        uniform vec3 uOrigin[${B}], uColor[${B}];
        varying vec3 vC; varying float vA;
        void main(){
          int b = int(aBurst + 0.5);
          float t = uTime - uT0[b];
          vec3 p = uOrigin[b] + position * 3.2 * (1.0 - exp(-2.2 * t)) - vec3(0.0, 0.35 * t * t, 0.0);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          vA = t < 0.0 ? 0.0 : clamp(1.0 - t / 2.4, 0.0, 1.0) * (0.6 + 0.4 * sin(t * 30.0 + aSeed * 50.0));
          gl_PointSize = (0.09 + aSeed * 0.05) * uScale / -mv.z;
          vC = mix(uColor[b], vec3(1.0), aSeed * 0.35);
        }`,
      fragmentShader: /* glsl */`
        varying vec3 vC; varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5 || vA <= 0.0) discard;
          gl_FragColor = vec4(vC, vA * smoothstep(0.5, 0.0, d)); }`,
    }));
    this.next = 0; this.slot = 0; this.colors = ['#ffd76b'];
  }
  update(time) {
    if (time < this.next) return;
    const s = this.slot++ % B;
    this.u.uOrigin.value[s].set((rand() - 0.5) * 18, 2 + rand() * 4, -10 - rand() * 8);
    this.u.uT0.value[s] = time;
    this.u.uColor.value[s].set(this.colors[Math.floor(rand() * this.colors.length)]);
    this.next = time + 0.5 + rand() * 0.9;
  }
}
