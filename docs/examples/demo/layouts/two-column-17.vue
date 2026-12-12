<script setup lang="ts">
import { ClassicTwoColumn } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "brick"
}
</script>

<template>
  <LayoutDemo :component="ClassicTwoColumn" :config="config" title="模板 17 · 双栏·砖红" />
</template>
