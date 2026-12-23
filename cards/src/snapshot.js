// 把一张贺卡画成图片：上面是封面，下面是信纸，字多信纸就长
const W = 1080, PAD = 54, CW = W - PAD * 2, CH = Math.round(CW * 0.84), HAND = '"Card Latin","Card Punct","Card Hand","Hand Full","Hand Rare","Kaiti SC","KaiTi",cursive', BRUSH = '"Card Brush","Kaiti SC","KaiTi",cursive';
const image = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const NOHEAD = /[，。！？、；：”’）》…,.!?;:)]/;
function wrap(g, text, w) {
  const out = []; for (const para of text.split('\n')) { let l = ''; for (const t of para.match(/[\x21-\x7e]+|[\s\S]/gu) || []) { for (const c of g.measureText(t).width > w ? [...t] : [t]) { if (l && g.measureText(l + c).width > w && !NOHEAD.test(c)) { out.push(l); l = c.trim() ? c : ''; } else l += c; } } out.push(l); } return out;
}
export async function snapshot({ src, pic, ink, to, hello, text, from, day }) {
  const all = hello + text + from + (to || '') + day + '圣诞邮局'; await Promise.race([Promise.all([document.fonts.load(`40px ${HAND}`, all), document.fonts.load(`40px ${BRUSH}`, '圣诞快乐'), document.fonts.load('40px "Card Script"', 'Merry')]).catch(() => {}), new Promise((r) => setTimeout(r, 6000))]);
  const [im, ph, sheet, foil, flake] = await Promise.all([src, pic, 'img/paper.webp', 'img/foil-corner.webp', 'img/emboss-flake.webp'].map(image)), c = document.createElement('canvas'), g = c.getContext('2d');
  const n = [...text].length, f = n > 200 ? 44 : n > 90 ? 48 : 54, lh = f * 1.62, tw = CW - 176; g.font = `${f}px ${HAND}`; const l = wrap(g, text, tw), head = 300, body = Math.max(l.length * lh, 260), PH = Math.round(body + 380), y0 = head + CH; c.width = W; c.height = y0 + PH + PAD;
  const cover = (i, x, y, w, h) => { const k = Math.max(w / i.width, h / i.height); g.drawImage(i, (i.width - w / k) / 2, (i.height - h / k) / 2, w / k, h / k, x, y, w, h); };
  g.fillStyle = ink; g.fillRect(0, 0, W, c.height); g.save(); g.globalAlpha = 0.5; cover(ph, 0, 0, W, head + 120); g.restore(); let q = g.createLinearGradient(0, 0, 0, head + 120); q.addColorStop(0, ink + '66'); q.addColorStop(1, ink); g.fillStyle = q; g.fillRect(0, 0, W, head + 122);
  const gold = (y, h) => { const k = g.createLinearGradient(W * 0.2, y, W * 0.8, y + h); [['#d9ab5c', 0], ['#fff0c4', .25], ['#d8a957', .5], ['#fff4d2', .72], ['#d2a251', 1]].forEach(([a, b]) => k.addColorStop(b, a)); return k; };
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 10; g.shadowOffsetY = 3; g.fillStyle = gold(40, 200);
  if (to) { let s = 62; do { g.font = `${s}px ${HAND}`; s -= 3; } while (g.measureText(to).width > CW && s > 26); g.fillText(to, W / 2, 62); } g.font = `118px ${BRUSH}`; g.fillText('圣诞快乐', W / 2, to ? 150 : 118); g.font = '64px "Card Script"'; g.fillText('Merry Christmas', W / 2, to ? 240 : 218);
  // 纸
  g.save(); g.shadowColor = 'rgba(10,2,20,.5)'; g.shadowBlur = 44; g.shadowOffsetY = 18; g.fillStyle = '#f9f5ec'; g.fillRect(PAD, head, CW, CH + PH); g.restore(); g.shadowColor = 'transparent'; g.save(); g.beginPath(); g.rect(PAD, head, CW, CH + PH); g.clip(); for (let y = head; y < head + CH + PH; y += 720) for (let x = PAD; x < W; x += 720) g.drawImage(sheet, x, y); g.restore();
  const b = 30; cover(im, PAD + b, head + b, CW - b * 2, CH - b * 2); g.strokeStyle = '#c99f58'; g.lineWidth = 3; g.strokeRect(PAD + b, head + b, CW - b * 2, CH - b * 2);
  q = g.createLinearGradient(0, y0 - 12, 0, y0 + 40); q.addColorStop(0, 'rgba(90,50,20,0)'); q.addColorStop(0.24, 'rgba(90,50,20,.22)'); q.addColorStop(1, 'rgba(90,50,20,0)'); g.fillStyle = q; g.fillRect(PAD, y0 - 12, CW, 52);
  g.drawImage(flake, W / 2 - 230, y0 + PH / 2 - 230, 460, 460); g.save(); g.translate(W - PAD - 16, y0 + 18); g.rotate(Math.PI / 2); g.drawImage(foil, 0, 0, 270, 270); g.restore(); g.save(); g.translate(PAD + 16, y0 + PH - 16); g.rotate(-Math.PI / 2); g.drawImage(foil, 0, 0, 300, 300); g.restore();
  const x0 = PAD + 88; g.fillStyle = '#33241f'; g.textAlign = 'left'; g.font = `60px ${HAND}`; g.fillText(hello, x0, y0 + 96, tw - 130); g.font = `${f}px ${HAND}`; l.forEach((s, i) => g.fillText(s, x0, y0 + 160 + (body - l.length * lh) / 2 + lh * (i + 0.5)));
  g.textAlign = 'right'; g.font = `54px ${HAND}`; const sw = Math.min(g.measureText(from).width, tw - 330); g.fillText(from, W - PAD - 88, y0 + PH - 112, tw - 330);
  g.translate(W - PAD - 88 - sw - 90, y0 + PH - 112); g.rotate(-0.24); g.strokeStyle = g.fillStyle = 'rgba(163,31,34,.62)'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 62, 0, 7); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 53, 0, 7); g.stroke(); g.textAlign = 'center'; g.font = `36px ${HAND}`; g.fillText(day, 0, -12); g.font = `23px ${HAND}`; g.fillText('圣诞邮局', 0, 20);
  return new Promise((ok, no) => c.toBlob((x) => (x ? ok(x) : no(new Error('blob'))), 'image/jpeg', 0.92));
}
