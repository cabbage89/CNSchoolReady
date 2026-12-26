// 汉语拼音课程数据：声母、韵母、整体认读音节、声调
export const shengmu = [
  { p: 'b', tip: '右上半圆 b b b', ex: '爸', word: '爸爸', emoji: '👨' },
  { p: 'p', tip: '右上半圆加一撇 p p p', ex: '婆', word: '婆婆', emoji: '👵' },
  { p: 'm', tip: '两个门洞 m m m', ex: '妈', word: '妈妈', emoji: '👩' },
  { p: 'f', tip: '一根拐杖 f f f', ex: '飞', word: '飞机', emoji: '✈️' },
  { p: 'd', tip: '左下半圆 d d d', ex: '大', word: '大树', emoji: '🌳' },
  { p: 't', tip: '伞柄朝下 t t t', ex: '兔', word: '兔子', emoji: '🐰' },
  { p: 'n', tip: '一个门洞 n n n', ex: '牛', word: '小牛', emoji: '🐮' },
  { p: 'l', tip: '一根小棒 l l l', ex: '乐', word: '快乐', emoji: '😄' },
  { p: 'g', tip: '9 字加弯 g g g', ex: '鸽', word: '鸽子', emoji: '🕊️' },
  { p: 'k', tip: '蝌蚪水草 k k k', ex: '蝌', word: '蝌蚪', emoji: '🐸' },
  { p: 'h', tip: '一把椅子 h h h', ex: '喝', word: '喝水', emoji: '💧' },
  { p: 'j', tip: '竖弯加点 j j j', ex: '鸡', word: '小鸡', emoji: '🐔' },
  { p: 'q', tip: '左上半圆 q q q', ex: '气', word: '气球', emoji: '🎈' },
  { p: 'x', tip: '一个大叉 x x x', ex: '西', word: '西瓜', emoji: '🍉' },
  { p: 'zh', tip: '小椅子加 z zh zh', ex: '猪', word: '小猪', emoji: '🐷' },
  { p: 'ch', tip: '小椅子加 c ch ch', ex: '吃', word: '吃饭', emoji: '🍚' },
  { p: 'sh', tip: '小椅子加 s sh sh', ex: '狮', word: '狮子', emoji: '🦁' },
  { p: 'r', tip: '小苗儿 r r r', ex: '日', word: '太阳', emoji: '☀️' },
  { p: 'z', tip: '像个 2 字 z z z', ex: '字', word: '写字', emoji: '✏️' },
  { p: 'c', tip: '半个圆圈 c c c', ex: '菜', word: '白菜', emoji: '🥬' },
  { p: 's', tip: '半个 8 字 s s s', ex: '伞', word: '雨伞', emoji: '☂️' },
  { p: 'y', tip: '像个树杈 y y y', ex: '鸭', word: '鸭子', emoji: '🦆' },
  { p: 'w', tip: '屋顶相连 w w w', ex: '蛙', word: '青蛙', emoji: '🐸' },
]

export const yunmuGroups = [
  {
    name: '单韵母', icon: '🎵', desc: '6 个好朋友，声音最响亮',
    list: [
      { p: 'a', tip: '张大嘴巴 a a a', ex: '啊', word: '啊', emoji: '😮' },
      { p: 'o', tip: '圆圆嘴巴 o o o', ex: '哦', word: '喔喔叫', emoji: '🐓' },
      { p: 'e', tip: '扁扁嘴巴 e e e', ex: '鹅', word: '白鹅', emoji: '🦢' },
      { p: 'i', tip: '牙齿对齐 i i i', ex: '衣', word: '衣服', emoji: '👕' },
      { p: 'u', tip: '嘴巴突出 u u u', ex: '乌', word: '乌鸦', emoji: '🐦‍⬛' },
      { p: 'ü', tip: '撮口吹笛 ü ü ü', ex: '鱼', word: '金鱼', emoji: '🐟' },
    ],
  },
  {
    name: '复韵母', icon: '🎶', desc: '两个韵母手拉手',
    list: [
      { p: 'ai', tip: '挨着一起 ai ai ai', ex: '爱', word: '爱心', emoji: '❤️' },
      { p: 'ei', tip: '用力搬 ei ei ei', ex: '飞', word: '飞鸟', emoji: '🕊️' },
      { p: 'ui', tip: '围巾围 ui ui ui', ex: '水', word: '喝水', emoji: '💧' },
      { p: 'ao', tip: '袄子穿 ao ao ao', ex: '袄', word: '棉袄', emoji: '🧥' },
      { p: 'ou', tip: '莲藕圆 ou ou ou', ex: '藕', word: '莲藕', emoji: '🪷' },
      { p: 'iu', tip: '邮递员 iu iu iu', ex: '邮', word: '邮票', emoji: '📮' },
      { p: 'ie', tip: '椰子树 ie ie ie', ex: '椰', word: '椰子', emoji: '🥥' },
      { p: 'üe', tip: '月亮弯 üe üe üe', ex: '月', word: '月亮', emoji: '🌙' },
      { p: 'er', tip: '小耳朵 er er er', ex: '耳', word: '耳朵', emoji: '👂' },
    ],
  },
  {
    name: '鼻韵母', icon: '👃', desc: '带上小鼻子，前鼻后鼻分清楚',
    list: [
      { p: 'an', tip: '天安门 an an an', ex: '安', word: '安全', emoji: '🛡️' },
      { p: 'en', tip: '摁门铃 en en en', ex: '恩', word: '恩情', emoji: '💌' },
      { p: 'in', tip: '树荫凉 in in in', ex: '音', word: '音乐', emoji: '🎵' },
      { p: 'un', tip: '大车轮 un un un', ex: '轮', word: '车轮', emoji: '🛞' },
      { p: 'ün', tip: '白云朵 ün ün ün', ex: '云', word: '白云', emoji: '☁️' },
      { p: 'ang', tip: '大绵羊 ang ang ang', ex: '羊', word: '小羊', emoji: '🐑' },
      { p: 'eng', tip: '大台灯 eng eng eng', ex: '灯', word: '台灯', emoji: '💡' },
      { p: 'ing', tip: '老鹰飞 ing ing ing', ex: '鹰', word: '老鹰', emoji: '🦅' },
      { p: 'ong', tip: '大时钟 ong ong ong', ex: '钟', word: '时钟', emoji: '⏰' },
    ],
  },
]

