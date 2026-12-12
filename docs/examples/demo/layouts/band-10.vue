<script setup lang="ts">
import { BandLayout } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "classic",
  "accent": "#1E3A5F"
}
</script>

<template>
  <LayoutDemo :component="BandLayout" :config="config" title="模板 10 · 深蓝页眉" />
</template>
