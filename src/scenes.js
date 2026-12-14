// 场景：让树不再孤零零地漂在星空里。
// 星空（默认，什么都不加）/ 温暖小屋 / 雪夜小镇 / 雪林。
// 房间、房子、雪人、松树都是立体的，被炉火、树和路灯真正照亮；火光、灯泡、雪这些发光的东西还是粒子，和树一个画风。
import * as THREE from 'three';
import { C } from './scenekit.js';
import { buildRoom } from './room.js';
import { buildDecor } from './props.js';
import { buildTown, buildForest } from './outdoor.js';
import { buildBackdrop } from './backdrop.js';

export const SCENES = {
  space: { name: '星空', desc: '树漂在星河里' },
  room: { name: '小屋', desc: '壁炉、窗外的雪、节日摆设', indoor: true },
  anime: { name: '画中屋', desc: '动画画风的阳光客厅', indoor: true },
  town: { name: '小镇', desc: '雪夜里亮着灯的小镇' },
  forest: { name: '雪林', desc: '一片雪松林' },
};
export const SCENE_IDS = Object.keys(SCENES);

const BUILDERS = { room: buildRoom, anime: buildBackdrop, town: buildTown, forest: buildForest };
// 冬天（下雪的主题和元旦、春节、元宵）地上是雪、有雪人；其它季节地面换成季节的颜色
const WINTERY = new Set(['yuandan', 'chunjie', 'yuanxiao']);

// 白天黑夜：跟着看的人本地的钟点走（网址加 ?hour=14 可以指定钟点，方便预览）
// 返回 [白天程度 0~1, 黄昏/清晨程度 0~1]
const HOUR = parseFloat(new URLSearchParams(location.search).get('hour'));
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function dayPhase(h = isNaN(HOUR) ? new Date().getHours() + new Date().getMinutes() / 60 : HOUR) {
  const day = smooth(6.6, 8.2, h) * (1 - smooth(16.4, 18.0, h));
  const dusk = Math.max(Math.exp(-Math.pow((h - 17.2) / 0.75, 2)), 0.7 * Math.exp(-Math.pow((h - 7.2) / 0.6, 2)));
  return [day, dusk];
}

