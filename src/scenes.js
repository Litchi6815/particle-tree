// 场景：每个节日、每个季节都有自己的一处地方，树就立在那里。
// 场景跟着主题走：换到哪个节日，就换到那个节日最有代表性的场景。第一次用到时才搭，离开后释放掉。
import * as THREE from 'three';
import { C } from './scenekit.js';
import * as P from './places.js';
import { dongzhi } from './dongzhi.js';
import { winter } from './winter.js';
import { yuandan } from './yuandan.js';
import { chunjie } from './chunjie.js';
import { yuanxiao } from './yuanxiao.js';
import { duanwu } from './duanwu.js';
import { qixi } from './qixi.js';
import { zhongqiu } from './zhongqiu.js';
import { guoqing } from './guoqing.js';
import { chongyang } from './chongyang.js';
import { autumn } from './autumn.js';
import { summer } from './summer.js';
import { qingming } from './qingming.js';
import { spring } from './spring.js';
import { wiggle } from './interact.js';
import { setLook, look, pics, TONE, nearBand } from './anime.js';

// 主题 → [名字, 怎么搭]
const PLACES = {
  shengdan: ['雪坡黄昏', P.shengdan], yuandan: ['外滩日出', yuandan], chunjie: ['雪夜山城', chunjie], yuanxiao: ['姑苏灯夜', yuanxiao],
  qingming: ['雨后梯田', qingming], duanwu: ['青江龙影', duanwu], qixi: ['星海小站', qixi], zhongqiu: ['一桥满月', zhongqiu],
  guoqing: ['长城金秋', guoqing], chongyang: ['云海孤峰', chongyang], dongzhi: ['雪落四合院', dongzhi],
  spring: ['风车花坡', spring], summer: ['海边道口', summer], autumn: ['枫林光影', autumn], winter: ['极光冰湖', winter],
};
export const placeName = (id) => (PLACES[id] || PLACES.shengdan)[0];

