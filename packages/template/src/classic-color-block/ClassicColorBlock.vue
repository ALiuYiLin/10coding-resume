<script setup lang="ts">
import { computed } from 'vue'

import ClassicSingleColumn from '../classic-single/ClassicSingleColumn.vue'
import type { TemplateResume } from '../types'

const props = withDefaults(
  defineProps<{
    resume: TemplateResume
    sectionOrder?: string[]
    hiddenSections?: string[]
    page?: number
    accent?: string
    font?: 'inter' | 'source'
  }>(),
  {
    sectionOrder: () => [],
    hiddenSections: () => [],
    page: 0,
    accent: '#8A3B2E',
    font: 'inter',
  },
)

const emit = defineEmits<{
  'update:page': [page: number]
  'pages-change': [pages: number, overflow: boolean]
}>()

const order = computed(() =>
  props.sectionOrder.length
    ? props.sectionOrder
    : ['basic', 'experience', 'projects', 'education', 'awards', 'skills', 'languages'],
)
</script>

<template>
  <ClassicSingleColumn
    section-variant="tag"
    :resume="props.resume"
    :section-order="order"
    :hidden-sections="props.hiddenSections"
    :page="props.page"
    :accent="props.accent"
    @update:page="emit('update:page', $event)"
    @pages-change="(count, overflow) => emit('pages-change', count, overflow)"
  />
</template>
