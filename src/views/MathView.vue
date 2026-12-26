<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import MathLearn from '../components/math/MathLearn.vue'
import MathPractice from '../components/math/MathPractice.vue'
import { useSound } from '../composables/useSound'

const route = useRoute()
const sound = useSound()
const active = ref('learn')
function sync() { active.value = route.query.tab === 'practice' ? 'practice' : 'learn' }
sync()
watch(() => route.query.tab, sync)
</script>

<template>
  <div>
    <div class="subject-banner math-banner">
      <span>🧮 数学乐园</span>
      <small>看一看、数一数，加减乘除都不怕</small>
    </div>
    <div class="tabs">
      <button class="tab" :class="{ active: active === 'learn', math: active === 'learn' }" @click="sound.click(); active = 'learn'">📘 数学课堂</button>
      <button class="tab" :class="{ active: active === 'practice', math: active === 'practice' }" @click="sound.click(); active = 'practice'">🎯 闯关练习</button>
    </div>
    <MathLearn v-if="active === 'learn'" />
    <MathPractice v-else />
  </div>
</template>

<style scoped>
.subject-banner {
  display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap;
  border-radius: 20px; padding: 16px 22px; margin-bottom: 18px; font-weight: 900; font-size: 24px;
}
.math-banner { background: var(--math-light); color: var(--math-dark); border: 3px solid #c5e3ff; }
.subject-banner small { font-size: 14px; color: #3b82c4; font-weight: 700; }
</style>
