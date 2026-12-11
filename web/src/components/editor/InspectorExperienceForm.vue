<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import { ChevronDown, ChevronUp, Plus, Trash2 } from '@lucide/vue'
import { Field, Input } from '@10coding-resume/components'

import { useDragSort } from '@/composables/useDragSort'
import { useResumeStore } from '@/stores'

import EditorSuggestions from './EditorSuggestions.vue'
import MarkdownEditor from './MarkdownEditor.vue'

const store = useResumeStore()
const items = computed(() => store.resume.experiences)
const index = ref(0)
const current = computed(() => items.value[index.value])

function moveTo(from: number, to: number): void {
  store.moveEntry('experiences', from, to)
  index.value = to
}

const { dragIndex, overIndex, onDragStart, onDragOver, onDrop, onDragEnd } = useDragSort(moveTo)

const currentIssues = computed(() =>
  store.issues.filter(
    (issue) => issue.blockKey === 'experience' && issue.itemIndex === index.value,
  ),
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

const previousDescription = ref<string | null>(null)
const applied = ref(false)

watch(index, () => {
  previousDescription.value = null
  applied.value = false
})

function formatPeriod(): void {
  const item = current.value
  if (!item) return
  const start = item.start.replace(/-/g, '.')
  const end = item.end === '至今' ? '至今' : item.end.replace(/-/g, '.')
  item.period = `${start} — ${end}`
  store.markDirty()
}

function add(): void {
  items.value.push({
    id: `exp-${Date.now()}`,
    company: '新公司',
    role: '新职位',
    start: '2024-01',
    end: '至今',
    period: '2024.01 — 至今',
    description: '',
  })
  index.value = items.value.length - 1
  store.markDirty()
}

function remove(): void {
  if (!current.value) return
  if (!window.confirm('删除这条工作经历？')) return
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

function toggleCurrent(): void {
  const item = current.value
  if (!item) return
  item.end = item.end === '至今' ? '2024-12' : '至今'
  formatPeriod()
}

function applySuggestion(text: string): void {
  const item = current.value
  if (!item) return
  previousDescription.value = item.description
  const rest = item.description.split('\n').slice(1).join('\n')
  item.description = rest ? `${text}\n${rest}` : text
  applied.value = true
  store.markDirty()
}

function undoSuggestion(): void {
  const item = current.value
  if (!item || previousDescription.value === null) return
  item.description = previousDescription.value
  previousDescription.value = null
  applied.value = false
  store.markDirty()
}

function updateDate(): void {
  formatPeriod()
}
</script>

<template>
  <div class="form">
    <div class="switcher">
      <button
        v-for="(item, itemIndex) in items"
        :key="item.id"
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
        {{ item.company }}
      </button>
      <button type="button" class="switch-add" aria-label="新增经历" @click="add">
        <Plus :size="12" />
      </button>
    </div>

    <template v-if="current">
      <Field label="公司" for="exp-company">
        <Input id="exp-company" v-model="current.company" />
        <p v-if="errorFor('company')" class="field-error">{{ errorFor('company') }}</p>
      </Field>

      <Field label="职位" for="exp-role">
        <Input id="exp-role" v-model="current.role" />
        <p v-if="errorFor('role')" class="field-error">{{ errorFor('role') }}</p>
      </Field>

      <div class="date-row">
        <Field label="开始时间" for="exp-start">
          <Input id="exp-start" type="month" v-model="current.start" @update:model-value="updateDate" />
          <p v-if="errorFor('start')" class="field-error">{{ errorFor('start') }}</p>
        </Field>
        <Field label="结束时间" for="exp-end">
          <div class="end-row">
            <Input
              v-if="current.end !== '至今'"
              id="exp-end"
              type="month"
              v-model="current.end"
              @update:model-value="updateDate"
            />
            <span v-else class="end-current">至今</span>
            <button type="button" class="end-toggle" @click="toggleCurrent">
              {{ current.end === '至今' ? '填结束' : '至今' }}
            </button>
          </div>
          <p v-if="errorFor('end')" class="field-error">{{ errorFor('end') }}</p>
        </Field>
      </div>

      <MarkdownEditor id="exp-desc" label="工作描述 · 支持 Markdown" v-model="current.description" />

      <EditorSuggestions
        :description="current.description"
        :role="current.role"
        :company="current.company"
        @apply="applySuggestion"
      />

      <div v-if="applied" class="applied-note">
        <span>已应用 AI 改写</span>
        <button type="button" @click="undoSuggestion">撤销</button>
      </div>

      <div class="entry-actions">
        <button type="button" class="icon-btn" aria-label="上移" @click="move(-1)">
          <ChevronUp :size="13" />
        </button>
        <button type="button" class="icon-btn" aria-label="下移" @click="move(1)">
          <ChevronDown :size="13" />
        </button>
        <button type="button" class="delete-btn" @click="remove">
          <Trash2 :size="13" />
          删除这条经历
        </button>
      </div>
    </template>

    <div v-else class="empty-state">
      <p>还没有工作经历</p>
      <button type="button" class="empty-add" @click="add">添加一条工作经历</button>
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

.applied-note {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 9px;
  border-radius: 6px;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  font-size: 10px;
}

.applied-note button {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-accent);
  font-size: 10px;
  text-decoration: underline;
  cursor: pointer;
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

.date-row {
  display: flex;
  gap: 8px;
}

.date-row > * {
  flex: 1;
}

.end-row {
  display: flex;
  gap: 4px;
  align-items: center;
}

.end-current {
  flex: 1;
  padding: 9px 11px;
  border: 1px solid var(--color-line);
  border-radius: 8px;
  color: var(--color-ink-2);
  font-size: 12.5px;
}

.end-toggle {
  flex: none;
  padding: 0 4px;
  border: 0;
  background: transparent;
  color: var(--color-accent);
  font-size: 10px;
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
