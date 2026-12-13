<script setup lang="ts">
import { computed } from 'vue'

import { descriptionLines } from '../../core/sections'
import type { SectionHeadVariant, TemplateProject } from '../../core/types'
import ClassicEntry from './ClassicEntry.vue'
import SectionHead from './SectionHead.vue'

const props = withDefaults(
  defineProps<{
    projects: TemplateProject[]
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

const visible = computed(() => props.projects.slice(props.start, props.end))
</script>

<template>
  <section class="classic-section classic-section--projects" :data-resume-section="sectionKey">
    <SectionHead
      v-if="showHeading"
      label="项目经历"
      :variant="variant"
      :class-name="className"
      :number="sectionNumber"
      :rule="rule"
    />
    <ClassicEntry
      v-for="item in visible"
      :key="item.name"
      :primary="item.name"
      :secondary="item.role"
      :meta="item.year"
      :lines="descriptionLines(item.description)"
      :compact="compact"
    />
  </section>
</template>

<style scoped>
.classic-section {
  padding-top: var(--classic-section-padding-top, 8px);
}

</style>
