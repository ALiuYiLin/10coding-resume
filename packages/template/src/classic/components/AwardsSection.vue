<script setup lang="ts">
import { computed } from 'vue'

import { descriptionLines } from '../../core/sections'
import type { SectionHeadVariant, TemplateAward } from '../../core/types'
import ClassicEntry from './ClassicEntry.vue'
import SectionHead from './SectionHead.vue'

const props = withDefaults(
  defineProps<{
    awards: TemplateAward[]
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

const visible = computed(() => props.awards.slice(props.start, props.end))
</script>

<template>
  <section class="classic-section classic-section--awards" :data-resume-section="sectionKey">
    <SectionHead
      v-if="showHeading"
      label="荣誉与奖项"
      :variant="variant"
      :class-name="className"
      :number="sectionNumber"
      :rule="rule"
    />
    <ClassicEntry
      v-for="item in visible"
      :key="item.title"
      :primary="item.title"
      :secondary="item.source"
      :meta="item.year"
      :lines="item.description ? descriptionLines(item.description) : []"
      :compact="compact"
    />
  </section>
</template>

<style scoped>
.classic-section {
  padding-top: var(--classic-section-padding-top, 8px);
}

</style>
