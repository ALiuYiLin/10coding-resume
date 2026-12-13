<script setup lang="ts">
import { computed } from 'vue'

import type { SectionHeadVariant } from '../../core/types'
import SectionHead from './SectionHead.vue'

const props = withDefaults(
  defineProps<{
    skills: string
    sectionKey?: string
    variant?: SectionHeadVariant
    className?: string
    compact?: boolean
    sectionNumber?: number
    rule?: boolean
  }>(),
  { variant: 'normal', className: '', compact: false, sectionNumber: 0 },
)

const items = computed(() =>
  props.skills
    .split('·')
    .map((item) => item.trim())
    .filter(Boolean),
)
</script>

<template>
  <section class="classic-section classic-section--skills" :data-resume-section="sectionKey">
    <SectionHead
      label="技能标签"
      :variant="variant"
      :class-name="className"
      :number="sectionNumber"
      :rule="rule"
    />
    <div v-if="compact" class="classic-skill-list">
      <span v-for="item in items" :key="item">{{ item }}</span>
    </div>
    <p v-else class="classic-plain">{{ skills }}</p>
  </section>
</template>

<style scoped>
.classic-section {
  padding-top: var(--classic-section-padding-top, 8px);
}

.classic-section .classic-plain {
  margin: 0;
  color: var(--color-ink-2);
  font-size: var(--classic-plain-size, 9px);
  line-height: var(--classic-plain-line-height, 1.74);
}

.classic-skill-list {
  display: flex;
  flex-direction: column;
  gap: var(--classic-skill-gap, 1px);
  color: var(--color-ink-2);
  font-size: var(--classic-skill-size, 8.6px);
  line-height: 1.6;
}

</style>
