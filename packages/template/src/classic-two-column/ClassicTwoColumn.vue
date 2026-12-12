<script setup lang="ts">
import TemplateDocument from '../document/TemplateDocument.vue'
import type { TemplateResume } from '../types'

const props = withDefaults(
  defineProps<{
    resume: TemplateResume
    font?: 'inter' | 'source'
    sectionOrder?: string[]
    hiddenSections?: string[]
    page?: number
    accent?: string
    forceCompact?: boolean
  }>(),
  {
    font: 'inter',
    sectionOrder: () => [],
    hiddenSections: () => [],
    page: 0,
    accent: '#14584A',
    forceCompact: false,
  },
)

const emit = defineEmits<{
  'update:page': [page: number]
  'pages-change': [pages: number, overflow: boolean]
}>()
</script>

<template>
  <TemplateDocument
    layout="two-col"
    :resume="props.resume"
    :font="props.font"
    :section-order="props.sectionOrder"
    :hidden-sections="props.hiddenSections"
    :page="props.page"
    :accent="props.accent"
    :force-compact="props.forceCompact"
    @update:page="emit('update:page', $event)"
    @pages-change="(count, overflow) => emit('pages-change', count, overflow)"
  />
</template>
