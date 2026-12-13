<script setup lang="ts">
import { computed } from 'vue'

import type { TemplateToken } from '@10coding-resume/template'
import { useResumeStore } from '@/stores'

type PageTab = 'template' | 'layout' | 'theme' | 'tokens' | 'advanced'

const props = defineProps<{
  tab: PageTab
}>()

const store = useResumeStore()

const layoutOptions = [
  { value: 'single', label: 'Stack', note: '单栏流式' },
  { value: 'two-col', label: 'TwoColumn', note: '双列主次' },
  { value: 'sidebar', label: 'Sidebar', note: '侧栏 + 正文' },
  { value: 'band', label: 'Band', note: '色带页眉' },
  { value: 'hero', label: 'Hero', note: '大图页眉' },
] as const

const headerOptions = ['left', 'centered', 'photo', 'band', 'hero'] as const

const templateNames: Record<string, string> = {
  single: '单栏经典',
  'two-col': '经典双栏',
  sidebar: '左侧栏',
  band: '页眉带',
  hero: '大图页眉',
  compact: '紧凑单栏',
}

const effectiveTheme = computed(() =>
  store.design.theme ?? (['two-col', 'band'].includes(store.design.layout) ? 'brick' : 'classic'),
)

function setLayout(layout: typeof store.design.layout): void {
  store.setLayout(layout)
}

function setHeader(header: (typeof headerOptions)[number]): void {
  store.setDesign({ header })
}

function setTheme(theme: 'classic' | 'brick'): void {
  store.setDesign({ theme })
}

function tokenValue(key: TemplateToken): string {
  return store.design.tokens?.[key] ?? ''
}

function setToken(key: TemplateToken, value: string): void {
  store.setTokens({ [key]: value })
}
</script>

<template>
  <template v-if="props.tab === 'layout'">
    <section class="inspector-group">
      <div class="group-label">页面布局 · LAYOUT</div>
      <button
        v-for="item in layoutOptions"
        :key="item.value"
        type="button"
        class="layout-option"
        :class="{ 'layout-option--active': store.design.layout === item.value }"
        @click="setLayout(item.value)"
      >
        <span>{{ item.label }}</span>
        <span>{{ item.note }}</span>
      </button>
    </section>

    <section class="inspector-group">
      <div class="group-label">页头形态 · HEADER</div>
      <div class="option-row">
        <button
          v-for="item in headerOptions"
          :key="item"
          type="button"
          class="option"
          :class="{ 'option--active': store.design.header === item }"
          @click="setHeader(item)"
        >
          {{ item }}
        </button>
      </div>
    </section>

    <section v-if="store.design.layout === 'sidebar'" class="inspector-group">
      <div class="group-label">分栏区块 · SIDEBAR</div>
      <div class="readonly-row"><span>侧栏</span><span>技能 · 语言 · 荣誉</span></div>
      <div class="readonly-row"><span>主栏</span><span>简介 · 经历 · 项目 · 教育</span></div>
    </section>
  </template>

  <template v-else-if="props.tab === 'theme'">
    <section class="inspector-group">
      <div class="group-label">主题 · THEME</div>
      <div class="option-row">
        <button
          type="button"
          class="option"
          :class="{ 'option--active': effectiveTheme === 'classic' }"
          @click="setTheme('classic')"
        >
          classic
        </button>
        <button
          type="button"
          class="option"
          :class="{ 'option--active': effectiveTheme === 'brick' }"
          @click="setTheme('brick')"
        >
          brick
        </button>
      </div>
    </section>

    <section class="inspector-group">
      <label class="field-row">
        <span>accent</span>
        <input
          type="color"
          :value="store.design.accent"
          @input="store.setDesign({ theme: effectiveTheme, accent: ($event.target as HTMLInputElement).value })"
        />
      </label>
      <label class="field-row">
        <span>font</span>
        <select
          :value="store.design.font"
          @change="store.setDesign({ font: ($event.target as HTMLSelectElement).value as 'inter' | 'source' })"
        >
          <option value="inter">Inter</option>
          <option value="source">思源黑体</option>
        </select>
      </label>
    </section>
  </template>

  <template v-else-if="props.tab === 'tokens'">
    <section class="inspector-group">
      <div class="group-label">全局令牌 · TOKENS</div>
      <label class="field-row">
        <span>section 间距</span>
        <input :value="tokenValue('sectionPaddingTop')" placeholder="8px" @input="setToken('sectionPaddingTop', ($event.target as HTMLInputElement).value)" />
      </label>
      <label class="field-row">
        <span>标题字号</span>
        <input :value="tokenValue('sectionTitleSize')" placeholder="9.2px" @input="setToken('sectionTitleSize', ($event.target as HTMLInputElement).value)" />
      </label>
      <label class="field-row">
        <span>条目间距</span>
        <input :value="tokenValue('entryGap')" placeholder="2.4px" @input="setToken('entryGap', ($event.target as HTMLInputElement).value)" />
      </label>
      <label class="field-row">
        <span>要点行高</span>
        <input :value="tokenValue('bulletLineHeight')" placeholder="1.76" @input="setToken('bulletLineHeight', ($event.target as HTMLInputElement).value)" />
      </label>
      <p class="group-hint">按区块的令牌覆盖在 Section 标签中编辑。</p>
    </section>
  </template>

  <template v-else-if="props.tab === 'template'">
    <section class="inspector-group">
      <div class="group-label">当前模板 · PRESET</div>
      <div class="readonly-row"><span>名称</span><strong>{{ templateNames[store.design.layout] ?? '单栏经典' }}</strong></div>
      <div class="readonly-row"><span>layout</span><span>{{ store.design.layout }}</span></div>
      <div class="readonly-row"><span>theme</span><span>{{ effectiveTheme }}</span></div>
      <p class="group-hint">模板是 layout + theme + section 配置的组合。</p>
    </section>
  </template>

  <template v-else>
    <section class="inspector-group">
      <div class="group-label">ADVANCED</div>
      <p class="group-hint">cssVars · classNames 将在后续接入；当前所有覆盖都可以通过重置恢复。</p>
    </section>
  </template>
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

.option,
.layout-option {
  border: 1px solid var(--color-line);
  border-radius: 5px;
  background: var(--color-panel);
  color: var(--color-ink-2);
  font-size: var(--text-xs);
  cursor: pointer;
}

.option {
  padding: 4px 7px;
}

.option--active,
.layout-option--active {
  border-color: var(--color-accent);
  background: var(--color-accent-soft);
  color: var(--color-ink);
}

.layout-option {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 7px 8px;
  text-align: left;
}

.layout-option span:last-child {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
}

.field-row,
.readonly-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: var(--color-ink-2);
  font-size: var(--text-xs);
}

.field-row input:not([type='color']),
.field-row select {
  width: 104px;
  padding: 4px 6px;
  border: 1px solid var(--color-line);
  border-radius: 4px;
  background: var(--color-panel-soft);
  color: var(--color-ink);
  font-size: var(--text-xs);
}

.field-row input[type='color'] {
  width: 32px;
  height: 24px;
  padding: 0;
  border: 1px solid var(--color-line);
  border-radius: 4px;
  background: transparent;
}

.readonly-row span:last-child,
.readonly-row strong {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: 400;
}

.group-hint {
  margin: 2px 0 0;
  color: var(--color-ink-3);
  font-size: var(--text-2xs);
  line-height: 1.6;
}
</style>
