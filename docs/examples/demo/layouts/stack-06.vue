<script setup lang="ts">
import { ClassicSingleColumn } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "classic",
  "header": {
    "variant": "centered"
  }
}
</script>

<template>
  <LayoutDemo :component="ClassicSingleColumn" :config="config" title="模板 06 · 居中衬线" />
</template>
