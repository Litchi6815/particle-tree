// 贺卡上的字：封面、预先写好的祝福、邮局自己挂的卡片、写卡时借用的句子。网页和服务器共用这一份。

// 封面：id 不能改（存过的卡片靠它找封面），ink 是翻开后内页的颜色，pic 是翻开后内页用的照片。
// 前面是实拍的照片（来源见 img/SOURCES.txt），后面八款是剪纸烫金（tools/papercut.py）。写信的人也可以用自己的照片，封面 id 是 photo
export const COVERS = [
  { id: 'porch', name: '挂满灯的门廊', ink: '#3a1c10', pic: 'glow' },
  { id: 'redball', name: '红色彩球', ink: '#5e1019', pic: 'glow' },
  { id: 'lantern', name: '系红结的路灯', ink: '#16234f', pic: 'blueball' },
  { id: 'present', name: '红色礼物盒', ink: '#6a1420', pic: 'glow' },
  { id: 'street', name: '下雪的街', ink: '#3b4a5c', pic: 'forest' },
  { id: 'blueball', name: '白色彩球', ink: '#12323c', pic: 'twigs' },
  { id: 'glow', name: '一树灯火', ink: '#4a1a12', pic: 'redball' },
  { id: 'hut', name: '雪原小屋', ink: '#1f3d6b', pic: 'crystal' },
  { id: 'sparkler', name: '仙女棒', ink: '#1c2436', pic: 'glow' },
  { id: 'sock', name: '圣诞袜', ink: '#5a141b', pic: 'glow' },
  { id: 'whitetree', name: '窗边的圣诞树', ink: '#4a2a26', pic: 'redball' },
  { id: 'crystal', name: '一片雪花', ink: '#2c3f5e', pic: 'frost' },
  { id: 'wrapped', name: '包好的礼物', ink: '#33241a', pic: 'goldbow' },
  { id: 'berry', name: '冬青红果', ink: '#173a29', pic: 'sock' },
  { id: 'hearth', name: '炉边的金球', ink: '#43220f', pic: 'redball' },
  { id: 'aurora', name: '极光', ink: '#1b2a38', pic: 'twigs' },
  { id: 'candy', name: '拐杖糖', ink: '#6a1f22', pic: 'cookie' },
  { id: 'forest', name: '雪中的树林', ink: '#2b3640', pic: 'crystal' },
  { id: 'arcade', name: '圣诞街角', ink: '#54301f', pic: 'porch' },
  { id: 'cookie', name: '圣诞点心', ink: '#5c1a1e', pic: 'candy' },
  { id: 'twigs', name: '枝头的小灯', ink: '#10302e', pic: 'glow' },
  { id: 'goldbow', name: '金色蝴蝶结', ink: '#2a2521', pic: 'hearth' },
  { id: 'frost', name: '松枝与初雪', ink: '#2c3b34', pic: 'berry' },
  { id: 'deer', name: '月亮下的鹿', ink: '#1c2c5c', pic: 'hearth' },
  { id: 'wreath', name: '冬青花环', ink: '#173f33', pic: 'berry' },
  { id: 'stars', name: '星星拼的树', ink: '#141d45', pic: 'glow' },
  { id: 'village', name: '亮着窗的小镇', ink: '#552546', pic: 'glow' },
  { id: 'bouquet', name: '冬天的一束', ink: '#5c1a24', pic: 'frost' },
  { id: 'flake', name: '剪纸雪花', ink: '#35437c', pic: 'frost' },
  { id: 'train', name: '雪夜列车', ink: '#202c62', pic: 'glow' },
  { id: 'baubles', name: '金线彩球', ink: '#5e121a', pic: 'redball' },
];
// 早先从雪坡画面里截的六款，不再给人选；留着是因为已经寄出的卡还在用
export const RETIRED = [
  { id: 'tree', name: '雪坡上的树', ink: '#17403a', pic: 'berry' },
  { id: 'cabin', name: '亮灯的木屋', ink: '#5e1a24', pic: 'hearth' },
  { id: 'snowman', name: '门前的雪人', ink: '#24386a', pic: 'sock' },
  { id: 'lamp', name: '桥边的路灯', ink: '#3f2a60', pic: 'hearth' },
  { id: 'gifts', name: '树下的礼物', ink: '#681e20', pic: 'candy' },
  { id: 'star', name: '树顶的星星', ink: '#1a3c50', pic: 'glow' },
];
// 一张卡的封面图。自己的照片：陌生人的卡是服务器上的地址，专属信拆开后直接带着图片内容
export const art = (c) => { const k = c.cover === 'photo' ? { id: 'photo', name: '自己的照片', ink: '#3b2018', pic: 'glow' } : [...COVERS, ...RETIRED].find((x) => x.id === c.cover) || COVERS[0]; return { ...k, big: k.id === 'photo' ? c.photo : `img/cover-${k.id}.webp`, small: k.id === 'photo' ? c.photo : `img/cover-${k.id}-s.webp`, back: `img/cover-${k.pic}.webp` }; };

