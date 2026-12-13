<script setup lang="ts">
import type { TemplateResume } from '../../core/types'

defineProps<{
  resume: TemplateResume
}>()
</script>

<template>
  <header class="classic-hero" data-resume-part="header">
    <img
      v-if="resume.photo"
      class="classic-hero__image"
      :src="resume.photo"
      :alt="resume.photoAlt ?? resume.name"
    />
    <div class="classic-hero__body">
      <h1 class="classic-hero__name">{{ resume.name }}</h1>
      <p class="classic-hero__headline">{{ resume.headline }}</p>
      <p class="classic-hero__contact">{{ resume.contact }}</p>
    </div>
  </header>
</template>

<style scoped>
.classic-hero {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.classic-hero__image {
  width: 100%;
  height: 190px;
  object-fit: cover;
  border-radius: 2px;
}

.classic-hero__body {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.classic-hero__name {
  margin: 0;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 25px;
  font-weight: 700;
  line-height: 1.1;
}

.classic-hero__headline {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 9.5px;
}

.classic-hero__contact {
  margin: 0;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 7.6px;
}
</style>
