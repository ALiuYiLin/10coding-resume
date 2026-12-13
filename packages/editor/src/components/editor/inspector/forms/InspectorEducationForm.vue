<script setup lang="ts">
import { computed } from 'vue'

import { Button, EmptyState, Field, Input } from '@10coding-resume/components'

import { useEntryEditor } from '../../../../composables/useEntryEditor'
import { useResumeStore } from '../../../../stores'

import EntryActions from '../fields/EntryActions.vue'
import EntrySwitcher from '../fields/EntrySwitcher.vue'

const store = useResumeStore()
const items = computed(() => store.resume.education)
const options = computed(() =>
  items.value.map((item, index) => ({ key: `${index}-${item.school}`, label: item.school })),
)

const { index, current, add, remove, move, moveTo } = useEntryEditor(
  items,
  () => ({ school: '新学校', degree: '专业 · 学历', period: '2020 — 2024' }),
  '删除这段教育经历？',
)

const currentIssues = computed(() =>
  store.issues.filter(
    (issue) => issue.blockKey === 'education' && issue.itemIndex === index.value,
  ),
)

function errorFor(field: string): string | undefined {
  return currentIssues.value.find((issue) => issue.fieldKey === field)?.message
}
</script>

<template>
  <div class="form">
    <EntrySwitcher
      v-model="index"
      :options="options"
      add-label="新增教育经历"
      @add="add"
      @move="moveTo"
    />

    <template v-if="current">
      <Field label="学校" for="edu-school" :error="errorFor('school')">
        <Input id="edu-school" v-model="current.school" />
      </Field>
      <Field label="专业与学历" for="edu-degree">
        <Input id="edu-degree" v-model="current.degree" />
      </Field>
      <Field label="时间" for="edu-period">
        <Input id="edu-period" v-model="current.period" />
      </Field>

      <EntryActions
        remove-label="删除这段经历"
        @up="move(-1)"
        @down="move(1)"
        @remove="remove"
      />
    </template>

    <EmptyState v-else title="还没有教育经历">
      <Button size="sm" @click="add">添加一段教育</Button>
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
