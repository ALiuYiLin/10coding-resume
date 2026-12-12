<script setup lang="ts">
import { ClassicSingleColumn } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "classic",
  "tokens": {
    "sectionPaddingTop": "14px"
  }
}
</script>

<template>
  <LayoutDemo :component="ClassicSingleColumn" :config="config" title="模板 05 · 单栏留白" />
</template>
