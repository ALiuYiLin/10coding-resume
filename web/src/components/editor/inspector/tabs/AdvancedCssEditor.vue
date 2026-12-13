<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'

import type { AdvancedCssConfig } from '@10coding-resume/renderer'
import { useResumeStore } from '@/stores'

const props = defineProps<{
  scope: 'section' | 'document'
  sectionKey: string
}>()

const store = useResumeStore()
const textarea = ref<HTMLTextAreaElement>()
const draft = ref('')
const error = ref('')
const applied = ref(false)

let timer: ReturnType<typeof setTimeout> | undefined

const config = computed<AdvancedCssConfig | undefined>(() =>
  props.scope === 'section'
    ? store.design.sectionStyles?.[props.sectionKey]?.advancedCss
    : store.design.advancedCss,
)
const isStylesheet = computed(() => config.value?.mode === 'stylesheet')
const ruleCount = computed(
  () => draft.value.split(';').map((item) => item.trim()).filter(Boolean).length,
)

function sync(): void {
  draft.value = config.value?.css ?? ''
  error.value = ''
  applied.value = Boolean(draft.value.trim())
}

watch(
  () => [props.scope, props.sectionKey],
  () => {
    if (timer) clearTimeout(timer)
    sync()
  },
  { immediate: true },
)

watch(
  () => config.value?.css,
  (css) => {
    if ((css ?? '') !== draft.value) draft.value = css ?? ''
  },
)

function validate(css: string): string | null {
  if (!css.trim()) return null
  if (typeof CSSStyleSheet === 'undefined') return null
  try {
    const sheet = new CSSStyleSheet()
    sheet.replaceSync(`.classic-root { ${css} }`)
    const rule = sheet.cssRules[0] as CSSStyleRule | undefined
    if (!rule?.style || rule.style.length === 0) {
      return '无法识别 CSS 声明'
    }
    return null
  } catch {
    return 'CSS 语法错误'
  }
}

function apply(): void {
  if (isStylesheet.value) return
  const problem = validate(draft.value)
  error.value = problem ?? ''
  if (problem) return

  const value: AdvancedCssConfig = { mode: 'declarations', css: draft.value }
  if (props.scope === 'section') store.setSectionAdvancedCss(props.sectionKey, value)
  else store.setDocumentAdvancedCss(value)
  applied.value = true
}

function schedule(): void {
  error.value = ''
  if (timer) clearTimeout(timer)
  timer = setTimeout(apply, 260)
}

function onInput(): void {
  applied.value = false
  schedule()
}

function insert(snippet: string): void {
  if (isStylesheet.value) return
  const element = textarea.value
  const start = element?.selectionStart ?? draft.value.length
  const end = element?.selectionEnd ?? draft.value.length
  const before = draft.value.slice(0, start)
  const after = draft.value.slice(end)
  const prefix = before && !before.endsWith('\n') ? '\n' : ''
  draft.value = `${before}${prefix}${snippet}${after}`
  applied.value = false
  schedule()
  void nextTick(() => {
    const next = element ?? textarea.value
    next?.focus()
    const cursor = start + prefix.length + snippet.length
    next?.setSelectionRange(cursor, cursor)
  })
}

function clear(): void {
  draft.value = ''
  error.value = ''
  if (timer) clearTimeout(timer)
  apply()
  void nextTick(() => textarea.value?.focus())
}

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})

const quickProps = [
  { label: 'padding', value: 'padding: 0;' },
  { label: 'margin', value: 'margin: 0;' },
  { label: 'border-left', value: 'border-left: 1px solid var(--classic-accent);' },
  { label: 'font-size', value: 'font-size: 9px;' },
  { label: '--entry-gap', value: '--classic-entry-gap: 2.4px;' },
  { label: '--accent', value: '--classic-accent: #14584A;' },
]
</script>

<template>
  <section class="advanced-editor">
    <div class="group-label">样式 · CSS</div>

    <p v-if="isStylesheet" class="advanced-warning">
      当前作用域已有完整样式表，P4 才会提供完整样式表编辑。
    </p>

    <textarea
      ref="textarea"
      v-model="draft"
      class="advanced-code"
      :readonly="isStylesheet"
      spellcheck="false"
      aria-label="自定义 CSS 声明"
      placeholder="padding-bottom: 8px;"
      @input="onInput"
    />

    <div class="advanced-quick">
      <button
        v-for="item in quickProps"
        :key="item.label"
        type="button"
        class="advanced-chip"
        :disabled="isStylesheet"
        @click="insert(item.value)"
      >
        {{ item.label }}
      </button>
    </div>

    <div
      class="advanced-status"
      :class="{
        'advanced-status--error': error,
        'advanced-status--idle': !draft.trim() && !error,
      }"
      role="status"
      aria-live="polite"
    >
      <span class="advanced-status__dot" />
      <span v-if="error">{{ error }} · 已保留上一份有效样式</span>
      <span v-else-if="!draft.trim()">未添加自定义 CSS</span>
      <span v-else-if="applied">已同步到画布 · {{ ruleCount }} 条规则</span>
      <span v-else>等待同步 · {{ ruleCount }} 条规则</span>
    </div>

    <button
      v-if="draft || config?.css"
      type="button"
      class="advanced-clear"
      @click="clear"
    >
      清除当前作用域的 CSS
    </button>
  </section>
</template>

<style scoped>
.advanced-editor {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.advanced-code {
  min-height: 132px;
  padding: 8px;
  resize: vertical;
  border: 1px solid var(--color-line);
  border-radius: 5px;
  background: var(--color-panel-soft);
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.6;
  outline: none;
}

.advanced-code:focus {
  border-color: var(--color-accent);
}

.advanced-code[readonly] {
  opacity: 0.65;
  cursor: not-allowed;
}

.advanced-warning {
  margin: 0;
  color: var(--color-warn);
  font-size: var(--text-2xs);
  line-height: 1.5;
}

.advanced-quick {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
}

.advanced-chip {
  padding: 3px 6px;
  border: 1px solid var(--color-line);
  border-radius: 4px;
  background: var(--color-panel);
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 9px;
  cursor: pointer;
}

.advanced-chip:hover:not(:disabled) {
  border-color: var(--color-accent);
  color: var(--color-ink);
}

.advanced-chip:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}

.advanced-status {
  display: flex;
  gap: 5px;
  align-items: center;
  padding: 4px 0;
  color: var(--color-accent);
  font-size: var(--text-2xs);
}

.advanced-status__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentcolor;
}

.advanced-status--error {
  color: var(--color-danger);
}

.advanced-status--idle {
  color: var(--color-ink-3);
}

.advanced-clear {
  align-self: flex-start;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-ink-3);
  font-size: 10px;
  cursor: pointer;
}

.advanced-clear:hover {
  color: var(--color-danger);
}
</style>
