<script setup lang="ts">
import { computed } from 'vue'

import type { SectionHeadVariant } from '../../core/types'

const props = withDefaults(
  defineProps<{
    label: string
    variant?: SectionHeadVariant
    rule?: boolean
    className?: string
    number?: number
  }>(),
  { variant: 'normal', className: '', number: 0 },
)

const showRule = computed(
  () => props.rule ?? (props.variant !== 'plain' && props.variant !== 'centered'),
)
</script>

<template>
  <div
    class="classic-section-head"
    :class="[`classic-section-head--${variant}`, className]"
    data-resume-part="head"
  >
    <span
      v-if="showRule && variant === 'centered'"
      class="classic-section-rule classic-section-rule--before"
      data-resume-part="rule"
    />
    <span v-if="variant === 'number' && number > 0" class="classic-section-number">
      {{ String(number).padStart(2, '0') }}
    </span>
    <span class="classic-section-title" data-resume-part="title">{{ label }}</span>
    <span v-if="showRule" class="classic-section-rule" data-resume-part="rule" />
  </div>
</template>

<style scoped>
.classic-section-head {
  display: flex;
  gap: var(--classic-section-head-gap, 7px);
  align-items: center;
  padding-top: var(--classic-section-head-padding-top, 6px);
}

.classic-section-head--normal .classic-section-title,
.classic-section-head--brick .classic-section-title,
.classic-section-head--number .classic-section-title,
.classic-section-head--plain .classic-section-title,
.classic-section-head--centered .classic-section-title {
  flex: none;
  color: var(--classic-accent);
  font-size: var(--classic-section-title-size, 9.2px);
  font-weight: 700;
  letter-spacing: var(--classic-section-title-letter-spacing, 1.3px);
  line-height: 1.4;
}

.classic-section-head--brick .classic-section-title {
  padding: var(--classic-section-title-padding, 2.8px 7px);
  background: var(--classic-accent);
  color: #fff;
  font-size: var(--classic-section-title-brick-size, 8.6px);
  letter-spacing: var(--classic-section-title-brick-letter-spacing, 1.4px);
}

.classic-section-head--number {
  gap: 7px;
}

.classic-section-number {
  flex: none;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 7.6px;
  line-height: 1.4;
}

.classic-section-head--number .classic-section-title {
  color: var(--color-ink);
  font-size: var(--classic-section-title-size, 8.9px);
  letter-spacing: 0;
}

.classic-section-head--plain {
  padding-top: var(--classic-section-head-padding-top, 6px);
}

.classic-section-head--plain .classic-section-title {
  color: var(--color-ink);
}

.classic-section-head--centered {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  gap: var(--classic-section-head-gap, 7px);
  align-items: center;
}

.classic-section-head--centered .classic-section-title {
  grid-column: 2;
  text-align: center;
}

.classic-section-head--centered .classic-section-rule {
  grid-column: 3;
  width: 100%;
}

.classic-section-head--centered .classic-section-rule--before {
  grid-column: 1;
}

.classic-section-rule {
  width: 100%;
  height: 1px;
  background: var(--color-line, #e1e5e5);
}
</style>
