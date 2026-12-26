import { ref } from 'vue'

const enabled = ref(true)
let ctx = null

function getCtx() {
  if (!enabled.value) return null
  if (!ctx && typeof window !== 'undefined') {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (AudioCtx) ctx = new AudioCtx()
  }
  if (ctx?.state === 'suspended') ctx.resume()
  return ctx
}

function tone(freq, start, duration, type = 'sine', volume = 0.12) {
  const c = getCtx()
  if (!c) return
  const osc = c.createOscillator()
  const gain = c.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0.0001, c.currentTime + start)
  gain.gain.exponentialRampToValueAtTime(volume, c.currentTime + start + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + duration)
  osc.connect(gain)
  gain.connect(c.destination)
  osc.start(c.currentTime + start)
  osc.stop(c.currentTime + start + duration + 0.02)
}

export function useSound() {
  const click = () => tone(660, 0, 0.09, 'sine', 0.07)
  const correct = () => {
    tone(523, 0, 0.14, 'triangle')
    tone(659, 0.1, 0.14, 'triangle')
    tone(784, 0.2, 0.26, 'triangle')
  }
  const wrong = () => {
    tone(300, 0, 0.16, 'sine', 0.1)
    tone(240, 0.13, 0.22, 'sine', 0.09)
  }
  const star = () => {
    tone(784, 0, 0.1, 'triangle')
    tone(988, 0.08, 0.1, 'triangle')
    tone(1175, 0.16, 0.28, 'triangle')
  }
  const finish = () => {
    ;[523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.25, 'triangle', 0.11))
  }
  return { enabled, click, correct, wrong, star, finish }
}
