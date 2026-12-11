<script setup lang="ts">
import { Plus } from '@lucide/vue'

import ApplicationCard from '@/components/applications/ApplicationCard.vue'
import type { ApplicationColumn } from '@/data/mock'

const props = defineProps<{
  column: ApplicationColumn
}>()

const emit = defineEmits<{
  add: [column: ApplicationColumn]
}>()
</script>

<template>
  <div class="column">
    <div class="column-head">
      <div class="column-title">
        <span>{{ props.column.label }}</span>
        <span class="mono">{{ props.column.count }}</span>
      </div>
      <button type="button" class="icon-btn" aria-label="添加岗位" @click="emit('add', props.column)">
        <Plus :size="12" />
      </button>
    </div>

    <ApplicationCard v-for="card in props.column.items" :key="card.id" :card="card" />

    <button type="button" class="add-row" @click="emit('add', props.column)">
      <Plus :size="11" />
      添加岗位
    </button>
  </div>
</template>

<style scoped>
.column {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.column-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--color-line);
}

.column-title {
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 11.5px;
  font-weight: 600;
}

.column-title .mono {
  font-size: 8.5px;
}

.add-row {
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: center;
  padding: 8px 0;
  border: 1px solid var(--color-line);
  border-radius: 8px;
  background: transparent;
  color: var(--color-ink-3);
  font-size: 10px;
  cursor: pointer;
}

.add-row:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}
</style>
