// 明信片：把一张照片（或此刻的树）排成一张可以保存、转发的图片。
// 照片不裁人：太长或太宽才裁到 4:5 ~ 3:2 之间；下面是手写的话、日期、一枚小邮票和邮戳。
import { loadLetterFont, LETTER_FONT } from './ceremony.js';

const W = 1200, M = 56;
const INK = '#30271f', INK2 = '#7d6e5e', WAX = 'rgba(158,44,42,.82)';
const HAND = `"Tree Hand",${LETTER_FONT}`;

// 按宽度折行，最多 n 行，放不下就省略
function wrap(g, text, width, n) {
  const lines = [''];
  for (const c of text) {
    if (g.measureText(lines[lines.length - 1] + c).width > width) {
      if (lines.length === n) { lines[n - 1] = lines[n - 1].slice(0, -1) + '…'; break; }
      lines.push('');
    }
    lines[lines.length - 1] += c;
  }
  return lines;
}
function cover(g, src, sw, sh, x, y, w, h) {
  const k = Math.max(w / sw, h / sh);
  g.drawImage(src, (sw - w / k) / 2, (sh - h / k) / 2, w / k, h / k, x, y, w, h);
}
function grain(g, w, h) {
  const n = document.createElement('canvas'); n.width = n.height = 220;
  const c = n.getContext('2d'), d = c.createImageData(220, 220);
  for (let i = 0; i < d.data.length; i += 4) { d.data[i] = 100; d.data[i + 1] = 75; d.data[i + 2] = 45; d.data[i + 3] = Math.random() * 15; }
  c.putImageData(d, 0, 0);
  g.fillStyle = g.createPattern(n, 'repeat'); g.fillRect(0, 0, w, h);
}
// 邮票：四边打孔，里面是照片的一小块
function stamp(g, src, sw, sh, x, y, w, h, label) {
  const s = document.createElement('canvas'); s.width = w; s.height = h;
  const c = s.getContext('2d');
  c.fillStyle = '#fffdf6'; c.fillRect(0, 0, w, h);
  cover(c, src, sw, sh, 12, 12, w - 24, h - 48);
  c.fillStyle = INK2; c.font = `21px ${LETTER_FONT}`; c.textAlign = 'center'; c.fillText(label, w / 2, h - 13, w - 24);
  c.globalCompositeOperation = 'destination-out';
  const hole = (px, py) => { c.beginPath(); c.arc(px, py, 5, 0, 7); c.fill(); };
  for (let i = 0; i <= Math.round(w / 15); i++) { const p = i * w / Math.round(w / 15); hole(p, 0); hole(p, h); }
  for (let i = 0; i <= Math.round(h / 15); i++) { const p = i * h / Math.round(h / 15); hole(0, p); hole(w, p); }
  g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(0.045);
  g.shadowColor = 'rgba(60,40,20,.35)'; g.shadowBlur = 9; g.shadowOffsetY = 3;
  g.drawImage(s, -w / 2, -h / 2); g.restore();
}
function postmark(g, x, y, r, date, name) {
  g.save(); g.translate(x, y); g.rotate(-0.24); g.globalCompositeOperation = 'multiply';
  g.strokeStyle = g.fillStyle = WAX; g.lineWidth = 3.4;
  g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
  g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, r - 9, 0, 7); g.stroke();
  g.textAlign = 'center'; g.font = `27px ${LETTER_FONT}`; g.fillText(name, 0, -11, r * 1.5);
  g.font = '500 25px "Tree Latin",serif'; g.fillText(date, 0, 23);
  g.lineWidth = 3;
  for (let k = -1; k <= 1; k++) {
    g.beginPath();
    for (let i = 0; i <= 60; i++) { const px = -r - 12 - i * 2.6, py = k * 21 + Math.sin(i / 60 * Math.PI * 5) * 6; i ? g.lineTo(px, py) : g.moveTo(px, py); }
    g.stroke();
  }
  g.restore();
}

// src：图片或画布；text：手写的话；date：Date；name：邮戳上的字（节日或季节）；title：没有话时用的大字
export async function makeCard({ src, sw, sh, text = '', date = new Date(), name = '', title = '' }) {
  const line = text || title, hand = !text;
  await Promise.all([loadLetterFont(line + name + '年月日星期'), document.fonts?.load(`80px "Tree Hand"`, title || '树'), document.fonts?.load('500 25px "Tree Latin"', '0')].map((p) => Promise.resolve(p).catch(() => {})));
  const pw = W - M * 2, ph = Math.round(pw / Math.min(1.5, Math.max(0.8, sw / sh)));
  const cv = document.createElement('canvas'), g = cv.getContext('2d');
  const font = hand ? `100px ${HAND}` : `50px ${LETTER_FONT}`, lh = hand ? 116 : 74;
  g.font = font;
  const tw = pw - 330, lines = wrap(g, line, tw, 3);
  const foot = Math.max(270, 96 + lines.length * lh + 60);
  cv.width = W; cv.height = M + ph + foot;
  g.fillStyle = '#f7f1e4'; g.fillRect(0, 0, W, cv.height);
  grain(g, W, cv.height);
  cover(g, src, sw, sh, M, M, pw, ph);
  g.strokeStyle = 'rgba(48,39,31,.14)'; g.lineWidth = 2; g.strokeRect(M, M, pw, ph);
  const top = M + ph;
  g.fillStyle = INK; g.font = font; g.textBaseline = 'alphabetic';
  lines.forEach((l, i) => g.fillText(l, M + 4, top + 62 + (hand ? 62 : 34) + i * lh));
  g.fillStyle = INK2; g.font = `30px ${LETTER_FONT}`;
  g.fillText(`${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`, M + 6, top + 62 + (hand ? 62 : 34) + (lines.length - 1) * lh + 62);
  const sx = W - M - 150;
  stamp(g, src, sw, sh, sx, top + 40, 146, 182, String(date.getFullYear()));
  postmark(g, sx - 58, top + 150, 68, `${date.getMonth() + 1}.${date.getDate()}`, name);
  return cv;
}
