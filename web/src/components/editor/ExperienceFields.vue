<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import { Field, Input } from '@10coding-resume/components'

import type { ExperienceItem } from '@/data/mock'
import { useResumeStore } from '@/stores'

import EditorSuggestions from './EditorSuggestions.vue'
import MarkdownEditor from './MarkdownEditor.vue'

const props = defineProps<{
  item: ExperienceItem
  index: number
}>()

const store = useResumeStore()
const previousDescription = ref<string | null>(null)
const applied = ref(false)

const currentIssues = computed(() =>
  store.issues.filter(
    (issue) => issue.blockKey === 'experience' && issue.itemIndex === props.index,
  ),
)

function errorFor(field: string): string | undefined {
  return currentIssues.value.find((issue) => issue.fieldKey === field)?.message
}

function formatPeriod(): void {
  const start = props.item.start.replace(/-/g, '.')
  const end = props.item.end === '至今' ? '至今' : props.item.end.replace(/-/g, '.')
  props.item.period = `${start} — ${end}`
  store.markDirty()
}

function updateDate(): void {
  formatPeriod()
}

function toggleCurrent(): void {
  props.item.end = props.item.end === '至今' ? '2024-12' : '至今'
  formatPeriod()
}

function applySuggestion(text: string): void {
  previousDescription.value = props.item.description
  const rest = props.item.description.split('\n').slice(1).join('\n')
  props.item.description = rest ? `${text}\n${rest}` : text
  applied.value = true
  store.markDirty()
}

function undoSuggestion(): void {
  if (previousDescription.value === null) return
  props.item.description = previousDescription.value
  previousDescription.value = null
  applied.value = false
  store.markDirty()
}

watch(
  () => props.index,
  () => {
    previousDescription.value = null
    applied.value = false
  },
)
</script>

<template>
  <div class="fields">
    <Field label="公司" for="exp-company">
      <Input id="exp-company" v-model="props.item.company" />
      <p v-if="errorFor('company')" class="field-error">{{ errorFor('company') }}</p>
    </Field>

    <Field label="职位" for="exp-role">
      <Input id="exp-role" v-model="props.item.role" />
      <p v-if="errorFor('role')" class="field-error">{{ errorFor('role') }}</p>
    </Field>

    <div class="date-row">
      <Field label="开始时间" for="exp-start">
        <Input
          id="exp-start"
          type="month"
          v-model="props.item.start"
          @update:model-value="updateDate"
        />
        <p v-if="errorFor('start')" class="field-error">{{ errorFor('start') }}</p>
      </Field>
      <Field label="结束时间" for="exp-end">
        <div class="end-row">
          <Input
            v-if="props.item.end !== '至今'"
            id="exp-end"
            type="month"
            v-model="props.item.end"
            @update:model-value="updateDate"
          />
          <span v-else class="end-current">至今</span>
          <button type="button" class="end-toggle" @click="toggleCurrent">
            {{ props.item.end === '至今' ? '填结束' : '至今' }}
          </button>
        </div>
        <p v-if="errorFor('end')" class="field-error">{{ errorFor('end') }}</p>
      </Field>
    </div>

    <MarkdownEditor
      id="exp-desc"
      label="工作描述 · 支持 Markdown"
      v-model="props.item.description"
    />

    <EditorSuggestions
      :description="props.item.description"
      :role="props.item.role"
      :company="props.item.company"
      @apply="applySuggestion"
    />

    <div v-if="applied" class="applied-note">
      <span>已应用 AI 改写</span>
      <button type="button" @click="undoSuggestion">撤销</button>
    </div>
  </div>
</template>

<style scoped>
.fields {
  display: flex;
  flex-direction: column;
  gap: 12px;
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
</style>
