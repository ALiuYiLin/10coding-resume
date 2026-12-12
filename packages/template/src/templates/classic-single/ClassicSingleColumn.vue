<script setup lang="ts">
import SingleColumnPage from '../../core/classic/SingleColumnPage.vue'
import type { TemplateResume } from '../../types'

const props = withDefaults(
  defineProps<{
    resume: TemplateResume
    sectionOrder?: string[]
    hiddenSections?: string[]
    page?: number
    accent?: string
    sectionVariant?: 'line' | 'tag'
  }>(),
  {
    sectionOrder: () => [],
    hiddenSections: () => [],
    page: 0,
    accent: '#14584A',
    sectionVariant: 'line',
  },
)

const emit = defineEmits<{
  'update:page': [page: number]
  'pages-change': [pages: number, overflow: boolean]
}>()
</script>

<template>
  <SingleColumnPage
    :resume="props.resume"
    :section-order="props.sectionOrder"
    :hidden-sections="props.hiddenSections"
    :page="props.page"
    :accent="props.accent"
    :section-variant="props.sectionVariant"
    @update:page="emit('update:page', $event)"
    @pages-change="(count, overflow) => emit('pages-change', count, overflow)"
  />
</template>
