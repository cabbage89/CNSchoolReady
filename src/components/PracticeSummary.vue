<script setup>
import Confetti from './Confetti.vue'

defineProps({
  score: Number,
  total: Number,
  stars: Number,
  title: { type: String, default: '太棒啦！' },
})
defineEmits(['again', 'home'])
</script>

<template>
  <Confetti :show="score >= Math.ceil(total * 0.6)" />
  <div class="summary card">
    <div class="emoji float">{{ score >= total * 0.8 ? '🏆' : score >= total * 0.5 ? '🎉' : '💪' }}</div>
    <h2>{{ score >= total * 0.8 ? title : '继续加油哦！' }}</h2>
    <p class="score-line">答对 <strong>{{ score }}</strong> / {{ total }} 题 · 获得 <strong>⭐ {{ stars }}</strong></p>
    <div class="stars-row">
      <span v-for="i in Math.min(5, Math.max(1, Math.ceil(score / total * 5)))" :key="i">⭐</span>
    </div>
    <p class="encourage">{{ score >= total * 0.8 ? '你真是个聪明的小达人！' : '再练一次会更厉害哦～' }}</p>
    <div class="actions">
      <button class="btn btn-soft" @click="$emit('home')">🏠 返回</button>
      <button class="btn" @click="$emit('again')">🔄 再来一轮</button>
    </div>
  </div>
</template>

<style scoped>
.summary { text-align: center; max-width: 520px; margin: 20px auto; padding: 40px 26px; }
.emoji { font-size: 76px; line-height: 1.2; }
h2 { font-size: 30px; margin: 10px 0; }
.score-line { font-size: 19px; color: var(--ink-soft); font-weight: 700; }
.score-line strong { color: var(--chinese); font-size: 24px; }
.stars-row { font-size: 36px; letter-spacing: 6px; margin: 14px 0; }
.encourage { color: var(--ink-soft); font-weight: 700; margin-bottom: 26px; }
.actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
</style>
