<script setup lang="ts">
import type { TemplateConfig } from '@10coding-resume/template'

import ClassicSingleShell from './shell.vue'

const config: TemplateConfig = {
  theme: 'classic',
  sectionOrder: ['basic', 'experience', 'projects', 'education', 'skills'],
  hiddenSections: ['awards', 'languages'],
}
</script>

<template>
  <ClassicSingleShell :config="config" title="模板 01 · 区块顺序与显隐" />
</template>
