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
