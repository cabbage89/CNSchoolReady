<script setup>
import { computed, ref } from 'vue'
import SoundButton from '../SoundButton.vue'
import { useProgress } from '../../composables/useProgress'
import { useSound } from '../../composables/useSound'
import { useSpeech } from '../../composables/useSpeech'
import { shengmu, yunmuGroups, zhengti, tones, addTone, blendPinyin } from '../../data/pinyin'
import { charsByPlainPinyin } from '../../data/hanziIndex'

const { state, toggleLearned } = useProgress()
const sound = useSound()
const { speak } = useSpeech()

const categories = [
  { id: '声母', icon: '🔤', label: '声母 23' },
  { id: '单韵母', icon: '🎵', label: '单韵母' },
  { id: '复韵母', icon: '🎶', label: '复韵母' },
  { id: '鼻韵母', icon: '👃', label: '鼻韵母' },
  { id: '整体认读', icon: '🌟', label: '整体认读' },
  { id: '声调', icon: '📈', label: '四声' },
  { id: 'lab', icon: '🧪', label: '拼读实验室' },
]
const active = ref('声母')

const currentList = computed(() => {
  if (active.value === '声母') return shengmu.map(x => ({ ...x, id: 's-' + x.p, group: '声母' }))
  const g = yunmuGroups.find(x => x.name === active.value)
  if (g) return g.list.map(x => ({ ...x, id: 'y-' + x.p, group: g.name }))
  if (active.value === '整体认读') return zhengti.map(x => ({ ...x, id: 'z-' + x.p, group: '整体认读' }))
  return []
})

const learnedSet = computed(() => new Set(state.learnedPinyin))

function learn(id, ex, word) {
  const added = toggleLearned('learnedPinyin', id)
  if (added) { sound.star(); speak(word || ex, 'zh-CN', 0.8) }
  else sound.click()
}

// 拼读实验室
const labS = ref('b')
const labY = ref('a')
const labTone = ref(1)
const labBase = computed(() => blendPinyin(labS.value, labY.value))
const labSyllable = computed(() => addTone(labBase.value, labTone.value))
const labChars = computed(() => {
  const all = charsByPlainPinyin(labBase.value)
  const sameTone = all.filter(x => x.p === labSyllable.value)
  return [...sameTone, ...all.filter(x => x.p !== labSyllable.value)].slice(0, 8)
})
const toneCurves = ['M 8 34 L 92 34', 'M 8 48 L 92 10', 'M 8 20 L 40 48 L 92 12', 'M 8 10 L 92 48']
</script>

