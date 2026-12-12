<script setup lang="ts">
import { ClassicSingleColumn } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "classic",
  "accent": "#1E3A5F",
  "header": {
    "variant": "photo",
    "photo": "circle"
  }
}
</script>

<template>
  <LayoutDemo :component="ClassicSingleColumn" :config="config" title="模板 30 · 衬线肖像" />
</template>
