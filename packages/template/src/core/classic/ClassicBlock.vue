<script setup lang="ts">
import type { TemplateBlock, TemplateResume } from '../../types'

const props = withDefaults(defineProps<{
  block: TemplateBlock
  resume: TemplateResume
  sectionVariant?: 'line' | 'tag'
}>(), { sectionVariant: 'line' })
</script>

<template>
  <div v-if="block.kind === 'header'" class="ct-header">
    <h1 class="ct-name">{{ resume.name }}</h1>
    <p class="ct-headline">{{ resume.headline }}</p>
    <p class="ct-contact">{{ resume.contact }}</p>
    <div class="ct-accent-rule" />
  </div>

  <p v-else-if="block.kind === 'summary'" class="ct-summary">{{ block.text }}</p>

  <div
    v-else-if="block.kind === 'section'"
    class="ct-section-head"
    :class="{ 'ct-section-head--tag': props.sectionVariant === 'tag' }"
  >
    <span class="ct-section-title">{{ block.text }}</span>
    <span class="ct-section-rule" />
  </div>

  <div v-else-if="block.kind === 'entry'" class="ct-entry-head">
    <div class="ct-entry-left">
      <strong class="ct-entry-primary">{{ block.primary }}</strong>
      <span v-if="block.secondary" class="ct-entry-secondary">{{ block.secondary }}</span>
    </div>
    <span v-if="block.meta" class="ct-entry-meta">{{ block.meta }}</span>
  </div>

  <p v-else-if="block.kind === 'line'" class="ct-line">
    <span class="ct-bullet">·</span>
    <span>{{ block.text }}</span>
  </p>

  <p v-else class="ct-plain">{{ block.text }}</p>
</template>
