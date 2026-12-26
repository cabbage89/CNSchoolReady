/**
 * 离线生成 3000 常用汉字学习数据。
 * 数据源：现代汉语常用字表（2500 常用字 + 500 次常用字）与 hanzi-spec。
 * 生成结果直接打包进前端，运行时无需联网。
 */
import { writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { 常用字, 次常用字 } from 'common-chinese-characters'
import { getCharInfo } from 'hanzi-spec'
import subtlex from 'subtlex-ch-wf'

const flattenByStrokes = (grouped) =>
  Object.keys(grouped)
    .map(Number)
    .sort((a, b) => a - b)
    .flatMap((n) => Array.from(grouped[String(n)]))

const common = flattenByStrokes(常用字())
const secondary = flattenByStrokes(次常用字())
const allChars = [...common, ...secondary].slice(0, 3000)
const commonSet = new Set(common)
const allSet = new Set(allChars)

// 不适合 6 岁儿童的词语（仅过滤组词示例，不影响 3000 字表完整性）
const BAD_WORDS = new Set([
  '强奸', '暴力', '恐怖', '政治', '政府', '战争', '监狱', '死党', '王八', '二战',
  '三八', '自杀', '凶杀', '赌博', '毒品', '贩毒', '共和党', '民主党', '共产党',
  '黑手党', '党派', '党员', '乙肝', '乙酸', '监禁', '强盗', '强迫',
  '酒吧', '网吧', '扒手', '扒窃', '二流', '二手', '赌气', '骂人', '打架',
])
const AVOID_CHARS = new Set(Array.from('死杀枪炮尸血毒赌奸辱妖魔疯癌瘤疮痰瘟疫疤骂仇敌恨匪盗贼党'))
const isKidFriendly = (w) => !BAD_WORDS.has(w) && ![...w].some((ch) => AVOID_CHARS.has(ch))

// 用真实语料词频挑选最常用、最适合儿童的组词
const freq = new Map()
for (const row of subtlex.data) {
  if (!/^[\u4e00-\u9fa5]{2,3}$/.test(row.Word) || !isKidFriendly(row.Word)) continue
  freq.set(row.Word, Math.log10((row.WCount || 0) + 1) + Math.log10((row['W-CD'] || 0) + 1) * 0.4)
}

const freqAll = new Map()
for (const row of subtlex.data) {
  if (!/^[\u4e00-\u9fa5]{2,3}$/.test(row.Word)) continue
  freqAll.set(row.Word, Math.log10((row.WCount || 0) + 1) + Math.log10((row['W-CD'] || 0) + 1) * 0.4)
}

const sortedWords = [...freq.entries()].sort((a, b) => b[1] - a[1])
const topWordsByChar = new Map()
for (const [w, score] of sortedWords) {
  if (![...w].every((x) => commonSet.has(x))) continue
  for (const ch of new Set(w)) {
    if (!topWordsByChar.has(ch)) topWordsByChar.set(ch, [])
    const list = topWordsByChar.get(ch)
    if (list.length < 20) list.push({ w, score })
  }
}

// 兜底：少数字的所有高频词都含敏感字，取不含极端字、且只用常用字的词
const EXTREME = new Set(Array.from('杀死枪炮强奸尸血恐怖毒赌'))
const fallbackWordsByChar = new Map()
for (const [w, score] of [...freqAll.entries()].sort((a, b) => b[1] - a[1])) {
  if (![...w].every((x) => commonSet.has(x)) || [...w].some((x) => EXTREME.has(x))) continue
  for (const ch of new Set(w)) {
    if (!fallbackWordsByChar.has(ch)) fallbackWordsByChar.set(ch, [])
    const list = fallbackWordsByChar.get(ch)
    if (list.length < 20) list.push({ w, score })
  }
}

const items = []
const strokesMap = {}
const STROKE_ANIMATION_LIMIT = 300

for (let i = 0; i < allChars.length; i++) {
  const ch = allChars[i]
  const info = await getCharInfo(ch)
  if (!info) {
    items.push({ c: ch, p: '', ps: '', n: 0, r: '', s: '', w: [] })
    continue
  }

  // 选出适合小朋友的常见组词：词频高、只用常用字、优先两字词
  const dictSet = new Set(
    (info.words || []).filter(
      (w) => w.length >= 2 && w.length <= 3 && [...w].every((x) => commonSet.has(x)) && isKidFriendly(w)
    )
  )
  const pool = [...(topWordsByChar.get(ch) || []), ...[...dictSet].filter((w) => freq.has(w)).map((w) => ({ w, score: freq.get(w) }))]
  const pickTop = (entries) =>
    entries
      .map(({ w, score }) => ({ w, score: score + (dictSet.has(w) ? 1.5 : 0) + (w.length === 2 ? 0.6 : 0) }))
      .sort((a, b) => b.score - a.score)
      .map((x) => x.w)
      .filter((w, idx, arr) => arr.indexOf(w) === idx)
      .slice(0, 4)

  let words = pickTop(pool)
  if (!words.length) words = pickTop(fallbackWordsByChar.get(ch) || [])
  if (!words.length) {
    words = (info.words || [])
      .filter((w) => /^[\u4e00-\u9fa5]{2}$/.test(w) && isKidFriendly(w) && [...w].every((x) => allSet.has(x)))
      .slice(0, 3)
  }

  items.push({
    c: ch,
    p: info.pinyin?.[0] || '',
    ps: (info.pinyin || []).join(' '),
    n: info.strokeCount || 0,
    r: info.radical || '',
    s: info.structure || '',
    w: words,
  })

  // 前 300 个启蒙字附带笔顺 SVG 路径，支持笔顺动画
  if (i < STROKE_ANIMATION_LIMIT && info.strokes?.length) {
    strokesMap[ch] = info.strokes
  }

  if ((i + 1) % 500 === 0) console.log(`已处理 ${i + 1} / ${allChars.length} 字`)
}

const levels = []
for (let i = 0; i < items.length; i += 300) {
  const start = i
  const end = Math.min(i + 300, items.length)
  levels.push({
    id: Math.floor(i / 300) + 1,
    name: ['启蒙', '起步', '识字', '成长', '积累', '进阶', '拓展', '提升', '飞跃', '博学'][Math.floor(i / 300)],
    start,
    end,
    from: items[start].c,
    to: items[end - 1].c,
  })
}

const outDir = resolve('src/data')
mkdirSync(outDir, { recursive: true })
writeFileSync(resolve(outDir, 'hanzi.json'), JSON.stringify({ total: items.length, levels, items }))
writeFileSync(resolve(outDir, 'hanzi-strokes.json'), JSON.stringify(strokesMap))

const emptyPinyin = items.filter((x) => !x.p).length
const noWords = items.filter((x) => !x.w.length).length
console.log(`完成：${items.length} 字，笔顺动画 ${Object.keys(strokesMap).length} 字，无拼音 ${emptyPinyin}，无组词 ${noWords}`)