export class SceneSet {
  constructor(uniforms, small) {
    this.small = small;
    this.u = Object.assign({}, uniforms, {
      uFade: { value: 0 }, uFireFade: { value: 1 },
      uGround: { value: C('#cfe0ff') }, uWinter: { value: 1 }, uMoon: { value: 0 }, uFallCol: { value: C('#eaf4ff') },
      uDay: { value: dayPhase()[0] }, uDusk: { value: dayPhase()[1] },
    });
    this.target = { ground: C('#cfe0ff'), winter: 1, moon: 0, fall: C('#eaf4ff'), fire: 1, light: C('#ffe2b8') };
    this.group = new THREE.Group();
    this.cache = {};
    this.decor = {};
    this.id = 'space';
    this.themeId = 'winter';
    this.portrait = innerWidth / innerHeight < 0.8;
    this.t = 0;
    this.fog = new THREE.FogExp2(0x0b1224, 0);      // 户外场景的雾，main.js 把它设为场景的 fog
  }
  get info() { return SCENES[this.id] || SCENES.space; }
  get current() { return this.cache[this.id] || null; }
  set(id) {
    if (!SCENES[id]) id = 'space';
    this.id = id;
    for (const k in this.cache) this.cache[k].visible = false;
    if (id === 'space') return;
    if (!this.cache[id]) {
      const g = this.cache[id] = BUILDERS[id](this.u, this.small, this.portrait);
      g.userData.winterOnly = [];
      g.userData.tint = [];
      g.traverse((o) => { if (o === g) return; if (o.userData.winterOnly) g.userData.winterOnly.push(o); if (o.userData.tint) g.userData.tint.push(o); });
      this.group.add(g);
    }
    this.cache[id].visible = true;
    this.u.uFade.value = 0;
    this.applyDecor();
  }
  setTheme(t) {
    const winter = t.fall?.kind === 'snow' || WINTERY.has(t.id), tg = this.target;
    this.themeId = t.id;
    this.fireOverride = null;
    tg.winter = winter ? 1 : 0;
    tg.moon = ['zhongqiu', 'yuanxiao'].includes(t.id) ? 1 : 0;
    if (winter) tg.ground.set('#cfe0ff');
    else tg.ground.set('#6a7f8a').lerp(C(t.leaf[1]), 0.45);
    tg.fall.set(t.fall?.kind === 'rain' ? '#9fb8d0' : t.fall?.colors?.[0] || '#eaf4ff');
    tg.light.set('#ffe6c4').lerp(C(t.lights[0]), 0.35);
    this.applyDecor();
  }
  // 点壁炉：灭火 / 点火；点火车：停 / 开。返回操作后的状态（true = 着了 / 开了）
  toggleFire() { const on = (this.fireOverride ?? this.target.fire) > 0.5; this.fireOverride = on ? 0 : 1; return !on; }
  toggleTrain() { this.trainOn = this.trainOn === false; return this.trainOn; }
  // 小屋的节日摆设：每个主题一套，第一次用到时才生成
  applyDecor() {
    const room = this.cache.room;
    if (!room) return;
    for (const k in this.decor) this.decor[k].visible = false;
    if (this.id !== 'room') return;
    let d = this.decor[this.themeId];
    if (!d) { d = this.decor[this.themeId] = buildDecor(this.themeId, room.userData.L, this.u); room.add(d); }
    d.visible = true;
    this.target.fire = d.userData.fire;
  }
  // 屏幕从横变竖（或反过来）时，小屋按新的宽度重新摆放
  resize() {
    const p = innerWidth / innerHeight < 0.8;
    if (p === this.portrait) return;
    this.portrait = p;
    const room = this.cache.room;
    if (!room) return;
    room.traverse((o) => { o.geometry?.dispose(); if (o.material && !Array.isArray(o.material)) o.material.dispose(); });
    this.group.remove(room);
    delete this.cache.room;
    this.decor = {};
    if (this.id === 'room') { this.set('room'); this.u.uFade.value = 1; }
  }
  // viewRot：用户转动的角度。场景只跟着转一部分、转到一定角度就停（镜头这一侧没放东西），树本身照常整圈转
  update(dt, viewRot, tilt, camera) {
    const u = this.u, tg = this.target, k = Math.min(1, dt * 1.5);
    this.t += dt;
    if ((this.dayT = (this.dayT || 0) - dt) <= 0) {   // 每半分钟看一次钟，慢慢过渡
      this.dayT = 30; [this.target.day, this.target.dusk] = dayPhase();
    }
    u.uDay.value += (tg.day - u.uDay.value) * k * 0.3; u.uDusk.value += (tg.dusk - u.uDusk.value) * k * 0.3;
    u.uGround.value.lerp(tg.ground, k); u.uFallCol.value.lerp(tg.fall, k);
    u.uWinter.value += (tg.winter - u.uWinter.value) * k;
    u.uMoon.value += (tg.moon - u.uMoon.value) * k;
    u.uFireFade.value += ((this.fireOverride ?? tg.fire) - u.uFireFade.value) * k;
    const g = this.current;
    if (!g) { this.fog.density = 0; return; }
    u.uFade.value = Math.min(1, u.uFade.value + dt * 0.8);
    const { rotK = 0.6, rotMax = 0.7, lights, fog, winterOnly, tint, train, backdrop } = g.userData;
    if (backdrop && camera) backdrop(camera, viewRot, u.uProg.value);
    this.trainV = (this.trainV ?? 1) + ((this.trainOn === false ? 0 : 1) - (this.trainV ?? 1)) * Math.min(1, dt * 1.5);
    this.trainA = (this.trainA || 0) + dt * 0.32 * this.trainV;
    if (train) train.cars.children.forEach((car) => {
      const a = this.trainA + car.userData.offset;
      car.position.set(Math.cos(a) * train.R, -3.75, Math.sin(a) * train.R);
      car.rotation.y = -a;
    });
    this.fog.density = fog ? fog[1] : 0;
    if (fog) this.fog.color.copy(fog[0]);
    const winter = u.uWinter.value > 0.5;
    for (const o of winterOnly) o.visible = winter;
    for (const o of tint) o.material.color.copy(u.uGround.value).multiplyScalar(winter ? 0.5 : 0.35);
    const r = viewRot * rotK;
    g.rotation.set(tilt * 0.6, rotMax ? rotMax * Math.tanh(r / rotMax) : r, 0);
    if (lights) {
      // 散开看照片时房间暗下来；炉火忽明忽暗
      const dimK = (1 - u.uProg.value * 0.55) * u.uFade.value, t = this.t;
      const flick = 0.82 + 0.1 * Math.sin(t * 9.3) + 0.06 * Math.sin(t * 23.1 + 1.3) + 0.04 * Math.sin(t * 3.7);
      for (const key in lights) {
        const [l, base] = lights[key];
        let v = base * dimK;
        if (key === 'fire') v *= flick * (0.08 + 0.92 * u.uFireFade.value);
        if (key === 'tree') l.color.lerp(tg.light, k);
        l.intensity = v;
      }
      g.userData.daylight?.(u.uDay.value, u.uDusk.value, dimK);
    }
  }
}
