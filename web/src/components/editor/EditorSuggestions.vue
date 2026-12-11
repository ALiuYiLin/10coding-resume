<script setup lang="ts">
import { Sparkles } from '@lucide/vue'
import { Button } from '@10coding-resume/components'

defineProps<{
  suggestion: string
}>()

const emit = defineEmits<{
  apply: [text: string]
}>()

const keywords = [
  { label: 'TypeScript', tone: 'on' },
  { label: '性能优化', tone: 'on' },
  { label: '低代码', tone: 'warn' },
  { label: '灰度发布', tone: 'warn' },
]
</script>

<template>
  <section class="ai-card">
    <div class="row-between">
      <strong class="card-title">
        <Sparkles :size="13" />
        AI 改写建议
      </strong>
      <span class="ai-score">+6 分</span>
    </div>
    <p class="ai-copy">把「负责增长业务」换成带结果动词与指标的句子，更贴合岗位描述。</p>
    <div class="ai-result">{{ suggestion }}</div>
    <div class="ai-actions">
      <Button size="sm" @click="emit('apply', suggestion)">应用改写</Button>
      <Button size="sm" variant="secondary">换一条</Button>
    </div>
  </section>

  <section class="ats-card">
    <div class="row-between">
      <strong class="card-title">ATS 关键词覆盖</strong>
      <span class="mono">18 / 21</span>
    </div>
    <div class="ats-track">
      <div class="ats-bar" />
    </div>
    <div class="keywords">
      <span
        v-for="keyword in keywords"
        :key="keyword.label"
        class="kw"
        :class="`kw--${keyword.tone}`"
      >
        {{ keyword.label }}
      </span>
    </div>
    <p class="ats-note">还缺 2 个高频词，建议在「项目经历」中补充。</p>
  </section>
</template>

<style scoped>
.ai-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border-radius: 10px;
  background: var(--color-panel-soft);
}

.card-title {
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 11.5px;
  font-weight: 600;
}

.ai-score {
  color: var(--color-accent);
  font-size: 9.5px;
}

.ai-copy {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 10.5px;
}

.ai-result {
  padding: 9px;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: var(--color-panel);
  font-size: 10px;
  line-height: 1.5;
}

.ai-actions {
  display: flex;
  gap: 6px;
}

.ats-card {
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 12px;
  border: 1px solid var(--color-line);
  border-radius: 10px;
}

.ats-track {
  height: 5px;
  overflow: hidden;
  border-radius: 3px;
  background: #edefef;
}

.ats-bar {
  width: 86%;
  height: 100%;
  border-radius: 3px;
  background: var(--color-accent);
}

.keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.kw {
  padding: 3px 7px;
  border-radius: 4px;
  font-size: 9px;
}

.kw--on {
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.kw--warn {
  background: var(--color-warn-soft);
  color: var(--color-warn);
}

.ats-note {
  margin: 0;
  color: var(--color-ink-3);
  font-size: 10px;
}
</style>
