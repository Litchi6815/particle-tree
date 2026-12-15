// 节日粒子祝福：光点从四周飞来，在树前拼成祝福语，停一会儿后散开成金粉，落回树上。
import * as THREE from 'three';
import { H, BASE, R } from './tree.js';

const FONT_CN = '"Tree Serif","Noto Serif SC","Songti SC","SimSun",serif';
const FONT_LATIN = '"Tree Latin","Cormorant Garamond",Georgia,serif';
// 时间线（秒）
const HOLD = 6.2, END = 10.2;   // 6.2 秒开始散开，10.2 秒全部落回树上

// 把两行字画到画布上，取出有字的像素，返回 [x, y, 第几行] 列表（以文字中心为原点，单位：画布像素）
function sampleText(l1, l2, W, font = FONT_CN) {
  const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true });
  const s1 = Math.min(W / Math.max(1, l1.length) * 0.92, W * (l1.length <= 2 ? 0.4 : 0.24)), latin = /^[\x20-\x7e]+$/.test(l2);
  const s2 = Math.min(s1 * 0.42, W / Math.max(1, l2.length) * (latin ? 1.7 : 0.92));
  const hgt = Math.ceil(s1 * 1.25 + (l2 ? s2 * 1.6 : 0));
  c.width = W; c.height = hgt;
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `${font === FONT_CN ? 700 : 400} ${s1}px ${font}`;
  g.strokeStyle = '#fff'; g.lineJoin = 'round';
  g.lineWidth = s1 * 0.035; g.strokeText(l1, W / 2, s1 * 0.6, W);   // 描一圈边：楷体这类细字也有足够的粒子
  g.fillText(l1, W / 2, s1 * 0.6, W);
  if (l2) { g.font = latin ? `italic 500 ${s2}px ${FONT_LATIN}` : `${font === FONT_CN ? 700 : 400} ${s2}px ${font}`; g.lineWidth = s2 * 0.04; g.strokeText(l2, W / 2, s1 * 1.25 + s2 * 0.7, W); g.fillText(l2, W / 2, s1 * 1.25 + s2 * 0.7, W); }
  const d = g.getImageData(0, 0, W, hgt).data, out = [], split = s1 * 1.18;
  for (let y = 0; y < hgt; y += 2) for (let x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3] > 120) {
    const l2 = y > split ? 1 : 0;
    for (let k = 0; k < (l2 ? 2 : 1); k++) out.push(x - W / 2, hgt / 2 - y, l2);   // 第二行笔画细，多给一些粒子
  }
  return { pts: out, w: W, h: hgt };
}

