<script setup>
import { ref, computed, watch, onUnmounted } from 'vue'
import SoundButton from '../SoundButton.vue'
import { useProgress } from '../../composables/useProgress'
import { useSound } from '../../composables/useSound'
import { useSpeech } from '../../composables/useSpeech'

const props = defineProps({ item: { type: Object, required: true } })
const emit = defineEmits(['close', 'prev', 'next'])

const { state, toggleLearned } = useProgress()
const sound = useSound()
const { speak } = useSpeech()

const learned = computed(() => state.learnedHanzi.includes(props.item.c))
const strokes = ref(null)
const shown = ref(0)
let timer = null
let strokesData = null

watch(() => props.item.c, async () => {
  stopAnim()
  if (!strokesData || !(props.item.c in strokesData)) {
    strokes.value = null
    return
  }
  strokes.value = strokesData[props.item.c]
  playStrokes()
}, { immediate: true })

// 按需加载笔顺数据（仅前 300 个启蒙字）
async function ensureStrokes() {
  if (!strokesData) {
    const mod = await import('../../data/hanzi-strokes.json')
    strokesData = mod.default
  }
  if (props.item.c in strokesData) {
    strokes.value = strokesData[props.item.c]
    return true
  }
  return false
}
ensureStrokes().then((ok) => { if (ok && shown.value === 0) playStrokes() })

function stopAnim() {
  if (timer) { clearTimeout(timer); timer = null }
}
function playStrokes() {
  stopAnim()
  if (!strokes.value) return
  shown.value = 0
  const STEP_MS = 650
  const step = () => {
    if (shown.value >= strokes.value.length) { timer = null; return }
    shown.value++
    timer = setTimeout(step, STEP_MS)
  }
  timer = setTimeout(step, 350)
}
function showFull() {
  stopAnim()
  shown.value = strokes.value ? strokes.value.length : 0
}
onUnmounted(stopAnim)

function markLearned() {
  const added = toggleLearned('learnedHanzi', props.item.c)
  if (added) { sound.star(); speak(props.item.w[0] || props.item.c, 'zh-CN', 0.8) }
  else sound.click()
}

const SPEAK_CHAR = (ch) => speak(ch, 'zh-CN', 0.75)
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <div class="modal hanzi-modal">
      <button class="close-btn" @click="sound.click(); emit('close')">✕</button>
      <div class="py-line">拼音：<div class="pinyin-box">{{ item.p }}</div></div>
      <div class="big-char">{{ item.c }}</div>
      <div class="char-actions">
        <SoundButton :text="item.c" label="读这个字" />
        <SoundButton v-if="item.w[0]" :text="item.w[0]" label="听组词" />
      </div>

      <div class="meta-row">
        <span class="meta">🖊️ {{ item.n }} 画</span>
        <span class="meta">🧱 部首：{{ item.r || '—' }}</span>
        <span class="meta">📐 {{ item.s || '—' }}</span>
      </div>

      <div v-if="item.w.length" class="words-block">
        <div class="block-label">📚 读一读，组个词</div>
        <div class="words">
          <button v-for="w in item.w" :key="w" class="word-chip" @click="sound.click(); SPEAK_CHAR(w)">
            {{ w }} <span>🔊</span>
          </button>
        </div>
      </div>

      <div v-if="strokes" class="stroke-block">
        <div class="stroke-head">
          <span class="block-label">✍️ 跟着笔顺写一写</span>
          <div class="stroke-btns">
            <button class="mini-btn" @click="sound.click(); playStrokes()">▶ 播放笔顺</button>
            <button class="mini-btn" @click="sound.click(); showFull()">显示完整</button>
          </div>
        </div>
        <svg class="stroke-svg" viewBox="0 0 1024 1024">
          <g transform="scale(1, -1) translate(0, -900)">
            <path
              v-for="(d, i) in strokes" :key="i" :d="d"
              :fill="i < shown ? '#2d3a4b' : 'none'"
              :stroke="i < shown ? 'none' : '#e4dacc'"
              :stroke-width="i < shown ? 0 : 14"
            />
          </g>
        </svg>
      </div>

      <div class="nav-row">
        <button class="btn btn-soft btn-sm" @click="sound.click(); emit('prev')">⬅️ 上一个</button>
        <button class="btn btn-sm" :class="learned ? 'btn-soft' : ''" @click="markLearned">
          {{ learned ? '已学会 ✓' : '我学会啦 ⭐' }}
        </button>
        <button class="btn btn-soft btn-sm" @click="sound.click(); emit('next')">下一个 ➡️</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hanzi-modal { position: relative; text-align: center; padding: 28px 22px 22px; }
.close-btn { position: absolute; right: 14px; top: 14px; width: 36px; height: 36px; border-radius: 12px; background: #fff2e6; font-size: 18px; font-weight: 900; color: #b16a45; }
.py-line { display: flex; align-items: center; justify-content: center; gap: 10px; font-weight: 900; color: var(--ink-soft); }
.big-char { font-size: 120px; font-weight: 900; line-height: 1.15; margin: 4px 0 8px; font-family: 'KaiTi', 'STKaiti', 'PingFang SC', serif; }
.char-actions { display: flex; gap: 10px; justify-content: center; margin-bottom: 16px; flex-wrap: wrap; }
.meta-row { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-bottom: 18px; }
.meta { background: #fff6e6; border: 2px solid #ffe5b5; border-radius: 12px; padding: 6px 12px; font-weight: 800; font-size: 14px; }
.block-label { font-weight: 900; font-size: 15px; text-align: left; margin-bottom: 10px; }
.words-block { text-align: left; background: #fffaf1; border-radius: 18px; padding: 14px 16px; margin-bottom: 16px; }
.words { display: flex; flex-wrap: wrap; gap: 8px; }
.word-chip { background: #fff; border: 2px solid #ffd79a; border-radius: 13px; padding: 8px 14px; font-size: 17px; font-weight: 800; color: var(--ink); }
.word-chip span { font-size: 13px; }
.stroke-block { background: #fffdf8; border: 2px dashed #ecdcc2; border-radius: 18px; padding: 12px 16px; margin-bottom: 18px; }
.stroke-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
.stroke-head .block-label { margin-bottom: 0; }
.stroke-btns { display: flex; gap: 6px; }
.mini-btn { background: #fff0d4; border: 2px solid #f6dba8; border-radius: 10px; padding: 5px 10px; font-size: 12px; font-weight: 800; color: #9c6700; }
.stroke-svg { width: 170px; height: 170px; margin: 6px auto 0; display: block; }
.nav-row { display: flex; gap: 10px; justify-content: space-between; }
.nav-row .btn { flex: 1; }
</style>
