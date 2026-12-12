<script setup lang="ts">
import { ClassicTwoColumn } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "classic",
  "accent": "#2F3437"
}
</script>

<template>
  <LayoutDemo :component="ClassicTwoColumn" :config="config" title="模板 18 · 双栏·墨" />
</template>
