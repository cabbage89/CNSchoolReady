<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import PinyinLearn from '../components/chinese/PinyinLearn.vue'
import HanziLibrary from '../components/chinese/HanziLibrary.vue'
import HanziCard from '../components/chinese/HanziCard.vue'
import ChinesePractice from '../components/chinese/ChinesePractice.vue'
import { hanziItems } from '../data/hanziIndex'
import { useSound } from '../composables/useSound'

const route = useRoute()
const sound = useSound()
const tabs = [
  { id: 'pinyin', icon: '🔤', label: '拼音学习' },
  { id: 'hanzi', icon: '✍️', label: '3000 汉字' },
  { id: 'practice', icon: '🎯', label: '语文练习' },
]
const active = ref('pinyin')
const selectedIndex = ref(-1)

function syncFromRoute() {
  const t = route.query.tab
  active.value = tabs.some(x => x.id === t) ? t : 'pinyin'
}
syncFromRoute()
watch(() => route.query.tab, syncFromRoute)

function selectHanzi(index) {
  selectedIndex.value = index
}
function step(delta) {
  selectedIndex.value = Math.max(0, Math.min(hanziItems.length - 1, selectedIndex.value + delta))
}
</script>

<template>
  <div>
    <div class="subject-banner chinese-banner">
      <span>📖 语文乐园</span>
      <small>拼音拼一拼 · 汉字认一认 · 词语读一读</small>
    </div>
    <div class="tabs">
      <button v-for="t in tabs" :key="t.id" class="tab" :class="{ active: active === t.id, chinese: active === t.id }"
        @click="sound.click(); active = t.id">
        {{ t.icon }} {{ t.label }}
      </button>
    </div>

    <PinyinLearn v-if="active === 'pinyin'" />
    <HanziLibrary v-else-if="active === 'hanzi'" @select="selectHanzi" />
    <ChinesePractice v-else />

    <HanziCard
      v-if="selectedIndex >= 0"
      :item="hanziItems[selectedIndex]"
      @close="selectedIndex = -1"
      @prev="step(-1)"
      @next="step(1)"
    />
  </div>
</template>

<style scoped>
.subject-banner {
  display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap;
  border-radius: 20px; padding: 16px 22px; margin-bottom: 18px; font-weight: 900; font-size: 24px;
}
.chinese-banner { background: var(--chinese-light); color: var(--chinese-dark); border: 3px solid #ffd4c4; }
.subject-banner small { font-size: 14px; color: #b86850; font-weight: 700; }
</style>
