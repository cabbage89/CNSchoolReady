import { ref } from 'vue'

const enabled = ref(true)
const speaking = ref(false)
let voices = []

function loadVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  voices = window.speechSynthesis.getVoices()
}
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices()
  window.speechSynthesis.onvoiceschanged = loadVoices
}

function pickVoice(lang) {
  if (!voices.length) loadVoices()
  const prefix = lang.toLowerCase().split('-')[0]
  return (
    voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ||
    null
  )
}

export function useSpeech() {
  function stop() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    speaking.value = false
  }

  function speak(text, lang = 'zh-CN', rate = 0.85) {
    if (!enabled.value || !text) return Promise.resolve(false)
    if (!('speechSynthesis' in window)) {
      alert('当前浏览器不支持语音朗读，建议使用 Chrome / Edge / Safari')
      return Promise.resolve(false)
    }
    stop()
    return new Promise((resolve) => {
      const u = new SpeechSynthesisUtterance(String(text))
      u.lang = lang
      u.rate = rate
      u.pitch = 1.15
      const voice = pickVoice(lang)
      if (voice) u.voice = voice
      u.onend = () => { speaking.value = false; resolve(true) }
      u.onerror = () => { speaking.value = false; resolve(false) }
      speaking.value = true
      window.speechSynthesis.speak(u)
      // 某些浏览器在 voices 未加载时可能不触发 onend，兜底解锁
      setTimeout(() => {
        if (speaking.value) { speaking.value = false; resolve(true) }
      }, Math.max(1800, String(text).length * 380))
    })
  }

  return { speak, stop, enabled, speaking }
}
