<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import MathVisual from './MathVisual.vue'
import PracticeSummary from '../PracticeSummary.vue'
import SoundButton from '../SoundButton.vue'
import { mathLevels, makeChoices, formatQuestion, spokenQuestion, SYMBOL_NAME } from '../../data/math-config'
import { useProgress } from '../../composables/useProgress'
import { useSound } from '../../composables/useSound'
import { useSpeech } from '../../composables/useSpeech'
import { shuffle } from '../../utils'

const { state, recordMathLevel, recordPractice, addWrongMath, clearWrongMath } = useProgress()
const sound = useSound()
const { speak } = useSpeech()

const inputMode = ref(false)
const showVisual = ref(true)
const activeLevel = ref(null) // null=选关, 'wrong'=错题本
const questions = ref([])
const idx = ref(0)
const chosen = ref(null)
const typed = ref('')
const score = ref(0)
const finished = ref(false)
const hintShown = ref(false)

const current = () => questions.value[idx.value]
const isWrongBook = computed(() => activeLevel.value === 'wrong')
const levelInfo = computed(() => mathLevels.find(l => l.id === activeLevel.value))

function startLevel(id) {
  sound.click()
  activeLevel.value = id
  hintShown.value = false
  if (id === 'wrong') {
    const parsed = state.wrongMath.map((s) => {
      const m = s.match(/^(\d+)([+\-×÷])(\d+)$/)
      if (!m) return null
      const a = Number(m[1]), op = m[2], b = Number(m[3])
      const answer = op === '+' ? a + b : op === '-' ? a - b : op === '×' ? a * b : a / b
      return { a, b, op, answer }
    }).filter(Boolean)
    questions.value = shuffle(parsed).slice(0, 10)
    if (!questions.value.length) { activeLevel.value = null; return }
  } else {
    const gen = mathLevels.find(l => l.id === id).gen
    questions.value = Array.from({ length: 10 }, () => gen())
  }
  idx.value = 0
  chosen.value = null
  typed.value = ''
  score.value = 0
  finished.value = false
}

function choicesFor(q) {
  return shuffle(makeChoices(q.answer))
}

function submitAnswer(val) {
  if (chosen.value !== null) return
  const q = current()
  const answer = Number(val)
  chosen.value = answer
  if (answer === q.answer) { score.value++; sound.correct() }
  else { sound.wrong(); addWrongMath(q) }
}

function pressDigit(d) {
  if (chosen.value !== null) return
  sound.click()
  if (typed.value.length < 4) typed.value += d
}
function backspace() { typed.value = typed.value.slice(0, -1); sound.click() }
function submitTyped() {
  if (typed.value === '') return
  submitAnswer(Number(typed.value))
}
function onKey(e) {
  if (activeLevel.value === null || finished.value || !inputMode.value) return
  if (chosen.value !== null) { if (e.key === 'Enter') next(); return }
  if (/^[0-9]$/.test(e.key)) pressDigit(e.key)
  else if (e.key === 'Backspace') backspace()
  else if (e.key === 'Enter') submitTyped()
}
onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))

function next() {
  sound.click()
  if (idx.value >= questions.value.length - 1) {
    finished.value = true
    if (isWrongBook.value) recordPractice('math-wrong', score.value, questions.value.length)
    else recordMathLevel(activeLevel.value, score.value, questions.value.length)
    sound.finish()
  } else {
    idx.value++
    chosen.value = null
    typed.value = ''
    hintShown.value = false
  }
}

function hintText(q) {
  if (q.op === '+') return q.a + q.b <= 10 ? `从 ${q.a} 接着往后数 ${q.b} 个，试试看！` : '试试凑十法：先把一个数补成 10'
  if (q.op === '-') return `划掉 ${q.b} 个，数一数还剩几个`
  if (q.op === '×') return `${q.a} × ${q.b} 就是 ${q.a} 个 ${q.b} 相加，背一背口诀～`
  if (q.op === '÷') return `想一想：几 × ${q.b} = ${q.a}？`
  return '一步一步算：先乘除，后加减'
}
</script>

