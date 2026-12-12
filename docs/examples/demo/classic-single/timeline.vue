<script setup lang="ts">
import type { TemplateConfig } from '@10coding-resume/template'

import ClassicSingleShell from './shell.vue'

const config: TemplateConfig = {
  theme: 'classic',
  header: { variant: 'left' },
  sections: {
    experience: { presentation: 'timeline', head: 'number' },
    projects: { head: 'number' },
    education: { head: 'number' },
    skills: { head: 'number' },
    languages: { head: 'number' },
    awards: { head: 'number' },
  },
}
</script>

<template>
  <ClassicSingleShell :config="config" title="模板 01 · 时间轴工作经历" />
</template>
