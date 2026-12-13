<script setup lang="ts">
import type { SectionHeadVariant } from '../../core/types'
import SectionHead from './SectionHead.vue'

withDefaults(
  defineProps<{
    languages: string
    sectionKey?: string
    variant?: SectionHeadVariant
    className?: string
    sectionNumber?: number
    rule?: boolean
  }>(),
  { variant: 'normal', className: '', sectionNumber: 0 },
)
</script>

<template>
  <section class="classic-section classic-section--languages" :data-resume-section="sectionKey">
    <SectionHead
      label="语言与证书"
      :variant="variant"
      :class-name="className"
      :number="sectionNumber"
      :rule="rule"
    />
    <p class="classic-plain">{{ languages }}</p>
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
