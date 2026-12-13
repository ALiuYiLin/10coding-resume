<script setup lang="ts">
import { computed } from 'vue'

import { Button, EmptyState, Field, Input } from '@10coding-resume/components'

import { useEntryEditor } from '../../../../composables/useEntryEditor'
import { useResumeStore } from '../../../../stores'

import EntryActions from '../fields/EntryActions.vue'
import EntrySwitcher from '../fields/EntrySwitcher.vue'
import MarkdownEditor from '../fields/MarkdownEditor.vue'

const store = useResumeStore()
const items = computed(() => store.resume.awards)
const options = computed(() =>
  items.value.map((item, index) => ({ key: `${index}-${item.title}`, label: item.title })),
)

const { index, current, add, remove, move, moveTo } = useEntryEditor(
  items,
  () => ({
    title: '新奖项',
    source: '颁发机构',
    year: String(new Date().getFullYear()),
    description: '',
  }),
  '删除这个奖项？',
)

const currentIssues = computed(() =>
  store.issues.filter((issue) => issue.blockKey === 'awards' && issue.itemIndex === index.value),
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
      add-label="新增奖项"
      @add="add"
      @move="moveTo"
    />

    <template v-if="current">
      <Field label="奖项名称" for="award-title" :error="errorFor('title')">
        <Input id="award-title" v-model="current.title" />
      </Field>
      <Field label="颁发方" for="award-source">
        <Input id="award-source" v-model="current.source" />
      </Field>
      <Field label="年份" for="award-year">
        <Input id="award-year" v-model="current.year" />
      </Field>
      <MarkdownEditor
        id="award-desc"
        label="说明"
        v-model="current.description"
        :error="errorFor('description')"
      />

      <EntryActions
        remove-label="删除这个奖项"
        @up="move(-1)"
        @down="move(1)"
        @remove="remove"
      />
    </template>

    <EmptyState v-else title="还没有奖项">
      <Button size="sm" @click="add">添加一个奖项</Button>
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