<template>
  <div>
    <div class="tabs">
      <button v-for="c in categories" :key="c.id" class="tab" :class="{ active: active === c.id, chinese: active === c.id }" @click="sound.click(); active = c.id">
        {{ c.icon }} {{ c.label }}
      </button>
    </div>

    <template v-if="active === '声调'">
      <div class="intro card">
        <h3>📈 声调小火车</h3>
        <p>同样一个音，声调不一样，意思就不一样啦！点一点，听一听声调怎么变。</p>
      </div>
      <div class="tone-grid">
        <div v-for="(t, i) in tones" :key="t.name" class="tone-card card">
          <div class="pinyin-box">{{ t.mark }}</div>
          <div class="tone-name">{{ t.name }}</div>
          <div class="tone-desc">{{ t.desc }}</div>
          <svg class="tone-curve" viewBox="0 0 100 58"><path :d="toneCurves[i]" /></svg>
          <div class="tone-ex">{{ t.emoji }} {{ t.word }}</div>
          <SoundButton :text="t.word" label="听读音" />
        </div>
      </div>
    </template>

    <template v-else-if="active === 'lab'">
      <div class="lab card">
        <h3 class="section-title">🧪 拼读实验室</h3>
        <p class="section-sub">选一个声母、一个韵母和声调，看看能拼出什么字！口诀：<strong>前音轻短后音重，两音相连猛一碰</strong></p>
        <div class="lab-controls">
          <div class="control-group">
            <label>① 选声母</label>
            <div class="mini-chips">
              <button v-for="x in shengmu" :key="x.p" class="mini-chip" :class="{ on: labS === x.p }" @click="sound.click(); labS = x.p">{{ x.p }}</button>
            </div>
          </div>
          <div class="control-group">
            <label>② 选韵母</label>
            <div class="mini-chips">
              <button v-for="x in yunmuGroups.flatMap(g => g.list)" :key="x.p" class="mini-chip" :class="{ on: labY === x.p }" @click="sound.click(); labY = x.p">{{ x.p }}</button>
            </div>
          </div>
          <div class="control-group">
            <label>③ 选声调</label>
            <div class="mini-chips">
              <button v-for="(n, i) in ['', 'ā', 'á', 'ǎ', 'à']" :key="i" class="mini-chip tone-chip" :class="{ on: labTone === i }" @click="sound.click(); labTone = i">
                {{ i === 0 ? '轻声' : n }}
              </button>
            </div>
          </div>
        </div>

        <div class="lab-result">
          <div class="formula">
            <span>{{ labS }}</span><span class="plus">+</span><span>{{ labY }}</span><span class="plus">→</span>
          </div>
          <div class="pinyin-box big">{{ labSyllable }}</div>
          <div v-if="labChars.length" class="lab-chars">
            <button v-for="item in labChars" :key="item.c" class="lab-char" @click="speak(item.w[0] || item.c, 'zh-CN', 0.8); sound.click()">
              <span class="lab-char-py">{{ item.p }}</span>
              <span class="lab-char-c">{{ item.c }}</span>
              <span class="lab-char-w">{{ item.w.slice(0, 2).join(' · ') }}</span>
            </button>
          </div>
          <p v-else class="empty-hint">🤔 这个组合在常用字里还没有找到，换一个声母或韵母试试吧！</p>
        </div>
      </div>
    </template>

    <template v-else>
      <div class="intro card">
        <h3>{{ active === '声母' ? '🔤 声母家族' : active === '整体认读' ? '🌟 整体认读音节' : '🎵 ' + active }}</h3>
        <p>点小喇叭听一听，会读了就点「我学会啦」收集星星 ⭐</p>
      </div>
      <div class="pinyin-grid">
        <div v-for="item in currentList" :key="item.id" class="py-card card" :class="{ learned: learnedSet.has(item.id) }">
          <div class="py-head">
            <span class="group-tag">{{ item.group }}</span>
            <span v-if="learnedSet.has(item.id)" class="done">✅</span>
          </div>
          <div class="pinyin-box">{{ item.p }}</div>
          <p v-if="item.tip" class="tip">🎵 {{ item.tip }}</p>
          <div class="example">
            <span class="ex-emoji">{{ item.emoji }}</span>
            <div>
              <strong>{{ item.word }}</strong>
              <small>{{ item.ex }}</small>
            </div>
            <SoundButton :text="item.word" round />
          </div>
          <button class="learn-btn" :class="{ on: learnedSet.has(item.id) }" @click="learn(item.id, item.ex, item.word)">
            {{ learnedSet.has(item.id) ? '已学会 ✓' : '我学会啦 ⭐' }}
          </button>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.intro { padding: 16px 22px; margin-bottom: 18px; background: #fffaf0; border: 2px solid #ffe7bb; }
.intro h3 { margin: 0 0 4px; font-size: 19px; }
.intro p { margin: 0; color: var(--ink-soft); font-weight: 600; font-size: 14px; }
.pinyin-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
.py-card { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 16px; border: 3px solid transparent; }
.py-card.learned { border-color: #b8ebd4; background: #f6fffb; }
.py-head { width: 100%; display: flex; justify-content: space-between; align-items: center; }
.group-tag { font-size: 11px; font-weight: 800; color: #c07a48; background: #fff0e6; border-radius: 8px; padding: 3px 8px; }
.tip { margin: 0; font-size: 13px; font-weight: 700; color: #8a6a4b; text-align: center; }
.example { width: 100%; display: flex; align-items: center; gap: 8px; background: #fff8ea; border-radius: 14px; padding: 8px 10px; }
.ex-emoji { font-size: 26px; }
.example strong { display: block; font-size: 16px; }
.example small { color: var(--ink-soft); font-size: 12px; }
.example .sound-btn { margin-left: auto; }
.learn-btn {
  width: 100%; padding: 9px; border-radius: 12px; font-weight: 800; font-size: 14px;
  background: #fff2d6; color: #a66d00; box-shadow: 0 4px 0 #ffe0a3;
}
.learn-btn.on { background: #dff8eb; color: #178760; box-shadow: 0 4px 0 #b4ead3; }
.learn-btn:active { transform: translateY(3px); box-shadow: none; }

.tone-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
.tone-card { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 6px; }
.tone-name { font-size: 18px; font-weight: 900; }
.tone-desc { font-size: 13px; color: var(--ink-soft); font-weight: 700; }
.tone-curve { width: 110px; height: 50px; }
.tone-curve path { fill: none; stroke: var(--chinese); stroke-width: 6; stroke-linecap: round; }
.tone-ex { font-size: 20px; font-weight: 900; margin: 4px 0; }

.lab-controls { display: flex; flex-direction: column; gap: 14px; margin-bottom: 22px; }
.control-group label { display: block; font-weight: 900; margin-bottom: 8px; font-size: 15px; }
.mini-chips { display: flex; flex-wrap: wrap; gap: 7px; }
.mini-chip {
  min-width: 40px; padding: 6px 10px; border-radius: 11px; background: #fff5e4;
  border: 2px solid #f5e2bf; font-weight: 900; font-size: 15px; color: var(--ink);
}
.mini-chip.on { background: var(--chinese); border-color: var(--chinese); color: #fff; box-shadow: 0 3px 0 var(--chinese-dark); }
.mini-chip.tone-chip { font-size: 19px; }
.lab-result { background: #fff9ee; border: 3px dashed #ffcf8f; border-radius: 22px; padding: 20px; text-align: center; }
.formula { font-size: 30px; font-weight: 900; color: #c07a48; }
.formula .plus { margin: 0 12px; color: var(--chinese); }
.pinyin-box.big { font-size: 52px; min-width: 180px; height: 96px; margin: 10px 0 16px; }
.lab-chars { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 10px; }
.lab-char { background: #fff; border: 2px solid #ffe4b5; border-radius: 16px; padding: 10px 6px; display: flex; flex-direction: column; align-items: center; gap: 2px; }
.lab-char:active { transform: scale(0.95); }
.lab-char-py { font-size: 13px; color: #2866b8; font-weight: 800; }
.lab-char-c { font-size: 42px; font-weight: 900; line-height: 1.1; }
.lab-char-w { font-size: 11px; color: var(--ink-soft); font-weight: 700; }
.empty-hint { color: var(--ink-soft); font-weight: 700; }
</style>
