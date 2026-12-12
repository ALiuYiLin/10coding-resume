<script setup lang="ts">
import type { TemplateConfig } from '@10coding-resume/template'

import ClassicSingleShell from './shell.vue'

const config: TemplateConfig = {
  theme: 'brick',
}
</script>

<template>
  <ClassicSingleShell :config="config" title="模板 01 · 单栏经典 / brick 主题" />
</template>
