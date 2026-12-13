<script setup lang="ts">
import { computed } from 'vue'

import type { TemplateResume } from '../../core/types'

const props = withDefaults(
  defineProps<{
    resume: TemplateResume
    align?: 'left' | 'center'
    photoPosition?: 'left' | 'right' | 'circle' | 'none'
  }>(),
  {
    align: 'left',
    photoPosition: 'none',
  },
)

const hasPhoto = computed(() => Boolean(props.resume.photo))
</script>

<template>
  <header
    class="classic-head"
    :class="[
      `classic-head--${align}`,
      hasPhoto && photoPosition === 'circle' ? 'classic-head--circle' : '',
      hasPhoto && photoPosition !== 'circle' && photoPosition !== 'none'
        ? 'classic-head--photo'
        : '',
    ]"
    data-resume-part="header"
  >
    <img
      v-if="hasPhoto && photoPosition !== 'none' && (photoPosition === 'left' || photoPosition === 'circle')"
      class="classic-head__photo"
      :src="resume.photo"
      :alt="resume.photoAlt ?? resume.name"
    />
    <div class="classic-head__body">
      <h1 class="classic-name">{{ resume.name }}</h1>
      <p class="classic-headline">{{ resume.headline }}</p>
      <p class="classic-contact">{{ resume.contact }}</p>
      <div class="classic-accent-rule" />
    </div>
    <img
      v-if="hasPhoto && photoPosition === 'right'"
      class="classic-head__photo"
      :src="resume.photo"
      :alt="resume.photoAlt ?? resume.name"
    />
  </header>
</template>

<style scoped>
.classic-head {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.classic-head--center {
  align-items: center;
  text-align: center;
}

.classic-head--photo {
  flex-direction: row;
  gap: 18px;
  align-items: flex-start;
}

.classic-head--photo .classic-head__body {
  min-width: 0;
  flex: 1;
}

.classic-head--circle {
  align-items: center;
  text-align: center;
}

.classic-head__photo {
  width: 84px;
  height: 104px;
  flex: none;
  object-fit: cover;
  border-radius: 2px;
}

.classic-head--circle .classic-head__photo {
  width: 72px;
  height: 72px;
  border-radius: 50%;
}

.classic-head__body {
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

.classic-head .classic-headline {
  margin: 0;
  color: var(--color-ink-2);
  font-size: var(--classic-head-headline-size, 9.5px);
  letter-spacing: 0.4px;
  line-height: 1.4;
}

.classic-head .classic-contact {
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

.classic-head--center .classic-accent-rule,
.classic-head--circle .classic-accent-rule {
  width: 44px;
}
</style>
