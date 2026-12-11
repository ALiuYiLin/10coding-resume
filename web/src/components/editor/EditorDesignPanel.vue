<script setup lang="ts">
import { computed } from 'vue'

import { useResumeStore } from '@/stores'

const store = useResumeStore()

const layouts = [
  { key: 'single', label: '单栏' },
  { key: 'two-col', label: '双栏' },
  { key: 'compact', label: '紧凑' },
] as const

const fonts = [
  { key: 'inter', label: 'Inter' },
  { key: 'source', label: '思源黑体' },
] as const

const accents = [
  { value: '#14584a', label: '品牌绿' },
  { value: '#16191b', label: '墨黑' },
  { value: '#9a6512', label: '暖棕' },
]

const layoutLabel = computed(
  () => layouts.find((item) => item.key === store.design.layout)?.label ?? '单栏',
)
</script>

<template>
  <section class="design">
    <p class="group-label">设计</p>

    <div class="layout-thumbs">
      <button
        v-for="layout in layouts"
        :key="layout.key"
        type="button"
        class="layout-thumb"
        :class="{ 'layout-thumb--active': store.design.layout === layout.key }"
        :aria-label="`版式 ${layout.label}`"
        :aria-pressed="store.design.layout === layout.key"
        @click="store.setDesign({ layout: layout.key })"
      >
        <span v-for="line in 5" :key="line" class="thumb-line" />
      </button>
    </div>

    <div class="setting-row">
      <span>字体</span>
      <div class="segmented">
        <button
          v-for="font in fonts"
          :key="font.key"
          type="button"
          class="seg-btn"
          :class="{ 'seg-btn--active': store.design.font === font.key }"
          @click="store.setDesign({ font: font.key })"
        >
          {{ font.label }}
        </button>
      </div>
    </div>

    <div class="setting-row">
      <span>版式</span>
      <strong>{{ layoutLabel }}</strong>
    </div>

    <div class="setting-row">
      <span>主色</span>
      <span class="swatches">
        <button
          v-for="accent in accents"
          :key="accent.value"
          type="button"
          class="swatch"
          :class="{ 'swatch--active': store.design.accent === accent.value }"
          :style="{ background: accent.value }"
          :aria-label="accent.label"
          :aria-pressed="store.design.accent === accent.value"
          @click="store.setDesign({ accent: accent.value })"
        />
      </span>
    </div>

    <div class="estimate">
      <div class="row-between">
        <span class="estimate-label">页数预估</span>
        <span class="estimate-value">{{ store.pageCount }} 页</span>
      </div>
      <p>
        {{
          store.hasOverflow
            ? '内容超出单页高度，建议压缩排版'
            : `当前第 ${store.pageIndex + 1} / ${store.pageCount} 页`
        }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.design {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.group-label {
  margin: 0;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 9.5px;
}

.layout-thumbs {
  display: flex;
  gap: 8px;
}

.layout-thumb {
  display: flex;
  width: 42px;
  height: 58px;
  flex-direction: column;
  gap: 3px;
  padding: 7px;
  border: 1px solid var(--color-line);
  border-radius: 5px;
  background: var(--color-panel);
  cursor: pointer;
}

.layout-thumb--active {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 1px var(--color-accent) inset;
}

.thumb-line {
  height: 2px;
  border-radius: 1px;
  background: #dfe4e4;
}

.layout-thumb--active .thumb-line:first-child {
  background: var(--color-ink);
}

.setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--color-ink-2);
  font-size: 11.5px;
}

.setting-row strong {
  color: var(--color-ink);
  font-size: 11.5px;
  font-weight: 500;
}

.segmented {
  display: flex;
  gap: 2px;
  padding: 2px;
  border-radius: 6px;
  background: var(--color-panel-soft);
}

.seg-btn {
  padding: 3px 7px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--color-ink-3);
  font-size: 10px;
  cursor: pointer;
}

.seg-btn--active {
  background: var(--color-panel);
  color: var(--color-ink);
  box-shadow: 0 0 0 1px var(--color-line);
}

.swatches {
  display: flex;
  gap: 5px;
}

.swatch {
  width: 12px;
  height: 12px;
  border: 1px solid rgb(20 23 26 / 10%);
  border-radius: 50%;
  cursor: pointer;
}

.swatch--active {
  box-shadow: 0 0 0 2px var(--color-panel), 0 0 0 3px currentColor;
}

.estimate {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px;
  border-radius: 8px;
  background: var(--color-panel-soft);
}

.estimate-label {
  color: var(--color-ink-2);
  font-size: 10.5px;
}

.estimate-value {
  color: var(--color-accent);
  font-size: 10px;
  font-weight: 500;
}

.estimate p {
  margin: 0;
  color: var(--color-ink-3);
  font-size: 9.5px;
}
</style>
