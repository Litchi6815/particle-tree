// 把 src/ 里的页面、样式和各个脚本合成一个 index.html：双击就能打开，也方便直接放到服务器上。
// 用法：npm install（只要第一次）然后 node tools/build.mjs
// 装了 esbuild（npm install）时：把 src/ 和用到的 three.js 部分一起打包、压缩成一段脚本内嵌进来，
//   打开网页只要下载这一个文件（three 没用到的部分会被去掉），双击打开也不用连 CDN。
// 没装 esbuild 时退回老办法：每个本地模块包进一个函数作用域，`import { a } from './x.js'` 改成从这个作用域取值；
//   three 的 import 原样保留，由页面里动态生成的 importmap 加载（网站上用 vendor/，双击打开用 CDN）。
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(root, 'src', f), 'utf8');

const external = new Set();
const done = new Map();           // 文件名 → 变量名
const chunks = [];

function bundle(file) {
  if (done.has(file)) return done.get(file);
  const name = '__' + file.replace(/\W/g, '_');
  let src = read(file);
  const imports = [];
  src = src.replace(/^import\s+([\s\S]+?)\s+from\s+'([^']+)';\n/gm, (_, what, from) => {
    if (from.startsWith('./')) { imports.push([what, from.slice(2)]); return ''; }
    external.add(`import ${what} from '${from}';`);
    return '';
  });
  const exported = [];
  src = src.replace(/^export\s+(async\s+function|function|class|const|let)\s+([A-Za-z_$][\w$]*)/gm, (_, kind, id) => {
    exported.push(id);
    return `${kind} ${id}`;
  });
  const head = imports.map(([what, from]) => `const ${what.startsWith('* as ') ? what.slice(5) : what.replace(/\s+as\s+/g, ': ')} = ${bundle(from)};`).join('\n');
  chunks.push(`const ${name} = (() => {\n${head}\n${src}\nreturn { ${exported.join(', ')} };\n})();`);
  done.set(file, name);
  return name;
}

let esbuild = null;
try { esbuild = await import('esbuild'); } catch { console.warn('没找到 esbuild（先运行 npm install），这次不压缩，three 仍从 vendor/ 或 CDN 加载'); }

let js;
if (esbuild) {
  // three 和 three/addons/... 指向仓库里的 vendor/three，不联网
  const vendorThree = {
    name: 'vendor-three',
    setup(b) {
      b.onResolve({ filter: /^three$/ }, () => ({ path: join(root, 'vendor/three/build/three.module.js') }));
      b.onResolve({ filter: /^three\/addons\// }, (a) => ({ path: join(root, 'vendor/three/examples/jsm', a.path.slice('three/addons/'.length)) }));
    },
  };
  const r = await esbuild.build({
    entryPoints: [join(root, 'src', 'main.js')], bundle: true, minify: true, format: 'esm', target: 'es2022',
    write: false, plugins: [vendorThree], legalComments: 'inline', charset: 'utf8', logLevel: 'warning',
  });
  js = r.outputFiles[0].text;
  if (/<\/script/i.test(js)) throw new Error('打包结果里出现了 </script>，不能直接内嵌');
} else {
  bundle('main.js');
  js = [...external].join('\n') + '\n\n' + chunks.join('\n\n');
}

let page = read('page.html');
const swap = (from, to) => {
  if (!page.includes(from)) throw new Error('page.html 里找不到：' + from);
  page = page.replace(from, () => to);
};
swap('<link rel="stylesheet" href="style.css">', `<style>\n${read('style.css')}</style>`);
swap('<link rel="stylesheet" href="ceremony.css">', `<style>\n${read('ceremony.css')}</style>`);
// 字体直接内嵌成 data URI，单文件也能用上
const fontsCss = read('fonts.css').replace(/url\((fonts\/[\w.-]+\.woff2)\)/g, (_, f) =>
  `url(data:font/woff2;base64,${readFileSync(join(root, 'src', f)).toString('base64')})`);
swap('<link rel="stylesheet" href="fonts.css">', `<style>\n${fontsCss}</style>`);
swap('<script type="module" src="main.js"></script>', `<script type="module">\n${js}\n</script>`);
// 打包进去以后就不需要 importmap 了（它只给 src/ 直接打开和没装 esbuild 时用）
if (esbuild) {
  const map = page.match(/<script>\n\/\/ 第三方库从哪里加载[\s\S]*?<\/script>\n/);
  if (!map) throw new Error('page.html 里找不到 importmap 那段脚本');
  page = page.replace(map[0], '');
}
page = page.replace('<!DOCTYPE html>\n', '<!DOCTYPE html>\n<!-- 由 tools/build.mjs 生成，请修改 src/ 里的文件 -->\n');

writeFileSync(join(root, 'index.html'), page);
console.log('已生成 index.html（' + (page.length / 1024).toFixed(0) + ' KB）');
