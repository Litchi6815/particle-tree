// 把 Blender 导出的 .glb 拆成一件一个文件并压缩：vendor/room/<包名>/<物件>.glb。
// 每个场景只下载自己用到的几件，不用整包下载。
// 用法：npm i --no-save @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer
//      node tools/pack.mjs /tmp/treats.glb
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdirSync, rmSync, statSync } from 'node:fs';
import { NodeIO, Logger } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { cloneDocument, prune, meshopt, dedup } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';

await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
// --into 包名 a.glb b.glb：分几次导出的合进同一个包，只换掉重名的，别的不动
const args = process.argv.slice(2), into = args[0] === '--into' ? args.splice(0, 2)[1] : null;
for (const src of args) {
  const pack = into || basename(src, '.glb'), dir = join(dirname(fileURLToPath(import.meta.url)), '../vendor/room', pack);
  if (!into) rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  const doc = await io.read(src), names = doc.getRoot().getDefaultScene().listChildren().map((n) => n.getName());
  let sum = 0;
  for (const name of names) {
    const one = cloneDocument(doc).setLogger(new Logger(Logger.Verbosity.WARN));
    for (const n of one.getRoot().getDefaultScene().listChildren()) if (n.getName() !== name) n.dispose();
    await one.transform(prune({ keepAttributes: true }), dedup({ propertyTypes: ['Accessor'] }), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
    const f = join(dir, name + '.glb'); await io.write(f, one); sum += statSync(f).size;
  }
  console.log(`${pack}: ${names.length} 件，共 ${Math.round(sum / 1024)} KB`);
}
