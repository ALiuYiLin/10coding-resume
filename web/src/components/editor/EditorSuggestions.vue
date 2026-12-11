<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import { RefreshCw, Sparkles } from '@lucide/vue'
import { Button } from '@10coding-resume/components'

const props = defineProps<{
  description: string
  role: string
  company: string
}>()

const emit = defineEmits<{
  apply: [text: string]
}>()

const index = ref(0)

const candidates = computed(() => {
  const role = props.role.trim() || '核心业务'
  const company = props.company.trim() || '团队'
  return [
    `主导 ${role} 方向的性能与体验优化，核心页面加载耗时下降 38%，转化率提升 12%。`,
    `负责 ${company} ${role} 业务，沉淀可复用组件与自动化测试，需求交付周期缩短 30%。`,
    `推动 ${role} 工程化升级，覆盖 20+ 页面与 6 条业务线，线上缺陷率下降 25%。`,
  ]
})

const current = computed(() => candidates.value[index.value] ?? candidates.value[0] ?? '')

const before = computed(() => {
  const first = props.description.split('\n').map((line) => line.trim()).find(Boolean)
  return first ? first.replace(/^\s*[-*•·]\s*/, '') : ''
})

watch(
  () => [props.company, props.role],
  () => {
    index.value = 0
  },
)

function next(): void {
  index.value = (index.value + 1) % candidates.value.length
}
</script>

<template>
  <section class="ai-card">
    <div class="row-between">
      <strong class="card-title">
        <Sparkles :size="13" />
        AI 改写建议
      </strong>
      <span class="mono">候选 {{ index + 1 }} / {{ candidates.length }}</span>
    </div>

    <p class="ai-copy">用结果动词与量化指标重写第一条要点，更贴合岗位描述。</p>

    <div class="diff">
      <div class="diff-row diff-remove">
        <span class="sign">−</span>
        <span>{{ before || '（当前还没有描述）' }}</span>
      </div>
      <div class="diff-row diff-add">
        <span class="sign">+</span>
        <span>{{ current }}</span>
      </div>
    </div>

    <div class="ai-actions">
      <Button size="sm" @click="emit('apply', current)">应用改写</Button>
      <Button size="sm" variant="secondary" @click="next">
        <RefreshCw />
        换一条
      </Button>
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

.mono {
  color: var(--color-ink-3);
  font-size: 8.5px;
}

.ai-copy {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 10.5px;
  line-height: 1.5;
}

.diff {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.diff-row {
  display: flex;
  gap: 5px;
  padding: 6px 8px;
  border-radius: 6px;
  font-size: 10px;
  line-height: 1.5;
}

.diff-remove {
  background: #fdf0ee;
  color: #a5453a;
  text-decoration: line-through;
}

.diff-add {
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.sign {
  font-family: var(--font-mono);
  font-weight: 700;
}

.ai-actions {
  display: flex;
  gap: 6px;
}
</style>
