<script setup lang="ts">
import { SlidersHorizontal } from '@lucide/vue'
import { Button, Chip } from '@10coding-resume/components'

import { useResumesStore, type ResumeFilterStatus } from '@/stores'

const store = useResumesStore()

const filters: { key: ResumeFilterStatus; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'applied', label: '投递中' },
  { key: 'draft', label: '草稿' },
  { key: 'archived', label: '已归档' },
]
</script>

<template>
  <div class="filters">
    <Chip
      v-for="item in filters"
      :key="item.key"
      type="button"
      :variant="store.status === item.key ? 'selected' : 'default'"
      @click="store.setStatus(item.key)"
    >
      {{ item.label }}
    </Chip>
    <Button
      variant="ghost"
      size="icon-xs"
      aria-label="按 ATS 分数排序"
      :aria-pressed="store.sort === 'score'"
      @click="store.toggleSort()"
    >
      <SlidersHorizontal />
    </Button>
  </div>
</template>

<style scoped>
.filters {
  display: flex;
  gap: 14px;
  align-items: center;
}
</style>
