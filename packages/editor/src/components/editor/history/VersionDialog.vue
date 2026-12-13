<script setup lang="ts">
import { computed } from 'vue'

import { Button, DialogShell } from '@10coding-resume/components'

import { TemplateRenderer } from '@10coding-resume/renderer'

import { buildPlainText } from '../../../lib/export-document'
import { useResumeStore, type ResumeVersion } from '../../../stores'

const props = defineProps<{
  open: boolean
  version: ResumeVersion | null
  mode: 'preview' | 'compare'
}>()

const emit = defineEmits<{
  close: []
  restore: [id: string]
}>()

const store = useResumeStore()

const templateId = computed(() => {
  switch (props.version?.design.layout) {
    case 'two-col': return 'classic-two-column'
    case 'sidebar': return 'classic-sidebar'
    case 'band': return 'classic-band'
    case 'hero': return 'classic-hero'
    default: return 'classic-single'
  }
})

const templateConfig = computed(() => ({
  sectionOrder: props.version?.layout.order,
  hiddenSections: props.version?.layout.hidden,
  accent: props.version?.design.accent,
  font: props.version?.design.font,
  theme: props.version?.design.theme ?? (props.version?.design.layout === 'compact' ? ('brick' as const) : undefined),
  header: props.version?.design.header ? { variant: props.version.design.header } : undefined,
  sectionRule: props.version?.design.sectionRule,
  sections: props.version?.design.sectionStyles,
  tokens: props.version?.design.tokens,
  advancedCss: props.version?.design.advancedCss,
  cssVars: props.version?.design.cssVars,
}))

const title = computed(() => {
  if (!props.version) return '版本'
  return props.mode === 'preview'
    ? `预览 ${props.version.name}`
    : `对比 ${props.version.name} · 当前`
})

const description = computed(() =>
  props.version ? new Date(props.version.createdAt).toLocaleString('zh-CN') : '',
)

const diffRows = computed(() => {
  if (!props.version) return []
  const options = { fonts: true, links: true, compress: false }
  const oldLines = buildPlainText(props.version.resume, options, props.version.layout).split('\n')
  const newLines = buildPlainText(store.resume, options, {
    order: store.sectionOrder,
    hidden: store.hiddenSections,
  }).split('\n')

  const oldSet = new Set(oldLines)
  const newSet = new Set(newLines)
  const rows: { type: 'add' | 'remove'; text: string }[] = []

  for (const line of oldLines) {
    if (!newSet.has(line) && line.trim()) rows.push({ type: 'remove', text: line })
  }
  for (const line of newLines) {
    if (!oldSet.has(line) && line.trim()) rows.push({ type: 'add', text: line })
  }

  return rows.slice(0, 120)
})

function restore(): void {
  if (!props.version) return
  emit('restore', props.version.id)
}
</script>

<template>
  <DialogShell
    :open="props.open && props.version !== null"
    :title="title"
    :description="description"
    width="620px"
    @close="emit('close')"
  >
    <template v-if="props.version">
      <div v-if="props.mode === 'preview'" class="paper-scroll">
        <div class="paper-view">
          <TemplateRenderer
            :template-id="templateId"
            :resume="props.version.resume"
            :config="templateConfig"
          />
        </div>
      </div>

      <div v-else class="diff-view">
        <p v-if="diffRows.length === 0" class="diff-empty">两个版本内容一致。</p>
        <div
          v-for="(row, index) in diffRows"
          :key="index"
          class="diff-row"
          :class="`diff-${row.type}`"
        >
          <span class="sign">{{ row.type === 'add' ? '+' : '−' }}</span>
          <span>{{ row.text }}</span>
        </div>
      </div>

      <footer class="flex items-center justify-between">
        <span class="mono">
          {{ mode === 'compare' ? `${diffRows.length} 处差异` : `${templateConfig.sectionOrder?.length ?? 0} 个内容块` }}
        </span>
        <div class="flex gap-2">
          <Button variant="secondary" @click="emit('close')">关闭</Button>
          <Button @click="restore">恢复此版本</Button>
        </div>
      </footer>
    </template>
  </DialogShell>
</template>

<style scoped>
.paper-scroll {
  overflow-y: auto;
  padding: 14px;
  border-radius: 10px;
  background: var(--color-panel-soft);
}

.paper-view {
  display: flex;
  flex-direction: column;
  padding: 28px 30px;
  border: 1px solid var(--color-line);
  border-radius: 4px;
  background: #fff;
}

.diff-view {
  display: flex;
  max-height: 420px;
  flex-direction: column;
  gap: 3px;
  overflow-y: auto;
  padding: 10px;
  border-radius: 10px;
  background: var(--color-panel-soft);
}

.diff-row {
  display: flex;
  gap: 6px;
  padding: 5px 8px;
  border-radius: 5px;
  font-size: 10.5px;
  line-height: 1.5;
}

.diff-add {
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.diff-remove {
  background: #fdf0ee;
  color: #a5453a;
}

.sign {
  font-family: var(--font-mono);
  font-weight: 700;
}

.diff-empty {
  margin: 0;
  padding: 16px;
  color: var(--color-ink-3);
  font-size: 11px;
  text-align: center;
}
</style>
