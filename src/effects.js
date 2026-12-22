// 祝福、倒数时在树边绽放的烟花。各个场景远处天上的烟花在 world.js 的 pyro。
import * as THREE from 'three';

const rand = Math.random;

// ---------- 烟花 ----------
const B = 8, K = 110;
export class Fireworks {
  constructor(uniforms, sizeK = 1) {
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
      uTime: uniforms.uTime, uScale: uniforms.uScale, uSizeK: { value: sizeK },
      uOrigin: { value: Array.from({ length: B }, () => new THREE.Vector3(0, -100, 0)) },
      uT0: { value: new Array(B).fill(-100) },
      uColor: { value: Array.from({ length: B }, () => new THREE.Color()) },
    };
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */`
        attribute float aBurst, aSeed;
        uniform float uTime, uScale, uSizeK, uT0[${B}];
        uniform vec3 uOrigin[${B}], uColor[${B}];
        varying vec3 vC; varying float vA;
        void main(){
          int b = int(aBurst + 0.5);
          float t = uTime - uT0[b];
          vec3 p = uOrigin[b] + position * 3.2 * (1.0 - exp(-2.2 * t)) - vec3(0.0, 0.35 * t * t, 0.0);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          vA = t < 0.0 ? 0.0 : clamp(1.0 - t / 2.4, 0.0, 1.0) * (0.6 + 0.4 * sin(t * 30.0 + aSeed * 50.0));
          gl_PointSize = (0.09 + aSeed * 0.05) * uSizeK * uScale / -mv.z;
          vC = mix(uColor[b], vec3(1.0), aSeed * 0.35);
        }`,
      fragmentShader: /* glsl */`
        varying vec3 vC; varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5 || vA <= 0.0) discard;
          gl_FragColor = vec4(vC, vA * smoothstep(0.5, 0.0, d)); }`,
    }));
    this.next = 0; this.slot = 0; this.colors = ['#ffd76b'];
  }
  // inv：烟花所在组当前旋转的逆。新烟花总在当前视角的树后方炸开，炸开后跟着场景一起转
  // box：在屋里放的时候，烟花只在这个范围里炸（[x 半宽, y 下, y 上, z 前, z 后]）；fast：越大放得越密
  update(time, inv, box = null, fast = 1) {
    if (time < this.next) return;
    const s = this.slot++ % B;
    if (box) this.u.uOrigin.value[s].set((rand() - 0.5) * 2 * box[0], box[1] + rand() * (box[2] - box[1]), box[3] + rand() * (box[4] - box[3]));
    else this.u.uOrigin.value[s].set((rand() - 0.5) * 18, 2 + rand() * 4, -10 - rand() * 8);
    if (inv) this.u.uOrigin.value[s].applyQuaternion(inv);
    this.u.uT0.value[s] = time;
    this.u.uColor.value[s].set(this.colors[Math.floor(rand() * this.colors.length)]);
    this.next = time + (0.5 + rand() * 0.9) / fast;
  }
}
