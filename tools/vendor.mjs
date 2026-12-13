// 把网页用到的第三方文件下载到 vendor/，网站从自己的服务器加载，不依赖国外 CDN（国内也能用手势）。
// 用法：node tools/vendor.mjs      （需要能访问 registry.npmjs.org 和 storage.googleapis.com，只在更新版本时运行一次）
// 下载结果已经提交到仓库里，平时部署不需要运行。
import { mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'vendor');
const THREE = '0.187.0', VISION = '1.2.3';
const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

async function unpack(name, version) {
  const url = `https://registry.npmjs.org/${name}/-/${name.split('/').pop()}-${version}.tgz`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`下载失败 ${url}: ${res.status}`);
  const dir = join(tmpdir(), `vendor-${name.replace('/', '-')}-${version}`);
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
  const tgz = join(dir, 'pkg.tgz');
  await writeFile(tgz, Buffer.from(await res.arrayBuffer()));
  execFileSync('tar', ['-xzf', tgz, '-C', dir]);
  return join(dir, 'package');
}
async function copy(from, to) {
  await mkdir(dirname(to), { recursive: true });
  await writeFile(to, await readFile(from));
}

// three：只拷贝用到的文件，顺着 import 把依赖的插件文件一起带上
const three = await unpack('three', THREE);
await rm(join(OUT, 'three'), { recursive: true, force: true });
for (const f of ['build/three.module.js', 'build/three.core.js', 'LICENSE']) await copy(join(three, f), join(OUT, 'three', f));
const queue = ['examples/jsm/postprocessing/EffectComposer.js', 'examples/jsm/postprocessing/RenderPass.js',
  'examples/jsm/postprocessing/UnrealBloomPass.js', 'examples/jsm/postprocessing/OutputPass.js'];
const seen = new Set();
while (queue.length) {
  const f = queue.pop();
  if (seen.has(f)) continue;
  seen.add(f);
  const src = await readFile(join(three, f), 'utf8');
  await copy(join(three, f), join(OUT, 'three', f));
  for (const [, spec] of src.matchAll(/from\s+['"](\.{1,2}\/[^'"]+)['"]/g)) queue.push(posix.normalize(posix.join(posix.dirname(f), spec)));
}

// MediaPipe：程序 + wasm（npm 包里没有单独的许可证文件，按 package.json 写明 Apache-2.0）
const vision = await unpack('@mediapipe/tasks-vision', VISION);
await rm(join(OUT, 'mediapipe'), { recursive: true, force: true });
for (const f of ['vision_bundle.mjs', 'wasm/vision_wasm_internal.js', 'wasm/vision_wasm_internal.wasm']) {
  await copy(join(vision, f), join(OUT, 'mediapipe', f));
}
const lic = JSON.parse(await readFile(join(vision, 'package.json'), 'utf8')).license;
await writeFile(join(OUT, 'mediapipe', 'NOTICE.txt'), `@mediapipe/tasks-vision ${VISION} — Copyright Google LLC — License: ${lic}
hand_landmarker.task (float16/1) — Google MediaPipe model — License: Apache-2.0
Full license text: https://www.apache.org/licenses/LICENSE-2.0
Source: https://github.com/google-ai-edge/mediapipe
`);
// 手部关键点模型（Apache-2.0，Google MediaPipe）
const m = await fetch(MODEL);
if (!m.ok) throw new Error('模型下载失败');
await writeFile(join(OUT, 'mediapipe', 'hand_landmarker.task'), Buffer.from(await m.arrayBuffer()));
console.log(`完成：three ${THREE}（${seen.size} 个插件文件），MediaPipe ${VISION} + 手部模型`);
