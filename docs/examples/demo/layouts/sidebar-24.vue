<script setup lang="ts">
import { SidebarLayout } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "classic",
  "accent": "#1E3A5F",
  "sidebar": {
    "tone": "light",
    "width": 196
  }
}
</script>

<template>
  <LayoutDemo :component="SidebarLayout" :config="config" title="模板 24 · 浅栏肖像" />
</template>
