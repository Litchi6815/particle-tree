// 在单独的线程里把照片缩成手机上看的大小（长边 1600，一般 100 到 250 KB）。不碰原图，只写到 out 指定的新文件。
import { parentPort } from 'node:worker_threads';
import { promises as fs, readFileSync } from 'node:fs';
import { setPriority } from 'node:os';

const LONG = 1600, MAX_PIXELS = 24e6;                 // 再大的照片解开太占内存，直接用原图
try { setPriority(0, 12); } catch { /* 让出处理器给网站本身，调不了也没关系 */ }

const load = async (kind) => {
  const make = (await import(`./mozjpeg/${kind}.mjs`)).default;
  const mod = new WebAssembly.Module(readFileSync(new URL(`./mozjpeg/${kind}.wasm`, import.meta.url)));
  return make({ noInitialRun: true, instantiateWasm(imports, done) { const x = new WebAssembly.Instance(mod, imports); done(x); return x.exports; } });
};
globalThis.ImageData ??= class { constructor(data, width, height) { Object.assign(this, { data, width, height }); } };
const ready = Promise.all([load('dec'), load('enc')]);

// 只读文件头，看照片有多大
function size(b) {
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  for (let i = 2; i + 9 < b.length;) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    if (m === 0xff || m === 0x01 || (m >= 0xd0 && m <= 0xd8)) { i += m === 0xff ? 1 : 2; continue; }
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}
// 按面积平均来缩：每个新像素取它盖住的那些旧像素的平均，细节不会闪出锯齿
function shrink({ data: s, width: w, height: h }) {
  const k = LONG / Math.max(w, h);
  if (k >= 1) return { data: s, width: w, height: h };
  const a = Math.max(1, Math.round(w * k)), b = Math.max(1, Math.round(h * k)), fx = w / a, fy = h / b, mid = new Float32Array(a * h * 3), out = new Uint8ClampedArray(a * b * 4), row = new Float32Array(a * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < a; x++) {
    const x0 = x * fx, x1 = Math.min(w, x0 + fx); let r = 0, g = 0, u = 0;
    for (let i = Math.floor(x0); i < x1; i++) { const q = Math.min(i + 1, x1) - Math.max(i, x0), p = (y * w + i) * 4; r += s[p] * q; g += s[p + 1] * q; u += s[p + 2] * q; }
    const o = (y * a + x) * 3; mid[o] = r / fx; mid[o + 1] = g / fx; mid[o + 2] = u / fx;
  }
  for (let y = 0; y < b; y++) {
    const y0 = y * fy, y1 = Math.min(h, y0 + fy); row.fill(0);
    for (let j = Math.floor(y0); j < y1; j++) { const q = (Math.min(j + 1, y1) - Math.max(j, y0)) / fy; for (let x = 0, p = j * a * 3; x < a * 3; x++) row[x] += mid[p + x] * q; }
    for (let x = 0, o = y * a * 4; x < a; x++, o += 4) { out[o] = row[x * 3]; out[o + 1] = row[x * 3 + 1]; out[o + 2] = row[x * 3 + 2]; out[o + 3] = 255; }
  }
  return { data: out, width: a, height: b };
}
const LOOK = { quality: 75, baseline: false, arithmetic: false, progressive: true, optimize_coding: true, smoothing: 0, color_space: 3, quant_table: 3, trellis_multipass: false,
  trellis_opt_zero: false, trellis_opt_table: false, trellis_loops: 1, auto_subsample: true, chroma_subsample: 2, separate_chroma_quality: false, chroma_quality: 75 };

parentPort.on('message', async ({ id, src, out }) => {
  try {
    const [dec, enc] = await ready, buf = await fs.readFile(src), z = size(buf);
    if (!z || !z.w || !z.h || z.w * z.h > MAX_PIXELS) throw new Error('太大或不是 JPEG');
    const im = dec.decode(buf, false); if (!im) throw new Error('解不开');
    const s = shrink(im), jpg = Buffer.from(enc.encode(s.data, s.width, s.height, LOOK));
    if (!jpg.length) throw new Error('压不出来');
    await fs.writeFile(`${out}.tmp`, jpg.length < buf.length ? jpg : buf);
    await fs.rename(`${out}.tmp`, out);
    parentPort.postMessage({ id, ok: true });
  } catch (e) { parentPort.postMessage({ id, ok: false, why: e.message }); }
});
