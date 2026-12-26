import hanziData from './hanzi.json'
import { stripTone } from '../utils'

export const hanziItems = hanziData.items
export const hanziLevels = hanziData.levels
export const HANZI_TOTAL = hanziData.total

// 按「无声调拼音」建索引，供拼读实验室和练习题快速查找
const byPlainPinyin = new Map()
for (const item of hanziItems) {
  const key = stripTone(item.p)
  if (!key) continue
  if (!byPlainPinyin.has(key)) byPlainPinyin.set(key, [])
  byPlainPinyin.get(key).push(item)
}

export function charsByPlainPinyin(plain) {
  return byPlainPinyin.get(plain) || []
}

export function itemByChar(ch) {
  return hanziItems.find((x) => x.c === ch) || null
}

export function levelOfIndex(index) {
  return Math.min(9, Math.floor(index / 300))
}
