// 会映出东西的水面。天空和远山按方向直接算；点名要映的楼、桥、船、灯（keep），每隔一两帧从水面底下往上照一张小图，再让波纹揉开。
import * as THREE from 'three';
import { C } from './scenekit.js';
import { noiseTexture } from './world.js';
import { look, SKY_GLSL, skyTexture, skyMap, peaksTexture, sunDir } from './anime.js';

const PI = Math.PI;
// 雨点落在水上的圈：一格一个，各落各的
const RINGS = `uniform float uRain; vec2 rings(vec2 p, float t){ vec2 g = floor(p), o = vec2(0.0); for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 c = g + vec2(float(i), float(j)); float h = fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453), k = t * (0.9 + 0.5 * h) + h * 9.0, f = fract(k), s = floor(k); vec2 q = p - c - 0.5 - 0.34 * vec2(sin(s * 12.9 + h * 40.0), cos(s * 7.8 + h * 23.0)); float d = length(q), w = d - f * 0.95; o += q / max(d, 0.02) * sin(w * 34.0) * exp(-w * w * 130.0) * (1.0 - f) * step(0.02, f); } return o * 0.16; }`;
// y 水面高；c、r 中心和两个方向的半径（岸比水高，多出来的藏在地底下）；geo 自己给形状时用
// keepY：geo 里各点高低不同（一层层的水田）；base 正上方看下去也有多少倒影；tree 把圣诞树也映进去；rain 一个 {value}，0 到 1，水面打出雨圈；surf 一道道往岸上推的浪花
// shore(x, z)：离岸多近，1 是岸边；deep / shallow 水色；wave 浪多大；glint 太阳（月亮）在水上的碎光；clear 近处看得见水底多少
export function pool(S, { y, c = [0, 0], r = [150, 150], geo = null, shore = () => 0, keep = [], deep = '#1c4a78', shallow = '#4fb0b8', foam = '#ffffff', wave = 1, glint = 1, scale = 1, mirror = 0.85, flow = [0.35, 0.12], res = S.small ? 0.40 : 0.55, every = S.small ? 3 : 2, na = 160, nr = 60, tone = 1, order = -3, keepY = false, base = 0.16, tree = false, rain = null, surf = 0 }) {
  const L = look(), g = geo || new THREE.RingGeometry(0.0001, 1, na, nr).rotateX(-PI / 2), p = g.attributes.position, sh = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), z = p.getZ(i); if (!geo) { x = c[0] + x * r[0]; z = c[1] + z * r[1]; } p.setXYZ(i, x, keepY ? p.getY(i) : y, z); sh[i] = shore(x, z); }
  g.setAttribute('aS', new THREE.BufferAttribute(sh, 1));
  const rt = new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType }), RM = new THREE.Matrix4(), uni = { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uSky: { value: skyTexture() }, uMap: { value: skyMap() }, cHor: { value: C(L.hor) }, cMid: { value: C(L.mid) }, uN: { value: noiseTexture() }, uRT: { value: rt.texture }, uRM: { value: RM }, uTime: S.u.uTime, uProg: S.u.uProg, uFade: S.u.uFade, uDeep: { value: C(deep) }, uShal: { value: C(shallow) }, uFoam: { value: C(foam) }, uSun: { value: sunDir(new THREE.Vector3()) }, cSun: { value: C(L.lit) }, uFlow: { value: new THREE.Vector2(...flow) } };
  if (L.peaks) uni.uPeaks = { value: peaksTexture() }; if (rain) uni.uRain = rain;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ fog: true, uniforms: uni,
    vertexShader: `attribute float aS; varying float vS; varying vec3 vP, vL; varying vec2 vT; varying vec4 vR; uniform mat4 uRM;
      #include <fog_pars_vertex>
      void main(){ vS = aS; vec4 w = modelMatrix * vec4(position, 1.0); vP = position; vL = transpose(mat3(modelMatrix)) * (w.xyz - cameraPosition); vT = vec2(modelMatrix[0].x, -modelMatrix[0].z); vR = uRM * vec4(position, 1.0); vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
      }`,
    fragmentShader: `${SKY_GLSL} ${L.peaks ? 'uniform sampler2D uPeaks;' : ''} uniform sampler2D uN, uRT; uniform float uTime, uProg, uFade; uniform vec3 uDeep, uShal, uFoam, uSun, cSun; uniform vec2 uFlow; varying float vS; varying vec3 vP, vL; varying vec2 vT; varying vec4 vR;
      ${rain ? RINGS : ''}
      #include <common>
      #include <fog_pars_fragment>
      vec3 env(vec3 r){ vec3 k = skyAt(r, 1.6); ${L.peaks ? `float w = atan(r.x, -r.z) / 6.2831853 + 0.5, e = degrees(asin(clamp(r.y, -1.0, 1.0))), p = fract(w), q = fract(w + 0.5) - 0.5; vec4 m = texture2D(uPeaks, vec2(fwidth(p) <= fwidth(q) + 1e-5 ? p : q, clamp((e + 5.0) / 33.75, 0.004, 0.996)), 2.0); k = mix(k, m.rgb, m.a);` : ''} return k; }
      void main(){ float dist = length(vL); vec3 v = vL / dist; vec2 q = vP.xz * ${scale.toFixed(3)}, f = uFlow * uTime * 0.05; float near = exp(-dist * 0.045), mid = exp(-dist * 0.016);
        // 三层波：大的涌、中等的浪、近处的细纹。远处的波小得看不清，慢慢收掉，不会闪
        vec2 a = texture2D(uN, q * 0.031 + f * 0.5).rb, b = texture2D(uN, q * vec2(0.105, 0.120) - f.yx * 1.3 + 0.37).rb, d = texture2D(uN, q * 0.37 + f * 3.1 + a * 0.05).rb;
        float hA = a.x - 0.5, hB = b.x - 0.5, hD = d.x - 0.5; vec2 n = (vec2(a.x, texture2D(uN, q.yx * 0.031 + 0.5 - f * 0.4).r) - 0.5) * 0.55 + (vec2(b.x, texture2D(uN, q.yx * 0.112 + f * 1.1).r) - 0.5) * 0.75 * (0.25 + 0.75 * mid) + (vec2(d.x, texture2D(uN, q.yx * 0.34 - f * 2.7).r) - 0.5) * 0.55 * near;
        n *= ${(0.13 * wave).toFixed(4)}; ${rain ? 'if (uRain > 0.01 && dist < 46.0) n += rings(vP.xz * 1.5, uTime) * uRain * smoothstep(46.0, 20.0, dist);' : ''} vec3 N = normalize(vec3(n.x, 1.0, n.y)), r = reflect(v, N); r.y = abs(r.y) + 0.004;
        float cosT = clamp(-v.y, 0.0, 1.0), fr = pow(1.0 - cosT, 3.2);
        vec3 e = env(r); vec2 s = vR.xy / vR.w; vec2 nw = vec2(vT.x * n.x + vT.y * n.y, vT.x * n.y - vT.y * n.x), off = vec2(nw.x * 0.34, nw.y * 0.95 + abs(nw.x) * 0.20) * (0.16 + 0.84 * near + 0.25 * mid);
        vec4 o = texture2D(uRT, s + off) * 0.5 + texture2D(uRT, s + off * 1.7 + vec2(0.0, 0.004)) * 0.3 + texture2D(uRT, s + off * 0.4 - vec2(0.0, 0.004)) * 0.2; vec2 in01 = step(vec2(0.0), s) * step(s, vec2(1.0)); o *= in01.x * in01.y;
        e = e * (1.0 - clamp(o.a, 0.0, 1.0)) + o.rgb;
        float sw = hA * 0.8 + hB * 0.9; vec3 body = mix(uDeep, uShal, clamp(vS * 0.85 + 0.12 + sw * 0.9, 0.0, 1.0));
        vec3 k = mix(body, e, clamp(${base.toFixed(2)} + ${mirror.toFixed(2)} * fr, 0.0, 0.97));
        // 浪尖上一道道亮的、背面一道道深的，是画出来的那种
        float cr = hB * 0.75 + hD * 0.45 * near + hA * 0.4; k += e * smoothstep(0.17, 0.21, cr) * 0.22 * (0.25 + mid) * ${Math.min(1, wave).toFixed(2)}; k = mix(k, body * 0.8, smoothstep(-0.15, -0.22, cr) * 0.26 * (0.2 + mid));
        ${glint > 0 ? `{ vec2 sv = normalize(uSun.xz), vv = normalize(v.xz); float da = abs(asin(clamp(sv.x * vv.y - sv.y * vv.x, -1.0, 1.0))), on = step(0.0, dot(sv, vv)), w = 0.055 + 0.050 * hA + 0.20 * near; float path = exp(-da * da / (w * w)) * on, g1 = texture2D(uN, q * vec2(0.23, 0.31) + f * 2.2).b, g2 = texture2D(uN, q * vec2(0.41, 0.29) - f * 1.9 + 0.2).b, sp = g1 * 0.5 + g2 * 0.5; float th = mix(0.80, 0.42, path); sp = smoothstep(th, th + 0.10, sp + 0.10 * (1.0 - mid)); k += mix(cHor, cSun, 0.6) * path * (0.16 + 1.25 * sp) * ${glint.toFixed(2)} * (0.55 + 0.45 * fr); }` : ''}
        // 岸边的白沫
        float fo = smoothstep(0.90, 0.985, vS + hB * 0.10 + 0.015 * sin(uTime * 0.8 + vP.x * 0.4 + vP.z * 0.3)) * smoothstep(0.42, 0.52, b.y * 0.6 + d.y * 0.4 + (vS - 0.96) * 3.0); k = mix(k, uFoam, fo * 0.75);
        ${surf > 0 ? `{ float q = vS * 3.2 - uTime * 0.085 + hA * 0.9 + 0.25 * sin(vP.x * 0.07 + vP.z * 0.05), w = fract(q), z = smoothstep(0.10, 0.45, vS); float l = smoothstep(0.0, 0.03, w) * smoothstep(0.17 + 0.10 * vS, 0.03, w), lace = smoothstep(0.42, 0.60, b.y * 0.5 + d.y * 0.5 + 0.22 * l); k = mix(k, uFoam, l * z * (0.35 + 0.65 * lace) * ${surf.toFixed(2)}); }` : ''}
        gl_FragColor = vec4(k * ${tone.toFixed(2)} * uFade * (1.0 - uProg * 0.6), 1.0);
        #include <fog_fragment>
      }` }));
  m.renderOrder = order; m.frustumCulled = false; m.userData.keep = m.userData.noTap = m.userData.ground = true;
  // 从水面底下看上去：照着 three 的 Reflector 摆镜头，水面以下的切掉
  const cam = new THREE.PerspectiveCamera(), pos = new THREE.Vector3(), rot = new THREE.Matrix4(), tgt = new THREE.Vector3(), size = new THREE.Vector2(), col = new THREE.Color(), pl = new THREE.Plane(), cp = new THREE.Vector4(), qv = new THREE.Vector4(), UP = new THREE.Vector3(0, 1, 0), BIAS = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1); let n = 0; const list = new Set(keep);
  m.onBeforeRender = (R, scene, camera) => {
    if (n++ % every || !(list.size || tree)) return;
    R.getDrawingBufferSize(size); const w = Math.max(8, Math.round(size.x * res)), h = Math.max(8, Math.round(size.y * res)); if (rt.width !== w || rt.height !== h) rt.setSize(w, h);
    pos.setFromMatrixPosition(camera.matrixWorld); if (pos.y <= y) return; rot.extractRotation(camera.matrixWorld); tgt.set(0, 0, -1).applyMatrix4(rot).add(pos); cam.position.set(pos.x, 2 * y - pos.y, pos.z); tgt.y = 2 * y - tgt.y; cam.up.set(0, 1, 0).applyMatrix4(rot).reflect(UP); cam.lookAt(tgt); cam.near = camera.near; cam.far = camera.far; cam.updateMatrixWorld(); cam.projectionMatrix.copy(camera.projectionMatrix); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
    RM.copy(BIAS).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse).multiply(m.matrixWorld);
    pl.setFromNormalAndCoplanarPoint(UP, tgt.set(0, y - 0.02, 0)).applyMatrix4(cam.matrixWorldInverse); cp.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const P = cam.projectionMatrix, E = P.elements; qv.set((Math.sign(cp.x) + E[8]) / E[0], (Math.sign(cp.y) + E[9]) / E[5], -1, (1 + E[10]) / E[14]); cp.multiplyScalar(2 / cp.dot(qv)); E[2] = cp.x; E[6] = cp.y; E[10] = cp.z + 1; E[14] = cp.w; cam.projectionMatrixInverse.copy(P).invert();
    // 除了灯和点名的东西，别的先藏起来
    const path = new Set([S.out]), hid = []; for (let o = S.g; o && o !== scene; o = o.parent) path.add(o); const walk = (o) => { for (const k of o.children) { if (!k.visible || k.isLight || list.has(k) || (tree && k.userData.mirror)) continue; if (path.has(k) || (tree && k.userData.holdsTree)) walk(k); else { k.visible = false; hid.push(k); } } }; walk(scene);
    const old = R.getRenderTarget(), auto = R.shadowMap.autoUpdate, ac = R.autoClear, al = R.getClearAlpha(), bg = scene.background; R.getClearColor(col); scene.background = null; R.shadowMap.autoUpdate = false; R.setRenderTarget(rt); R.setClearColor(0x000000, 0); R.autoClear = false; R.clear(); R.render(scene, cam);
    R.setClearColor(col, al); R.autoClear = ac; R.shadowMap.autoUpdate = auto; scene.background = bg; R.setRenderTarget(old); for (const k of hid) k.visible = true;
  };
  m.addEventListener('dispose', () => rt.dispose()); m.userData.see = (...l) => l.forEach((o) => list.add(o)); S.out.add(m); return m;
}
