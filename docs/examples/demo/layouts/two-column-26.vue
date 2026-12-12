<script setup lang="ts">
import { ClassicTwoColumn } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "brick",
  "header": {
    "variant": "photo",
    "photo": "right"
  }
}
</script>

<template>
  <LayoutDemo :component="ClassicTwoColumn" :config="config" title="模板 26 · 右栏肖像" />
</template>
