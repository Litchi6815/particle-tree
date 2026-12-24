// 只有两处出声：拆开一封信、寄出一封信。都是轻轻的，像隔着绒布弹的钢琴。
let ctx, out;
function on() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
  ctx = new A(); out = ctx.createGain(); out.gain.value = 0.5; const soft = ctx.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 2600; soft.Q.value = 0.3; out.connect(soft).connect(ctx.destination);
  // 屋子里的回响
  const n = ctx.sampleRate * 2.6, b = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { y += (Math.random() * 2 - 1 - y) * 0.35; d[i] = y * Math.pow(1 - i / n, 3.2); } }
  const room = ctx.createConvolver(), wet = ctx.createGain(); room.buffer = b; wet.gain.value = 0.42; out.connect(room).connect(wet).connect(soft); return ctx;
}
function note(f, at, vol, len = 2.4) {
  const t = ctx.currentTime + at; for (const [k, v, l] of [[1, 1, 1], [2, 0.16, 0.6], [3, 0.035, 0.35]]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f * k; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * v, t + 0.018); g.gain.exponentialRampToValueAtTime(0.0001, t + len * l); o.connect(g).connect(out); o.start(t); o.stop(t + len * l + 0.05); }
}
const play = (list) => { try { if (on()) for (const [f, at, v] of list) note(f, at, v); } catch { /* 没声音也不影响用 */ } };
export const prime = () => { try { on(); } catch { /* 同上 */ } };      // 手机要在点按的那一下里先打开声音
export const opened = () => play([[196.0, 0.05, 0.10], [293.66, 0.22, 0.085], [392.0, 0.42, 0.08], [493.88, 0.68, 0.06]]);
export const sent = () => play([[261.63, 0, 0.085], [392.0, 0.24, 0.07]]);