export class SceneSet {
  constructor(uniforms, small) {
    this.small = small;
    this.u = Object.assign({}, uniforms, { uFade: { value: 0 }, uFireFade: { value: 1 }, uFallCol: { value: C('#eaf4ff') }, uDay: { value: 0 }, uDusk: { value: 0 } });
    this.target = { light: C('#ffe2b8') };
    this.group = new THREE.Group();
    this.id = null; this.current = null; this.photos = [];
    this.portrait = innerWidth / innerHeight < 0.8;
    this.t = 0;
    this.fog = new THREE.FogExp2(0x0b1224, 0);
  }
  setTheme(t) {
    this.target.light.set('#ffe6c4').lerp(C(t.lights[0]), 0.25);
    if (t.id === this.id) return;
    this.id = t.id; this.build();
  }
  build() {
    if (this.current) this.dispose(this.current);
    const [, make] = PLACES[this.id] || PLACES.shengdan;
    pics.start(); setLook(this.id); this.u.uDay.value = look().day; this.u.uDusk.value = look().dusk;
    this.current = make(this.u, this.small, this.portrait, this.id);
    this.group.add(this.current); pics.drop();
    this.fireOverride = null; this.trainOn = true;
    this.u.uFade.value = this.opened ? 0.35 : 1; this.opened = true; this.shadowT = 0;   // 第一次打开灯就是亮的；换景时从半亮渐入
    this.setPhotos(this.photos);
  }
  // 有素材没下载成：重新搭一遍，只会再下载缺的那几件
  retry() { this.build(); this.u.uFade.value = 1; }
  dispose(g) {
    this.group.remove(g); const M = this.oldM ||= new Set(), G = this.oldG ||= new Set(); this.sweepAt = this.t + 6;
    g.traverse((o) => {
      for (const m of [].concat(o.material || [], o.customDepthMaterial || [])) M.add(m);
      if (o.userData.shared) { if (o.geometry) G.add(o.geometry); return; }
      if (o.isInstancedMesh) o.dispose(); else if (o.isMesh) o.dispatchEvent({ type: 'dispose' });   // 水面倒影、极光自己的画布听这个消息
      if (o.isLight) { o.shadow?.map?.dispose(); o.dispose?.(); }
      for (const m of [].concat(o.material || [])) for (const k of ['map', 'emissiveMap', 'bumpMap', 'normalMap']) m[k]?.dispose();   // 贴图只放掉显存里的那份，下次用到会自动再传
      if (o.geometry && !o.userData.sculpt) o.geometry.dispose();
    });
  }
  // 新场景画起来几秒以后，再清上一处用过的材质和公用模型：两处共用的着色程序就不用重新编译
  sweep() {
    let r = this.group; while (r.parent) r = r.parent; const m = new Set(), g = new Set();
    r.traverse((o) => { for (const x of [].concat(o.material || [], o.customDepthMaterial || [])) m.add(x); if (o.geometry) g.add(o.geometry); });
    for (const x of this.oldM) if (!m.has(x)) x.dispose(); for (const x of this.oldG) if (!g.has(x)) x.dispose(); this.oldM = this.oldG = null;
  }
  // 场景里的照片位置（拍立得、明信片、相册、墙上的小相框）：填上真的照片，不够的格子画小涂鸦。list = [{ map, tap }]
  setPhotos(list) {
    this.photos = list;
    (this.current?.userData.slots || []).forEach(({ o, pic, spare }, i) => {
      const p = list[i], m = pic.material, t = p?.map?.image ? p.map : spare;      // 图还没到先留着小涂鸦，不然会黑一下；到了以后 main.js 会再叫一次
      if (m.map !== t) { m.map = m.emissiveMap = t; m.needsUpdate = true; }
      o.userData.tap = p ? p.tap : () => wiggle(o, 0.12);
    });
  }
  // 点壁炉：灭火 / 点火；点火车：停 / 开。返回操作后的状态（true = 着了 / 开了）
  toggleFire() { const on = (this.fireOverride ?? this.current?.userData.fire ?? 1) > 0.5; this.fireOverride = on ? 0 : 1; return !on; }
  toggleTrain() { this.trainOn = this.trainOn === false; return this.trainOn; }
  // 屏幕从横变竖（或反过来）时，场景按新的宽度重新摆放
  resize() {
    const p = innerWidth / innerHeight < 0.8;
    if (p === this.portrait) return;
    this.portrait = p;
    if (this.current) { this.build(); this.u.uFade.value = 1; }
  }
  update(dt, viewRot, tilt, camera) {
    const u = this.u, tg = this.target, k = Math.min(1, dt * 1.5), g = this.current;
    this.t += dt;
    if (this.oldM && this.t > this.sweepAt) this.sweep();
    if (!g) return;
    const { lights = {}, fog, train, fire = 0 } = g.userData;
    u.uFireFade.value += ((this.fireOverride ?? fire) - u.uFireFade.value) * k;
    u.uFade.value = Math.min(1, u.uFade.value + dt * 0.8);
    this.trainV = (this.trainV ?? 1) + ((this.trainOn === false ? 0 : 1) - (this.trainV ?? 1)) * k;
    this.trainA = (this.trainA || 0) + dt * 0.32 * this.trainV;
    if (train) train.cars.children.forEach((car) => {
      const a = this.trainA + car.userData.offset;
      car.position.set(Math.cos(a) * train.R, -3.75, Math.sin(a) * train.R);
      car.rotation.y = -a;
    });
    if (fog) { this.fog.density = fog[1]; this.fog.color.copy(fog[0]); }
    const rx = tilt * 0.6, moved = Math.abs(g.rotation.y - viewRot) + Math.abs(g.rotation.x - rx) > 1e-4;
    { const far = camera ? camera.position.length() : 0; nearBand((Math.abs(g.rotation.y - viewRot) * 9 + Math.abs(g.rotation.x - rx) * 6 + Math.abs(far - (this.far0 ?? far))) / Math.max(dt, 0.004), Math.min(dt, 0.1)); this.far0 = far; }
    g.rotation.set(rx, viewRot, 0); TONE.tTurn.value.set(Math.cos(viewRot), Math.sin(viewRot));
    // 散开看照片时场景暗下来；炉火忽明忽暗
    const dimK = (1 - u.uProg.value * 0.55) * u.uFade.value, t = this.t;
    const flick = 0.84 + 0.08 * Math.sin(t * 7.3) + 0.05 * Math.sin(t * 13.1 + 1.3) + 0.04 * Math.sin(t * 3.7);
    // 影子不用每帧重画：转动时每帧画，平时隔几帧画一次，手机省电
    const redraw = moved || u.uFade.value < 1 || (this.shadowT = (this.shadowT || 0) + 1) % 5 === 0;
    for (const key in lights) {
      const [l, base] = lights[key];
      l.intensity = base * dimK * (key === 'fire' ? flick * u.uFireFade.value : 1);
      if (key === 'tree') l.color.lerp(tg.light, k);
    }
    g.userData.daylight?.(u.uDay.value, u.uDusk.value, dimK);
    g.userData.tick?.(dt, t);
    if (!this.lit || this.litG !== g) { this.lit = []; this.litG = g; g.traverse((o) => { if (o.isLight && o.castShadow) { o.shadow.autoUpdate = false; this.lit.push(o); } }); }
    for (const l of this.lit) l.shadow.needsUpdate = redraw;
  }
}
