<script setup>
import { useRouter, useRoute } from 'vue-router'
import { useProgress } from './composables/useProgress'
import { useSound } from './composables/useSound'
import { useSpeech } from './composables/useSpeech'

const router = useRouter()
const route = useRoute()
const { state } = useProgress()
const sound = useSound()
const speech = useSpeech()

function toggleSound() {
  sound.enabled.value = !sound.enabled.value
  speech.enabled.value = sound.enabled.value
  if (sound.enabled.value) sound.click()
  else speech.stop()
}
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <router-link to="/" class="brand" @click="sound.click()">
        <span class="brand-star">⭐</span>
        <span>小星学堂</span>
      </router-link>
      <div class="topbar-spacer"></div>
      <div class="star-pill"><span>🌟</span><span>{{ state.stars }}</span></div>
      <button
        class="icon-btn"
        :class="{ off: !sound.enabled.value }"
        :title="sound.enabled.value ? '关闭声音' : '打开声音'"
        @click="toggleSound"
      >{{ sound.enabled.value ? '🔊' : '🔇' }}</button>
      <button v-if="route.path !== '/'" class="icon-btn" title="回到首页" @click="sound.click(); router.push('/')">🏠</button>
    </header>

    <router-view />
  </div>
</template>
