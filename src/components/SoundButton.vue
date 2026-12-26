<script setup>
import { ref } from 'vue'
import { useSpeech } from '../composables/useSpeech'
import { useSound } from '../composables/useSound'

const props = defineProps({
  text: { type: String, required: true },
  lang: { type: String, default: 'zh-CN' },
  label: { type: String, default: '听一听' },
  rate: { type: Number, default: 0.85 },
  round: { type: Boolean, default: false },
})
const { speak } = useSpeech()
const { click } = useSound()
const playing = ref(false)

async function play() {
  click()
  playing.value = true
  await speak(props.text, props.lang, props.rate)
  playing.value = false
}
</script>

<template>
  <button
    class="sound-btn"
    :class="{ round, playing }"
    :title="`${label}：${text}`"
    @click.stop="play"
  >
    <span class="ico">🔊</span>
    <span v-if="!round">{{ label }}</span>
  </button>
</template>

<style scoped>
.sound-btn {
  display: inline-flex; align-items: center; gap: 6px;
  background: #fff4d6; color: #a46c00; border: 2px solid #ffdfa0;
  border-radius: 14px; padding: 8px 14px; font-weight: 800; font-size: 14px;
  box-shadow: 0 4px 0 #ffdfa0; transition: transform 0.12s;
}
.sound-btn.round { width: 44px; height: 44px; padding: 0; justify-content: center; border-radius: 50%; font-size: 20px; }
.sound-btn .ico { font-size: 18px; }
.sound-btn.playing { animation: pulse 0.6s ease infinite alternate; }
.sound-btn:active { transform: translateY(3px); box-shadow: none; }
@keyframes pulse { to { transform: scale(1.08); } }
</style>
