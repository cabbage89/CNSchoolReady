<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import EnglishLearn from '../components/english/EnglishLearn.vue'
import EnglishPractice from '../components/english/EnglishPractice.vue'
import { useSound } from '../composables/useSound'

const route = useRoute()
const sound = useSound()
const tabs = [
  { id: 'words', icon: '🍎', label: '名词乐园' },
  { id: 'sentences', icon: '💬', label: '情景句子' },
  { id: 'practice', icon: '🎯', label: '英语练习' },
]
const active = ref('words')
function sync() {
  const t = route.query.tab
  active.value = tabs.some(x => x.id === t) ? t : 'words'
}
sync()
watch(() => route.query.tab, sync)
</script>

<template>
  <div>
    <div class="subject-banner english-banner">
      <span>🍎 英语乐园</span>
      <small>常见名词 · 生活场景句子 · 听读练习</small>
    </div>
    <div class="tabs">
      <button v-for="t in tabs" :key="t.id" class="tab" :class="{ active: active === t.id, english: active === t.id }"
        @click="sound.click(); active = t.id">
        {{ t.icon }} {{ t.label }}
      </button>
    </div>
    <EnglishLearn v-if="active === 'words'" mode="words" />
    <EnglishLearn v-else-if="active === 'sentences'" mode="sentences" />
    <EnglishPractice v-else />
  </div>
</template>

<style scoped>
.subject-banner {
  display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap;
  border-radius: 20px; padding: 16px 22px; margin-bottom: 18px; font-weight: 900; font-size: 24px;
}
.english-banner { background: var(--english-light); color: var(--english-dark); border: 3px solid #b9e9d7; }
.subject-banner small { font-size: 14px; color: #178f6c; font-weight: 700; }
</style>
