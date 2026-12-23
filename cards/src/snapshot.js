// 把一张贺卡画成图片：上面是封面，下面是写了字的内页
const W = 1080, PAD = 56, CW = W - PAD * 2, CH = Math.round(CW * 0.84), KAI = '"Card Song","Song Full","FangSong","STFangsong","Songti SC",serif', BRUSH = '"Card Brush","Zhi Mang Xing","Kaiti SC","KaiTi",cursive';
const image = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const NOHEAD = /[，。！？、；：”’）》…,.!?;:)]/;
function wrap(g, text, w) {
  const out = []; for (const para of text.split('\n')) { let l = ''; for (const t of para.match(/[\x21-\x7e]+|[\s\S]/gu) || []) { for (const c of g.measureText(t).width > w ? [...t] : [t]) { if (l && g.measureText(l + c).width > w && !NOHEAD.test(c)) { out.push(l); l = c.trim() ? c : ''; } else l += c; } } out.push(l); } return out;
}
export async function snapshot({ cover: _, src, ink, to, hello, text, from, day }) {
  const all = hello + text + from; await Promise.race([Promise.all([document.fonts.load(`40px ${KAI}`, all), document.fonts.load(`40px ${BRUSH}`, (to || '') + '圣诞快乐邮局')]).catch(() => {}), new Promise((r) => setTimeout(r, 5000))]);
  const im = await image(src), head = 190, Hh = head + CH * 2 + PAD, c = document.createElement('canvas'); c.width = W; c.height = Hh; const g = c.getContext('2d');
  g.fillStyle = ink; g.fillRect(0, 0, W, Hh); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffe3a6'; let t = to ? `${to} 圣诞快乐` : '圣诞快乐', s = 96; do { g.font = `${s}px ${BRUSH}`; s -= 4; } while (g.measureText(t).width > CW && s > 30); g.fillText(t, W / 2, head / 2 + 8);
  g.save(); g.shadowColor = 'rgba(20,6,40,.45)'; g.shadowBlur = 40; g.shadowOffsetY = 16; g.fillStyle = '#fbf4e6'; g.fillRect(PAD, head, CW, CH * 2); g.restore();
  const b = 26, bw = CW - b * 2, bh = CH - b * 2, k = Math.max(bw / im.width, bh / im.height); g.drawImage(im, (im.width - bw / k) / 2, (im.height - bh / k) / 2, bw / k, bh / k, PAD + b, head + b, bw, bh);
  const y0 = head + CH, x0 = PAD + 74, tw = CW - 148; const q = g.createLinearGradient(0, y0 - 14, 0, y0 + 40); q.addColorStop(0, 'rgba(90,50,20,0)'); q.addColorStop(0.3, 'rgba(90,50,20,.16)'); q.addColorStop(1, 'rgba(90,50,20,0)'); g.fillStyle = q; g.fillRect(PAD, y0 - 14, CW, 54);
  g.fillStyle = '#33241f'; g.textAlign = 'left'; g.font = `46px ${KAI}`; g.fillText(hello, x0, y0 + 84, tw);
  let f = 48, l; do { f -= 2; g.font = `${f}px ${KAI}`; l = wrap(g, text, tw); } while (l.length * f * 1.95 > CH - 290 && f > 26); l.forEach((s, i) => g.fillText(s, x0, y0 + 132 + Math.max(0, (CH - 290 - l.length * f * 1.95) / 2) + f * 1.95 * (i + 0.5)));
  g.textAlign = 'right'; g.font = `42px ${KAI}`; g.fillText(from, W - x0, y0 + CH - 74, tw - 190);
  g.translate(x0 + 66, y0 + CH - 98); g.rotate(-0.24); g.strokeStyle = g.fillStyle = 'rgba(163,31,34,.65)'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 66, 0, 7); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 57, 0, 7); g.stroke(); g.textAlign = 'center'; g.font = `32px ${KAI}`; g.fillText(day, 0, -12); g.font = `20px ${KAI}`; g.fillText('圣诞邮局', 0, 20);
  return new Promise((ok, no) => c.toBlob((x) => (x ? ok(x) : no(new Error('blob'))), 'image/jpeg', 0.92));
}