export class Greeting {
  constructor(uniforms, small) {
    this.N = small ? 8000 : 14000;
    const N = this.N, g = new THREE.BufferGeometry();
    for (const [name, k] of [['position', 3], ['aStart', 3], ['aTree', 3], ['aRnd', 4]]) g.setAttribute(name, new THREE.BufferAttribute(new Float32Array(N * k), k));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);
    this.u = {
      uT: { value: -1 }, uGK: { value: 1 }, uDK: { value: 1 }, uHold: { value: HOLD }, uInv: { value: new THREE.Matrix4() }, uScale: uniforms.uScale, uSize: { value: 1 },
      uGold: { value: new THREE.Color('#ffd98a') }, uC1: { value: new THREE.Color('#ff6b6b') }, uC2: { value: new THREE.Color('#9fd8ff') },
    };
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */`
        attribute vec3 aStart, aTree; attribute vec4 aRnd;   // x 随机数 y 延迟 z 颜色 w 第几行
        uniform float uT, uScale, uSize, uGK, uDK, uHold; uniform mat4 uInv;
        uniform vec3 uGold, uC1, uC2;
        varying vec3 vC; varying float vA;
        float eo(float x){ x = clamp(x, 0.0, 1.0); return 1.0 - pow(1.0 - x, 3.0); }
        float eio(float x){ x = clamp(x, 0.0, 1.0); return x < 0.5 ? 4.0*x*x*x : 1.0 - pow(-2.0*x + 2.0, 3.0) / 2.0; }
        void main(){
          float r = aRnd.x, t = uT;
          // 1 飞来：先绕一个弯再落到字上
          float k = eo((t - aRnd.y * uDK) / (1.7 * uGK));
          vec3 swirl = vec3(sin(r * 40.0 + t * 2.0), cos(r * 33.0 + t * 1.7), sin(r * 21.0)) * (1.0 - k) * 2.2 * uGK;
          vec3 p = mix(aStart, position, k) + swirl;
          // 2 停留：轻轻呼吸、闪烁
          p += vec3(sin(t * 1.3 + r * 30.0), cos(t * 1.1 + r * 20.0), 0.0) * 0.012 * smoothstep(1.8 * uGK, 2.4 * uGK, t);
          // 3 散开：从字的中心往外炸
          float b = eo((t - uHold - r * 0.25) / 1.1);
          vec3 dir = normalize(position + vec3(sin(r * 91.0), cos(r * 57.0), sin(r * 13.0) * 1.5) * 0.9 + vec3(0.0, 0.0001, 0.0));
          vec3 burst = position + dir * (1.2 + r * 1.6) * b - vec3(0.0, 0.35, 0.0) * b * b;
          p = t < uHold ? p : burst;
          // 4 落回树上
          float l = eio((t - uHold - 1.1 - r * 0.5) / 1.8);
          p = mix(p, (uInv * vec4(aTree, 1.0)).xyz, l);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float tw = 0.65 + 0.35 * sin(t * (5.0 + r * 9.0) + r * 60.0);
          float fadeIn = smoothstep(aRnd.y * uDK - 0.1, aRnd.y * uDK + 0.6 * uGK, t);
          vA = fadeIn * mix(1.0, 0.85 + 0.15 * tw, step(1.8 * uGK, t)) * (1.0 - smoothstep(0.75, 1.0, l)) * step(0.0, t);
          float sz = (aRnd.w > 0.5 ? 0.85 : 1.0) * (0.8 + r * 0.6) * (1.0 + 0.6 * (1.0 - k)) * (1.0 - 0.5 * l);
          gl_PointSize = 0.045 * uSize * sz * uScale / -mv.z;
          vC = aRnd.z < 0.7 ? mix(uGold, vec3(1.0, 0.97, 0.9), r * 0.5) : (aRnd.z < 0.85 ? uC1 : uC2);
        }`,
      fragmentShader: /* glsl */`
        varying vec3 vC; varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5 || vA <= 0.01) discard;
          float core = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(vC * (0.55 + 0.6 * core * core), vA * core); }`,
    }));
    // 字后面一层淡淡的暗幕，让字在亮堂的屋里也看得清
    this.veil = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
      uniforms: { uT: this.u.uT, uHold: this.u.uHold }, transparent: true, depthWrite: false, depthTest: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */`
        uniform float uT, uHold; varying vec2 vUv;
        void main(){ vec2 q = (vUv - 0.5) * vec2(1.0, 1.6); float r = length(q);
          float a = smoothstep(0.5, 0.05, r) * smoothstep(0.0, 1.5, uT) * (1.0 - smoothstep(uHold, uHold + 1.7, uT));
          gl_FragColor = vec4(0.0, 0.0, 0.02, a * 0.6); }`,
    }));
    this.veil.renderOrder = 49; this.veil.frustumCulled = false; this.veil.position.z = -0.3;
    this.points.add(this.veil);
    this.points.frustumCulled = false;
    this.points.renderOrder = 50;
    this.points.visible = false;
    this.t0 = 0; this.on = false;
  }

  get playing() { return this.on; }

  // camera：此刻的镜头；tree：树的组（落点放在树上）
  // opts.morph：从上一段字的位置变形过来（倒数时数字一个变成下一个）；opts.quick：飞得快；opts.hold：停多久再散开（1e5 一直停着）
  async play(l1, l2, colors, camera, tree, now, opts = {}) {
    try { await Promise.all([document.fonts.load(`${opts.font ? 400 : 700} 80px ${opts.font || FONT_CN}`, l1 + (l2 || '')), l2 ? document.fonts.load(`italic 500 40px ${FONT_LATIN}`, l2) : 0]); } catch {}
    const { pts, h: th } = sampleText(l1, l2, 900, opts.font), M = pts.length / 3;
    if (!M) return;
    // 字少（比如倒数的数字）时粒子也少用一些，不然挤在一起亮成一团
    obj_count: { this.points.geometry.setDrawRange(0, Math.min(this.N, Math.max(4000, Math.round(M * 1.6)))); }
    // 字放在镜头前方 D 远的地方，宽度占画面八成（竖屏时按宽算，横屏不超过高度的一半）
    const D = 8, vh = 2 * D * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), vw = vh * camera.aspect;
    const s = Math.min(vw * 0.82, vh * 0.95) / 900;
    const obj = this.points;
    // 字跟着镜头走，一直正对画面；文字偏上一点，别挡住树的中间和底下的按钮
    this.cam = camera; this.offset = new THREE.Vector3(0, vh * (camera.aspect < 0.8 ? 0.14 : 0.06), -D);
    this.follow();
    this.veil.scale.set(900 * s * 1.5, th * s * 2.2, 1);
    obj.updateMatrixWorld(true);
    const tw = tree.matrixWorld, v = new THREE.Vector3();
    const morph = opts.morph && this.on, cur = morph ? this.positionsNow() : null;
    const geo = obj.geometry, P = geo.attributes.position.array, S = geo.attributes.aStart.array, T = geo.attributes.aTree.array, Rn = geo.attributes.aRnd.array;
    for (let i = 0; i < this.N; i++) {
      const j = Math.floor(Math.random() * M) * 3;
      P[i * 3] = (pts[j] + (Math.random() - 0.5) * 2) * s; P[i * 3 + 1] = (pts[j + 1] + (Math.random() - 0.5) * 2) * s; P[i * 3 + 2] = (Math.random() - 0.5) * 0.15;
      // 起点：画面外一圈，从四面八方飞进来
      const a = Math.random() * Math.PI * 2, rr = Math.max(vw, vh) * (0.6 + Math.random() * 0.5);
      if (morph) S.set([cur[i * 3], cur[i * 3 + 1], cur[i * 3 + 2]], i * 3);
      else { S[i * 3] = Math.cos(a) * rr; S[i * 3 + 1] = Math.sin(a) * rr * 0.8; S[i * 3 + 2] = -2 - Math.random() * 6; }
      // 落点：树身表面上的随机一点
      const y = Math.random(), ang = Math.random() * Math.PI * 2, rad = R * (1 - y) * (0.75 + Math.random() * 0.3);
      v.set(Math.cos(ang) * rad, BASE + y * H, Math.sin(ang) * rad).applyMatrix4(tw);
      T.set([v.x, v.y, v.z], i * 3);
      const ny = pts[j + 1] * s / (vh * 0.5);
      Rn.set([Math.random(), 0.15 + Math.random() * 0.7 + (pts[j + 2] ? 0.35 : 0) + (0.5 - ny * 0.5) * 0.1, Math.random(), pts[j + 2]], i * 4);
    }
    for (const n of ['position', 'aStart', 'aTree', 'aRnd']) geo.attributes[n].needsUpdate = true;
    const [c0, c1, c2] = [colors[0] || '#ffd98a', colors[1] || colors[0] || '#ff6b6b', colors[2] || colors[0] || '#9fd8ff'];
    this.u.uGold.value.set(c0); this.u.uC1.value.set(c1); this.u.uC2.value.set(c2);
    this.u.uSize.value = (camera.aspect < 0.8 ? 0.8 : 1) * (opts.size || 1);
    this.u.uGK.value = opts.quick ? 0.35 : 1; this.u.uDK.value = morph ? 0.15 : (opts.quick ? 0.4 : 1);
    this.u.uHold.value = opts.hold ?? HOLD;
    this.end = (opts.hold ?? HOLD) + END - HOLD;
    this.t0 = now; this.on = true; this.u.uT.value = 0; obj.visible = true;
  }

  // 上一段字此刻的位置（倒数时上一个数字早已拼好，直接用它的落点）
  positionsNow() { return this.points.geometry.attributes.position.array.slice(); }

  follow() {
    const o = this.points, c = this.cam;
    o.position.copy(this.offset).applyQuaternion(c.quaternion).add(c.position);
    o.quaternion.copy(c.quaternion);
    o.updateMatrixWorld(true);
    this.u.uInv.value.copy(o.matrixWorld).invert();
  }

  stop() { this.on = false; this.points.visible = false; this.u.uT.value = -1; }

  // 返回 true 表示还在播
  update(now) {
    if (!this.on) return false;
    const t = now - this.t0;
    this.u.uT.value = t;
    this.follow();
    if (t > this.end) { this.stop(); return false; }
    return true;
  }
}
