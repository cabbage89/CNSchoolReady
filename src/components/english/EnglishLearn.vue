<script setup>
import { ref, computed } from 'vue'
import SoundButton from '../SoundButton.vue'
import { nounCategories, sceneGroups } from '../../data/english'
import { useProgress } from '../../composables/useProgress'
import { useSound } from '../../composables/useSound'
import { useSpeech } from '../../composables/useSpeech'

const props = defineProps({ mode: { type: String, default: 'words' } })
const { state, toggleLearned } = useProgress()
const sound = useSound()
const { speak } = useSpeech()

const catId = ref('animals')
const sceneId = ref('greeting')

const category = computed(() => nounCategories.find(c => c.id === catId.value))
const scene = computed(() => sceneGroups.find(s => s.id === sceneId.value))
const learnedWords = computed(() => new Set(state.learnedWords))
const learnedSentences = computed(() => new Set(state.learnedSentences))

function mark(list, item) {
  const added = toggleLearned(list, item.id)
  if (added) sound.star()
  else sound.click()
  speak(item.en, 'en-US', 0.8)
}
</script>

<template>
  <div>
    <template v-if="mode === 'words'">
      <div class="intro card">
        <h3>🍎 常见名词卡片</h3>
        <p>点击小喇叭听英文发音，跟着大声读一读，学会就点「我学会啦」收集 ⭐</p>
      </div>
      <div class="cat-chips">
        <button v-for="c in nounCategories" :key="c.id" class="cat-chip" :class="{ on: catId === c.id }" @click="sound.click(); catId = c.id">
          <span>{{ c.emoji }}</span> {{ c.name }} <small>{{ c.words.length }}</small>
        </button>
      </div>
      <div class="word-grid">
        <div v-for="item in category.words" :key="item.id" class="word-card card" :class="{ learned: learnedWords.has(item.id) }">
          <div class="word-top">
            <span class="cat-label">{{ category.emoji }} {{ category.name }}</span>
            <span v-if="learnedWords.has(item.id)">✅</span>
          </div>
          <div class="word-emoji">{{ item.emoji }}</div>
          <div class="word-en">{{ item.en }}</div>
          <div class="word-ipa">{{ item.ipa }}</div>
          <div class="word-zh">{{ item.zh }}</div>
          <div class="word-actions">
            <SoundButton :text="item.en" lang="en-US" :rate="0.78" label="听发音" />
            <button class="learn-btn" :class="{ on: learnedWords.has(item.id) }" @click="mark('learnedWords', item)">
              {{ learnedWords.has(item.id) ? '已学会 ✓' : '学会啦 ⭐' }}
            </button>
          </div>
        </div>
      </div>
    </template>

    <template v-else>
      <div class="intro card">
        <h3>💬 情景句子屋</h3>
        <p>选一个生活场景，听一听外国小朋友怎么说，再跟着读一遍吧！</p>
      </div>
      <div class="cat-chips">
        <button v-for="g in sceneGroups" :key="g.id" class="cat-chip" :class="{ on: sceneId === g.id }" @click="sound.click(); sceneId = g.id">
          <span>{{ g.emoji }}</span> {{ g.name }} <small>{{ g.sentences.length }}</small>
        </button>
      </div>
      <div class="sentence-list">
        <div v-for="item in scene.sentences" :key="item.id" class="sentence-card card" :class="{ learned: learnedSentences.has(item.id) }">
          <div class="s-emoji">{{ item.emoji }}</div>
          <div class="s-body">
            <div class="s-en">{{ item.en }}</div>
            <div class="s-zh">{{ item.zh }}</div>
          </div>
          <div class="s-actions">
            <SoundButton :text="item.en" lang="en-US" :rate="0.76" label="跟读" />
            <button class="learn-btn" :class="{ on: learnedSentences.has(item.id) }" @click="mark('learnedSentences', item)">
              {{ learnedSentences.has(item.id) ? '已学会 ✓' : '⭐' }}
            </button>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.intro { padding: 16px 22px; margin-bottom: 18px; background: #eefbf5; border: 2px solid #bdebd9; }
.intro h3 { margin: 0 0 4px; font-size: 19px; }
.intro p { margin: 0; color: var(--ink-soft); font-weight: 600; font-size: 14px; }
.cat-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.cat-chip { background: #fff; border: 2px solid #c7ecdc; border-radius: 14px; padding: 9px 14px; font-weight: 800; font-size: 14px; box-shadow: 0 4px 0 #c7ecdc; }
.cat-chip small { color: var(--ink-soft); font-size: 11px; margin-left: 3px; }
.cat-chip.on { background: var(--english); border-color: var(--english); color: #fff; box-shadow: 0 4px 0 var(--english-dark); }
.cat-chip.on small { color: #fff; opacity: 0.85; }
.word-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
.word-card { display: flex; flex-direction: column; align-items: center; gap: 5px; padding: 16px; border: 3px solid transparent; }
.word-card.learned { border-color: #b6ead5; background: #f6fffb; }
.word-top { width: 100%; display: flex; justify-content: space-between; align-items: center; }
.cat-label { font-size: 11px; font-weight: 800; color: #178f6c; background: var(--english-light); border-radius: 8px; padding: 3px 8px; }
.word-emoji { font-size: 62px; line-height: 1.2; margin: 4px 0; }
.word-en { font-size: 28px; font-weight: 900; color: var(--ink); font-family: 'Comic Sans MS', var(--font); }
.word-ipa { font-size: 13px; color: var(--ink-soft); font-weight: 700; }
.word-zh { font-size: 17px; font-weight: 800; color: #178f6c; margin-bottom: 8px; }
.word-actions { display: flex; gap: 8px; width: 100%; }
.word-actions > * { flex: 1; justify-content: center; }
.learn-btn { background: #e6fbf2; border: 2px solid #b6ead5; border-radius: 12px; padding: 8px 10px; font-weight: 800; font-size: 13px; color: #14805d; }
.learn-btn.on { background: #d0f5e5; }
.sentence-list { display: flex; flex-direction: column; gap: 12px; max-width: 760px; }
.sentence-card { display: flex; align-items: center; gap: 14px; padding: 16px 18px; border-left: 8px solid var(--english); }
.sentence-card.learned { background: #f7fffb; }
.s-emoji { font-size: 40px; flex-shrink: 0; }
.s-body { flex: 1; }
.s-en { font-size: 22px; font-weight: 900; font-family: 'Comic Sans MS', var(--font); }
.s-zh { color: var(--ink-soft); font-weight: 700; font-size: 15px; margin-top: 3px; }
.s-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
@media (max-width: 600px) { .sentence-card { flex-wrap: wrap; } .s-actions { width: 100%; } }
</style>
