<script setup lang="ts">
import { computed } from 'vue'

import { ArrowUpRight, TriangleAlert } from '@lucide/vue'
import { Badge, Button } from '@10coding-resume/components'

import type { ResumeMock } from '@/data/mock'

const props = defineProps<{
  resume?: ResumeMock
}>()

const emit = defineEmits<{
  edit: []
  preview: []
  share: []
}>()

const metrics = computed(() => [
  {
    label: 'ATS 匹配度',
    value: String(Number(props.resume?.score.replace(/\D/g, '')) || 0),
    unit: '/100',
    hint: '高于同岗位 78%',
  },
  { label: '关键词覆盖', value: '18', unit: '/21', hint: '缺 3 个高频词' },
  { label: '内容完整度', value: '6', unit: '/6', hint: '可以直接导出' },
])
</script>

<template>
  <section class="continue-card">
    <div class="continue-preview">
      <div class="preview-paper">
        <span class="p-name" />
        <span class="p-role" />
        <span class="p-rule" />
        <template v-for="section in 4" :key="section">
          <span class="p-heading" />
          <span class="p-line" />
          <span class="p-line" />
          <span class="p-line p-line--short" />
        </template>
      </div>
    </div>

    <div class="continue-body">
      <div class="row-between">
        <Badge variant="accent">投递中 · 3 家公司</Badge>
        <span class="mono">2 天前编辑</span>
      </div>

      <div class="continue-title-group">
        <h2 class="continue-title">{{ props.resume?.title ?? '陈墨 · 高级前端工程师' }}</h2>
        <p class="continue-sub">{{ props.resume?.note ?? '针对「高级前端工程师」岗位优化' }}</p>
      </div>

      <div class="metrics">
        <div v-for="metric in metrics" :key="metric.label" class="metric">
          <span class="metric-label">{{ metric.label }}</span>
          <div class="metric-value-row">
            <strong>{{ metric.value }}</strong>
            <span class="metric-unit">{{ metric.unit }}</span>
          </div>
          <span class="metric-hint">{{ metric.hint }}</span>
        </div>
      </div>

      <div class="suggest">
        <TriangleAlert :size="14" />
        <span>「项目经历」缺少量化结果，补充 1 条指标可再提升 6 分。</span>
        <Button variant="link" size="xs" class="px-0" @click="emit('edit')">查看</Button>
      </div>

      <div class="continue-actions">
        <Button @click="emit('edit')">
          <ArrowUpRight />
          继续编辑
        </Button>
        <Button variant="secondary" @click="emit('preview')">预览</Button>
        <Button variant="secondary" @click="emit('share')">分享链接</Button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.continue-card {
  display: grid;
  grid-template-columns: 400px minmax(0, 1fr);
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: 16px;
  background: var(--color-panel);
}

.continue-preview {
  display: grid;
  place-items: center;
  min-height: 320px;
  background: var(--color-inverse);
}

.preview-paper {
  display: flex;
  width: 206px;
  height: 286px;
  flex-direction: column;
  gap: 5px;
  padding: 17px;
  border-radius: 4px;
  background: var(--color-panel);
}

.preview-paper span {
  display: block;
  border-radius: 1px;
}

.p-name {
  width: 46px;
  height: 7px;
  background: var(--color-ink);
}

.p-role {
  width: 70px;
  height: 3.5px;
  background: #c6cccc;
}

.p-rule {
  height: 1px;
  background: var(--color-line);
}

.p-heading {
  width: 24px;
  height: 3.5px;
  background: var(--color-accent);
}

.p-line {
  width: 100%;
  height: 2.5px;
  background: #dfe4e4;
}

.p-line--short {
  width: 58%;
}

.continue-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
}

.continue-title-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.continue-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.continue-sub {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 12.5px;
}

.metrics {
  display: flex;
  gap: 26px;
}

.metric {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.metric-label {
  color: var(--color-ink-3);
  font-size: 9px;
}

.metric-value-row {
  display: flex;
  gap: 2px;
  align-items: flex-end;
}

.metric-value-row strong {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  line-height: 1;
}

.metric-unit {
  padding-bottom: 2px;
  color: var(--color-ink-3);
  font-size: 10px;
}

.metric-hint {
  color: var(--color-ink-2);
  font-size: 10.5px;
}

.suggest {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 9px 11px;
  border-radius: 8px;
  background: var(--color-warn-soft);
  color: var(--color-warn);
  font-size: 11.5px;
}

.suggest span {
  flex: 1;
}

.suggest button {
  border: 0;
  background: none;
  color: var(--color-warn);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.continue-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

@media (max-width: 1180px) {
  .continue-card {
    grid-template-columns: 300px minmax(0, 1fr);
  }
}

@media (max-width: 760px) {
  .continue-card {
    grid-template-columns: minmax(0, 1fr);
  }

  .continue-preview {
    min-height: 240px;
  }
}
</style>
