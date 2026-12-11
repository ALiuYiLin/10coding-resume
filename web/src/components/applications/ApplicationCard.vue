<script setup lang="ts">
import { MoreHorizontal } from '@lucide/vue'

import type { ApplicationCard } from '@/data/mock'

const props = defineProps<{
  card: ApplicationCard
}>()
</script>

<template>
  <article class="app-card" :class="{ 'app-card--highlight': props.card.highlight }">
    <div class="app-head">
      <div class="company">
        <span class="initial">{{ props.card.initial }}</span>
        <strong>{{ props.card.company }}</strong>
      </div>
      <MoreHorizontal :size="13" class="more" />
    </div>

    <p class="app-role">{{ props.card.role }}</p>

    <div v-if="props.card.schedule" class="schedule">
      <strong>{{ props.card.schedule.title }}</strong>
      <span>{{ props.card.schedule.subtitle }}</span>
    </div>

    <div v-if="props.card.offer" class="schedule">
      <strong>{{ props.card.offer.salary }}</strong>
      <span>{{ props.card.offer.deadline }}</span>
    </div>

    <div class="app-source">
      <span>{{ props.card.source }}</span>
      <span :class="props.card.highlight ? 'ats ats--on' : 'ats'">{{ props.card.ats }}</span>
    </div>

    <div class="app-foot">
      <span class="mono time">{{ props.card.time }}</span>
      <span v-if="props.card.status" class="status">{{ props.card.status }}</span>
    </div>
  </article>
</template>

<style scoped>
.app-card {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 11px;
  border: 1px solid var(--color-line);
  border-radius: 10px;
  background: var(--color-panel);
}

.app-card--highlight {
  border-color: var(--color-accent);
}

.app-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.company {
  display: flex;
  gap: 6px;
  align-items: center;
}

.initial {
  display: grid;
  width: 18px;
  height: 18px;
  place-items: center;
  border-radius: 50%;
  background: var(--color-panel-soft);
  color: var(--color-ink);
  font-size: 8.5px;
  font-weight: 600;
}

.company strong {
  font-size: 12px;
  font-weight: 600;
}

.more {
  color: var(--color-ink-3);
}

.app-role {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 10.5px;
}

.schedule {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 6px 8px;
  border-radius: 6px;
  background: var(--color-accent-soft);
}

.schedule strong {
  color: var(--color-accent);
  font-size: 10px;
  font-weight: 600;
}

.schedule span {
  color: var(--color-accent);
  font-size: 9px;
}

.app-source {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--color-ink-3);
  font-size: 8.5px;
}

.ats {
  font-family: var(--font-mono);
}

.ats--on {
  color: var(--color-accent);
}

.app-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.app-foot .time {
  font-size: 8.5px;
}

.status {
  color: var(--color-warn);
  font-size: 9px;
  font-weight: 500;
}
</style>
