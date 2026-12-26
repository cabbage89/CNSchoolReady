<script setup>
import { ref, watch } from 'vue'
import SoundButton from '../SoundButton.vue'
import PracticeSummary from '../PracticeSummary.vue'
import { useProgress } from '../../composables/useProgress'
import { useSound } from '../../composables/useSound'
import { useSpeech } from '../../composables/useSpeech'
import { hanziItems } from '../../data/hanziIndex'
import { allPinyinLessons } from '../../data/pinyin'
import { shuffle, stripTone } from '../../utils'

const { state, recordPractice } = useProgress()
const sound = useSound()
const { speak } = useSpeech()

const modes = [
  { id: 'py2hz', icon: '🔤', label: '看拼音选汉字' },
  { id: 'audio2hz', icon: '👂', label: '听声音选汉字' },
  { id: 'hz2py', icon: '✍️', label: '看汉字选拼音' },
  { id: 'pinyin', icon: '🌟', label: '拼音小测验' },
]
const mode = ref('py2hz')
const scope = ref('level1')
const started = ref(false)
const questions = ref([])
const idx = ref(0)
const chosen = ref(null)
const score = ref(0)
const finished = ref(false)

const current = () => questions.value[idx.value]

function buildPool() {
  if (scope.value === 'all') return hanziItems
  if (scope.value === 'learned') {
    const learned = hanziItems.filter(x => state.learnedHanzi.includes(x.c))
    return learned.length >= 4 ? learned : hanziItems.slice(0, 120)
  }
  if (scope.value === 'both') {
    const learned = hanziItems.filter(x => state.learnedHanzi.includes(x.c))
    return [...learned, ...hanziItems.slice(0, 120)]
  }
  return hanziItems.slice(0, 300)
}

function buildHanziQuestion(type, pool) {
  const target = pool[Math.floor(Math.random() * pool.length)]
  const targetPlain = stripTone(target.p)
  const distractors = []
  const candidates = shuffle(pool.filter(x => stripTone(x.p) !== targetPlain && x.c !== target.c))
  for (const c of candidates) {
    if (!distractors.some(d => d.c === c.c)) distractors.push(c)
    if (distractors.length === 3) break
  }
  // 兜底：若字库太小，从全字表补足
  for (const c of shuffle(hanziItems)) {
    if (distractors.length === 3) break
    if (c.c !== target.c && !distractors.some(d => d.c === c.c) && stripTone(c.p) !== targetPlain) distractors.push(c)
  }
  const options = shuffle([target, ...distractors])
  return { type, target, options, answer: target.c }
}

function buildPinyinQuestion() {
  const lessons = allPinyinLessons().filter(x => x.word)
  const target = lessons[Math.floor(Math.random() * lessons.length)]
  const distractors = shuffle(lessons.filter(x => x.p !== target.p)).slice(0, 3)
  return {
    type: 'pinyin',
    target,
    options: shuffle([target, ...distractors]),
    answer: target.p,
  }
}

function start() {
  sound.click()
  const pool = buildPool()
  questions.value = Array.from({ length: 10 }, () =>
    mode.value === 'pinyin' ? buildPinyinQuestion() : buildHanziQuestion(mode.value, pool)
  )
  idx.value = 0
  chosen.value = null
  score.value = 0
  finished.value = false
  started.value = true
  autoSpeak()
}

function autoSpeak() {
  const q = current()
  if (!q) return
  if (q.type === 'audio2hz') speak(q.target.c, 'zh-CN', 0.75)
  if (q.type === 'pinyin') speak(q.target.word, 'zh-CN', 0.8)
}

function answer(opt) {
  if (chosen.value !== null) return
  const q = current()
  const key = q.type === 'hz2py' || q.type === 'pinyin' ? opt.p : opt.c
  chosen.value = key
  const ok = key === q.answer
  if (ok) { score.value++; sound.correct() }
  else sound.wrong()
}

