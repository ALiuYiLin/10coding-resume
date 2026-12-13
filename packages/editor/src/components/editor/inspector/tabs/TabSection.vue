<script setup lang="ts">
import { computed } from 'vue'

import type { SectionHeadVariant, SectionPresentation } from '@10coding-resume/renderer'
import { useEditorUiStore, useResumeStore } from '../../../../stores'

import InspectorAwardForm from '../forms/InspectorAwardForm.vue'
import InspectorBasicForm from '../forms/InspectorBasicForm.vue'
import InspectorCustomForm from '../forms/InspectorCustomForm.vue'
import InspectorEducationForm from '../forms/InspectorEducationForm.vue'
import InspectorExperienceForm from '../forms/InspectorExperienceForm.vue'
import InspectorProjectForm from '../forms/InspectorProjectForm.vue'

const store = useResumeStore()
const ui = useEditorUiStore()

const headOptions: SectionHeadVariant[] = ['normal', 'brick', 'number', 'plain', 'centered']
const presentationOptions: SectionPresentation[] = ['standard', 'timeline', 'compact']

const sectionStyle = computed(() => store.design.sectionStyles?.[ui.activeBlock] ?? {})
const effectiveTheme = computed(() =>
  store.design.theme ?? (['two-col', 'band'].includes(store.design.layout) ? 'brick' : 'classic'),
)
const resolvedHead = computed<SectionHeadVariant>(() => {
  if (ui.activeBlock === 'basic') return 'plain'
  return sectionStyle.value.head ?? (effectiveTheme.value === 'brick' ? 'brick' : 'normal')
})
const resolvedRule = computed(
  () =>
    sectionStyle.value.rule ??
    (resolvedHead.value !== 'plain' && resolvedHead.value !== 'centered'),
)

const isCustom = computed(() => ui.activeBlock.startsWith('custom:'))
const isBasic = computed(() =>
  ['basic', 'objective', 'skills', 'languages'].includes(ui.activeBlock),
)
const basicMode = computed(() => {
  if (ui.activeBlock === 'objective') return 'objective'
  if (ui.activeBlock === 'skills') return 'skills'
  if (ui.activeBlock === 'languages') return 'languages'
  return 'basic'
})
const blockIssues = computed(() =>
  store.issues.filter((issue) => issue.blockKey === ui.activeBlock),
)

function focusIssue(targetId?: string): void {
  if (!targetId) return
  const element = document.getElementById(targetId)
  if (element instanceof HTMLElement) {
    element.focus()
    element.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }
}

function setHead(head: SectionHeadVariant): void {
  store.setSectionStyle(ui.activeBlock, { head })
}

function setPresentation(presentation: SectionPresentation): void {
  store.setSectionStyle(ui.activeBlock, { presentation })
}

function setRule(value: boolean): void {
  store.setSectionStyle(ui.activeBlock, { rule: value })
}
</script>

<template>
  <template v-if="ui.activeBlock !== 'basic'">
    <section class="inspector-group">
      <div class="group-label">呈现方式 · PRESENTATION</div>
      <div class="option-row">
        <button
          v-for="item in presentationOptions"
          :key="item"
          type="button"
          class="option"
          :class="{ 'option--active': (sectionStyle.presentation ?? 'standard') === item }"
          @click="setPresentation(item)"
        >
          {{ item }}
        </button>
      </div>
    </section>

    <section class="inspector-group">
      <div class="group-label">标题样式 · HEAD</div>
      <div class="option-row">
        <button
          v-for="item in headOptions"
          :key="item"
          type="button"
          class="option"
          :class="{ 'option--active': resolvedHead === item }"
          @click="setHead(item)"
        >
          {{ item }}
        </button>
      </div>
      <label class="switch-row">
        <span>分割线 · RULE</span>
        <input
          type="checkbox"
          :checked="resolvedRule"
          @change="setRule(($event.target as HTMLInputElement).checked)"
        />
      </label>
    </section>
  </template>

  <ul v-if="blockIssues.length" class="issues">
    <li v-for="issue in blockIssues" :key="issue.id">
      <button type="button" @click="focusIssue(issue.targetId)">
        {{ issue.message }}
      </button>
    </li>
  </ul>

  <div class="content-form">
    <InspectorCustomForm
      v-if="isCustom"
      :section-id="ui.activeBlock.slice('custom:'.length)"
    />
    <InspectorBasicForm v-else-if="isBasic" :mode="basicMode" />
    <InspectorExperienceForm v-else-if="ui.activeBlock === 'experience'" />
    <InspectorProjectForm v-else-if="ui.activeBlock === 'projects'" />
    <InspectorEducationForm v-else-if="ui.activeBlock === 'education'" />
    <InspectorAwardForm v-else-if="ui.activeBlock === 'awards'" />
  </div>
</template>

<style scoped>
.inspector-group {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.group-label {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: 0.8px;
}

.option-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.option {
  padding: 4px 7px;
  border: 1px solid var(--color-line);
  border-radius: 5px;
  background: var(--color-panel);
  color: var(--color-ink-2);
  font-size: var(--text-xs);
  cursor: pointer;
}

.option--active {
  border-color: var(--color-accent);
  background: var(--color-accent-soft);
  color: var(--color-ink);
}

.switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: var(--color-ink-2);
  font-size: var(--text-xs);
}

.content-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.issues {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--color-danger-soft);
  list-style: none;
}

.issues button {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-danger);
  font-size: var(--text-sm);
  text-align: left;
  cursor: pointer;
}
</style>