// 输入名字后收到的祝福：[封面, 正文]。同一个名字每次拿到同一张
export const WISHES = [
  ['porch', '圣诞快乐！\n谢谢你来看这张卡片。这一年辛苦了，祝你节日过得轻松愉快，新的一年身体健康，工作和生活都顺利。'],
  ['deer', '祝你圣诞快乐，新年快乐。\n希望新的一年里，你想做的事都能顺利完成，家人朋友都平安健康。'],
  ['glow', '圣诞节快乐！\n祝你今天有好心情，也祝你接下来的每一天都顺顺利利。新的一年，万事如意。'],
  ['train', '圣诞快乐！\n年底大家都忙，记得注意休息。祝你出行平安，早点忙完手头的事，和家人朋友好好过个节。'],
  ['bouquet', '送上一份圣诞祝福。\n祝你和家人身体健康，生活幸福。感谢这一年的努力，新的一年继续加油。'],
  ['hut', '圣诞快乐！\n天气冷了，请注意保暖。祝你这个冬天健健康康，节日过得开心，新年有新的收获。'],
  ['crystal', '祝你圣诞快乐！\n希望这个冬天带给你好的回忆，也希望新的一年，你的努力都有回报。'],
  ['lantern', '圣诞快乐，晚上好。\n忙了一天，祝你今晚好好休息，睡个好觉。新的一年平安、健康、顺心。'],
  ['village', '祝你和家人圣诞快乐！\n愿大家平平安安，和和美美。也提前祝你元旦快乐，新年好运。'],
  ['blueball', '圣诞快乐！\n很高兴你来到圣诞邮局。祝你节日愉快，身体健康，新的一年一切都好。'],
  ['present', '圣诞快乐！\n希望你今天能收到喜欢的礼物，也能和喜欢的人一起过节。祝你新的一年开心的事越来越多。'],
  ['redball', '祝你圣诞快乐！\n感谢你这一年的付出和坚持。新的一年，祝你工作顺利，学业进步，生活愉快。'],
  ['whitetree', '圣诞快乐！\n祝你心里的愿望早日实现。新的一年，祝你目标明确，步步顺利，身边一直有支持你的人。'],
  ['twigs', '圣诞快乐！\n一年快要结束了，感谢你这一年的努力。祝你年底一切顺利，轻松迎接新的一年。'],
  ['hearth', '祝你度过一个温暖的圣诞节。\n希望你能和家人朋友聚一聚，吃顿好吃的，聊聊近况。祝大家身体健康，平安快乐。'],
  ['aurora', '圣诞快乐！\n祝你平安喜乐，诸事顺利。希望新的一年，你能遇到更多好的人和好的机会。'],
  ['stars', '祝你圣诞快乐，心想事成。\n新的一年，祝你学习和工作都有进步，生活里也有时间做自己喜欢的事。'],
  ['arcade', '圣诞快乐！\n祝你新的一年有机会去想去的地方，看想看的风景。旅途平安，心情愉快。'],
  ['berry', '圣诞节快乐！\n祝你身体健康，精神饱满，家人平安。新的一年，生活越来越好。'],
  ['sock', '圣诞快乐！\n祝你今天过得开心，收到好消息。也祝你新的一年少一些烦恼，多一些快乐。'],
  ['frost', '祝你圣诞快乐！\n冬天出门请注意安全，照顾好自己。祝你平安度过这个冬天，顺利开始新的一年。'],
  ['sparkler', '圣诞快乐！\n谢谢你花时间打开这封信。祝你和你关心的人都平安健康，新的一年顺心如意。'],
  ['cookie', '圣诞快乐！\n祝你今天吃得开心，玩得开心。新的一年，祝你胃口好，睡眠好，心情好。'],
  ['wrapped', '送上圣诞和新年的祝福。\n祝你家庭和睦，朋友常在，工作顺利，身体健康。节日快乐！'],
];

// 树上陌生人的卡片还不多时，邮局自己先挂几张，落款都写明是邮局
export const HOUSE = [
  ['stars', '圣诞快乐！祝你今天过得开心，新的一年平安顺利。'],
  ['street', '天气冷，请注意保暖。祝你圣诞快乐，身体健康。'],
  ['arcade', '祝你出行平安，早点到家。圣诞快乐！'],
  ['village', '祝你和家人圣诞快乐，新的一年平安健康。'],
  ['wreath', '谢谢你摘下这张卡片。祝你节日快乐，一切顺利。'],
  ['bouquet', '圣诞快乐！这一年辛苦了，祝你好好休息，好好过节。'],
  ['flake', '祝你圣诞快乐，新的一年心想事成。'],
  ['deer', '虽然我们不认识，也祝你圣诞快乐，新年好运。'],
].map(([cover, text], i) => ({ id: 'house' + i, cover, text, from: '圣诞邮局' }));

// 不知道写什么时，借一句开头
export const LINES = [
  '圣诞快乐！祝你节日过得开心。', '虽然我们不认识，也祝你圣诞快乐。', '祝你新的一年身体健康，一切顺利。',
  '这一年辛苦了，好好休息。', '天气冷，请注意保暖。', '祝你和家人平安快乐。',
  '希望你今天有好心情。', '祝你的愿望早日实现。', '提前祝你新年快乐！',
];

export const MAX = { name: 20, text: 300, from: 20, code: 20, hint: 48, lines: 14 };
// 比对名字和暗号时不管大小写、全角半角和空格
export const plain = (s) => String(s ?? '').normalize('NFKC').toLowerCase().replace(/\s+/g, '');
// 去掉看不见的控制字符、会把文字方向翻过来的字符，叠了很多层的符号只留两层；多余的空行收起来
export const clean = (s, max, lines = 1) => {
  s = String(s ?? '').normalize('NFC').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u00ad\u061c\u200b\u200e\u200f\u2028-\u202e\u2060-\u206f\ufeff\ufff9-\uffff]/g, '').replace(/(\p{M}{2})\p{M}+/gu, '$1');
  s = lines > 1 ? s.replace(/[ \t]+\n/g, '\n').replace(/\n{2,}/g, '\n').split('\n').slice(0, lines).join('\n') : s.replace(/\s+/g, ' ');
  return [...s.trim()].slice(0, max).join('').trim();
};