function next() {
  sound.click()
  if (idx.value >= questions.value.length - 1) {
    started.value = false
    finished.value = true
    recordPractice('chinese', score.value, questions.value.length)
    sound.finish()
  } else {
    idx.value++
    chosen.value = null
    autoSpeak()
  }
}

watch([mode, scope], () => { started.value = false; finished.value = false })
</script>

<template>
  <div>
    <template v-if="!started && !finished">
      <div class="setup card">
        <h3 class="section-title">🎯 语文练习场</h3>
        <p class="section-sub">每轮 10 题，答对一题得一颗星 ⭐，可以反复练习哦</p>

        <div class="field">
          <label>① 选择题型</label>
          <div class="option-grid">
            <button v-for="m in modes" :key="m.id" class="pick-card" :class="{ on: mode === m.id }" @click="sound.click(); mode = m.id">
              <span>{{ m.icon }}</span><strong>{{ m.label }}</strong>
            </button>
          </div>
        </div>

        <div v-if="mode !== 'pinyin'" class="field">
          <label>② 选择字库范围</label>
          <div class="range-row">
            <button v-for="s in [
              { id: 'level1', label: '🌱 第 1 关（启蒙 300 字）' },
              { id: 'learned', label: '⭐ 我已学会的字' },
              { id: 'both', label: '🌱 + ⭐ 混合' },
              { id: 'all', label: '📚 全部 3000 字' },
            ]" :key="s.id" class="range-btn" :class="{ on: scope === s.id }" @click="sound.click(); scope = s.id">{{ s.label }}</button>
          </div>
        </div>

        <button class="btn btn-chinese start-btn" @click="start">🚀 开始挑战</button>
      </div>
    </template>

    <template v-else-if="started">
      <div class="quiz card">
        <div class="quiz-top">
          <span>第 {{ idx + 1 }} / {{ questions.length }} 题</span>
          <span>⭐ {{ score }}</span>
        </div>
        <div class="progress-track"><div class="progress-fill" :class="{ chinese: true }" :style="{ width: ((idx + (chosen !== null ? 1 : 0)) / questions.length * 100) + '%' }"></div></div>

        <div class="prompt">
          <template v-if="current().type === 'py2hz'">
            <p class="question-label">哪个字读作这个拼音？</p>
            <div class="pinyin-box big">{{ current().target.p }}</div>
            <SoundButton :text="current().target.c" label="再听一次" />
          </template>
          <template v-else-if="current().type === 'audio2hz'">
            <p class="question-label">听一听，选出正确的汉字</p>
            <button class="listen-big" @click="speak(current().target.c, 'zh-CN', 0.75)">🔊 点我听声音</button>
          </template>
          <template v-else-if="current().type === 'hz2py'">
            <p class="question-label">这个字读什么？</p>
            <div class="big-hz">{{ current().target.c }}</div>
          </template>
          <template v-else>
            <p class="question-label">听一听，选出正确的拼音</p>
            <div class="prompt-word">{{ current().target.emoji }} {{ current().target.word }}</div>
            <SoundButton :text="current().target.word" label="听读音" />
          </template>
        </div>

        <div class="choices">
          <button v-for="opt in current().options" :key="opt.c || opt.p"
            class="choice-btn"
            :class="{
              right: chosen !== null && (opt.c || opt.p) === current().answer,
              wrong: chosen === (opt.c || opt.p) && chosen !== current().answer,
            }"
            @click="answer(opt)">
            <template v-if="current().type === 'py2hz' || current().type === 'audio2hz'">{{ opt.c }}</template>
            <template v-else>{{ opt.p }}</template>
          </button>
        </div>

        <div v-if="chosen !== null" class="feedback" :class="{ ok: chosen === current().answer }">
          <div class="fb-text">
            <strong>{{ chosen === current().answer ? '🎉 答对啦！' : '💪 差一点点～' }}</strong>
            <span v-if="current().type !== 'pinyin'">
              {{ current().target.c }}（{{ current().target.p }}）<template v-if="current().target.w.length">：{{ current().target.w[0] }}</template>
            </span>
            <span v-else>{{ current().target.p }} → {{ current().target.word }}</span>
          </div>
          <div class="fb-actions">
            <SoundButton :text="current().type === 'pinyin' ? current().target.word : (current().target.w[0] || current().target.c)" round />
            <button class="btn btn-chinese btn-sm" @click="next">{{ idx === questions.length - 1 ? '看成绩 🏆' : '下一题 ➡️' }}</button>
          </div>
        </div>
      </div>
    </template>

    <PracticeSummary v-else :score="score" :total="questions.length" :stars="score" title="语文小状元！" @again="start" @home="finished = false" />
  </div>
