<script setup lang="ts">
import { ClassicSingleColumn } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "classic",
  "accent": "#2F3437"
}
</script>

<template>
  <LayoutDemo :component="ClassicSingleColumn" :config="config" title="模板 04 · 单栏等宽" />
</template>
