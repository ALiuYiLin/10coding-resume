<script setup lang="ts">
import { computed } from 'vue'

import { Button, EmptyState, Field, Input } from '@10coding-resume/components'

import { useEntryEditor } from '../../../../composables/useEntryEditor'
import { useResumeStore } from '../../../../stores'

import EntryActions from '../fields/EntryActions.vue'
import EntrySwitcher from '../fields/EntrySwitcher.vue'
import MarkdownEditor from '../fields/MarkdownEditor.vue'

const store = useResumeStore()
const items = computed(() => store.resume.projects)
const options = computed(() =>
  items.value.map((item, index) => ({ key: `${index}-${item.name}`, label: item.name })),
)

const { index, current, add, remove, move, moveTo } = useEntryEditor(
  items,
  () => ({
    name: '新项目',
    role: '核心开发',
    year: String(new Date().getFullYear()),
    description: '',
  }),
  '删除这个项目？',
)

const currentIssues = computed(() =>
  store.issues.filter((issue) => issue.blockKey === 'projects' && issue.itemIndex === index.value),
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
      add-label="新增项目"
      @add="add"
      @move="moveTo"
    />

    <template v-if="current">
      <Field label="项目名称" for="project-name" :error="errorFor('name')">
        <Input id="project-name" v-model="current.name" />
      </Field>
      <Field label="角色" for="project-role">
        <Input id="project-role" v-model="current.role" />
      </Field>
      <Field label="年份" for="project-year">
        <Input id="project-year" v-model="current.year" />
      </Field>
      <MarkdownEditor
        id="project-desc"
        label="项目描述"
        v-model="current.description"
        :error="errorFor('description')"
      />

      <EntryActions
        remove-label="删除这个项目"
        @up="move(-1)"
        @down="move(1)"
        @remove="remove"
      />
    </template>

    <EmptyState v-else title="还没有项目">
      <Button size="sm" @click="add">添加一条项目</Button>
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
