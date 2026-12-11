<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import { ChevronDown, ChevronUp, Plus, Trash2 } from '@lucide/vue'
import { Field, Input } from '@10coding-resume/components'

import { useDragSort } from '@/composables/useDragSort'
import { useResumeStore } from '@/stores'

import MarkdownEditor from './MarkdownEditor.vue'

const store = useResumeStore()
const items = computed(() => store.resume.projects)
const index = ref(0)
const current = computed(() => items.value[index.value])

function moveTo(from: number, to: number): void {
  store.moveEntry('projects', from, to)
  index.value = to
}

const { dragIndex, overIndex, onDragStart, onDragOver, onDrop, onDragEnd } = useDragSort(moveTo)

const currentIssues = computed(() =>
  store.issues.filter((issue) => issue.blockKey === 'projects' && issue.itemIndex === index.value),
)

function errorFor(field: string): string | undefined {
  return currentIssues.value.find((issue) => issue.fieldKey === field)?.message
}

watch(
  () => items.value.length,
  (length) => {
    if (index.value > length - 1) index.value = Math.max(0, length - 1)
  },
)

function add(): void {
  items.value.push({
    name: '新项目',
    role: '核心开发',
    year: String(new Date().getFullYear()),
    description: '',
  })
  index.value = items.value.length - 1
  store.markDirty()
}

function remove(): void {
  if (!window.confirm('删除这个项目？')) return
  items.value.splice(index.value, 1)
  index.value = Math.max(0, index.value - 1)
  store.markDirty()
}

function move(direction: -1 | 1): void {
  const target = index.value + direction
  if (target < 0 || target >= items.value.length) return
  const [item] = items.value.splice(index.value, 1)
  if (!item) return
  items.value.splice(target, 0, item)
  index.value = target
  store.markDirty()
}
</script>

<template>
  <div class="form">
    <div class="switcher">
      <button
        v-for="(item, itemIndex) in items"
        :key="item.name"
        type="button"
        class="switch-chip"
        draggable="true"
        :class="{
          'switch-chip--active': itemIndex === index,
          'switch-chip--drag': dragIndex === itemIndex,
          'switch-chip--over': overIndex === itemIndex,
        }"
        @click="index = itemIndex"
        @dragstart="onDragStart(itemIndex, $event)"
        @dragover="onDragOver(itemIndex, $event)"
        @drop="onDrop(itemIndex, $event)"
        @dragend="onDragEnd"
      >
        {{ item.name }}
      </button>
      <button type="button" class="switch-add" aria-label="新增项目" @click="add">
        <Plus :size="12" />
      </button>
    </div>

    <template v-if="current">
      <Field label="项目名称" for="project-name">
        <Input id="project-name" v-model="current.name" />
        <p v-if="errorFor('name')" class="field-error">{{ errorFor('name') }}</p>
      </Field>
      <Field label="角色" for="project-role">
        <Input id="project-role" v-model="current.role" />
      </Field>
      <Field label="年份" for="project-year">
        <Input id="project-year" v-model="current.year" />
      </Field>
      <MarkdownEditor id="project-desc" label="项目描述" v-model="current.description" />
      <p v-if="errorFor('description')" class="field-error">{{ errorFor('description') }}</p>

      <div class="entry-actions">
        <button type="button" class="icon-btn" aria-label="上移" @click="move(-1)">
          <ChevronUp :size="13" />
        </button>
        <button type="button" class="icon-btn" aria-label="下移" @click="move(1)">
          <ChevronDown :size="13" />
        </button>
        <button type="button" class="delete-btn" @click="remove">
          <Trash2 :size="13" />
          删除这个项目
        </button>
      </div>
    </template>

    <div v-else class="empty-state">
      <p>还没有内容</p>
      <button type="button" class="empty-add" @click="add">添加一条</button>
    </div>
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border: 1px dashed var(--color-line);
  border-radius: 8px;
  color: var(--color-ink-3);
  font-size: 11.5px;
}

.empty-state p {
  margin: 0;
}

.empty-add {
  align-self: flex-start;
  padding: 4px 10px;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: var(--color-panel);
  color: var(--color-accent);
  font-size: 10.5px;
  cursor: pointer;
}

.field-error {
  margin: 4px 0 0;
  color: var(--color-danger);
  font-size: 10px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.switcher {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
}

.switch-chip {
  padding: 3px 8px;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: var(--color-panel);
  color: var(--color-ink-3);
  font-size: 9.5px;
  cursor: pointer;
}

.switch-chip--drag {
  opacity: 0.4;
}

.switch-chip--over {
  box-shadow: inset 0 0 0 1px var(--color-accent);
}

.switch-chip--active {
  border-color: var(--color-accent);
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.switch-add {
  display: grid;
  width: 20px;
  height: 20px;
  place-items: center;
  border: 1px dashed var(--color-line);
  border-radius: 6px;
  background: transparent;
  color: var(--color-ink-3);
  cursor: pointer;
}

.entry-actions {
  display: flex;
  gap: 4px;
  align-items: center;
}

.delete-btn {
  display: flex;
  gap: 5px;
  align-items: center;
  margin-left: auto;
  border: 0;
  background: none;
  color: var(--color-danger);
  font-size: 10.5px;
  cursor: pointer;
}
</style>
