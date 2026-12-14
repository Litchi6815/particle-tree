// 动画小屋：一张画好的背景图（真实照片转成动画画风），树“站”在图里的地板上。
// 背景是铺满屏幕的一张图，每帧按树脚和树顶在屏幕上的位置对齐：树脚落在图里选好的那块地板上，
// 树的高度占图里房间的合适比例；拉近、平移时背景跟着一起动，转动时有一点视差。
import * as THREE from 'three';
import { BASE, H } from './tree.js';

// 每张背景：文件、树脚在图里的位置（从左、从上的比例）、树（含星）应占图高的比例
export const BACKDROPS = {
  sunroom: { file: 'bg-sunroom.jpg', base: [0.385, 0.84], h: 0.66, aspect: 2048 / 1344 },
};

export function buildBackdrop(u, small, portrait, key = 'sunroom') {
  const cfg = BACKDROPS[key];
  const g = new THREE.Group();
  const tex = new THREE.TextureLoader().load('./vendor/room/' + cfg.file);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const uni = {
    uMap: { value: tex }, uScale: { value: new THREE.Vector2(1, 1) }, uOff: { value: new THREE.Vector2() },
    uDim: { value: 1 }, uFade: u.uFade,
  };
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: uni, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }',
    fragmentShader: /* glsl */`
      uniform sampler2D uMap; uniform vec2 uScale, uOff; uniform float uDim, uFade;
      varying vec2 vUv;
      void main(){
        vec2 p = vUv * uScale + uOff;
        vec3 c = texture2D(uMap, clamp(p, 0.0, 1.0)).rgb;
        gl_FragColor = vec4(c * uDim * uFade, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  quad.frustumCulled = false; quad.renderOrder = -100;
  g.add(quad);
  const v = new THREE.Vector3();
  g.userData = {
    rotK: 0, rotMax: 0, reflect: 0.12, bloom: 0.92, bright: true,
    // 每帧对齐背景：screen 坐标 0..1，从下往上
    backdrop(camera, viewRot, prog) {
      uni.uDim.value = 1 - prog * 0.5;                         // 散开看照片时背景暗下来
      if (prog > 0.001) return;                                // 散开时镜头会动，背景保持聚合时的取景
      v.set(0, BASE, 0).project(camera); const bx = v.x * 0.5 + 0.5, by = v.y * 0.5 + 0.5;
      v.set(0, BASE + H + 0.6, 0).project(camera); const ty = v.y * 0.5 + 0.5;
      const hs = Math.max(0.05, ty - by);                    // 树在屏幕上的高度（屏幕高为 1）
      const asp = camera.aspect / cfg.aspect;
      // 1 个屏幕高 = sy 个图高。理想是树和房间比例对；但图必须铺满屏幕（不露边），
      // 而且树脚下面那段屏幕要有图里的地板可填
      const sy = Math.max(0.2, Math.min(cfg.h / hs, (1 - cfg.base[1]) / Math.max(by, 0.01), 1, 1 / asp));
      const sx = sy * asp;
      let ox = cfg.base[0] - (bx + viewRot * 0.015) * sx;     // 转动时背景稍微平移，有一点视差
      let oy = (1 - cfg.base[1]) - by * sy;
      ox = Math.min(Math.max(ox, 0), 1 - sx); oy = Math.min(Math.max(oy, 0), 1 - sy);
      uni.uScale.value.set(sx, sy); uni.uOff.value.set(ox, oy);
    },
  };
  return g;
}
