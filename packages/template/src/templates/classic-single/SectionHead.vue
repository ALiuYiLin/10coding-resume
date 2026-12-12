<script setup lang="ts">
import type { SectionHeadVariant } from '../../types'

withDefaults(
  defineProps<{
    label: string
    variant?: SectionHeadVariant
    className?: string
  }>(),
  { variant: 'normal', className: '' },
)
</script>

<template>
  <div
    class="classic-section-head"
    :class="[`classic-section-head--${variant}`, className]"
  >
    <span class="classic-section-title">{{ label }}</span>
    <span class="classic-section-rule" />
  </div>
</template>
