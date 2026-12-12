<script setup lang="ts">
import { SidebarLayout } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "classic",
  "sidebar": {
    "tone": "dark",
    "width": 186
  }
}
</script>

<template>
  <LayoutDemo :component="SidebarLayout" :config="config" title="模板 13 · 左侧深栏·绿" />
</template>
