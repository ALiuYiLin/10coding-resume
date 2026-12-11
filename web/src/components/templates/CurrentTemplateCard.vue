<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { Badge, Button } from '@10coding-resume/components'

import PaperThumb from '@/components/PaperThumb.vue'
import type { TemplateMock } from '@/data/mock'

const props = defineProps<{
  template: TemplateMock
  isCurrent: boolean
}>()

const emit = defineEmits<{
  edit: []
}>()

const usesLabel = (template: TemplateMock) => template.uses.toLocaleString('en-US')
const passLabel = (template: TemplateMock) =>
  template.passRate ? `${template.passRate}%` : '—'
const pagesLabel = (template: TemplateMock) => (template.pages ? `${template.pages} 页` : '1 页')
</script>

<template>
  <section class="current">
    <div class="current-preview">
      <PaperThumb :layout="props.template.layout" :accent="props.template.accent" />
    </div>

    <div class="current-info">
      <div class="row-between">
        <div class="badges">
          <Badge v-if="props.isCurrent" variant="accent">当前使用</Badge>
          <Badge>ATS 98 / 100</Badge>
          <Badge>单页</Badge>
        </div>
        <span class="mono updated">更新于 2025.02</span>
      </div>

      <div class="title-group">
        <h2>{{ props.template.name }}</h2>
        <p class="template-meta">{{ props.template.meta }}</p>
        <p class="template-desc">{{ props.template.description }}</p>
      </div>

      <div class="metrics">
        <div class="metric">
          <span>使用人数</span>
          <strong>{{ usesLabel(props.template) }}</strong>
        </div>
        <div class="metric">
          <span>平均过筛</span>
          <strong>{{ passLabel(props.template) }}</strong>
        </div>
        <div class="metric">
          <span>页面</span>
          <strong>{{ pagesLabel(props.template) }}</strong>
        </div>
      </div>

      <div class="actions">
        <Button @click="emit('edit')">
          <ArrowUpRight />
          继续编辑
        </Button>
        <Button variant="secondary">复制为新简历</Button>
        <Button variant="ghost">与当前对比</Button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.current {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: 16px;
  background: var(--color-panel);
}

.current-preview {
  display: grid;
  min-height: 288px;
  place-items: center;
  background: var(--color-panel-soft);
}

.current-info {
  display: flex;
  flex-direction: column;
  gap: 11px;
  justify-content: space-between;
  padding: 24px;
}

.badges {
  display: flex;
  gap: 8px;
  align-items: center;
}

.updated {
  font-size: 9px;
}

.title-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.title-group h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.template-meta {
  margin: 0;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 9px;
}

.template-desc {
  max-width: 62ch;
  margin: 4px 0 0;
  color: var(--color-ink-2);
  font-size: 11.5px;
  line-height: 1.6;
}

.metrics {
  display: flex;
  gap: 28px;
}

.metric {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.metric span {
  color: var(--color-ink-3);
  font-size: 8.5px;
}

.metric strong {
  font-size: 13px;
  font-weight: 600;
}

.actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

@media (max-width: 1180px) {
  .current {
    grid-template-columns: 260px minmax(0, 1fr);
  }
}

@media (max-width: 720px) {
  .current {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