<template>
  <div>
    <template v-if="activeLevel === null">
      <div class="intro card">
        <h3>🏔️ 数学闯关地图</h3>
        <p>从 10 以内加法开始，一关一关往上闯！每关 10 题，答对就收集 ⭐</p>
        <div class="settings">
          <span class="setting-label">答题方式：</span>
          <button class="set-btn" :class="{ on: !inputMode }" @click="sound.click(); inputMode = false">🔘 选一选</button>
          <button class="set-btn" :class="{ on: inputMode }" @click="sound.click(); inputMode = true">⌨️ 填数字</button>
          <span class="setting-label sep">看图提示：</span>
          <button class="set-btn" :class="{ on: showVisual }" @click="sound.click(); showVisual = !showVisual">{{ showVisual ? '✅ 打开' : '⬜ 关闭' }}</button>
        </div>
      </div>

      <div class="level-grid">
        <button v-for="lv in mathLevels" :key="lv.id" class="level-card card" @click="startLevel(lv.id)">
          <div class="lv-top"><span class="lv-group">{{ lv.group }}</span><span class="lv-emoji">{{ lv.emoji }}</span></div>
          <strong>{{ lv.name }}</strong>
          <div class="lv-foot">
            <span v-if="state.mathLevels[lv.id] !== undefined" class="best">🏆 最好 {{ state.mathLevels[lv.id] }}/10</span>
            <span v-else>点我开始闯关 ➡️</span>
          </div>
        </button>
        <button v-if="state.wrongMath.length" class="level-card card wrong-card" @click="startLevel('wrong')">
          <div class="lv-top"><span class="lv-group">复习</span><span class="lv-emoji">📕</span></div>
          <strong>错题本（{{ state.wrongMath.length }} 题）</strong>
          <div class="lv-foot">把不会的题再练一次</div>
        </button>
      </div>
      <button v-if="state.wrongMath.length" class="clear-wrong" @click="clearWrongMath(); sound.click()">清空错题本</button>
    </template>

    <template v-else-if="!finished">
      <div class="quiz card">
        <div class="quiz-top">
          <button class="back-btn" @click="sound.click(); activeLevel = null">⬅️ 关卡</button>
          <span class="lv-title">{{ isWrongBook ? '📕 错题复习' : `${levelInfo.emoji} ${levelInfo.name}` }}</span>
          <span>第 {{ idx + 1 }}/{{ questions.length }} 题 · ⭐ {{ score }}</span>
        </div>
        <div class="progress-track"><div class="progress-fill math-fill" :style="{ width: ((idx + (chosen !== null ? 1 : 0)) / questions.length * 100) + '%' }"></div></div>

        <div class="question-box">
          <div class="equation">{{ formatQuestion(current()) }}</div>
          <div class="q-tools">
            <SoundButton :text="spokenQuestion(current())" label="读题目" />
            <button class="hint-btn" @click="sound.click(); hintShown = true">💡 小提示</button>
          </div>
          <p v-if="hintShown" class="hint-text">{{ hintText(current()) }}</p>
        </div>

        <MathVisual v-if="showVisual && ['+', '-', '×', '÷'].includes(current().op)" :q="current()" :reveal="chosen !== null" />

        <div v-if="!inputMode" class="choices">
          <button v-for="v in choicesFor(current())" :key="v" class="choice-btn"
            :class="{ right: chosen !== null && v === current().answer, wrong: chosen === v && chosen !== current().answer }"
            @click="submitAnswer(v)">{{ v }}</button>
        </div>
        <div v-else class="num-pad">
          <div class="typed-box">{{ typed || '?' }}</div>
          <div class="pad-grid">
            <button v-for="n in [1,2,3,4,5,6,7,8,9]" :key="n" class="pad-key" @click="pressDigit(String(n))">{{ n }}</button>
            <button class="pad-key key-del" @click="backspace">⌫</button>
            <button class="pad-key" @click="pressDigit('0')">0</button>
            <button class="pad-key key-ok" @click="submitTyped">✅</button>
          </div>
        </div>

        <div v-if="chosen !== null" class="feedback" :class="{ ok: chosen === current().answer }">
          <div class="fb-text">
            <strong>{{ chosen === current().answer ? '🎉 答对啦！真棒' : `💪 正确答案是 ${current().answer}` }}</strong>
            <span>{{ current().a }} {{ SYMBOL_NAME[current().op] || '' }} {{ current().b }} = {{ current().answer }}</span>
          </div>
          <button class="btn btn-math btn-sm" @click="next">{{ idx === questions.length - 1 ? '看成绩 🏆' : '下一题 ➡️' }}</button>
        </div>
      </div>
    </template>

    <PracticeSummary v-else :score="score" :total="questions.length" :stars="score"
      :title="isWrongBook ? '错题攻克啦！' : '数学小勇士！'" @again="startLevel(activeLevel)" @home="activeLevel = null" />
  </div>
