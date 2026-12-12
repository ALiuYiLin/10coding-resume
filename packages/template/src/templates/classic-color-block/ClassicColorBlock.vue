<script setup lang="ts">
import { computed } from 'vue'

import ClassicSingle from '../classic-single/ClassicSingle.vue'
import type { TemplateConfig, TemplateResume } from '../../types'

const props = withDefaults(
  defineProps<{
    resume: TemplateResume
    config?: TemplateConfig
    page?: number
  }>(),
  {
    config: () => ({}),
    page: 0,
  },
)

const emit = defineEmits<{
  'update:page': [page: number]
  'pages-change': [pages: number, overflow: boolean]
}>()

const config = computed(() => ({
  ...props.config,
  sectionOrder: props.config.sectionOrder?.length
    ? props.config.sectionOrder
    : ['basic', 'experience', 'projects', 'education', 'awards', 'skills', 'languages'],
  accent: props.config.accent ?? '#8A3B2E',
}))
</script>

<template>
  <ClassicSingle
    default-theme="classic-color-block"
    :resume="props.resume"
    :config="config"
    :page="props.page"
    @update:page="emit('update:page', $event)"
    @pages-change="(count, overflow) => emit('pages-change', count, overflow)"
  />
</template>
