<script setup>
import { ref, watch } from 'vue'
import SoundButton from '../SoundButton.vue'
import PracticeSummary from '../PracticeSummary.vue'
import { nounCategories, allNouns, allSentences } from '../../data/english'
import { useProgress } from '../../composables/useProgress'
import { useSound } from '../../composables/useSound'
import { useSpeech } from '../../composables/useSpeech'
import { shuffle, sample } from '../../utils'

const { recordPractice } = useProgress()
const sound = useSound()
const { speak } = useSpeech()

const modes = [
  { id: 'pic2word', icon: '🖼️', label: '看图选单词' },
  { id: 'audio2word', icon: '👂', label: '听音选单词' },
  { id: 'zh2word', icon: '🇨🇳', label: '中文找英文' },
  { id: 'fill', icon: '✏️', label: '句子填空' },
  { id: 'scene', icon: '💬', label: '情景对话' },
]
const mode = ref('pic2word')
const category = ref('all')
const started = ref(false)
const questions = ref([])
const idx = ref(0)
const chosen = ref(null)
const score = ref(0)
const finished = ref(false)

// 适合填空的句子（句子中正好含有所学名词单数）
const fillPairs = [
  ['m5', 'dog'], ['sc2', 'book'], ['sc3', 'pencil'], ['f3', 'apple'],
  ['p4', 'tree'], ['p5', 'bike'], ['z1', 'panda'], ['z2', 'elephant'],
  ['z3', 'monkey'], ['c1', 'apple'], ['c3', 'ball'], ['c4', 'cat'],
].map(([sid, wid]) => ({
  sentence: allSentences.find(s => s.id === sid),
  word: allNouns.find(w => w.id === wid),
})).filter(x => x.sentence && x.word)

const current = () => questions.value[idx.value]

function wordPool() {
  if (category.value === 'all') return allNouns
  const c = nounCategories.find(x => x.id === category.value)
  return c ? c.words.map(x => ({ ...x, category: c.name, categoryId: c.id })) : allNouns
}

function makeWordQuestion(type) {
  const pool = wordPool()
  const target = pool[Math.floor(Math.random() * pool.length)]
  let distractors = shuffle(pool.filter(x => x.en !== target.en)).slice(0, 3)
  if (distractors.length < 3) {
    distractors = shuffle(allNouns.filter(x => x.en !== target.en && !distractors.some(d => d.en === x.en))).slice(0, 3)
  }
  return { type, target, options: shuffle([target, ...distractors]), answer: target.en }
}

function makeFillQuestion() {
  const pair = fillPairs[Math.floor(Math.random() * fillPairs.length)]
  const distractors = sample(allNouns.filter(x => x.en !== pair.word.en && x.categoryId !== pair.word.categoryId), 3)
  const blanked = pair.sentence.en.replace(new RegExp(`\\b${pair.word.en}\\b`, 'i'), '_____')
  return {
    type: 'fill', target: pair.word, sentence: pair.sentence, blanked,
    options: shuffle([pair.word, ...distractors]), answer: pair.word.en,
  }
}

function makeSceneQuestion() {
  const target = allSentences[Math.floor(Math.random() * allSentences.length)]
  const distractors = sample(allSentences.filter(s => s.en !== target.en), 3)
  return { type: 'scene', target, options: shuffle([target, ...distractors]), answer: target.en }
}

function start() {
  sound.click()
  questions.value = Array.from({ length: 10 }, () => {
    if (mode.value === 'scene') return makeSceneQuestion()
    if (mode.value === 'fill') return makeFillQuestion()
    return makeWordQuestion(mode.value)
  })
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
  if (q.type === 'audio2word') speak(q.target.en, 'en-US', 0.75)
}

function answer(opt) {
  if (chosen.value !== null) return
  const text = qText(opt)
  chosen.value = text
  const ok = text === current().answer
  if (ok) { score.value++; sound.correct() }
  else sound.wrong()
  const q = current()
  if (q.type === 'fill') speak(q.sentence.en, 'en-US', 0.76)
  else if (q.type === 'scene') speak(q.target.en, 'en-US', 0.76)
  else speak(q.target.en, 'en-US', 0.78)
}

function qText(opt) {
  return opt.en || opt
}
function qKey(opt) {
  return opt.en || opt
}