</template>

<style scoped>
.intro { padding: 16px 22px; margin-bottom: 18px; background: #eff8ff; border: 2px solid #c9e6ff; }
.intro h3 { margin: 0 0 4px; font-size: 19px; }
.intro p { margin: 0 0 12px; color: var(--ink-soft); font-weight: 600; font-size: 14px; }
.settings { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.setting-label { font-weight: 900; font-size: 14px; }
.setting-label.sep { margin-left: 12px; }
.set-btn { background: #fff; border: 2px solid #cfe5fa; border-radius: 10px; padding: 6px 12px; font-weight: 800; font-size: 13px; }
.set-btn.on { background: var(--math); border-color: var(--math); color: #fff; }
.level-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 14px; }
.level-card { text-align: left; padding: 16px; display: flex; flex-direction: column; gap: 8px; }
.level-card strong { font-size: 18px; }
.lv-top { display: flex; justify-content: space-between; align-items: center; }
.lv-group { font-size: 12px; font-weight: 900; color: #1d70c4; background: var(--math-light); border-radius: 8px; padding: 4px 9px; }
.lv-emoji { font-size: 26px; }
.lv-foot { font-size: 13px; color: var(--ink-soft); font-weight: 800; }
.best { color: #14946a; }
.wrong-card { border: 3px solid #ffd1c4; background: #fff6f3; }
.clear-wrong { display: block; margin: 16px auto 0; background: none; color: var(--ink-soft); font-weight: 700; text-decoration: underline; }

.quiz { max-width: 680px; margin: 0 auto; }
.quiz-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-weight: 900; margin-bottom: 10px; flex-wrap: wrap; }
.back-btn { background: #edf6ff; border: 2px solid #cfe5fa; border-radius: 10px; padding: 6px 12px; font-size: 13px; font-weight: 800; }
.lv-title { color: var(--math-dark); font-size: 17px; }
.math-fill { background: var(--math); }
.question-box { text-align: center; padding: 12px 0 16px; }
.equation { font-size: 62px; font-weight: 900; letter-spacing: 4px; margin-bottom: 12px; }
.q-tools { display: flex; gap: 10px; justify-content: center; align-items: center; }
.hint-btn { background: #fff6d9; border: 2px solid #ffe29a; border-radius: 12px; padding: 8px 14px; font-weight: 800; color: #9e6b00; }
.hint-text { margin: 10px auto 0; max-width: 440px; background: #fff9e6; border-radius: 12px; padding: 8px 12px; font-weight: 800; font-size: 14px; color: #9e6b00; }
.visual { margin-bottom: 16px; }
.choices { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.choice-btn { background: #fff; border: 3px solid #d7e9fa; border-radius: 18px; padding: 14px; font-size: 40px; font-weight: 900; color: var(--ink); box-shadow: 0 5px 0 #d7e9fa; }
.choice-btn:active { transform: translateY(3px); box-shadow: none; }
.choice-btn.right { background: #dff9ea; border-color: #35c98c; color: #0e8c5d; box-shadow: 0 5px 0 #35c98c; }
.choice-btn.wrong { background: #ffe6e0; border-color: #ff8a70; color: #d95338; box-shadow: 0 5px 0 #ff8a70; }
.num-pad { max-width: 320px; margin: 0 auto; }
.typed-box { background: #f2f9ff; border: 3px solid #cfe5fa; border-radius: 16px; text-align: center; font-size: 46px; font-weight: 900; padding: 6px; margin-bottom: 12px; min-height: 74px; }
.pad-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.pad-key { background: #fff; border: 2px solid #d7e9fa; border-radius: 14px; padding: 14px; font-size: 24px; font-weight: 900; box-shadow: 0 4px 0 #d7e9fa; }
.pad-key:active { transform: translateY(3px); box-shadow: none; }
.key-ok { background: var(--math); border-color: var(--math); color: #fff; box-shadow: 0 4px 0 var(--math-dark); }
.feedback { margin-top: 16px; background: #fff4e6; border: 2px solid #ffdcb0; border-radius: 16px; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
.feedback.ok { background: #e9fbf2; border-color: #a6e8ca; }
.fb-text { display: flex; flex-direction: column; gap: 3px; font-weight: 800; }
</style>
