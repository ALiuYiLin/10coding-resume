<script setup lang="ts">
import { computed } from 'vue'

import { ClassicColorBlock } from './templates/classic-color-block'
import { ClassicSingleColumn } from './templates/classic-single'
import { ClassicTwoColumn } from './templates/classic-two-column'
import type { TemplateConfig, TemplateResume } from './types'

const props = withDefaults(
  defineProps<{
    templateId?: string
    resume: TemplateResume
    config?: TemplateConfig
    page?: number
  }>(),
  {
    templateId: 'classic-single',
    config: () => ({}),
    page: 0,
  },
)

const emit = defineEmits<{
  'update:page': [page: number]
  'pages-change': [pages: number, overflow: boolean]
}>()

const components = {
  'classic-single': ClassicSingleColumn,
  'classic-two-column': ClassicTwoColumn,
  'classic-color-block': ClassicColorBlock,
}

const component = computed(() => components[props.templateId as keyof typeof components] ?? ClassicSingleColumn)
</script>

<template>
  <component
    :is="component"
    :resume="props.resume"
    :config="props.config"
    :page="props.page"
    @update:page="emit('update:page', $event)"
    @pages-change="(count: number, overflow: boolean) => emit('pages-change', count, overflow)"
  />
</template>