function next() {
  sound.click()
  if (idx.value >= questions.value.length - 1) {
    started.value = false
    finished.value = true
    recordPractice('english', score.value, questions.value.length)
    sound.finish()
  } else {
    idx.value++
    chosen.value = null
    autoSpeak()
  }
}

watch([mode, category], () => { started.value = false; finished.value = false })
</script>

<template>
  <div>
    <template v-if="!started && !finished">
      <div class="setup card">
        <h3 class="section-title">🎯 英语练习场</h3>
        <p class="section-sub">听一听、选一选、填一填，每轮 10 题，答对得 ⭐</p>
        <div class="field">
          <label>① 选择题型</label>
          <div class="option-grid">
            <button v-for="m in modes" :key="m.id" class="pick-card" :class="{ on: mode === m.id }" @click="sound.click(); mode = m.id">
              <span>{{ m.icon }}</span><strong>{{ m.label }}</strong>
            </button>
          </div>
        </div>
        <div v-if="['pic2word', 'audio2word', 'zh2word'].includes(mode)" class="field">
          <label>② 单词范围</label>
          <div class="range-row">
            <button class="range-btn" :class="{ on: category === 'all' }" @click="sound.click(); category = 'all'">📚 全部名词</button>
            <button v-for="c in nounCategories" :key="c.id" class="range-btn" :class="{ on: category === c.id }" @click="sound.click(); category = c.id">{{ c.emoji }} {{ c.name }}</button>
          </div>
        </div>
        <button class="btn btn-english start-btn" @click="start">🚀 开始挑战</button>
      </div>
    </template>

    <template v-else-if="started">
      <div class="quiz card">
        <div class="quiz-top"><span>第 {{ idx + 1 }} / {{ questions.length }} 题</span><span>⭐ {{ score }}</span></div>
        <div class="progress-track"><div class="progress-fill english-fill" :style="{ width: ((idx + (chosen !== null ? 1 : 0)) / questions.length * 100) + '%' }"></div></div>

        <div class="prompt">
          <template v-if="current().type === 'pic2word'">
            <p class="question-label">这是什么？选出英文单词</p>
            <div class="big-emoji">{{ current().target.emoji }}</div>
            <div class="zh-hint">{{ current().target.zh }}</div>
            <SoundButton :text="current().target.en" lang="en-US" :rate="0.76" label="听发音" />
          </template>
          <template v-else-if="current().type === 'audio2word'">
            <p class="question-label">听一听，选出正确的单词</p>
            <button class="listen-big" @click="speak(current().target.en, 'en-US', 0.75)">🔊 点我听英文</button>
          </template>
          <template v-else-if="current().type === 'zh2word'">
            <p class="question-label">这个中文用英语怎么说？</p>
            <div class="big-emoji">{{ current().target.emoji }}</div>
            <div class="zh-hint">{{ current().target.zh }}</div>
          </template>
          <template v-else-if="current().type === 'fill'">
            <p class="question-label">选一个单词，把句子补充完整</p>
            <div class="fill-en">{{ current().blanked }}</div>
            <div class="zh-hint">{{ current().sentence.zh }}</div>
          </template>
          <template v-else>
            <p class="question-label">{{ current().target.emoji }} 这句话用英语怎么说？</p>
            <div class="zh-hint big">{{ current().target.zh }}</div>
          </template>
        </div>

        <div class="choices">
          <button v-for="opt in current().options" :key="qKey(opt)" class="choice-btn"
            :class="{ right: chosen !== null && qText(opt) === current().answer, wrong: chosen === qText(opt) && chosen !== current().answer }"
            @click="answer(opt)">
            <span v-if="current().type === 'scene'" class="opt-sentence">{{ qText(opt) }}</span>
            <template v-else>
              <span v-if="current().type === 'audio2word'" class="opt-emoji">{{ opt.emoji }}</span>
              <span>{{ qText(opt) }}</span>
            </template>
          </button>
        </div>

        <div v-if="chosen !== null" class="feedback" :class="{ ok: chosen === current().answer }">
          <div class="fb-text">
            <strong>{{ chosen === current().answer ? '🎉 Great job! 答对啦' : '💪 再记一记～' }}</strong>
            <span v-if="current().type === 'fill'">{{ current().sentence.en }}（{{ current().target.en }} = {{ current().target.zh }}）</span>
            <span v-else-if="current().type === 'scene'">{{ current().target.en }}</span>
            <span v-else>{{ current().target.en }} = {{ current().target.zh }}</span>
          </div>
          <div class="fb-actions">
            <SoundButton :text="current().type === 'fill' ? current().sentence.en : (current().type === 'scene' ? current().target.en : current().target.en)" lang="en-US" :rate="0.76" round />
            <button class="btn btn-english btn-sm" @click="next">{{ idx === questions.length - 1 ? '看成绩 🏆' : 'Next ➡️' }}</button>
          </div>
        </div>
      </div>
    </template>

    <PracticeSummary v-else :score="score" :total="questions.length" :stars="score" title="English Star!" @again="start" @home="finished = false" />
  </div>
