<script setup>
import { ref, computed } from 'vue'
import { hanziItems, hanziLevels } from '../../data/hanziIndex'
import { useProgress } from '../../composables/useProgress'
import { useSound } from '../../composables/useSound'
import { stripTone } from '../../utils'

const emit = defineEmits(['select'])
const { state } = useProgress()
const sound = useSound()

const level = ref(null)
const search = ref('')
const filter = ref('all')
const learnedSet = computed(() => new Set(state.learnedHanzi))

const levelStats = computed(() => hanziLevels.map((lv) => {
  let learned = 0
  for (let i = lv.start; i < lv.end; i++) if (learnedSet.value.has(hanziItems[i].c)) learned++
  return { ...lv, learned }
}))

const visibleItems = computed(() => {
  const q = search.value.trim().toLowerCase()
  let list
  if (q) {
    const plain = stripTone(q)
    list = hanziItems.map((item, index) => ({ item, index })).filter(({ item }) =>
      item.c === q || item.p.toLowerCase().includes(q) || stripTone(item.p) === plain
    )
  } else if (level.value !== null) {
    const lv = hanziLevels[level.value]
    list = hanziItems.slice(lv.start, lv.end).map((item, i) => ({ item, index: lv.start + i }))
  } else {
    return []
  }
  if (filter.value === 'learned') return list.filter(({ item }) => learnedSet.value.has(item.c))
  if (filter.value === 'unlearned') return list.filter(({ item }) => !learnedSet.value.has(item.c))
  return list
})

function openLevel(i) {
  sound.click()
  level.value = i
  search.value = ''
  filter.value = 'all'
}
</script>

<template>
  <div>
    <template v-if="level === null && !search.trim()">
      <div class="intro card">
        <h3>✍️ 3000 个汉字，一步一步来</h3>
        <p>按笔画从少到多分成 10 关，每关 300 字。点开一个字，可以听发音、学组词，前 300 个字还有笔顺动画哦！</p>
      </div>
      <div class="level-grid">
        <button v-for="lv in levelStats" :key="lv.id" class="level-card card" @click="openLevel(lv.id - 1)">
          <div class="lv-top">
            <span class="lv-num">第 {{ lv.id }} 关</span>
            <span class="lv-emoji">{{ ['🌱', '🌿', '🌸', '🌻', '🍀', '🌳', '🍁', '🍎', '🎈', '🏆'][lv.id - 1] }}</span>
          </div>
          <div class="lv-name">{{ lv.name }}字库</div>
          <div class="lv-range">{{ lv.from }} ～ {{ lv.to }}（共 300 字）</div>
          <div class="progress-track"><div class="progress-fill" :style="{ width: Math.round(lv.learned / 300 * 100) + '%' }"></div></div>
          <div class="lv-foot">已学会 {{ lv.learned }} / 300</div>
        </button>
      </div>
    </template>

    <template v-else>
      <div class="toolbar card">
        <button class="btn btn-soft btn-sm" @click="sound.click(); level = null; search = ''; filter = 'all'">⬅️ 返回关卡</button>
        <div class="tool-title">{{ search.trim() ? '🔍 搜索结果' : `第 ${hanziLevels[level].id} 关 · ${hanziLevels[level].name}字库` }}</div>
        <input v-model="search" class="search-input" placeholder="输入汉字或拼音，如 花 / hua" />
        <div class="filter-btns">
          <button v-for="f in [{id:'all',label:'全部'}, {id:'learned',label:'已学'}, {id:'unlearned',label:'未学'}]" :key="f.id"
            class="filter-btn" :class="{ on: filter === f.id }" @click="sound.click(); filter = f.id">{{ f.label }}</button>
        </div>
      </div>

      <div class="count-line">共 {{ visibleItems.length }} 个字 · 点击汉字开始学习</div>
      <div v-if="visibleItems.length" class="hanzi-grid">
        <button v-for="entry in visibleItems" :key="entry.index" class="hz-tile" :class="{ learned: learnedSet.has(entry.item.c) }"
          @click="sound.click(); emit('select', entry.index)">
          <span class="hz-py">{{ entry.item.p }}</span>
          <span class="hz-c">{{ entry.item.c }}</span>
          <span v-if="learnedSet.has(entry.item.c)" class="hz-check">✓</span>
        </button>
      </div>
      <div v-else class="empty card">没有找到符合条件的字，换个试试吧～</div>
    </template>
  </div>
</template>

<style scoped>
.intro { padding: 16px 22px; margin-bottom: 18px; background: #fffaf0; border: 2px solid #ffe7bb; }
.intro h3 { margin: 0 0 4px; font-size: 19px; }
.intro p { margin: 0; color: var(--ink-soft); font-weight: 600; font-size: 14px; }
.level-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 14px; }
.level-card { text-align: left; padding: 16px; display: flex; flex-direction: column; gap: 7px; transition: transform 0.15s; }
.level-card:hover { transform: translateY(-4px); }
.lv-top { display: flex; justify-content: space-between; align-items: center; }
.lv-num { font-size: 12px; font-weight: 900; color: var(--chinese); background: var(--chinese-light); border-radius: 8px; padding: 4px 9px; }
.lv-emoji { font-size: 26px; }
.lv-name { font-size: 20px; font-weight: 900; }
.lv-range { font-size: 13px; color: var(--ink-soft); font-weight: 700; }
.lv-foot { font-size: 12px; color: var(--ink-soft); font-weight: 800; }

.toolbar { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 14px; padding: 14px 16px; }
.tool-title { font-size: 19px; font-weight: 900; }
.search-input {
  flex: 1; min-width: 180px; padding: 10px 14px; border-radius: 13px;
  border: 2px solid #f0dfc2; font-size: 15px; font-weight: 700; outline: none; background: #fffdf8;
}
.search-input:focus { border-color: var(--chinese); }
.filter-btns { display: flex; gap: 6px; }
.filter-btn { background: #fff5e6; border: 2px solid #f3e1c2; border-radius: 10px; padding: 7px 12px; font-weight: 800; font-size: 13px; }
.filter-btn.on { background: var(--chinese); border-color: var(--chinese); color: #fff; }
.count-line { font-weight: 800; color: var(--ink-soft); margin-bottom: 12px; font-size: 14px; }
.hanzi-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 10px; }
.hz-tile {
  position: relative; background: #fff; border: 3px solid #f2e5d0; border-radius: 16px;
  padding: 8px 4px 10px; display: flex; flex-direction: column; align-items: center; gap: 2px;
  box-shadow: 0 4px 0 #f2e5d0; transition: transform 0.12s;
}
.hz-tile:active { transform: translateY(3px); box-shadow: none; }
.hz-tile.learned { border-color: #b9ead4; background: #f4fffa; box-shadow: 0 4px 0 #b9ead4; }
.hz-py { font-size: 12px; color: #2866b8; font-weight: 800; }
.hz-c { font-size: 38px; font-weight: 900; font-family: 'KaiTi', 'STKaiti', 'PingFang SC', serif; line-height: 1.15; }
.hz-check { position: absolute; right: 5px; top: 4px; font-size: 12px; color: #16a474; font-weight: 900; }
.empty { text-align: center; padding: 40px; color: var(--ink-soft); font-weight: 700; }
</style>
