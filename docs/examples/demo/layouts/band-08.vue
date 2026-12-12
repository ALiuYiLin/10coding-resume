<script setup lang="ts">
import { BandLayout } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "classic",
  "accent": "#2F3437"
}
</script>

<template>
  <LayoutDemo :component="BandLayout" :config="config" title="模板 08 · 深墨页眉" />
</template>
