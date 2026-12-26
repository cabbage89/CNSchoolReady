<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProgress } from '../composables/useProgress'
import { useSound } from '../composables/useSound'
import hanziData from '../data/hanzi.json'

const router = useRouter()
const { state, badges } = useProgress()
const sound = useSound()

const hour = new Date().getHours()
const greeting = computed(() =>
  hour < 11 ? '早上好，小朋友！' : hour < 14 ? '中午好，小朋友！' : hour < 18 ? '下午好，小朋友！' : '晚上好，小朋友！'
)

const subjects = computed(() => [
  {
    key: 'chinese', title: '语文乐园', emoji: '📖', color: 'chinese',
    desc: '拼音 + 3000 个汉字，听读认字全都会',
    detail: `已认 ${state.learnedHanzi.length} 字 · 已学 ${state.learnedPinyin.length} 个拼音`,
    progress: Math.min(100, Math.round((state.learnedHanzi.length / hanziData.total) * 100)),
    tags: ['🔤 拼音', '✍️ 识字', '🎯 练习'],
  },
  {
    key: 'math', title: '数学乐园', emoji: '🧮', color: 'math',
    desc: '加、减、乘、除，看图数一数真简单',
    detail: `已通过 ${Object.keys(state.mathLevels).length} 个关卡`,
    progress: Math.min(100, Math.round((Object.keys(state.mathLevels).length / 12) * 100)),
    tags: ['➕ 加法', '➖ 减法', '✖️ 乘除'],
  },
  {
    key: 'english', title: '英语乐园', emoji: '🍎', color: 'english',
    desc: '常见名词和场景句子，开口大声说',
    detail: `已学 ${state.learnedWords.length} 个单词 · ${state.learnedSentences.length} 个句子`,
    detailMax: 120,
    progress: Math.min(100, Math.round((state.learnedWords.length / 120) * 100)),
    tags: ['🐶 单词', '💬 情景', '🎯 练习'],
  },
])

function go(subject, tab) {
  sound.click()
  router.push({ path: `/${subject}`, query: tab ? { tab } : {} })
}
</script>

