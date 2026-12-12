<script setup lang="ts">
import { HeroLayout } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "classic"
}
</script>

<template>
  <LayoutDemo :component="HeroLayout" :config="config" title="模板 27 · 大图页眉" />
</template>
