// 生成 src/calendar.js：2025–2040 年农历节日和节气的公历日期表。
// 用开源库 lunar-javascript（MIT，https://github.com/6tail/lunar-javascript）离线计算，网页里不再需要加载这个 400KB 的库。
// 用法：npm i lunar-javascript && node tools/gen-calendar.mjs
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const { Lunar, Solar } = require(process.env.LUNAR_PATH || 'lunar-javascript');
const md = (s) => s.toYmd().slice(5);                       // "MM-DD"
const lunarDay = (y, m, d) => md(Lunar.fromYmd(y, m, d).getSolar());

const table = {};
for (let y = 2025; y <= 2040; y++) {
  const spring = Lunar.fromYmd(y, 1, 1).getSolar();
  const eve = spring.next(-1);
  const jq = Solar.fromYmd(y, 6, 1).getLunar().getJieQiTable();
  const alias = { 冬至: 'DONG_ZHI', 立春: 'LI_CHUN', 小寒: 'XIAO_HAN', 大寒: 'DA_HAN' };
  const term = (name) => {
    for (const [k, v] of Object.entries(jq)) if ((k === name || k === alias[name]) && v.getYear() === y) return md(v);
    return null;
  };
  table[y] = {
    chuxi: md(eve), chunjie: md(spring), yuanxiao: lunarDay(y, 1, 15), duanwu: lunarDay(y, 5, 5),
    qixi: lunarDay(y, 7, 7), zhongqiu: lunarDay(y, 8, 15), chongyang: lunarDay(y, 9, 9),
    lichun: term('立春'), lixia: term('立夏'), liqiu: term('立秋'), lidong: term('立冬'),
    qingming: term('清明'), dongzhi: term('冬至'),
    zodiac: spring.getLunar().getYearShengXiao(), ganzhi: spring.getLunar().getYearInGanZhi(),
  };
}

const out = `// 由 tools/gen-calendar.mjs 生成，请勿手改。日期为 "月-日"。
export const CALENDAR = ${JSON.stringify(table, null, 0).replace(/\},"/g, '},\n  "')};
`;
const file = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'calendar.js');
writeFileSync(file, out);
console.log('已生成', file);
