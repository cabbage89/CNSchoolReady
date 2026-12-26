import { randInt, numberToChinese } from '../utils'

export const SYMBOL_NAME = { '+': '加', '-': '减', '×': '乘', '÷': '除以' }

export const operations = [
  {
    id: 'add', symbol: '+', name: '加法', emoji: '➕', color: '#ff7856',
    title: '把东西合起来，就是加法',
    example: () => ({ a: 3, b: 2, op: '+', answer: 5 }),
    tip: '👉 数一数：先有 3 个苹果，又拿来 2 个，合起来一共是 5 个！可以用「凑十法」：把 9 补成 10 更好算哦。',
    steps: ['先数左边有几个', '再接着往后数右边几个', '数到几，答案就是几'],
  },
  {
    id: 'sub', symbol: '-', name: '减法', emoji: '➖', color: '#3d9dff',
    title: '拿走一些，剩下多少就是减法',
    example: () => { const a = randInt(5, 10), b = randInt(1, a - 1); return { a, b, op: '-', answer: a - b } },
    tip: '👉 一共有 5 个苹果，吃掉 2 个，还剩 3 个！可以用「破十法」：先从 10 里减，再加回剩下的。',
    steps: ['先数一共有几个', '划掉要拿走的那几个', '数剩下的就是答案'],
  },
  {
    id: 'mul', symbol: '×', name: '乘法', emoji: '✖️', color: '#2ec99b',
    title: '几个一样的数连加，就是乘法',
    example: () => { const a = randInt(2, 4), b = randInt(2, 5); return { a, b, op: '×', answer: a * b } },
    tip: '👉 3 × 4 表示「3 个 4 相加」：4 + 4 + 4 = 12。背熟乘法口诀，算得又快又准！',
    steps: ['看清楚有几组', '每组有几个', '把每组的数量加起来，或背口诀'],
  },
  {
    id: 'div', symbol: '÷', name: '除法', emoji: '➗', color: '#9b7bff',
    title: '平均分给小伙伴，就是除法',
    example: () => { const b = randInt(2, 4), ans = randInt(2, 5); return { a: b * ans, b, op: '÷', answer: ans } },
    tip: '👉 12 ÷ 3 表示把 12 个苹果平均分到 3 个盘子里，每盘 4 个。想一想：几乘以 3 等于 12？',
    steps: ['数一数总共有几个', '看清要平均分成几份', '想乘法口诀：几 × 份数 = 总数'],
  },
]

export const mathLevels = [
  { id: 'add10', name: '10 以内加法', emoji: '🍎', group: '加法', op: '+', gen: () => { const a = randInt(1, 9), b = randInt(1, 10 - a); return { a, b, op: '+', answer: a + b } } },
  { id: 'sub10', name: '10 以内减法', emoji: '🧁', group: '减法', op: '-', gen: () => { const a = randInt(2, 10), b = randInt(1, a - 1); return { a, b, op: '-', answer: a - b } } },
  { id: 'add20', name: '20 以内进位加法', emoji: '🚗', group: '加法', op: '+', gen: () => { const a = randInt(5, 14), b = randInt(11 - a + 2, 20 - a); return { a, b, op: '+', answer: a + b } } },
  { id: 'sub20', name: '20 以内退位减法', emoji: '🎈', group: '减法', op: '-', gen: () => { const a = randInt(11, 20), b = randInt(a - 9, Math.min(9, a - 1)); return { a, b, op: '-', answer: a - b } } },
  { id: 'add100', name: '100 以内加法', emoji: '🚌', group: '加法', op: '+', gen: () => { const a = randInt(10, 60), b = randInt(10, Math.min(60, 100 - a)); return { a, b, op: '+', answer: a + b } } },
  { id: 'sub100', name: '100 以内减法', emoji: '🍬', group: '减法', op: '-', gen: () => { const a = randInt(30, 100), b = randInt(10, a - 1); return { a, b, op: '-', answer: a - b } } },
  { id: 'mul25', name: '2～5 乘法口诀', emoji: '🐸', group: '乘法', op: '×', gen: () => { const a = randInt(2, 5), b = randInt(2, 5); return { a, b, op: '×', answer: a * b } } },
  { id: 'mul69', name: '6～9 乘法口诀', emoji: '🦁', group: '乘法', op: '×', gen: () => { const a = randInt(6, 9), b = randInt(2, 9); return { a, b, op: '×', answer: a * b } } },
  { id: 'divTable', name: '表内除法', emoji: '🍽️', group: '除法', op: '÷', gen: () => { const b = randInt(2, 9), ans = randInt(2, 9); return { a: b * ans, b, op: '÷', answer: ans } } },
  { id: 'mixAddSub', name: '加减混合', emoji: '🎢', group: '混合', op: '±', gen: () => {
    const a = randInt(5, 15), b = randInt(1, a), c = randInt(1, 10)
    return { a, b, c, op: '+-', answer: a - b + c, expr: `${a} - ${b} + ${c}` }
  } },
  { id: 'mixMul', name: '乘加乘减', emoji: '🧩', group: '混合', op: '×±', gen: () => {
    const a = randInt(2, 9), b = randInt(2, 9), c = randInt(1, 12)
    const plus = Math.random() > 0.4
    const answer = a * b + (plus ? c : -c)
    return { a, b, c, op: plus ? '×+' : '×-', answer, plus, expr: `${a} × ${b} ${plus ? '+' : '-'} ${c}` }
  } },
  { id: 'challenge', name: '四则大挑战', emoji: '🏆', group: '混合', op: '★', gen: () => {
    const kind = randInt(0, 3)
    if (kind === 0) { const a = randInt(10, 50), b = randInt(10, 50); return { a, b, op: '+', answer: a + b } }
    if (kind === 1) { const a = randInt(30, 99), b = randInt(5, a - 1); return { a, b, op: '-', answer: a - b } }
    if (kind === 2) { const a = randInt(3, 9), b = randInt(3, 9); return { a, b, op: '×', answer: a * b } }
    const b = randInt(2, 9), ans = randInt(2, 9); return { a: b * ans, b, op: '÷', answer: ans }
  } },
]

export function makeChoices(answer) {
  const set = new Set([answer])
  const spread = answer <= 10 ? 5 : answer <= 30 ? 10 : 15
  while (set.size < 4) {
    const delta = randInt(1, spread) * (Math.random() > 0.5 ? 1 : -1)
    const v = answer + delta
    if (v >= 0 && v <= 200) set.add(v)
  }
  return [...set].sort((a, b) => a - b)
}

export function formatQuestion(q) {
  if (q.expr) return `${q.expr} = ?`
  return `${q.a} ${q.op} ${q.b} = ?`
}

export function spokenQuestion(q) {
  if (q.op === '+-') return `${numberToChinese(q.a)}减${numberToChinese(q.b)}加${numberToChinese(q.c)}等于几`
  if (q.op === '×+') return `${numberToChinese(q.a)}乘${numberToChinese(q.b)}加${numberToChinese(q.c)}等于几`
  if (q.op === '×-') return `${numberToChinese(q.a)}乘${numberToChinese(q.b)}减${numberToChinese(q.c)}等于几`
  return `${numberToChinese(q.a)}${SYMBOL_NAME[q.op]}${numberToChinese(q.b)}等于几`
}
