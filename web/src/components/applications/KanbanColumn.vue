<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { Button } from '@10coding-resume/components'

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
        <span class="mono">{{ props.column.items.length }}</span>
      </div>
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label="添加岗位"
        @click="emit('add', props.column)"
      >
        <Plus />
      </Button>
    </div>

    <ApplicationCard v-for="card in props.column.items" :key="card.id" :card="card" />

    <Button
      variant="secondary"
      size="xs"
      class="w-full justify-start border-dashed"
      @click="emit('add', props.column)"
    >
      <Plus />
      添加岗位
    </Button>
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
</style>
