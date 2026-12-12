<script setup lang="ts">
import type { SectionHeadVariant } from '../../types'
import SectionHead from './SectionHead.vue'

withDefaults(
  defineProps<{
    languages: string
    variant?: SectionHeadVariant
    className?: string
  }>(),
  { variant: 'normal', className: '' },
)
</script>

<template>
  <section class="classic-section classic-section--languages">
    <SectionHead label="语言与证书" :variant="variant" :class-name="className" />
    <p class="classic-plain">{{ languages }}</p>
  </section>
</template>

<style scoped>
.classic-section {
  padding-top: 8px;
}

.classic-root .classic-plain {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 9px;
  line-height: 1.74;
}

</style>
