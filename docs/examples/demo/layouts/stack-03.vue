<script setup lang="ts">
import { ClassicSingleColumn } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "brick"
}
</script>

<template>
  <LayoutDemo :component="ClassicSingleColumn" :config="config" title="模板 03 · 单栏色块" />
</template>
