// 把 src/ 里的页面、样式和各个脚本合成一个 index.html：双击就能打开，也方便直接放到服务器上。
// 用法：node tools/build.mjs
// 做法：每个本地模块包进一个函数作用域，`import { a } from './x.js'` 改成从这个作用域取值；
// three、MediaPipe 这类外部库的 import 原样保留，由页面里动态生成的 importmap 加载（网站上用 vendor/，双击打开用 CDN）。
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
  const head = imports.map(([what, from]) => `const ${what.replace(/\s+as\s+/g, ': ')} = ${bundle(from)};`).join('\n');
  chunks.push(`const ${name} = (() => {\n${head}\n${src}\nreturn { ${exported.join(', ')} };\n})();`);
  done.set(file, name);
  return name;
}

bundle('main.js');
const js = [...external].join('\n') + '\n\n' + chunks.join('\n\n');

let page = read('page.html');
const swap = (from, to) => {
  if (!page.includes(from)) throw new Error('page.html 里找不到：' + from);
  page = page.replace(from, () => to);
};
swap('<link rel="stylesheet" href="style.css">', `<style>\n${read('style.css')}</style>`);
// 字体直接内嵌成 data URI，单文件也能用上
const fontsCss = read('fonts.css').replace(/url\((fonts\/[\w.-]+\.woff2)\)/g, (_, f) =>
  `url(data:font/woff2;base64,${readFileSync(join(root, 'src', f)).toString('base64')})`);
swap('<link rel="stylesheet" href="fonts.css">', `<style>\n${fontsCss}</style>`);
swap('<script type="module" src="main.js"></script>', `<script type="module">\n${js}\n</script>`);
page = page.replace('<!DOCTYPE html>\n', '<!DOCTYPE html>\n<!-- 由 tools/build.mjs 生成，请修改 src/ 里的文件 -->\n');

writeFileSync(join(root, 'index.html'), page);
console.log('已生成 index.html（' + (page.length / 1024).toFixed(0) + ' KB）');