<template>
  <div class="home">
    <section class="hero card">
      <div class="hero-text">
        <div class="hello-chip">✨ 今天也要开心学习呀</div>
        <h1>{{ greeting }}</h1>
        <p>选一个喜欢的乐园，听一听、学一学、玩一玩，每答对一题就能收集小星星 ⭐</p>
        <div class="hero-stats">
          <div class="stat"><span>🌟</span><strong>{{ state.stars }}</strong><small>星星总数</small></div>
          <div class="stat"><span>📅</span><strong>{{ state.dailyCount }}</strong><small>今日获得</small></div>
          <div class="stat"><span>🏅</span><strong>{{ badges.filter(b => b.got).length }} / {{ badges.length }}</strong><small>徽章</small></div>
        </div>
      </div>
      <div class="mascot float" aria-hidden="true">
        <div class="mascot-face">⭐</div>
        <div class="mascot-hand left">👋</div>
        <div class="mascot-hand right">🎈</div>
      </div>
    </section>

    <h2 class="section-title pick-title">🚀 去哪个乐园玩呢？</h2>
    <div class="subjects">
      <article v-for="s in subjects" :key="s.key" class="subject-card card" :class="s.color">
        <div class="subject-top">
          <div class="subject-emoji float">{{ s.emoji }}</div>
          <div>
            <h3>{{ s.title }}</h3>
            <p>{{ s.desc }}</p>
          </div>
        </div>
        <div class="tags">
          <span v-for="t in s.tags" :key="t" class="tag">{{ t }}</span>
        </div>
        <div class="progress-block">
          <div class="progress-label"><span>{{ s.detail }}</span><strong>{{ s.progress }}%</strong></div>
          <div class="progress-track"><div class="progress-fill" :style="{ width: s.progress + '%' }"></div></div>
        </div>
        <div class="subject-actions">
          <button class="btn btn-soft btn-sm" @click="go(s.key, 'learn')">📖 学习</button>
          <button class="btn btn-sm" :class="`btn-${s.color}`" @click="go(s.key, 'practice')">🎯 练习</button>
        </div>
      </article>
    </div>

    <section class="bottom-row">
      <div class="card badges-card">
        <h3 class="mini-title">🏅 我的徽章墙</h3>
        <div class="badges">
          <div v-for="b in badges" :key="b.id" class="badge" :class="{ got: b.got }" :title="b.desc">
            <span class="badge-icon">{{ b.got ? b.icon : '🔒' }}</span>
            <span class="badge-name">{{ b.name }}</span>
          </div>
        </div>
      </div>
      <div class="card tip-card">
        <h3 class="mini-title">💡 给爸爸妈妈</h3>
        <p>建议每天陪孩子学习 15～20 分钟：先「学习」认识 3～5 个新知识，再去「练习」巩固。所有发音使用浏览器内置语音，点击右上角 🔊 可开关声音，学习进度自动保存在本机。</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  display: flex; align-items: center; justify-content: space-between; gap: 20px;
  background: linear-gradient(120deg, #fffdf8, #fff0d2);
  border: 3px solid #ffe6b0; padding: 30px 32px; margin-bottom: 30px;
}
.hello-chip { display: inline-block; background: #fff; border: 2px solid #ffdfa0; border-radius: 999px; padding: 5px 14px; font-weight: 800; color: #b07a00; font-size: 14px; }
.hero h1 { font-size: 34px; margin: 12px 0 8px; }
.hero p { color: var(--ink-soft); font-size: 16px; font-weight: 600; margin: 0; max-width: 560px; line-height: 1.7; }
.hero-stats { display: flex; gap: 12px; margin-top: 20px; flex-wrap: wrap; }
.stat { background: #fff; border: 2px solid #ffe2ab; border-radius: 16px; padding: 10px 18px; display: flex; align-items: center; gap: 8px; }
.stat span { font-size: 22px; }
.stat strong { font-size: 22px; color: var(--ink); }
.stat small { color: var(--ink-soft); font-weight: 700; font-size: 12px; }
.mascot { position: relative; width: 150px; height: 150px; flex-shrink: 0; display: grid; place-items: center; }
.mascot-face {
  width: 124px; height: 124px; border-radius: 50%; background: var(--yellow);
  display: grid; place-items: center; font-size: 70px;
  box-shadow: 0 10px 0 var(--yellow-dark), 0 0 0 10px rgba(255, 201, 60, 0.2);
}
.mascot-hand { position: absolute; font-size: 34px; }
.mascot-hand.left { left: -10px; top: 22px; }
.mascot-hand.right { right: -8px; bottom: 10px; }

.pick-title { margin-bottom: 18px; }
.subjects { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 18px; }
.subject-card { display: flex; flex-direction: column; gap: 14px; border-top: 8px solid var(--yellow); }
.subject-card.chinese { border-top-color: var(--chinese); }
.subject-card.math { border-top-color: var(--math); }
.subject-card.english { border-top-color: var(--english); }
.subject-top { display: flex; align-items: center; gap: 14px; }
.subject-emoji {
  width: 68px; height: 68px; border-radius: 20px; display: grid; place-items: center;
  font-size: 38px; background: var(--chinese-light); flex-shrink: 0;
}
.subject-card.math .subject-emoji { background: var(--math-light); }
.subject-card.english .subject-emoji { background: var(--english-light); }
.subject-top h3 { margin: 0 0 4px; font-size: 22px; }
.subject-top p { margin: 0; color: var(--ink-soft); font-size: 14px; font-weight: 600; line-height: 1.5; }
.tags { display: flex; gap: 7px; flex-wrap: wrap; }
.tag { background: #fff4e0; color: #946500; border-radius: 10px; padding: 5px 10px; font-size: 13px; font-weight: 800; }
.subject-card.math .tag { background: var(--math-light); color: #1d6bc0; }
.subject-card.english .tag { background: var(--english-light); color: #148e6a; }
.progress-block { margin-top: auto; }
.progress-label { display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; color: var(--ink-soft); margin-bottom: 6px; gap: 8px; }
.subject-actions { display: flex; gap: 10px; }
.subject-actions .btn { flex: 1; }

.bottom-row { display: grid; grid-template-columns: 1.4fr 1fr; gap: 18px; margin-top: 24px; }
.mini-title { margin: 0 0 14px; font-size: 19px; }
.badges { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 10px; }
.badge { text-align: center; background: #f8f3e8; border-radius: 16px; padding: 10px 6px; opacity: 0.55; }
.badge.got { opacity: 1; background: #fff5d9; border: 2px solid #ffe29a; }
.badge-icon { font-size: 28px; display: block; }
.badge-name { font-size: 12px; font-weight: 800; display: block; margin-top: 4px; }
.tip-card p { color: var(--ink-soft); font-size: 14px; line-height: 1.8; font-weight: 600; margin: 0; }

@media (max-width: 760px) {
  .hero { flex-direction: column; text-align: center; padding: 22px; }
  .hero-stats { justify-content: center; }
  .mascot { width: 110px; height: 110px; }
  .mascot-face { width: 92px; height: 92px; font-size: 52px; }
  .bottom-row { grid-template-columns: 1fr; }
  .hero h1 { font-size: 26px; }
}
</style>
