<script setup lang="ts">
import { ClassicTwoColumn } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "classic",
  "tokens": {
    "sectionPaddingTop": "6px"
  }
}
</script>

<template>
  <LayoutDemo :component="ClassicTwoColumn" :config="config" title="模板 20 · 双栏·绿窄" />
</template>
