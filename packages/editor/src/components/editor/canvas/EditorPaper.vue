<script setup lang="ts">
import { computed, ref } from 'vue'

import { Button } from '@10coding-resume/components'
import { TemplateRenderer } from '@10coding-resume/renderer'

import PaperToolbar from './PaperToolbar.vue'
import type { EditorResume } from '../../../data/resume'
import { useResumeStore, type DesignSettings } from '../../../stores'

const props = defineProps<{
  resume: EditorResume
  empty?: boolean
  design?: DesignSettings
  sectionOrder?: string[]
  hiddenSections?: string[]
}>()

const emit = defineEmits<{
  fill: []
  templates: []
}>()

const store = useResumeStore()
const design = computed(() => props.design ?? store.design)
const sectionOrder = computed(() => props.sectionOrder ?? store.sectionOrder)
const hiddenSections = computed(() => props.hiddenSections ?? store.hiddenSections)
const overflow = computed(() => store.hasOverflow)

const templateId = computed(() => {
  switch (design.value.layout) {
    case 'two-col': return 'classic-two-column'
    case 'sidebar': return 'classic-sidebar'
    case 'band': return 'classic-band'
    case 'hero': return 'classic-hero'
    default: return 'classic-single'
  }
})

const templateConfig = computed(() => ({
  sectionOrder: sectionOrder.value,
  hiddenSections: hiddenSections.value,
  accent:
    design.value.theme || !['two-col', 'band'].includes(design.value.layout)
      ? design.value.accent
      : undefined,
  font: design.value.font,
  theme: design.value.theme ?? (design.value.layout === 'compact' ? ('brick' as const) : undefined),
  header: design.value.header ? { variant: design.value.header } : undefined,
  sectionRule: design.value.sectionRule,
  sections: design.value.sectionStyles,
  tokens: design.value.tokens,
  advancedCss: design.value.advancedCss,
  cssVars: design.value.cssVars,
}))
const canvasEl = ref<HTMLElement>()

function onPagesChange(count: number, isOverflow: boolean): void {
  store.setPagination(count, isOverflow)
}

function zoomIn(): void {
  store.setZoom(store.zoom + 10)
}

function zoomOut(): void {
  store.setZoom(store.zoom - 10)
}

function fitWidth(): void {
  const width = canvasEl.value?.clientWidth ?? 560
  store.setZoom(Math.floor(((width - 64) / 560) * 100))
}
</script>

<template>
  <section ref="canvasEl" class="canvas">
    <PaperToolbar
      :page-index="store.pageIndex"
      :page-count="store.pageCount"
      :zoom="store.zoom"
      @prev="store.setPageIndex(store.pageIndex - 1)"
      @next="store.setPageIndex(store.pageIndex + 1)"
      @zoom-in="zoomIn"
      @zoom-out="zoomOut"
      @fit="fitWidth"
    />

    <div v-if="props.empty" class="empty-guide">
      <strong>简历还是空的</strong>
      <p>先填写基本信息，或从模板库挑一套版式开始。</p>
      <div class="empty-actions">
        <Button size="sm" @click="emit('fill')">填写基本信息</Button>
        <Button size="sm" variant="secondary" @click="emit('templates')">浏览模板</Button>
      </div>
    </div>

    <p v-if="overflow" class="overflow-banner">
      内容超出单页高度，建议压缩排版或拆分条目。
    </p>

    <div
      class="paper-stage paper-stage--template"
      :style="{ transform: `scale(${store.zoom / 100})` }"
    >
      <TemplateRenderer
        :template-id="templateId"
        :resume="props.resume"
        :config="templateConfig"
        :page="store.pageIndex"
        @update:page="store.setPageIndex"
        @pages-change="onPagesChange"
      />
    </div>
  </section>
</template>

<style scoped>
.canvas {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  overflow: auto;
  padding: 16px 24px 32px;
}

.empty-guide {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 6px;
  padding: 14px 16px;
  border: 1px dashed var(--color-line);
  border-radius: 10px;
  background: var(--color-panel);
}

.empty-guide strong {
  font-size: 12.5px;
}

.empty-guide p {
  margin: 0;
  color: var(--color-ink-3);
  font-size: 11px;
}

.empty-actions {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}

.overflow-banner {
  width: 100%;
  margin: 0;
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--color-warn-soft);
  color: var(--color-warn);
  font-size: 11px;
}

.paper-stage {
  flex: none;
  transform-origin: top center;
}
</style>
