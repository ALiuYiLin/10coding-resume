<script setup lang="ts">
import type { TemplateConfig } from '@10coding-resume/template'

import ClassicSingleShell from './shell.vue'

const config: TemplateConfig = {
  theme: 'classic',
  tokens: {
    sectionPaddingTop: '12px',
    entryGap: '4px',
    summaryLineHeight: '1.85',
    headNameSize: '28px',
    sectionTitleSize: '10px',
  },
}
</script>

<template>
  <ClassicSingleShell :config="config" title="模板 01 · 自定义令牌" />
</template>
