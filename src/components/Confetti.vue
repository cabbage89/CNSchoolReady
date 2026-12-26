<script setup>
defineProps({ show: Boolean })
const icons = ['⭐', '🎉', '🌟', '✨', '🍬', '🎈', '💫', '🏆']
const items = Array.from({ length: 26 }, (_, i) => ({
  icon: icons[i % icons.length],
  left: (i * 37) % 100,
  delay: (i % 9) * 0.12,
  duration: 2 + (i % 5) * 0.35,
  size: 18 + (i % 4) * 6,
}))
</script>

<template>
  <div v-if="show" class="confetti" aria-hidden="true">
    <span
      v-for="(it, i) in items" :key="i"
      :style="{ left: it.left + '%', animationDelay: it.delay + 's', animationDuration: it.duration + 's', fontSize: it.size + 'px' }"
    >{{ it.icon }}</span>
  </div>
</template>

<style scoped>
.confetti { position: fixed; inset: 0; pointer-events: none; z-index: 200; overflow: hidden; }
.confetti span {
  position: absolute; top: -40px; animation: fall linear infinite;
}
@keyframes fall {
  0% { transform: translateY(-30px) rotate(0deg); opacity: 1; }
  100% { transform: translateY(110vh) rotate(360deg); opacity: 0.2; }
}
</style>
