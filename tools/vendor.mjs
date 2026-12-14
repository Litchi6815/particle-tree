// 把网页用到的第三方文件下载到 vendor/，网站从自己的服务器加载，不依赖国外 CDN，国内也能打开。
// 用法：node tools/vendor.mjs      （需要能访问 registry.npmjs.org，只在更新版本时运行一次）
// 下载结果已经提交到仓库里，平时部署不需要运行。
import { mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'vendor');
const THREE = '0.187.0';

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
  'examples/jsm/postprocessing/UnrealBloomPass.js', 'examples/jsm/postprocessing/OutputPass.js',
  // 小屋：加载家具模型（glTF + meshopt 压缩）、室内环境反光
  'examples/jsm/loaders/GLTFLoader.js', 'examples/jsm/libs/meshopt_decoder.module.js',
  'examples/jsm/environments/RoomEnvironment.js'];
const seen = new Set();
while (queue.length) {
  const f = queue.pop();
  if (seen.has(f)) continue;
  seen.add(f);
  const src = await readFile(join(three, f), 'utf8');
  await copy(join(three, f), join(OUT, 'three', f));
  for (const [, spec] of src.matchAll(/from\s+['"](\.{1,2}\/[^'"]+)['"]/g)) queue.push(posix.normalize(posix.join(posix.dirname(f), spec)));
}

console.log(`完成：three ${THREE}（${seen.size} 个插件文件）`);
