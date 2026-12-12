<script setup lang="ts">
import { SectionHead, type SectionHeadVariant } from '@10coding-resume/template'

const variants: SectionHeadVariant[] = ['normal', 'brick', 'number', 'plain', 'centered']
</script>

<template>
  <div class="section-head-demo" :style="{ '--classic-accent': '#14584A' }">
    <div v-for="variant in variants" :key="variant" class="section-head-demo__item">
      <span class="section-head-demo__label">{{ variant }}</span>
      <SectionHead label="工作经历" :variant="variant" :number="1" />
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
  grid-template-columns: 76px 1fr;
  gap: 14px;
  align-items: start;
}

.section-head-demo__label {
  padding-top: 6px;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
}
</style>
