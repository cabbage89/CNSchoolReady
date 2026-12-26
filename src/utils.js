export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function sample(arr, n) {
  return shuffle(arr).slice(0, Math.min(n, arr.length))
}

export function stripTone(pinyin) {
  return (pinyin || '')
    .toLowerCase()
    .replace(/[āáǎà]/g, 'a')
    .replace(/[ēéěè]/g, 'e')
    .replace(/[īíǐì]/g, 'i')
    .replace(/[ōóǒò]/g, 'o')
    .replace(/[ūúǔù]/g, 'u')
    .replace(/[ǖǘǚǜü]/g, 'v')
}

const DIGITS = '零一二三四五六七八九'
export function numberToChinese(n) {
  n = Number(n)
  if (Number.isNaN(n)) return ''
  if (n < 0) return '负' + numberToChinese(-n)
  if (n < 10) return DIGITS[n]
  if (n < 20) return '十' + (n % 10 ? DIGITS[n % 10] : '')
  if (n < 100) return DIGITS[Math.floor(n / 10)] + '十' + (n % 10 ? DIGITS[n % 10] : '')
  if (n < 1000) {
    const h = Math.floor(n / 100), r = n % 100
    return DIGITS[h] + '百' + (r === 0 ? '' : r < 10 ? '零' + DIGITS[r] : numberToChinese(r))
  }
  return String(n)
}

export function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
