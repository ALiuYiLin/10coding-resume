<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import { sectionLabel } from '@10coding-resume/renderer'
import { useEditorUiStore, useResumeStore } from '../../../stores'

import TabAdvanced from './tabs/TabAdvanced.vue'
import TabLayout from './tabs/TabLayout.vue'
import TabSection from './tabs/TabSection.vue'
import TabTemplate from './tabs/TabTemplate.vue'
import TabTheme from './tabs/TabTheme.vue'
import TabTokens from './tabs/TabTokens.vue'
import './tabs/tabs.css'

type InspectorTab = 'template' | 'layout' | 'section' | 'theme' | 'tokens' | 'advanced'

const store = useResumeStore()
const ui = useEditorUiStore()
const tab = ref<InspectorTab>('section')

const tabs: { key: InspectorTab; label: string }[] = [
  { key: 'template', label: 'Template' },
  { key: 'layout', label: 'Layout' },
  { key: 'section', label: 'Section' },
  { key: 'theme', label: 'Theme' },
  { key: 'tokens', label: 'Tokens' },
  { key: 'advanced', label: 'Advanced' },
]

const templateNames: Record<string, string> = {
  single: '单栏经典',
  'two-col': '经典双栏',
  sidebar: '左侧栏',
  band: '页眉带',
  hero: '大图页眉',
  compact: '紧凑单栏',
}

const label = computed(() => sectionLabel(store.resume, ui.activeBlock))
const pageEyebrow = computed(() =>
  tab.value === 'section'
    ? `SECTION · ${ui.activeBlock}`
    : `PAGE · ${templateNames[store.design.layout] ?? '模板'}`,
)
const pageTitle = computed(() => {
  if (tab.value === 'section') return label.value
  if (tab.value === 'template') return '模板'
  if (tab.value === 'layout') return '页面布局'
  if (tab.value === 'theme') return '主题'
  if (tab.value === 'tokens') return '全局令牌'
  return '高级'
})

const saveLabel = computed(() => {
  if (store.saveState === 'saving') return '保存中'
  if (store.saveState === 'dirty') return '未保存'
  if (store.saveState === 'error') return '保存失败'
  return '已保存'
})

function resetOverrides(): void {
  store.setDesign({
    sectionStyles: {},
    sectionRule: undefined,
    tokens: {},
    header: undefined,
    theme: undefined,
  })
}

watch(
  () => ui.activeBlock,
  () => {
    tab.value = 'section'
  },
)
</script>

<template>
  <aside class="right-panel">
    <div class="inspector-tabs" role="tablist" aria-label="检查器">
      <button
        v-for="item in tabs"
        :key="item.key"
        type="button"
        role="tab"
        class="inspector-tab"
        :class="{ 'inspector-tab--active': tab === item.key }"
        :aria-selected="tab === item.key"
        @click="tab = item.key"
      >
        {{ item.label }}
      </button>
    </div>

    <div class="inspector-head">
      <span class="inspector-eyebrow">{{ pageEyebrow }}</span>
      <div class="inspector-title">
        <h3>{{ pageTitle }}</h3>
        <button type="button" class="inspector-reset" @click="resetOverrides">重置覆盖</button>
      </div>
    </div>

    <div class="inspector-scroll">
      <TabSection v-if="tab === 'section'" />
      <TabLayout v-else-if="tab === 'layout'" />
      <TabTheme v-else-if="tab === 'theme'" />
      <TabTokens v-else-if="tab === 'tokens'" />
      <TabTemplate v-else-if="tab === 'template'" />
      <TabAdvanced v-else />
    </div>

    <footer class="right-foot">
      <span class="mono">⌘S · {{ saveLabel }}</span>
    </footer>
  </aside>
</template>

<style scoped>
.right-panel {
  display: flex;
  width: 344px;
  flex: none;
  flex-direction: column;
  overflow: hidden;
  border-left: 1px solid var(--color-line);
  background: var(--color-panel);
}

.inspector-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
  padding: 10px;
  border-bottom: 1px solid var(--color-line);
}

.inspector-tab {
  padding: 4px 7px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  cursor: pointer;
}

.inspector-tab:hover,
.inspector-tab--active {
  background: var(--color-panel-soft);
  color: var(--color-ink);
}

.inspector-head {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 11px 14px;
  border-bottom: 1px solid var(--color-line);
}

.inspector-eyebrow {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: 1px;
}

.inspector-title {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.inspector-title h3 {
  margin: 0;
  font-size: var(--text-lg);
  font-weight: 600;
}

.inspector-reset {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-ink-3);
  font-size: var(--text-2xs);
  cursor: pointer;
}

.inspector-scroll {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 18px;
  overflow-y: auto;
  padding: 16px 14px;
}

.right-foot {
  display: flex;
  justify-content: flex-end;
  padding: 8px 14px;
  border-top: 1px solid var(--color-line);
}

.right-foot .mono {
  font-size: var(--text-2xs);
}
</style>
