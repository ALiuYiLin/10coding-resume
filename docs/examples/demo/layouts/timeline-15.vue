<script setup lang="ts">
import { ClassicSingleColumn } from '@10coding-resume/template'
import type { TemplateConfig } from '@10coding-resume/template'

import LayoutDemo from './shell.vue'

const config: TemplateConfig = {
  "theme": "classic",
  "sections": {
    "experience": {
      "presentation": "timeline",
      "head": "number"
    },
    "projects": {
      "head": "number"
    },
    "education": {
      "head": "number"
    },
    "skills": {
      "head": "number"
    },
    "languages": {
      "head": "number"
    },
    "awards": {
      "head": "number"
    }
  }
}
</script>

<template>
  <LayoutDemo :component="ClassicSingleColumn" :config="config" title="模板 15 · 时间轴·绿" />
</template>