</template>

<style scoped>
.setup { max-width: 780px; margin: 0 auto; }
.field { margin-bottom: 22px; }
.field > label { display: block; font-size: 17px; font-weight: 900; margin-bottom: 10px; }
.option-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; }
.pick-card { background: #f3fcf8; border: 3px solid #c8eddd; border-radius: 16px; padding: 14px 8px; display: flex; flex-direction: column; align-items: center; gap: 5px; }
.pick-card span { font-size: 28px; }
.pick-card strong { font-size: 14px; }
.pick-card.on { border-color: var(--english); background: var(--english-light); box-shadow: 0 4px 0 #a5e3cc; }
.range-row { display: flex; flex-wrap: wrap; gap: 8px; }
.range-btn { background: #f3fcf8; border: 2px solid #c8eddd; border-radius: 12px; padding: 8px 13px; font-weight: 800; font-size: 13px; }
.range-btn.on { background: var(--english); border-color: var(--english); color: #fff; }
.start-btn { width: 100%; font-size: 19px; padding: 16px; }
.quiz { max-width: 680px; margin: 0 auto; }
.quiz-top { display: flex; justify-content: space-between; font-weight: 900; font-size: 16px; margin-bottom: 10px; }
.english-fill { background: var(--english); }
.prompt { text-align: center; padding: 20px 10px 18px; }
.question-label { font-size: 17px; font-weight: 800; color: var(--ink-soft); margin: 0 0 12px; }
.big-emoji { font-size: 84px; line-height: 1.2; }
.zh-hint { font-size: 24px; font-weight: 900; color: #148e6a; margin: 6px 0 12px; }
.zh-hint.big { font-size: 30px; margin: 16px 0; }
.fill-en { font-size: 30px; font-weight: 900; font-family: 'Comic Sans MS', var(--font); }
.listen-big { background: var(--english-light); border: 3px solid #a9e7d1; border-radius: 22px; padding: 20px 34px; font-size: 24px; font-weight: 900; color: #118363; box-shadow: 0 6px 0 #a9e7d1; }
.listen-big:active { transform: translateY(4px); box-shadow: none; }
.choices { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.choice-btn { background: #fff; border: 3px solid #d4efe3; border-radius: 18px; padding: 14px; font-size: 28px; font-weight: 900; font-family: 'Comic Sans MS', var(--font); box-shadow: 0 5px 0 #d4efe3; display: flex; align-items: center; justify-content: center; gap: 8px; }
.choice-btn:active { transform: translateY(3px); box-shadow: none; }
.opt-emoji { font-size: 30px; }
.opt-sentence { font-size: 18px; text-align: left; }
.choice-btn.right { background: #dff9ea; border-color: #35c98c; color: #0e8c5d; box-shadow: 0 5px 0 #35c98c; }
.choice-btn.wrong { background: #ffe6e0; border-color: #ff8a70; color: #d95338; box-shadow: 0 5px 0 #ff8a70; }
.feedback { margin-top: 18px; background: #fff4e6; border: 2px solid #ffdcb0; border-radius: 16px; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
.feedback.ok { background: #e9fbf2; border-color: #a6e8ca; }
.fb-text { display: flex; flex-direction: column; gap: 3px; font-weight: 800; font-size: 15px; }
.fb-text strong { font-size: 18px; }
.fb-actions { display: flex; align-items: center; gap: 10px; margin-left: auto; }
@media (max-width: 560px) { .choice-btn { font-size: 21px; } .opt-sentence { font-size: 15px; } }
</style>
