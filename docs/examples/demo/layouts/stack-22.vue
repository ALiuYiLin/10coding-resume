<script setup lang="ts">
import { ClassicSingleColumn } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "classic",
  "header": {
    "variant": "photo",
    "photo": "circle"
  }
}
</script>

<template>
  <LayoutDemo :component="ClassicSingleColumn" :config="config" title="模板 22 · 圆形头像" />
</template>
