// 温暖小屋：立体的房间，炉火和树的光照亮四周，地板上有倒影。节日摆设在 props.js 里按主题换。
import * as THREE from 'three';
import { FLOOR, C, PB, envUniforms, fire, bulb, TEX, std, glow, box, roundBox, cyl, sphere, picture } from './scenekit.js';

const rand = Math.random;

// 房间布局。竖屏手机看到的墙窄，壁炉和窗户往中间收
export function roomLayout(portrait) {
  const L = {
    WALL_Z: -8, SIDE_X: 14, CEIL: FLOOR + 12,
    FX: portrait ? -4.1 : -7.8, FW: portrait ? 4.2 : 5.2, FH: 4.4, FD: 1.1,
    WX: portrait ? 4.5 : 7.6, WW: portrait ? 3.0 : 4.0, WH: portrait ? 4.0 : 5.0,
    TX: portrait ? 3.6 : 5.6, TZ: portrait ? 3.4 : 2.8,      // 小圆桌
    CX: portrait ? -4.4 : -6.4, CZ: portrait ? 2.8 : 1.4,    // 扶手椅
    portrait,
  };
  L.WY = FLOOR + (portrait ? 6.6 : 5.6);
  L.mantelY = FLOOR + L.FH;
  return L;
}

export function buildRoom(u, small, portrait) {
  const L = roomLayout(portrait), g = new THREE.Group(), pb = new PB();
  const { WALL_Z, SIDE_X, CEIL, FX, FW, FH, FD, WX, WW, WH, WY } = L;
  const H = CEIL - FLOOR;

  // ---------- 地板（打蜡的木地板，有光泽） ----------
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(SIDE_X * 2, 30), std('#ffffff', { map: TEX.wood([SIDE_X / 3, 30 / 3]), roughness: 0.72, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, FLOOR, WALL_Z + 15);
  g.add(floor);

  // ---------- 后墙：墙纸 + 窗洞 ----------
  const wallMat = std('#ffffff', { map: TEX.wallpaper([SIDE_X / 1.6, H / 3.2]), roughness: 0.9 });
  const shape = new THREE.Shape();
  shape.moveTo(-SIDE_X, 0); shape.lineTo(SIDE_X, 0); shape.lineTo(SIDE_X, H); shape.lineTo(-SIDE_X, H); shape.lineTo(-SIDE_X, 0);
  const hole = new THREE.Path(), wb = WY - WH / 2 - FLOOR, wt = WY + WH / 2 - FLOOR;
  hole.moveTo(WX - WW / 2, wb); hole.lineTo(WX - WW / 2, wt); hole.lineTo(WX + WW / 2, wt); hole.lineTo(WX + WW / 2, wb); hole.lineTo(WX - WW / 2, wb);
  shape.holes.push(hole);
  const wallGeo = new THREE.ShapeGeometry(shape);
  { // ShapeGeometry 的 uv 就是坐标，换算成 0~1 让贴图按 repeat 铺
    const uv = wallGeo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) + SIDE_X) / (SIDE_X * 2), uv.getY(i) / H);
  }
  const wall = new THREE.Mesh(wallGeo, wallMat);
  wall.position.set(0, FLOOR, WALL_Z);
  g.add(wall);
  // 两侧墙
  for (const s of [-1, 1]) {
    const side = new THREE.Mesh(new THREE.PlaneGeometry(30, H), std('#ffffff', { map: TEX.wallpaper([30 / 1.6, H / 3.2]), roughness: 0.9 }));
    side.rotation.y = -s * Math.PI / 2;
    side.position.set(s * SIDE_X, FLOOR + H / 2, WALL_Z + 15);
    g.add(side);
  }
  // 天花板和木梁
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(SIDE_X * 2, 30), std('#2a1a12', { roughness: 0.9 }));
  ceil.rotation.x = Math.PI / 2;
  ceil.position.set(0, CEIL, WALL_Z + 15);
  g.add(ceil);
  const beamMat = std('#ffffff', { map: TEX.wood([1, 6]), roughness: 0.7, color: C('#7a5a44') });
  for (let x = -SIDE_X + 2.5; x < SIDE_X; x += 4.6) g.add(box(0.55, 0.6, 30, beamMat, x, CEIL - 0.3, WALL_Z + 15));
  g.add(box(SIDE_X * 2, 0.5, 0.6, beamMat, 0, CEIL - 0.25, WALL_Z + 0.3));

  // ---------- 护墙板、腰线、踢脚线 ----------
  const trim = std('#ffffff', { map: TEX.wood([4, 1]), color: C('#8a5a3c'), roughness: 0.55 });
  const panel = std('#ffffff', { map: TEX.wood([1, 1]), color: C('#6a4430'), roughness: 0.6 });
  const WAIN = 2.7;
  for (const z of [WALL_Z]) {
    g.add(box(SIDE_X * 2, WAIN, 0.06, panel, 0, FLOOR + WAIN / 2, z + 0.03));
    g.add(box(SIDE_X * 2, 0.16, 0.16, trim, 0, FLOOR + WAIN, z + 0.08));
    g.add(box(SIDE_X * 2, 0.32, 0.1, trim, 0, FLOOR + 0.16, z + 0.08));
    // 一格格的面板线条
    for (let x = -SIDE_X + 1.2; x < SIDE_X - 1; x += 2.4) {
      if (Math.abs(x - FX) < FW / 2 + 0.6) continue;
      for (const [w, h, dx, dy] of [[1.9, 0.08, 0, 0.55], [1.9, 0.08, 0, WAIN - 0.45], [0.08, WAIN - 1, -0.95, WAIN / 2 + 0.05], [0.08, WAIN - 1, 0.95, WAIN / 2 + 0.05]])
        g.add(box(w, h, 0.05, trim, x + 1.2 + dx, FLOOR + dy, z + 0.08));
    }
  }

  // ---------- 窗户 ----------
  const wood = std('#ffffff', { map: TEX.wood([1, 1]), color: C('#e8d2b8'), roughness: 0.5 });
  const D = 0.5;   // 墙厚
  g.add(box(WW + 0.4, 0.2, D, wood, WX, WY - WH / 2 - 0.1, WALL_Z - D / 2));
  g.add(box(WW + 0.4, 0.2, D, wood, WX, WY + WH / 2 + 0.1, WALL_Z - D / 2));
  for (const s of [-1, 1]) g.add(box(0.2, WH, D, wood, WX + s * (WW / 2 + 0.1), WY, WALL_Z - D / 2));
  g.add(box(0.1, WH, 0.12, wood, WX, WY, WALL_Z - D + 0.08));                       // 窗棂
  g.add(box(WW, 0.1, 0.12, wood, WX, WY + WH * 0.12, WALL_Z - D + 0.08));
  g.add(box(WW + 1.0, 0.18, 0.7, wood, WX, WY - WH / 2 - 0.19, WALL_Z + 0.2));      // 窗台
  for (const s of [-1, 1]) g.add(box(0.14, WH + 0.6, 0.12, wood, WX + s * (WW / 2 + 0.35), WY, WALL_Z + 0.06));
  g.add(box(WW + 0.84, 0.18, 0.14, wood, WX, WY + WH / 2 + 0.3, WALL_Z + 0.06));
  // 窗外夜景（在墙后面）
  const night = new THREE.Mesh(new THREE.PlaneGeometry(WW * 3.2, WH * 2.6), new THREE.ShaderMaterial({
    uniforms: { uTime: u.uTime, uProg: u.uProg, uWinter: u.uWinter, uMoon: u.uMoon },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */`
      uniform float uTime, uProg, uWinter, uMoon;
      varying vec2 vUv;
      float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float nn(float x){ float i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f); return mix(hh(vec2(i, 0.0)), hh(vec2(i + 1.0, 0.0)), f); }
      void main(){
        vec2 p = vUv;
        vec3 col = mix(vec3(0.03, 0.06, 0.14), vec3(0.004, 0.01, 0.035), smoothstep(0.3, 1.0, p.y));
        // 星星
        vec2 sg = floor(p * vec2(140.0, 110.0));
        float st = step(0.985, hh(sg)) * smoothstep(0.4, 0.6, p.y);
        col += vec3(0.8, 0.85, 1.0) * st * (0.4 + 0.6 * sin(uTime * 2.0 + hh(sg + 3.0) * 60.0));
        // 月亮（中秋、元宵是大圆月）
        vec2 m = (p - vec2(0.6, 0.56)) * vec2(1.23, 1.0);
        float mr = mix(0.035, 0.07, uMoon);
        col += vec3(1.0, 0.94, 0.78) * (smoothstep(mr, mr - 0.004, length(m)) * 0.9 + exp(-length(m) * mix(16.0, 9.0, uMoon)) * 0.25);
        // 远山和近处的坡，冬天盖着雪
        float h1 = 0.36 + 0.05 * sin(p.x * 9.0 + 1.0) + 0.03 * nn(p.x * 20.0);
        float h2 = 0.26 + 0.04 * sin(p.x * 5.0 + 3.0) + 0.02 * nn(p.x * 31.0);
        vec3 far = mix(vec3(0.03, 0.05, 0.06), vec3(0.1, 0.12, 0.18), uWinter);
        vec3 near = mix(vec3(0.02, 0.04, 0.03), vec3(0.17, 0.2, 0.28), uWinter);
        col = mix(col, far, smoothstep(h1 + 0.003, h1 - 0.003, p.y));
        col = mix(col, near * (0.7 + 0.3 * p.y / h2), smoothstep(h2 + 0.003, h2 - 0.003, p.y));
        // 远处松树剪影和人家的灯
        float tx = fract(p.x * 26.0), ti = floor(p.x * 26.0), th = 0.03 + 0.05 * hh(vec2(ti, 7.0));
        float tree = step(abs(tx - 0.5) * 2.0 * th, (h2 + th) - p.y) * step(h2 - 0.01, p.y) * step(0.45, hh(vec2(ti, 9.0)));
        col = mix(col, vec3(0.01, 0.02, 0.03), tree * 0.9);
        vec2 lg = floor(p * vec2(60.0, 80.0));
        float lamp = step(0.992, hh(lg + 11.0)) * smoothstep(h1 + 0.01, h1 - 0.04, p.y) * step(h2 + 0.01, p.y);
        col += vec3(1.0, 0.7, 0.3) * lamp * 0.9;
        gl_FragColor = vec4(col * (1.0 - uProg * 0.4), 1.0);
      }`,
  }));
  night.position.set(WX, WY + WH * 0.2, WALL_Z - 4);
  g.add(night);
  // 玻璃：一层很淡的反光和角落的霜
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(WW, WH), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 vUv;
      float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        float e = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        float frost = smoothstep(0.16, 0.0, e + hh(floor(vUv * 90.0)) * 0.05);
        float streak = smoothstep(0.08, 0.0, abs(vUv.x - vUv.y * 0.6 - 0.25)) * 0.5;
        gl_FragColor = vec4(vec3(0.06, 0.08, 0.1) * frost + vec3(0.02, 0.022, 0.026) * streak, 1.0);
      }`,
  }));
  glass.position.set(WX, WY, WALL_Z - D + 0.03);
  g.add(glass);
  // 窗外飘的东西（雪 / 花瓣 / 萤火…，颜色跟主题）
  for (let i = 0; i < (small ? 160 : 300); i++) pb.add(WX + (rand() - 0.5) * WW * 1.4, rand() * WH * 1.5, WALL_Z - 1.2 - rand() * 2, C('#ffffff').multiplyScalar(0.55 + rand() * 0.45), 0.05 + rand() * 0.06, 4);
  const snowBox = new THREE.Vector4(WX - WW * 0.75, WX + WW * 0.75, WY + WH * 0.8, WH * 1.5);

  // 窗帘：深红丝绒，有褶皱
  const curtainMat = std('#5a0c14', { roughness: 0.75, side: THREE.DoubleSide, sheen: 1 });
  for (const s of [-1, 1]) {
    const cw = WW * 0.42, ch = WH + 1.6, geo = new THREE.PlaneGeometry(cw, ch, 48, 12), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), t = (y + ch / 2) / ch;   // t: 0 底 → 1 顶
      const gather = 1 - 0.45 * Math.exp(-Math.pow((t - 0.32) / 0.12, 2));      // 腰部用绑带收拢
      p.setX(i, x * gather + s * (1 - gather) * cw * 0.3);
      p.setZ(i, Math.sin((x / cw) * Math.PI * 9 + s) * 0.09 * (0.6 + 0.4 * gather));
    }
    geo.computeVertexNormals();
    const c = new THREE.Mesh(geo, curtainMat);
    c.position.set(WX + s * (WW / 2 + 0.55), WY + 0.2, WALL_Z + 0.32);
    g.add(c);
    const tie = cyl(0.08, 0.08, cw * 0.62, std('#c9a24a', { metalness: 0.6, roughness: 0.35 }), 8);
    tie.rotation.z = Math.PI / 2;
    tie.position.set(WX + s * (WW / 2 + 0.55 + cw * 0.1), WY + 0.2 - ch / 2 + ch * 0.32, WALL_Z + 0.42);
    g.add(tie);
  }
  const rod = cyl(0.05, 0.05, WW + 2.6, std('#c9a24a', { metalness: 0.7, roughness: 0.3 }), 10);
  rod.rotation.z = Math.PI / 2;
  rod.position.set(WX, WY + WH / 2 + 0.95, WALL_Z + 0.32);
  g.add(rod);
  for (const s of [-1, 1]) { const k = sphere(0.1, std('#c9a24a', { metalness: 0.7, roughness: 0.3 }), 10); k.position.set(WX + s * (WW / 2 + 1.3), WY + WH / 2 + 0.95, WALL_Z + 0.32); g.add(k); }

  // ---------- 壁炉 ----------
  const stone = std('#ffffff', { map: TEX.stone([2, 2]), color: C('#c8bca8'), roughness: 0.85 });
  const brick = std('#ffffff', { map: TEX.brick([1.5, 1.5]), roughness: 0.9 });
  const fz = WALL_Z + FD / 2, ow = FW * 0.56, oh = FH * 0.58;
  g.add(box((FW - ow) / 2, FH, FD, stone, FX - (FW + ow) / 4, FLOOR + FH / 2, fz));
  g.add(box((FW - ow) / 2, FH, FD, stone, FX + (FW + ow) / 4, FLOOR + FH / 2, fz));
  g.add(box(ow, FH - oh, FD, stone, FX, FLOOR + oh + (FH - oh) / 2, fz));
  g.add(box(ow, oh, 0.1, std('#120806', { roughness: 1 }), FX, FLOOR + oh / 2, WALL_Z + 0.06));            // 炉膛后壁（熏黑）
  for (const s of [-1, 1]) { const side = box(0.08, oh, FD, brick, FX + s * ow / 2, FLOOR + oh / 2, fz); side.material = brick; g.add(side); }
  g.add(box(FW + 0.9, 0.12, FD + 1.1, stone, FX, FLOOR + 0.06, fz + 0.5));                                   // 炉前石台
  const mantel = roundBox(FW + 0.8, 0.28, FD + 0.45, 0.05, std('#ffffff', { map: TEX.wood([1, 1]), color: C('#8a5638'), roughness: 0.45 }));
  mantel.position.set(FX, FLOOR + FH + 0.14, fz + 0.12);
  g.add(mantel);
  g.add(box(FW + 0.4, 0.14, FD + 0.2, std('#ffffff', { map: TEX.wood([1, 1]), color: C('#6a3e28'), roughness: 0.5 }), FX, FLOOR + FH - 0.07, fz + 0.06));
  // 木柴
  const logMat = std('#3a2418', { roughness: 0.95 });
  for (const [dx, dy, rz, ry] of [[-0.35, 0.18, 0, 0.25], [0.35, 0.18, 0, -0.2], [0, 0.42, 0, 0.05]]) {
    const lg = cyl(0.16, 0.18, ow * 0.7, logMat, 10);
    lg.rotation.set(0, ry, Math.PI / 2 + rz);
    lg.position.set(FX + dx * 0.4, FLOOR + dy, fz);
    g.add(lg);
    const end = new THREE.Mesh(new THREE.CircleGeometry(0.15, 12), glow('#ff5a1a', 0.5));
    end.position.set(FX + dx * 0.4 + ow * 0.35 * Math.cos(ry), FLOOR + dy, fz - ow * 0.35 * Math.sin(ry) + 0.01);
    end.rotation.y = Math.PI / 2 + ry;
    g.add(end);
  }
  // 火（粒子），柴架
  const pbFire = new PB();
  fire(pbFire, FX, FLOOR + 0.35, fz + 0.05, ow * 0.6, small ? 900 : 1600);
  const grate = std('#1a1a1a', { metalness: 0.6, roughness: 0.5 });
  for (let i = -3; i <= 3; i++) g.add(box(0.05, 0.4, 0.05, grate, FX + i * ow * 0.11, FLOOR + 0.2, fz + 0.45));
  g.add(box(ow * 0.72, 0.05, 0.05, grate, FX, FLOOR + 0.38, fz + 0.45));
  // 墙上的挂画（雪景油画）
  const painting = picture(FW * 0.62, FW * 0.42, 'painting', (c, w, h) => {
    const sky = c.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#1c2a4a'); sky.addColorStop(0.6, '#4a5a7a'); sky.addColorStop(1, '#a8b4c8');
    c.fillStyle = sky; c.fillRect(0, 0, w, h);
    c.fillStyle = '#e8ecf4'; c.beginPath(); c.moveTo(0, h * 0.7); c.quadraticCurveTo(w * 0.4, h * 0.55, w, h * 0.72); c.lineTo(w, h); c.lineTo(0, h); c.fill();
    c.fillStyle = '#1e3a2e';
    for (let i = 0; i < 7; i++) { const x = w * (0.1 + i * 0.13), b = h * 0.72, s = h * (0.18 + (i % 3) * 0.05); c.beginPath(); c.moveTo(x, b - s); c.lineTo(x + s * 0.3, b); c.lineTo(x - s * 0.3, b); c.fill(); }
    c.fillStyle = '#4a3020'; c.fillRect(w * 0.62, h * 0.52, w * 0.16, h * 0.14);
    c.fillStyle = '#7a2a1a'; c.beginPath(); c.moveTo(w * 0.6, h * 0.53); c.lineTo(w * 0.7, h * 0.44); c.lineTo(w * 0.8, h * 0.53); c.fill();
    c.fillStyle = '#ffc860'; c.fillRect(w * 0.66, h * 0.56, w * 0.035, h * 0.04);
  }, { roughness: 0.6 });
  painting.position.set(FX, FLOOR + FH + 2.1, WALL_Z + 0.12);
  g.add(painting);
  const gold = std('#c9a24a', { metalness: 0.75, roughness: 0.32 });
  const pw = FW * 0.62, ph = FW * 0.42;
  for (const [w, h, x, y] of [[pw + 0.3, 0.15, 0, ph / 2 + 0.075], [pw + 0.3, 0.15, 0, -ph / 2 - 0.075], [0.15, ph, pw / 2 + 0.075, 0], [0.15, ph, -pw / 2 - 0.075, 0]])
    g.add(box(w, h, 0.12, gold, FX + x, FLOOR + FH + 2.1 + y, WALL_Z + 0.12));

  // ---------- 扶手椅 + 毯子 ----------
  const chair = new THREE.Group(), fabric = std('#2f4a3a', { roughness: 0.85 }), leg = std('#3a2418', { roughness: 0.6 });
  const seat = roundBox(1.9, 0.5, 1.7, 0.15, fabric); seat.position.set(0, 0.75, 0); chair.add(seat);
  const back = roundBox(1.9, 1.7, 0.4, 0.15, fabric); back.position.set(0, 1.55, -0.7); chair.add(back);
  for (const s of [-1, 1]) { const arm = roundBox(0.35, 0.65, 1.7, 0.12, fabric); arm.position.set(s * 0.95, 1.15, 0); chair.add(arm); }
  for (const [x, z] of [[-0.8, -0.7], [0.8, -0.7], [-0.8, 0.7], [0.8, 0.7]]) chair.add(box(0.12, 0.5, 0.12, leg, x, 0.25, z));
  const blanket = roundBox(1.0, 0.08, 1.4, 0.03, std('#b8423a', { roughness: 0.95 }));
  blanket.position.set(0.55, 1.42, 0.05); blanket.rotation.set(0, 0, -0.5); chair.add(blanket);
  const pillow = roundBox(0.7, 0.6, 0.22, 0.1, std('#e8d8b8', { roughness: 0.9 })); pillow.position.set(-0.35, 1.25, -0.4); pillow.rotation.set(-0.25, 0.2, 0.1); chair.add(pillow);
  chair.position.set(L.CX, FLOOR, L.CZ);
  chair.rotation.y = 0.75;
  chair.scale.setScalar(1.1);
  g.add(chair);

  // ---------- 小圆桌（节日的吃的放在上面） ----------
  const table = new THREE.Group(), tw = std('#ffffff', { map: TEX.wood([1, 1]), color: C('#7a4a30'), roughness: 0.4 });
  const top = cyl(0.85, 0.85, 0.08, tw, 32); top.position.y = 1.6; table.add(top);
  const stem = cyl(0.07, 0.09, 1.55, tw, 10); stem.position.y = 0.8; table.add(stem);
  for (let i = 0; i < 3; i++) { const f = box(0.08, 0.06, 0.7, tw); f.position.set(Math.sin(i * 2.09) * 0.3, 0.04, Math.cos(i * 2.09) * 0.3); f.rotation.y = i * 2.09; table.add(f); }
  const cloth = cyl(0.9, 0.98, 0.04, std('#e8e2d4', { roughness: 0.9 }), 32); cloth.position.y = 1.66; table.add(cloth);
  table.position.set(L.TX, FLOOR, L.TZ);
  g.add(table);
  L.tableTop = new THREE.Vector3(L.TX, FLOOR + 1.69, L.TZ);

  // 屋里漂着的暖色灰尘
  for (let i = 0; i < (small ? 160 : 320); i++) pb.add((rand() - 0.5) * 22, FLOOR + rand() * 9, WALL_Z + 1 + rand() * 12, C('#ffd9a0').multiplyScalar(0.35), 0.035, 1);

  // ---------- 灯光 ----------
  const fireLight = new THREE.PointLight(C('#ff8a3a'), 42, 40, 1.7);
  fireLight.position.set(FX, FLOOR + 1.0, fz + 1.2);
  const treeLight = new THREE.PointLight(C('#ffe2b8'), 22, 30, 1.6);
  treeLight.position.set(0, FLOOR + 3, 1.5);
  const fill = new THREE.HemisphereLight(C('#4a3a36'), C('#2a160c'), 0.35);
  const moon = new THREE.DirectionalLight(C('#8aa8ff'), 0.35);
  moon.position.set(WX, WY + 6, WALL_Z - 12); moon.target.position.set(WX - 3, FLOOR, 4);
  g.add(fireLight, treeLight, fill, moon, moon.target);

  const uniforms = envUniforms(u, { uSnowBox: { value: snowBox } });
  g.add(pb.build(uniforms), pbFire.build(envUniforms(u, { uFade: u.uFireFade })));
  g.userData = {
    L, rotK: 0.3, rotMax: 0.3, reflect: 0.3,
    lights: { fire: [fireLight, 42], tree: [treeLight, 22], fill: [fill, 0.35], moon: [moon, 0.35] },
  };
  return g;
}
