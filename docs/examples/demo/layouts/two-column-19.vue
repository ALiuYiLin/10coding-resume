<script setup lang="ts">
import { ClassicTwoColumn } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "classic",
  "accent": "#1E3A5F"
}
</script>

<template>
  <LayoutDemo :component="ClassicTwoColumn" :config="config" title="模板 19 · 双栏·衬线" />
</template>
