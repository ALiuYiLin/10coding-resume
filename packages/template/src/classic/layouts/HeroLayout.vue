<script setup lang="ts">
import { computed } from 'vue'

import ClassicSingleColumn from '../ClassicSingleColumn.vue'
import type { TemplateConfig, TemplateResume, ThemeName } from '../../core/types'

const props = withDefaults(
  defineProps<{
    resume: TemplateResume
    config?: TemplateConfig
    page?: number
    defaultTheme?: ThemeName
  }>(),
  {
    config: () => ({}),
    page: 0,
    defaultTheme: 'classic',
  },
)

const emit = defineEmits<{
  'update:page': [page: number]
  'pages-change': [pages: number, overflow: boolean]
}>()

const config = computed<TemplateConfig>(() => ({
  ...props.config,
  header: { ...props.config.header, variant: 'hero' },
}))
</script>

<template>
  <ClassicSingleColumn
    :resume="props.resume"
    :config="config"
    :page="props.page"
    :default-theme="props.defaultTheme"
    @update:page="emit('update:page', $event)"
    @pages-change="(count: number, overflow: boolean) => emit('pages-change', count, overflow)"
  />
</template>
