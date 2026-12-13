<script setup lang="ts">
import type { TemplateConfig } from '@10coding-resume/renderer'

import ClassicSingleShell from './shell.vue'

const config: TemplateConfig = {
  theme: 'classic',
}
</script>

<template>
  <ClassicSingleShell :config="config" />
</template>
