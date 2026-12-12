<script setup lang="ts">
import type { TemplateConfig } from '@10coding-resume/template'

import ClassicSingleShell from './shell.vue'

const config: TemplateConfig = {
  theme: 'classic',
  sections: {
    experience: { head: 'brick' },
    projects: { head: 'normal' },
    awards: { head: 'brick' },
  },
}
</script>

<template>
  <ClassicSingleShell :config="config" title="模板 01 · 混合小节头" />
</template>
