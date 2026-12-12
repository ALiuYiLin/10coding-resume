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

<style scoped>
.classic-section-head {
  display: flex;
  gap: 7px;
  align-items: center;
  padding-top: 6px;
}

.classic-section-head--normal .classic-section-title,
.classic-section-head--brick .classic-section-title {
  flex: none;
  color: var(--classic-accent);
  font-size: 9.2px;
  font-weight: 700;
  letter-spacing: 1.3px;
  line-height: 1.4;
}

.classic-section-head--brick .classic-section-title {
  padding: 2.8px 7px;
  background: var(--classic-accent);
  color: #fff;
  font-size: 8.6px;
  letter-spacing: 1.4px;
}

.classic-section-rule {
  width: 100%;
  height: 1px;
  background: var(--color-line);
}

</style>
