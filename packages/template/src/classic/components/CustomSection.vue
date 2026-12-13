<script setup lang="ts">
import { computed } from 'vue'

import { descriptionLines } from '../../core/sections'
import type { SectionHeadVariant } from '../../core/types'
import SectionHead from './SectionHead.vue'

const props = withDefaults(
  defineProps<{
    title: string
    content: string
    sectionKey?: string
    variant?: SectionHeadVariant
    className?: string
    sectionNumber?: number
    rule?: boolean
  }>(),
  { variant: 'normal', className: '', sectionNumber: 0 },
)

const lines = computed(() => descriptionLines(props.content))
</script>

<template>
  <section class="classic-section classic-section--custom" :data-resume-section="sectionKey">
    <SectionHead
      :label="title"
      :variant="variant"
      :class-name="className"
      :number="sectionNumber"
      :rule="rule"
    />
    <p v-for="(line, index) in lines" :key="index" class="classic-plain">
      {{ line }}
    </p>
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

</style>
