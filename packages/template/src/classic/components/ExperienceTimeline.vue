<script setup lang="ts">
import { computed } from 'vue'

import { descriptionLines } from '../../core/sections'
import type { TemplateExperience } from '../../core/types'

const props = defineProps<{
  experiences: TemplateExperience[]
}>()

const visible = computed(() => props.experiences)
</script>

<template>
  <div class="classic-timeline">
    <article v-for="item in visible" :key="item.id" class="classic-timeline__item">
      <div class="classic-timeline__time">{{ item.period }}</div>
      <div class="classic-timeline__content">
        <div class="classic-timeline__head">
          <strong>{{ item.company }}</strong>
          <span>{{ item.role }}</span>
        </div>
        <p v-for="(line, index) in descriptionLines(item.description)" :key="index" class="classic-timeline__line">
          · {{ line }}
        </p>
      </div>
    </article>
  </div>
</template>

<style scoped>
.classic-timeline {
  --classic-timeline-axis-left: 96px;

  position: relative;
  display: flex;
  flex-direction: column;
}

.classic-timeline::before {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--classic-timeline-axis-left);
  width: 1px;
  background: var(--color-line, #e1e5e5);
  content: '';
}

.classic-timeline__item {
  position: relative;
  display: flex;
  gap: 12px;
  padding-top: 4px;
}

.classic-timeline__item::before {
  position: absolute;
  top: 9px;
  left: calc(var(--classic-timeline-axis-left) - 3px);
  z-index: 1;
  width: 7px;
  height: 7px;
  border: 1px solid var(--color-panel, #fff);
  border-radius: 50%;
  background: var(--classic-accent);
  content: '';
}

.classic-timeline__time {
  width: 84px;
  flex: none;
  padding-right: 10px;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 7.8px;
  line-height: 1.5;
}

.classic-timeline__content {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 2.4px;
  padding-left: 12px;
}

.classic-timeline__head {
  display: flex;
  gap: 6px;
  align-items: baseline;
}

.classic-timeline__head strong {
  color: var(--color-ink);
  font-size: var(--classic-entry-primary-size, 9.6px);
  font-weight: 600;
}

.classic-timeline__head span {
  color: var(--color-ink-2);
  font-size: var(--classic-entry-secondary-size, 8.4px);
}

.classic-timeline__line {
  margin: 0;
  color: var(--color-ink-2, #5c6366);
  font-size: var(--classic-bullet-size, 8.8px);
  line-height: var(--classic-bullet-line-height, 1.7);
}
</style>
