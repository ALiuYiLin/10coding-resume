<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import { Alert, Button, Field, Input } from '@10coding-resume/components'

import type { ExperienceItem } from '../../../../data/resume'
import { useResumeStore } from '../../../../stores'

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
    <Field label="公司" for="exp-company" :error="errorFor('company')">
      <Input id="exp-company" v-model="props.item.company" />
    </Field>

    <Field label="职位" for="exp-role" :error="errorFor('role')">
      <Input id="exp-role" v-model="props.item.role" />
    </Field>

    <div class="date-row">
      <Field label="开始时间" for="exp-start" :error="errorFor('start')">
        <Input
          id="exp-start"
          type="month"
          v-model="props.item.start"
          @update:model-value="updateDate"
        />
      </Field>
      <Field label="结束时间" for="exp-end" :error="errorFor('end')">
        <div class="end-row">
          <Input
            v-if="props.item.end !== '至今'"
            id="exp-end"
            type="month"
            v-model="props.item.end"
            @update:model-value="updateDate"
          />
          <Input v-else id="exp-end-current" model-value="至今" readonly />
          <Button variant="link" size="xs" class="px-1" @click="toggleCurrent">
            {{ props.item.end === '至今' ? '填结束' : '至今' }}
          </Button>
        </div>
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

    <Alert v-if="applied" tone="accent">
      <span>已应用 AI 改写</span>
      <Button variant="link" size="xs" class="px-0" @click="undoSuggestion">撤销</Button>
    </Alert>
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

</style>