export const zhengti = [
  { p: 'zhi', ex: '知', word: '知道', emoji: '💡' },
  { p: 'chi', ex: '吃', word: '吃饭', emoji: '🍚' },
  { p: 'shi', ex: '十', word: '十个', emoji: '🔟' },
  { p: 'ri', ex: '日', word: '日出', emoji: '🌅' },
  { p: 'zi', ex: '字', word: '汉字', emoji: '✏️' },
  { p: 'ci', ex: '词', word: '词语', emoji: '📝' },
  { p: 'si', ex: '四', word: '四个', emoji: '4️⃣' },
  { p: 'yi', ex: '一', word: '一个', emoji: '1️⃣' },
  { p: 'wu', ex: '五', word: '五个', emoji: '5️⃣' },
  { p: 'yu', ex: '鱼', word: '小鱼', emoji: '🐟' },
  { p: 'ye', ex: '叶', word: '树叶', emoji: '🍃' },
  { p: 'yue', ex: '月', word: '月亮', emoji: '🌙' },
  { p: 'yuan', ex: '圆', word: '圆形', emoji: '⭕' },
  { p: 'yin', ex: '音', word: '声音', emoji: '🔊' },
  { p: 'yun', ex: '云', word: '白云', emoji: '☁️' },
  { p: 'ying', ex: '鹰', word: '老鹰', emoji: '🦅' },
]

export const tones = [
  { mark: 'ā', name: '第一声', desc: '平平的，像平路', word: '八', emoji: '8️⃣' },
  { mark: 'á', name: '第二声', desc: '往上扬，像上坡', word: '拔', emoji: '🥕' },
  { mark: 'ǎ', name: '第三声', desc: '先降再升，像山谷', word: '把', emoji: '🤲' },
  { mark: 'à', name: '第四声', desc: '往下降，像下坡', word: '爸', emoji: '👨' },
]

export function allPinyinLessons() {
  return [
    ...shengmu.map((x) => ({ ...x, id: 's-' + x.p, group: '声母' })),
    ...yunmuGroups.flatMap((g) => g.list.map((x) => ({ ...x, id: 'y-' + x.p, group: g.name }))),
    ...zhengti.map((x) => ({ ...x, id: 'z-' + x.p, group: '整体认读' })),
  ]
}

const TONE_MAP = {
  a: ['ā', 'á', 'ǎ', 'à'], o: ['ō', 'ó', 'ǒ', 'ò'], e: ['ē', 'é', 'ě', 'è'],
  i: ['ī', 'í', 'ǐ', 'ì'], u: ['ū', 'ú', 'ǔ', 'ù'], v: ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
}

export function addTone(base, tone) {
  if (!tone || tone === 0) return base
  let idx = -1
  if (base.includes('a')) idx = base.indexOf('a')
  else if (base.includes('o')) idx = base.indexOf('o')
  else if (base.includes('e')) idx = base.indexOf('e')
  else if (base.includes('iu')) idx = base.indexOf('u')
  else if (base.includes('ui')) idx = base.indexOf('i')
  else idx = Math.max(base.indexOf('i'), base.indexOf('u'), base.indexOf('v'))
  if (idx < 0) return base
  const ch = base[idx]
  return base.slice(0, idx) + (TONE_MAP[ch]?.[tone - 1] || ch) + base.slice(idx + 1)
}

export function blendPinyin(s, y) {
  let base = s + y
  // j q x 与 ü 相拼，ü 上两点省略
  if (['j', 'q', 'x'].includes(s)) base = base.replace(/ü/g, 'u')
  // y / w 与韵母组合的常见拼写
  if (s === 'y' && y === 'i') base = 'yi'
  if (s === 'y' && y === 'u') base = 'yu'
  return base
}
