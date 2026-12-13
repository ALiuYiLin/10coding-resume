<script setup lang="ts">
import { computed } from 'vue'

import { Button, EmptyState } from '@10coding-resume/components'

import { useEntryEditor } from '../../../../composables/useEntryEditor'
import { useResumeStore } from '../../../../stores'

import EntryActions from '../fields/EntryActions.vue'
import EntrySwitcher from '../fields/EntrySwitcher.vue'
import ExperienceFields from '../fields/ExperienceFields.vue'

const store = useResumeStore()
const items = computed(() => store.resume.experiences)
const options = computed(() =>
  items.value.map((item) => ({ key: item.id, label: item.company })),
)

const { index, current, add, remove, move, moveTo } = useEntryEditor(
  items,
  () => ({
    id: `exp-${Date.now()}`,
    company: '新公司',
    role: '新职位',
    start: '2024-01',
    end: '至今',
    period: '2024.01 — 至今',
    description: '',
  }),
  '删除这条工作经历？',
)
</script>

<template>
  <div class="form">
    <EntrySwitcher
      v-model="index"
      :options="options"
      add-label="新增经历"
      @add="add"
      @move="moveTo"
    />

    <template v-if="current">
      <ExperienceFields :item="current" :index="index" />
      <EntryActions
        remove-label="删除这条经历"
        @up="move(-1)"
        @down="move(1)"
        @remove="remove"
      />
    </template>

    <EmptyState v-else title="还没有工作经历">
      <Button size="sm" @click="add">添加一条工作经历</Button>
    </EmptyState>
  </div>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
