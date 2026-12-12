<script setup lang="ts">
import { computed } from 'vue'

import { singleLayout } from './classic/layouts/definitions'
import { getTemplate } from './registry'
import type { TemplateConfig, TemplateResume } from './core/types'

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
const component = computed(() => preset.value?.layout.component ?? singleLayout.component)
const config = computed(() => ({
  ...preset.value?.config,
  ...props.config,
  theme: props.config?.theme ?? preset.value?.theme,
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
