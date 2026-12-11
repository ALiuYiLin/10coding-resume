<script setup lang="ts">
import { useResumeStore } from '@/stores'

const store = useResumeStore()

const layoutThumbs = ['single', 'two-col', 'dense'] as const
</script>

<template>
  <section class="design">
    <p class="group-label">设计</p>
    <div class="layout-thumbs">
      <button
        v-for="thumb in layoutThumbs"
        :key="thumb"
        type="button"
        class="layout-thumb"
        :class="{ 'layout-thumb--active': thumb === 'two-col' }"
        :aria-label="`版式 ${thumb}`"
      >
        <span v-for="line in 5" :key="line" class="thumb-line" />
      </button>
    </div>

    <div class="setting-row">
      <span>字体</span>
      <strong>Inter / 思源黑体</strong>
    </div>
    <div class="setting-row">
      <span>版式</span>
      <strong>双栏 · 紧凑</strong>
    </div>
    <div class="setting-row">
      <span>主色</span>
      <span class="swatches">
        <i class="swatch swatch--ink" />
        <i class="swatch swatch--accent" />
        <i class="swatch swatch--warn" />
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

.swatches {
  display: flex;
  gap: 5px;
}

.swatch {
  width: 12px;
  height: 12px;
  border: 1px solid rgb(20 23 26 / 10%);
  border-radius: 50%;
}

.swatch--ink {
  background: var(--color-ink);
}

.swatch--accent {
  background: var(--color-accent);
}

.swatch--warn {
  background: var(--color-warn);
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