</template>

<style scoped>
.setup { max-width: 780px; margin: 0 auto; }
.field { margin-bottom: 22px; }
.field > label { display: block; font-size: 17px; font-weight: 900; margin-bottom: 10px; }
.option-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
.pick-card { background: #fffaf0; border: 3px solid #f3e3c8; border-radius: 16px; padding: 14px 10px; display: flex; flex-direction: column; align-items: center; gap: 5px; }
.pick-card span { font-size: 28px; }
.pick-card strong { font-size: 15px; }
.pick-card.on { border-color: var(--chinese); background: var(--chinese-light); box-shadow: 0 4px 0 #ffd3c3; }
.range-row { display: flex; flex-wrap: wrap; gap: 8px; }
.range-btn { background: #fffaf0; border: 2px solid #f3e3c8; border-radius: 12px; padding: 9px 14px; font-weight: 800; font-size: 14px; }
.range-btn.on { background: var(--chinese); border-color: var(--chinese); color: #fff; }
.start-btn { width: 100%; font-size: 19px; padding: 16px; }

.quiz { max-width: 680px; margin: 0 auto; }
.quiz-top { display: flex; justify-content: space-between; font-weight: 900; font-size: 16px; margin-bottom: 10px; }
.progress-fill.chinese { background: var(--chinese); }
.prompt { text-align: center; padding: 24px 10px 18px; }
.question-label { font-size: 17px; font-weight: 800; color: var(--ink-soft); margin: 0 0 14px; }
.pinyin-box.big { font-size: 50px; min-width: 190px; height: 100px; }
.big-hz { font-size: 100px; font-weight: 900; font-family: 'KaiTi', 'STKaiti', serif; line-height: 1.2; }
.prompt-word { font-size: 40px; font-weight: 900; margin-bottom: 12px; }
.listen-big { background: var(--chinese-light); border: 3px solid #ffc9b5; border-radius: 22px; padding: 20px 34px; font-size: 24px; font-weight: 900; color: var(--chinese-dark); box-shadow: 0 6px 0 #ffc9b5; }
.listen-big:active { transform: translateY(4px); box-shadow: none; }
.choices { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.choice-btn {
  background: #fff; border: 3px solid #f0dfc7; border-radius: 18px; padding: 14px;
  font-size: 40px; font-weight: 900; color: var(--ink); box-shadow: 0 5px 0 #f0dfc7;
  font-family: 'KaiTi', 'STKaiti', 'Comic Sans MS', var(--font);
}
.choice-btn:active { transform: translateY(3px); box-shadow: none; }
.choice-btn.right { background: #dff9ea; border-color: #35c98c; color: #0e8c5d; box-shadow: 0 5px 0 #35c98c; }
.choice-btn.wrong { background: #ffe6e0; border-color: #ff8a70; color: #d95338; box-shadow: 0 5px 0 #ff8a70; }
.feedback { margin-top: 18px; background: #fff4e6; border: 2px solid #ffdcb0; border-radius: 16px; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.feedback.ok { background: #e9fbf2; border-color: #a6e8ca; }
.fb-text { display: flex; flex-direction: column; gap: 3px; font-weight: 800; font-size: 16px; }
.fb-text strong { font-size: 18px; }
.fb-actions { display: flex; align-items: center; gap: 10px; margin-left: auto; }
@media (max-width: 520px) { .choice-btn { font-size: 30px; } }
</style>
