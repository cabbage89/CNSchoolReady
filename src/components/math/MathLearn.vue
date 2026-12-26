<script setup>
import { ref } from 'vue'
import SoundButton from '../SoundButton.vue'
import MathVisual from './MathVisual.vue'
import { operations, SYMBOL_NAME } from '../../data/math-config'
import { numberToChinese } from '../../utils'
import { useSound } from '../../composables/useSound'

const sound = useSound()
const active = ref('add')
const example = ref(operations[0].example())
const currentOp = () => operations.find(o => o.id === active.value)

function selectOp(id) {
  sound.click()
  active.value = id
  example.value = currentOp().example()
}
function nextExample() {
  sound.click()
  example.value = currentOp().example()
}
function spoken() {
  const e = example.value
  return `${numberToChinese(e.a)}${SYMBOL_NAME[e.op]}${numberToChinese(e.b)}等于${numberToChinese(e.answer)}`
}
</script>

<template>
  <div>
    <div class="intro card">
      <h3>🧮 四个好朋友：加、减、乘、除</h3>
      <p>先点一个运算，看看小苹果怎么排队，再换个数字自己试一试！</p>
    </div>

    <div class="op-tabs">
      <button v-for="op in operations" :key="op.id" class="op-tab" :class="{ on: active === op.id }"
        :style="{ '--accent': op.color }" @click="selectOp(op.id)">
        <span class="op-emoji">{{ op.emoji }}</span>
        <span class="op-symbol">{{ op.symbol }}</span>
        <strong>{{ op.name }}</strong>
      </button>
    </div>

    <div class="lesson card">
      <div class="lesson-head">
        <div>
          <h3>{{ currentOp().emoji }} {{ currentOp().title }}</h3>
          <p>{{ currentOp().tip }}</p>
        </div>
        <button class="btn btn-math btn-sm" @click="nextExample">🔀 换个数字</button>
      </div>

      <div class="equation">
        <span>{{ example.a }}</span><span class="sym">{{ example.op }}</span><span>{{ example.b }}</span>
        <span class="eq">=</span><span class="ans">{{ example.answer }}</span>
      </div>
      <SoundButton :text="spoken()" label="读一遍算式" />

      <MathVisual :q="{ ...example, op: example.op === '×' ? '×' : example.op === '÷' ? '÷' : example.op }" :reveal="true" />

      <div class="steps">
        <h4>👣 三步学会它</h4>
        <div class="step-list">
          <div v-for="(s, i) in currentOp().steps" :key="i" class="step"><span>{{ i + 1 }}</span>{{ s }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.intro { padding: 16px 22px; margin-bottom: 18px; background: #eff8ff; border: 2px solid #c9e6ff; }
.intro h3 { margin: 0 0 4px; font-size: 19px; }
.intro p { margin: 0; color: var(--ink-soft); font-weight: 600; font-size: 14px; }
.op-tabs { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 12px; margin-bottom: 18px; }
.op-tab { background: #fff; border: 3px solid #e3effb; border-radius: 18px; padding: 14px 10px; display: flex; flex-direction: column; align-items: center; gap: 3px; box-shadow: 0 5px 0 #e3effb; }
.op-tab.on { border-color: var(--accent); background: #f4faff; box-shadow: 0 5px 0 var(--accent); }
.op-emoji { font-size: 26px; }
.op-symbol { font-size: 34px; font-weight: 900; color: var(--accent); line-height: 1.1; }
.op-tab strong { font-size: 16px; }
.lesson { display: flex; flex-direction: column; gap: 16px; }
.lesson-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; flex-wrap: wrap; }
.lesson-head h3 { margin: 0 0 8px; font-size: 21px; }
.lesson-head p { margin: 0; color: var(--ink-soft); font-size: 15px; font-weight: 600; line-height: 1.7; max-width: 680px; }
.equation { display: flex; align-items: center; justify-content: center; gap: 16px; font-size: 62px; font-weight: 900; color: var(--ink); }
.equation .sym, .equation .eq { color: var(--math); }
.equation .ans { color: #16a474; }
.steps h4 { margin: 0 0 10px; font-size: 17px; }
.step-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 10px; }
.step { background: #f5faff; border: 2px solid #dceeff; border-radius: 14px; padding: 12px 14px; font-weight: 700; font-size: 14px; display: flex; align-items: center; gap: 10px; }
.step span { width: 28px; height: 28px; border-radius: 50%; background: var(--math); color: #fff; display: grid; place-items: center; font-weight: 900; flex-shrink: 0; }
</style>
