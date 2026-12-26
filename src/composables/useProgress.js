import { reactive, computed, watch } from 'vue'

const KEY = 'kids-guide-progress-v1'

function initial() {
  return {
    stars: 0,
    learnedHanzi: [],
    learnedPinyin: [],
    learnedWords: [],
    learnedSentences: [],
    mathLevels: {},
    practice: {},
    wrongMath: [],
    dailyCount: 0,
    lastDay: '',
  }
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return initial()
    return { ...initial(), ...JSON.parse(raw) }
  } catch {
    return initial()
  }
}

const state = reactive(load())

const today = new Date().toISOString().slice(0, 10)
if (state.lastDay !== today) {
  state.lastDay = today
  state.dailyCount = 0
}

watch(state, (v) => {
  try { localStorage.setItem(KEY, JSON.stringify(v)) } catch { /* ignore quota */ }
}, { deep: true })

const badges = computed(() => [
  { id: 'first', icon: '🌟', name: '启程之星', desc: '获得第一颗星', got: state.stars >= 1 },
  { id: 'star30', icon: '🏅', name: '集星小能手', desc: '收集 30 颗星', got: state.stars >= 30 },
  { id: 'star100', icon: '👑', name: '闪亮大学霸', desc: '收集 100 颗星', got: state.stars >= 100 },
  { id: 'hanzi20', icon: '📖', name: '识字小先锋', desc: '学会 20 个汉字', got: state.learnedHanzi.length >= 20 },
  { id: 'hanzi100', icon: '📚', name: '识字小达人', desc: '学会 100 个汉字', got: state.learnedHanzi.length >= 100 },
  { id: 'pinyin10', icon: '🔤', name: '拼音小喇叭', desc: '学会 10 个拼音', got: state.learnedPinyin.length >= 10 },
  { id: 'word20', icon: '🍎', name: '单词小明星', desc: '学会 20 个英文词', got: state.learnedWords.length >= 20 },
  { id: 'math3', icon: '🧮', name: '算术小勇士', desc: '完成 3 个数学关卡', got: Object.keys(state.mathLevels).length >= 3 },
])

export function useProgress() {
  function addStar(n = 1) {
    state.stars += n
    state.dailyCount += n
  }

  function toggleLearned(listName, id, withStar = true) {
    const list = state[listName]
    const i = list.indexOf(id)
    if (i >= 0) {
      list.splice(i, 1)
      return false
    }
    list.push(id)
    if (withStar) addStar(1)
    return true
  }

  function isLearned(listName, id) {
    return state[listName].includes(id)
  }

  function recordPractice(module, correct, total) {
    const p = state.practice[module] || { rounds: 0, questions: 0, correct: 0 }
    p.rounds += 1
    p.questions += total
    p.correct += correct
    state.practice[module] = p
    addStar(correct)
  }

  function recordMathLevel(levelId, score, total) {
    const prev = state.mathLevels[levelId] || 0
    if (score > prev) state.mathLevels[levelId] = score
    addStar(score)
  }

  function addWrongMath(item) {
    const key = `${item.a}${item.op}${item.b}`
    if (!state.wrongMath.includes(key)) state.wrongMath.push(key)
    if (state.wrongMath.length > 60) state.wrongMath.shift()
  }

  function clearWrongMath() { state.wrongMath = [] }

  function reset() {
    Object.assign(state, initial())
  }

  return { state, badges, addStar, toggleLearned, isLearned, recordPractice, recordMathLevel, addWrongMath, clearWrongMath, reset }
}
