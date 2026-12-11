<script setup lang="ts">
import { Sparkles } from '@lucide/vue'
import { Button } from '@10coding-resume/components'

defineProps<{
  suggestion: string
}>()

const emit = defineEmits<{
  apply: [text: string]
}>()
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
</template>

<style scoped>
.ai-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 11px;
  border: 1px solid #e8e0f0;
  border-radius: 9px;
  background: #fbf8fe;
}

.row-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-title {
  display: flex;
  gap: 5px;
  align-items: center;
  font-size: 11px;
  font-weight: 600;
}

.ai-score {
  color: #7c5aa8;
  font-family: var(--font-mono);
  font-size: 9px;
}

.ai-copy {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 10.5px;
  line-height: 1.5;
}

.ai-result {
  padding: 8px 9px;
  border-radius: 6px;
  background: var(--color-panel);
  color: var(--color-ink);
  font-size: 10.5px;
  line-height: 1.55;
}

.ai-actions {
  display: flex;
  gap: 6px;
}
</style>
