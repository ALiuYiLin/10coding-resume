<script setup lang="ts">
import { computed } from 'vue'

import ClassicSingleColumn from '../classic/ClassicSingleColumn.vue'
import { getTemplate } from '../registry'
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

const preset = computed(() => getTemplate(props.templateId))
const component = computed(() => preset.value?.component ?? ClassicSingleColumn)
const config = computed(() => ({
  ...preset.value?.defaultConfig,
  ...props.config,
}))
</script>

<template>
  <component
    :is="component"
    :resume="props.resume"
    :config="config"
    :page="props.page"
    @update:page="emit('update:page', $event)"
    @pages-change="(count: number, overflow: boolean) => emit('pages-change', count, overflow)"
  />
</template>
