<script setup>
import { computed } from 'vue'

const props = defineProps({
  q: { type: Object, required: true },
  emoji: { type: String, default: '🍎' },
  reveal: { type: Boolean, default: false },
})

const maxDots = 20
function dots(n) {
  return Array.from({ length: Math.min(n, maxDots) }, () => props.emoji)
}
const large = computed(() => Math.max(props.q.a || 0, props.q.b || 0) > maxDots)
const mulRows = computed(() => {
  const { a, b } = props.q
  const rows = Math.min(a, 6)
  return Array.from({ length: rows }, (_, i) => ({
    label: i === rows - 1 && a > 6 ? `… 共 ${a} 组` : `第 ${i + 1} 组`,
    items: Array.from({ length: Math.min(b, 8) }, () => props.emoji),
    more: b > 8 ? `… 每组 ${b} 个` : '',
  }))
})
const divPlates = computed(() => {
  const { a, b, answer } = props.q
  const plates = Math.min(b, 6)
  return Array.from({ length: plates }, () =>
    props.reveal
      ? Array.from({ length: Math.min(answer, 6) }, () => props.emoji)
      : []
  )
})
</script>

<template>
  <div class="visual">
    <template v-if="q.op === '+'">
      <div class="row">
        <div class="cluster"><div class="dots"><span v-for="(d, i) in dots(q.a)" :key="'a'+i">{{ d }}</span></div><small>{{ q.a }} 个</small></div>
        <span class="sign">＋</span>
        <div class="cluster"><div class="dots"><span v-for="(d, i) in dots(q.b)" :key="'b'+i">{{ d }}</span></div><small>{{ q.b }} 个</small></div>
      </div>
      <p v-if="large" class="note">数太大啦，可以列竖式或用「凑十法」算一算哦</p>
    </template>

    <template v-else-if="q.op === '-'">
      <div class="row">
        <div class="cluster">
          <div class="dots">
            <span v-for="(d, i) in dots(q.a)" :key="i" :class="{ taken: i >= q.a - q.b }">{{ d }}</span>
          </div>
          <small>一共 {{ q.a }} 个，划掉 {{ q.b }} 个</small>
        </div>
      </div>
      <p v-if="large" class="note">数太大啦，试试「破十法」：先从 10 里减</p>
    </template>

    <template v-else-if="q.op === '×'">
      <div class="mul-wrap">
        <div v-for="(row, i) in mulRows" :key="i" class="mul-row">
          <span class="row-label">{{ row.label }}</span>
          <span class="dots inline"><span v-for="(d, j) in row.items" :key="j">{{ d }}</span> <em v-if="row.more">{{ row.more }}</em></span>
        </div>
      </div>
      <p class="note">{{ q.a }} 个 {{ q.b }} 相加 = {{ q.a }} × {{ q.b }}</p>
    </template>

    <template v-else-if="q.op === '÷'">
      <div class="div-top">一共 {{ q.a }} 个 {{ emoji }}，平均分到 {{ q.b }} 个盘子 🍽️</div>
      <div class="plates">
        <div v-for="(items, i) in divPlates" :key="i" class="plate">
          <div class="plate-icon">🍽️</div>
          <div class="dots"><span v-for="(d, j) in items" :key="j">{{ d }}</span></div>
          <small v-if="reveal">{{ items.length }} 个</small>
        </div>
      </div>
      <p v-if="q.b > 6" class="note">一共 {{ q.b }} 个盘子，每盘一样多哦</p>
    </template>
  </div>
</template>

<style scoped>
.visual { background: #fffaf0; border: 2px dashed #f0dcba; border-radius: 18px; padding: 14px; text-align: center; }
.row { display: flex; align-items: center; justify-content: center; gap: 12px; flex-wrap: wrap; }
.cluster { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.dots { display: flex; flex-wrap: wrap; gap: 3px; justify-content: center; font-size: 22px; max-width: 260px; }
.dots.inline { max-width: none; justify-content: flex-start; }
.dots span { display: inline-block; line-height: 1.2; }
.dots span.taken { opacity: 0.3; text-decoration: line-through; filter: grayscale(1); }
.sign { font-size: 30px; font-weight: 900; color: var(--math); }
small { font-size: 12px; color: var(--ink-soft); font-weight: 800; }
.note { margin: 8px 0 0; font-size: 12px; color: var(--ink-soft); font-weight: 700; }
.mul-wrap { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.mul-row { display: flex; align-items: center; gap: 8px; }
.row-label { font-size: 12px; font-weight: 800; color: var(--ink-soft); min-width: 76px; text-align: right; }
.dots em { font-style: normal; font-size: 12px; color: var(--ink-soft); font-weight: 800; }
.div-top { font-weight: 800; font-size: 14px; margin-bottom: 10px; }
.plates { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
.plate { background: #fff; border: 2px solid #e8d7bd; border-radius: 14px; padding: 6px 8px; min-width: 66px; display: flex; flex-direction: column; align-items: center; gap: 3px; }
.plate-icon { font-size: 18px; }
.plate .dots { font-size: 16px; max-width: 76px; }
</style>
