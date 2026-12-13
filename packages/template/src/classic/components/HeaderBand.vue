<script setup lang="ts">
import type { TemplateResume } from '../../core/types'

defineProps<{
  resume: TemplateResume
}>()
</script>

<template>
  <header class="classic-band" data-resume-part="header">
    <h1 class="classic-band__name">{{ resume.name }}</h1>
    <p class="classic-band__headline">{{ resume.headline }}</p>
    <p class="classic-band__contact">{{ resume.contact }}</p>
  </header>
</template>

<style scoped>
.classic-band {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 26px 44px 22px;
  background: var(--classic-accent);
}

.classic-band__name {
  margin: 0;
  color: #fff;
  font-family: var(--font-display);
  font-size: 25px;
  font-weight: 700;
  line-height: 1.1;
}

.classic-band__headline {
  margin: 0;
  color: #ffffffcc;
  font-size: 9.5px;
  letter-spacing: 0.4px;
}

.classic-band__contact {
  margin: 0;
  color: #ffffff99;
  font-family: var(--font-mono);
  font-size: 7.6px;
  line-height: 1.5;
}
</style>
