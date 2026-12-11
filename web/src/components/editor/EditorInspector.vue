<script setup lang="ts">
import { ChevronDown, ChevronUp, Plus, Trash2 } from '@lucide/vue'
import { Field, Input, Textarea } from '@10coding-resume/components'

import type { ExperienceItem } from '@/data/mock'

import EditorSuggestions from './EditorSuggestions.vue'

const props = defineProps<{
  experience: ExperienceItem
  others: ExperienceItem[]
}>()

const emit = defineEmits<{
  'apply-suggestion': [text: string]
}>()

const suggestion =
  '主导增长中台架构升级，活动页搭建耗时由 3 天降至 4 小时，覆盖 120+ 营销页。'
</script>

<template>
  <aside class="right-panel">
    <div class="panel-head">
      <div>
        <h3>工作经历</h3>
        <span class="mono">第 1 条 / 共 3 条</span>
      </div>
      <div class="panel-actions">
        <button type="button" class="icon-btn" aria-label="上移">
          <ChevronUp :size="13" />
        </button>
        <button type="button" class="icon-btn" aria-label="下移">
          <ChevronDown :size="13" />
        </button>
        <button type="button" class="icon-btn" aria-label="删除">
          <Trash2 :size="13" />
        </button>
      </div>
    </div>

    <Field label="公司" for="exp-company">
      <Input id="exp-company" v-model="props.experience.company" />
    </Field>

    <Field label="职位" for="exp-role">
      <Input id="exp-role" v-model="props.experience.role" />
    </Field>

    <div class="date-row">
      <Field label="开始时间" for="exp-start">
        <Input id="exp-start" v-model="props.experience.start" />
      </Field>
      <Field label="结束时间" for="exp-end">
        <Input id="exp-end" v-model="props.experience.end" />
      </Field>
    </div>

    <Field label="工作描述 · 支持 Markdown" for="exp-desc">
      <Textarea id="exp-desc" v-model="props.experience.description" />
    </Field>

    <EditorSuggestions :suggestion="suggestion" @apply="emit('apply-suggestion', $event)" />

    <section class="other-entries">
      <div class="row-between other-head">
        <span class="mono">同区块其他条目</span>
        <span class="mono">{{ props.others.length }}</span>
      </div>
      <button v-for="item in props.others" :key="item.id" type="button" class="other-row">
        <div>
          <strong>{{ item.company }}</strong>
          <span>{{ item.role }}</span>
        </div>
        <span class="mono">{{ item.period }}</span>
      </button>
      <button type="button" class="add-entry">
        <Plus :size="12" />
        添加一条工作经历
      </button>
    </section>

    <div class="sidebar-spacer" />

    <footer class="right-foot">
      <button type="button" class="delete-btn">
        <Trash2 :size="13" />
        删除这条经历
      </button>
      <span class="mono">⌘S 已保存</span>
    </footer>
  </aside>
</template>

<style scoped>
.right-panel {
  display: flex;
  width: 340px;
  flex: none;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  padding: 16px;
  border-left: 1px solid var(--color-line);
  background: var(--color-panel);
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.panel-head h3 {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
}

.panel-head .mono {
  font-size: 8.5px;
}

.panel-actions {
  display: flex;
  gap: 2px;
}

.date-row {
  display: flex;
  gap: 8px;
}

.date-row > * {
  flex: 1;
}

.other-entries {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.other-head {
  padding-bottom: 6px;
}

.other-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 9px;
  border: 0;
  border-radius: 7px;
  background: var(--color-panel-soft);
  text-align: left;
  cursor: pointer;
}

.other-row div {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.other-row strong {
  font-size: 11px;
  font-weight: 600;
}

.other-row span {
  color: var(--color-ink-3);
  font-size: 9.5px;
}

.other-row .mono {
  font-size: 8.5px;
}

.add-entry {
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: center;
  padding: 8px 9px;
  border: 1px solid var(--color-line);
  border-radius: 7px;
  background: transparent;
  color: var(--color-ink-3);
  font-size: 10.5px;
  cursor: pointer;
}

.sidebar-spacer {
  flex: 1;
}

.right-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.delete-btn {
  display: flex;
  gap: 5px;
  align-items: center;
  border: 0;
  background: none;
  color: var(--color-danger);
  font-size: 10.5px;
  cursor: pointer;
}

.right-foot .mono {
  font-size: 9px;
}

@media (max-width: 900px) {
  .right-panel {
    display: none;
  }
}
</style>
