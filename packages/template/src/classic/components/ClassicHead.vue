<script setup lang="ts">
import type { TemplateResume } from '../../core/types'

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

<style scoped>
.classic-head {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.classic-name {
  margin: 0;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: var(--classic-head-name-size, 26px);
  font-weight: 700;
  line-height: 1.1;
}

.classic-root .classic-headline {
  margin: 0;
  color: var(--color-ink-2);
  font-size: var(--classic-head-headline-size, 9.5px);
  letter-spacing: 0.4px;
  line-height: 1.4;
}

.classic-root .classic-contact {
  margin: 0;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: var(--classic-head-contact-size, 7.6px);
  line-height: 1.5;
}

.classic-accent-rule {
  width: 100%;
  height: var(--classic-head-rule-height, 1.6px);
  margin-top: var(--classic-head-rule-margin-top, 5px);
  background: var(--classic-accent);
}

</style>
