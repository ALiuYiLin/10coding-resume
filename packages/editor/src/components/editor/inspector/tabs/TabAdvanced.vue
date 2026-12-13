<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import { ChevronDown, ChevronRight, Copy } from '@lucide/vue'
import { sectionLabel } from '@10coding-resume/renderer'
import { useEditorUiStore, useResumeStore } from '../../../../stores'

import AdvancedCssEditor from './AdvancedCssEditor.vue'

const store = useResumeStore()
const ui = useEditorUiStore()

const expanded = ref(false)
const copied = ref(false)
const scope = ref<'section' | 'document'>('section')

const isBasic = computed(() => ui.activeBlock === 'basic')
const canScopeSection = computed(() => !isBasic.value)
const sectionKey = computed(() => ui.activeBlock)
const sectionName = computed(() => sectionLabel(store.resume, sectionKey.value))
const sectionClass = computed(() =>
  sectionKey.value.startsWith('custom:') ? 'custom' : sectionKey.value,
)

const config = computed(() =>
  scope.value === 'section'
    ? store.design.sectionStyles?.[sectionKey.value]?.advancedCss
    : store.design.advancedCss,
)
const hasCss = computed(() => Boolean(config.value?.css?.trim()))
const ruleCount = computed(
  () => (config.value?.css ?? '').split(';').map((item) => item.trim()).filter(Boolean).length,
)

const selector = computed(() =>
  scope.value === 'section'
    ? `[data-resume-section="${sectionKey.value}"]`
    : '&',
)
const domPath = computed(() =>
  scope.value === 'section'
    ? `.classic-root > .classic-section--${sectionClass.value}`
    : '.classic-root',
)
const domSnippet = computed(() =>
  scope.value === 'section'
    ? `<section class="classic-section classic-section--${sectionClass.value}"\n  data-resume-section="${sectionKey.value}">\n  <div class="classic-section-head" data-resume-part="head">...</div>\n  <article class="classic-entry" data-resume-entry>...</article>\n</section>`
    : `<div class="classic-root" data-resume-root>\n  <header class="classic-head" data-resume-part="header">...</header>\n  <section class="classic-section" data-resume-section="...">...</section>\n</div>`,
)

watch(
  () => ui.activeBlock,
  () => {
    scope.value = canScopeSection.value ? 'section' : 'document'
  },
  { immediate: true },
)

function setScope(next: 'section' | 'document'): void {
  if (next === 'section' && !canScopeSection.value) return
  scope.value = next
}

async function copySelector(): Promise<void> {
  try {
    await navigator.clipboard?.writeText(selector.value)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1400)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <section class="advanced-panel">
    <button
      type="button"
      class="advanced-toggle"
      :aria-expanded="expanded"
      @click="expanded = !expanded"
    >
      <span class="advanced-toggle__copy">
        <strong>高级 CSS</strong>
        <span>
          {{ hasCss ? `${ruleCount} 条规则 · ${scope === 'section' ? sectionName : '整份简历'}` : '需要自定义选择器或打印样式时使用' }}
        </span>
      </span>
      <ChevronDown v-if="expanded" :size="14" />
      <ChevronRight v-else :size="14" />
    </button>

    <p v-if="!expanded" class="advanced-intro">
      默认折叠。高级 CSS 会立即作用于画布，并随模板样式一起输出。
    </p>

    <template v-else>
      <p class="advanced-risk">
        高级 CSS 需要了解选择器。修改前请确认作用域；错误不会覆盖上一份有效样式。
      </p>

      <div class="advanced-scope" role="group" aria-label="高级 CSS 作用域">
        <button
          type="button"
          :class="{ 'advanced-scope__item--active': scope === 'section' }"
          :disabled="!canScopeSection"
          class="advanced-scope__item"
          @click="setScope('section')"
        >
          当前区块
        </button>
        <button
          type="button"
          :class="{ 'advanced-scope__item--active': scope === 'document' }"
          class="advanced-scope__item"
          @click="setScope('document')"
        >
          整份简历
        </button>
      </div>

      <section class="advanced-dom">
        <div class="group-label">元素 · DOM</div>
        <div class="advanced-dom__path">
          <code>{{ domPath }}</code>
          <button type="button" class="advanced-copy" @click="copySelector">
            <Copy :size="12" />
            {{ copied ? '已复制' : '复制选择器' }}
          </button>
        </div>
        <pre class="advanced-dom__code">{{ domSnippet }}</pre>
        <p class="advanced-dom__hint">
          {{ scope === 'section' ? `作用域：${sectionName}（包含跨页片段）` : '完整 CSS 会嵌套在模板实例根节点内；& 指向根节点' }}
        </p>
      </section>

      <AdvancedCssEditor :scope="scope" :section-key="sectionKey" />
    </template>
  </section>
</template>

<style scoped>
.advanced-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.advanced-toggle {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  justify-content: space-between;
  width: 100%;
  padding: 8px 9px;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: var(--color-panel-soft);
  color: var(--color-ink);
  text-align: left;
  cursor: pointer;
}

.advanced-toggle__copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
}

.advanced-toggle__copy strong {
  font-size: var(--text-xs);
  font-weight: 600;
}

.advanced-toggle__copy span {
  color: var(--color-ink-3);
  font-size: var(--text-2xs);
  line-height: 1.45;
}

.advanced-intro,
.advanced-risk,
.advanced-dom__hint {
  margin: 0;
  color: var(--color-ink-3);
  font-size: var(--text-2xs);
  line-height: 1.55;
}

.advanced-risk {
  padding: 7px 8px;
  border-radius: 5px;
  background: var(--color-warn-soft);
  color: var(--color-warn);
}

.advanced-scope {
  display: flex;
  gap: 2px;
  padding: 3px;
  border-radius: 6px;
  background: var(--color-panel-soft);
}

.advanced-scope__item {
  flex: 1;
  padding: 4px 6px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--color-ink-3);
  font-size: var(--text-2xs);
  cursor: pointer;
}

.advanced-scope__item--active {
  background: var(--color-panel);
  color: var(--color-ink);
  box-shadow: 0 1px 3px rgb(20 23 26 / 8%);
}

.advanced-scope__item:disabled {
  cursor: not-allowed;
  opacity: 0.4;
}

.advanced-dom {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.advanced-dom__path {
  display: flex;
  gap: 6px;
  align-items: center;
  justify-content: space-between;
}

.advanced-dom__path code {
  overflow: hidden;
  color: var(--color-ink-2);
  font-family: var(--font-mono);
  font-size: 9px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.advanced-copy {
  display: inline-flex;
  flex: none;
  gap: 3px;
  align-items: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-accent);
  font-size: 9px;
  cursor: pointer;
}

.advanced-dom__code {
  margin: 0;
  padding: 8px;
  overflow: auto;
  border-radius: 5px;
  background: var(--color-ink);
  color: #d7e4df;
  font-family: var(--font-mono);
  font-size: 8px;
  line-height: 1.6;
  white-space: pre;
}
</style>
