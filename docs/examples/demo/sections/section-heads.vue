<script setup lang="ts">
import { SectionHead, type SectionHeadVariant } from '@10coding-resume/template'

interface HeadExample {
  label: string
  variant: SectionHeadVariant
  rule?: boolean
}

const examples: HeadExample[] = [
  { label: 'normal', variant: 'normal' },
  { label: 'normal / rule: false', variant: 'normal', rule: false },
  { label: 'brick', variant: 'brick' },
  { label: 'number', variant: 'number' },
  { label: 'plain / rule: true', variant: 'plain', rule: true },
  { label: 'centered / rule: true', variant: 'centered', rule: true },
]
</script>

<template>
  <div class="section-head-demo" :style="{ '--classic-accent': '#14584A' }">
    <div v-for="item in examples" :key="item.label" class="section-head-demo__item">
      <span class="section-head-demo__label">{{ item.label }}</span>
      <SectionHead
        label="工作经历"
        :variant="item.variant"
        :rule="item.rule"
        :number="1"
      />
    </div>
  </div>
</template>

<style scoped>
.section-head-demo {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-alt);
}

.section-head-demo__item {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 14px;
  align-items: start;
}

.section-head-demo__label {
  padding-top: 6px;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
}

@media (max-width: 600px) {
  .section-head-demo__item {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
