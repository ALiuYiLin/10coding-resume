<script setup lang="ts">
import { computed } from 'vue'

import { descriptionLines } from '../../core/sections'
import type { SectionHeadVariant, TemplateExperience } from '../../core/types'
import ClassicEntry from './ClassicEntry.vue'
import ExperienceTimeline from './ExperienceTimeline.vue'
import SectionHead from './SectionHead.vue'

const props = withDefaults(
  defineProps<{
    experiences: TemplateExperience[]
    sectionKey?: string
    variant?: SectionHeadVariant
    className?: string
    compact?: boolean
    start?: number
    end?: number
    showHeading?: boolean
    sectionNumber?: number
    rule?: boolean
    presentation?: 'standard' | 'timeline' | 'compact'
  }>(),
  {
    variant: 'normal',
    className: '',
    compact: false,
    start: 0,
    end: Number.POSITIVE_INFINITY,
    showHeading: true,
    sectionNumber: 0,
    presentation: 'standard',
  },
)

const visible = computed(() => props.experiences.slice(props.start, props.end))
</script>

<template>
  <section class="classic-section classic-section--experience" :data-resume-section="sectionKey">
    <SectionHead
      v-if="showHeading"
      label="工作经历"
      :variant="variant"
      :class-name="className"
      :number="sectionNumber"
      :rule="rule"
    />
    <ExperienceTimeline v-if="presentation === 'timeline'" :experiences="visible" />
    <template v-else>
      <ClassicEntry
        v-for="item in visible"
        :key="item.id"
        :primary="item.company"
        :secondary="item.role"
        :meta="item.period"
        :lines="descriptionLines(item.description)"
        :compact="compact"
      />
    </template>
  </section>
</template>

<style scoped>
.classic-section {
  padding-top: var(--classic-section-padding-top, 8px);
}

</style>
