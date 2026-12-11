<script setup lang="ts">
import { computed } from 'vue'

import { Check, Circle, Target } from '@lucide/vue'

import { computeAts } from '@/lib/ats'
import { useResumeStore } from '@/stores'

const emit = defineEmits<{
  locate: [blockKey: string]
}>()

const store = useResumeStore()
const ats = computed(() => computeAts(store.resume))
</script>

<template>
  <aside class="right-panel ats-panel">
    <div class="panel-head">
      <div>
        <h3>简历诊断</h3>
        <span class="mono">实时 ATS 评分</span>
      </div>
      <Target :size="15" class="head-icon" />
    </div>

    <div class="score">
      <div class="score-value">
        <strong>{{ ats.score }}</strong>
        <span class="mono">/ 100</span>
      </div>
      <div class="score-track">
        <div class="score-bar" :style="{ width: `${ats.score}%` }" />
      </div>
      <p class="score-note">
        已命中 {{ ats.matched.length }} / {{ ats.total }} 个关键词，结构分
        {{ ats.breakdown.filter((item) => item.ok).length }} / {{ ats.breakdown.length }} 项达标。
      </p>
    </div>

    <section class="group">
      <div class="group-head">
        <strong>关键词覆盖</strong>
        <span class="mono">{{ ats.matched.length }} / {{ ats.total }}</span>
      </div>
      <div class="chips">
        <span v-for="keyword in ats.matched" :key="keyword.label" class="kw kw--on">
          {{ keyword.label }}
        </span>
        <button
          v-for="keyword in ats.missing"
          :key="keyword.label"
          type="button"
          class="kw kw--miss"
          :data-block="keyword.blockKey"
          @click="emit('locate', keyword.blockKey)"
        >
          + {{ keyword.label }}
        </button>
      </div>
      <p class="group-note">点击带「+」的缺失词，跳到对应区块补充。</p>
    </section>

    <section class="group">
      <div class="group-head">
        <strong>结构检查</strong>
      </div>
      <ul class="checks">
        <li v-for="item in ats.breakdown" :key="item.label" :class="{ 'check--ok': item.ok }">
          <Check v-if="item.ok" :size="12" />
          <Circle v-else :size="12" />
          <span>{{ item.label }}</span>
          <span class="mono">{{ item.ok ? '已达标' : `+${item.points}` }}</span>
        </li>
      </ul>
    </section>
  </aside>
</template>

<style scoped>
.right-panel {
  display: flex;
  width: 320px;
  flex: none;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  padding: 16px;
  border-left: 1px solid var(--color-line);
  background: var(--color-panel);
}

.panel-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.panel-head h3 {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
}

.panel-head .mono {
  font-size: 8.5px;
}

.head-icon {
  color: var(--color-accent);
}

.score {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px;
  border-radius: 10px;
  background: var(--color-panel-soft);
}

.score-value {
  display: flex;
  gap: 5px;
  align-items: baseline;
}

.score-value strong {
  font-family: var(--font-display);
  font-size: 30px;
  line-height: 1;
}

.score-value .mono {
  font-size: 9px;
}

.score-track {
  height: 4px;
  overflow: hidden;
  border-radius: 2px;
  background: #e4e8e8;
}

.score-bar {
  height: 100%;
  border-radius: 2px;
  background: var(--color-accent);
  transition: width 0.25s ease;
}

.score-note {
  margin: 0;
  color: var(--color-ink-3);
  font-size: 10px;
}

.group {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
}

.group-head .mono {
  font-size: 9px;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.kw {
  padding: 3px 7px;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 9.5px;
}

.kw--on {
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.kw--miss {
  border-color: var(--color-warn);
  background: var(--color-warn-soft);
  color: var(--color-warn);
  cursor: pointer;
}

.group-note {
  margin: 0;
  color: var(--color-ink-3);
  font-size: 9.5px;
}

.checks {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.checks li {
  display: flex;
  gap: 6px;
  align-items: center;
  color: var(--color-ink-3);
  font-size: 10.5px;
}

.checks li .mono {
  margin-left: auto;
  font-size: 8.5px;
}

.check--ok {
  color: var(--color-ink-2);
}

.check--ok svg {
  color: var(--color-accent);
}

@media (max-width: 900px) {
  .right-panel {
    display: none;
  }
}
</style>
