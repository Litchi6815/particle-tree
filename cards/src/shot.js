// 自己的照片做封面：在手机上就裁好、压小，再交给邮局。重新画一遍之后，照片里带的拍摄地点、机型这些信息就都没有了
const W = 1000, H = 840, MOST = 1800;
export class Shot {
  // box 是预览框，照片比框长的那个方向可以拖
  constructor(box, moved) {
    this.box = box; this.src = null; this.x = this.y = 0.5; let last = null;
    box.addEventListener('pointerdown', (e) => { if (!this.on || !this.loose) return; last = e; box.setPointerCapture(e.pointerId); box.classList.add('held'); });
    box.addEventListener('pointermove', (e) => { if (!last) return; const r = box.getBoundingClientRect(), k = Math.max(r.width / this.src.width, r.height / this.src.height), over = [this.src.width * k - r.width, this.src.height * k - r.height], go = (v, d, o) => (o > 1 ? Math.min(1, Math.max(0, v - d / o)) : 0.5); this.x = go(this.x, e.clientX - last.clientX, over[0]); this.y = go(this.y, e.clientY - last.clientY, over[1]); last = e; this.place(); });
    const up = () => { if (last) moved(); last = null; box.classList.remove('held'); }; box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
  }
  get loose() { return !!this.src && Math.abs(this.src.width / this.src.height - W / H) > 0.02; }
  async open(file) {
    const url = URL.createObjectURL(file); try {
      const i = new Image(); i.src = url; await i.decode(); const k = Math.min(1, MOST / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(i.naturalWidth * k)); c.height = Math.max(1, Math.round(i.naturalHeight * k));
      const g = c.getContext('2d'); g.fillStyle = '#f9f5ec'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); this.src = c; this.x = 0.5; this.y = 0.4;
      const b = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.85)); if (!b) throw new Error('blob'); if (this.url) URL.revokeObjectURL(this.url); this.url = URL.createObjectURL(b);
    } finally { URL.revokeObjectURL(url); }
  }
  place() { this.box.style.backgroundPosition = `${this.x * 100}% ${this.y * 100}%`; }
  show() { this.on = true; this.box.style.backgroundImage = `url("${this.url}")`; this.box.classList.toggle('loose', this.loose); this.place(); }
  hide() { this.on = false; this.box.classList.remove('loose'); this.box.style.backgroundPosition = ''; }
  clear() { this.hide(); if (this.url) URL.revokeObjectURL(this.url); this.url = this.src = null; }
  // 裁成封面大小的 JPEG，返回 base64；太大就把质量降一点
  async jpeg() {
    const c = document.createElement('canvas'), s = this.src, k = Math.max(W / s.width, H / s.height), w = W / k, h = H / k; c.width = W; c.height = H; c.getContext('2d').drawImage(s, (s.width - w) * this.x, (s.height - h) * this.y, w, h, 0, 0, W, H);
    for (const q of [0.84, 0.72, 0.58, 0.42]) { const d = c.toDataURL('image/jpeg', q).split(',')[1]; if (d.length < 560e3) return d; } throw new Error('这张照片太大了，换一张试试');
  }
}
