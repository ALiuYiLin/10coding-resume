<script setup lang="ts">
import type { TemplateResume } from '../../types'

defineProps<{
  resume: TemplateResume
}>()
</script>

<template>
  <header class="classic-head">
    <h1 class="classic-name">{{ resume.name }}</h1>
    <p class="classic-headline">{{ resume.headline }}</p>
    <p class="classic-contact">{{ resume.contact }}</p>
    <div class="classic-accent-rule" />
  </header>
</template>
