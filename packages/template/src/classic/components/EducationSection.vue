<script setup lang="ts">
import { computed } from 'vue'

import type { SectionHeadVariant, TemplateEducation } from '../../core/types'
import ClassicEntry from './ClassicEntry.vue'
import SectionHead from './SectionHead.vue'

const props = withDefaults(
  defineProps<{
    education: TemplateEducation[]
    sectionKey?: string
    variant?: SectionHeadVariant
    className?: string
    compact?: boolean
    start?: number
    end?: number
    showHeading?: boolean
    sectionNumber?: number
    rule?: boolean
  }>(),
  {
    variant: 'normal',
    className: '',
    compact: false,
    start: 0,
    end: Number.POSITIVE_INFINITY,
    showHeading: true,
    sectionNumber: 0,
  },
)

const visible = computed(() => props.education.slice(props.start, props.end))
</script>

<template>
  <section class="classic-section classic-section--education" :data-resume-section="sectionKey">
    <SectionHead
      v-if="showHeading"
      label="教育经历"
      :variant="variant"
      :class-name="className"
      :number="sectionNumber"
      :rule="rule"
    />
    <ClassicEntry
      v-for="item in visible"
      :key="item.school"
      :primary="item.school"
      :secondary="item.degree"
      :meta="item.period"
      :compact="compact"
    />
  </section>
</template>

<style scoped>
.classic-section {
  padding-top: var(--classic-section-padding-top, 8px);
}

</style>
