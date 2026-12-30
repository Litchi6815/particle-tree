// 给一件模型做个省料版（远处用）：node tools/lod.mjs 包名 原名 新名 留几成 [新名 留几成…]
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer'; import { execFileSync } from 'node:child_process';
await MeshoptEncoder.ready; await MeshoptSimplifier.ready; const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const [, , pack, name, ...rest] = process.argv;
for (let r = 0; r < rest.length; r += 2) {
  const doc = await io.read(`vendor/room/${pack}/${name}.glb`), root = doc.getRoot(), buf = root.listBuffers()[0]; let n0 = 0, n1 = 0;
  for (const node of root.listNodes()) if (node.getName() === name) node.setName(rest[r]);
  for (const mesh of root.listMeshes()) for (const p of mesh.listPrimitives()) {
    const P = p.getAttribute('POSITION'), N = p.getAttribute('NORMAL'), C = p.getAttribute('COLOR_0'), I = p.getIndices(), cnt = I ? I.getCount() : P.getCount(), key = new Map(), W = [], idx = new Uint32Array(cnt), e = [];
    for (let i = 0; i < cnt; i++) { const v = I ? I.getScalar(i) : i, q = P.getElement(v, []), k = q.map((x) => Math.round(x * 2e4)).join(); let w = key.get(k); if (w === undefined) { w = W.length; key.set(k, w); W.push({ p: q, n: [0, 0, 0], c: [0, 0, 0], m: 0 }); } const o = W[w]; N.getElement(v, e); for (let j = 0; j < 3; j++) o.n[j] += e[j]; if (C) { C.getElement(v, e); for (let j = 0; j < 3; j++) o.c[j] += e[j]; } o.m++; idx[i] = w; }
    const flat = p.getMaterial()?.getName() !== 'snow', pos = new Float32Array(W.flatMap((w) => w.p)), [out] = MeshoptSimplifier.simplify(idx, pos, 3, Math.floor(cnt * +rest[r + 1] / 3) * 3, 0.25, []), a = [], b = [], c = [];
    for (let t = 0; t < out.length; t += 3) { const v = [0, 1, 2].map((k) => W[out[t + k]]), u = v[1].p.map((x, j) => x - v[0].p[j]), q = v[2].p.map((x, j) => x - v[0].p[j]), f = [u[1] * q[2] - u[2] * q[1], u[2] * q[0] - u[0] * q[2], u[0] * q[1] - u[1] * q[0]]; for (const w of v) { const n = flat ? f : w.n, l = Math.hypot(...n) || 1; a.push(...w.p); b.push(...n.map((x) => x / l)); c.push(...w.c.map((x) => x / w.m), 1); } }
    const acc = (type, arr) => doc.createAccessor().setType(type).setArray(new Float32Array(arr)).setBuffer(buf); p.setAttribute('POSITION', acc('VEC3', a)); p.setAttribute('NORMAL', acc('VEC3', b)); if (C) p.setAttribute('COLOR_0', acc('VEC4', c)); p.setIndices(null); n0 += cnt / 3; n1 += out.length / 3;
  }
  for (const x of root.listExtensionsUsed()) if (/meshopt|quantization/.test(x.extensionName)) x.dispose();
  await io.write('/tmp/lod.glb', doc); console.log(`${name} ${n0} 面 → ${rest[r]} ${n1} 面`); execFileSync('node', ['tools/pack.mjs', '--into', pack, '/tmp/lod.glb']);
}
