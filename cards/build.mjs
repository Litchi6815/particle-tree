// 生成 cards/public/：打包脚本，裁字体，拷用到的模型和图片。用法：npm install 后 node cards/build.mjs（字体源文件放 FONT_SRC，默认 /tmp/fonts，没有就沿用上次裁好的）
import { build } from 'esbuild';
import { mkdirSync, rmSync, cpSync, readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = join(HERE, '..'), OUT = join(HERE, 'public');
if (existsSync(process.env.FONT_SRC || '/tmp/fonts')) execFileSync('python3', [join(HERE, 'fonts.py')], { stdio: 'inherit' });
rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
await build({ entryPoints: [join(HERE, 'src/app.js')], outfile: join(OUT, 'app.js'), bundle: true, minify: true, format: 'esm', target: 'es2022', charset: 'utf8', legalComments: 'eof',
  plugins: [{ name: 'three', setup(b) { b.onResolve({ filter: /^three$/ }, () => ({ path: join(ROOT, 'vendor/three/build/three.module.js') })); b.onResolve({ filter: /^three\/addons\// }, (a) => ({ path: join(ROOT, 'vendor/three/examples/jsm', a.path.slice(13)) })); } }] });
// 用户写的字不在裁好的字体里，按需从分片里取
const shard = (d, f) => readFileSync(join(ROOT, `vendor/fonts/${d}/${f}`), 'utf8').replace(/url\(['"]?files\//g, `url(fonts/${d}/`).replace(/\.woff2['"]\)/g, '.woff2)');
writeFileSync(join(OUT, 'style.css'), readFileSync(join(HERE, 'src/fonts.css'), 'utf8') + readFileSync(join(HERE, 'src/style.css'), 'utf8') + readFileSync(join(HERE, 'src/song.css'), 'utf8') + shard('brush', 'brush.css'));
cpSync(join(HERE, 'src/page.html'), join(OUT, 'index.html')); cpSync(join(HERE, 'img'), join(OUT, 'img'), { recursive: true }); cpSync(join(HERE, 'fonts'), join(OUT, 'fonts'), { recursive: true });
for (const d of ['brush']) { cpSync(join(ROOT, `vendor/fonts/${d}/files`), join(OUT, 'fonts', d), { recursive: true }); cpSync(join(ROOT, `vendor/fonts/${d}/OFL.txt`), join(OUT, 'fonts', d, 'OFL.txt')); }
for (const f of readFileSync(join(HERE, 'assets.txt'), 'utf8').split('\n').filter(Boolean)) cpSync(join(ROOT, f), join(OUT, f));
console.log('已生成 cards/public/，app.js', (readFileSync(join(OUT, 'app.js')).length / 1024).toFixed(0), 'KB');
