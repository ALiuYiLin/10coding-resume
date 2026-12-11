<script setup lang="ts">
import { computed } from 'vue'

import { Button, ColorSwatch, SegmentedControl } from '@10coding-resume/components'

import { useResumeStore } from '@/stores'

const store = useResumeStore()

const layouts = [
  { key: 'single', label: '单栏' },
  { key: 'two-col', label: '双栏' },
  { key: 'compact', label: '紧凑' },
] as const

const fonts = [
  { value: 'inter', label: 'Inter' },
  { value: 'source', label: '思源黑体' },
]

const accents = [
  { value: '#14584a', label: '品牌绿' },
  { value: '#16191b', label: '墨黑' },
  { value: '#9a6512', label: '暖棕' },
]

const layoutLabel = computed(
  () => layouts.find((item) => item.key === store.design.layout)?.label ?? '单栏',
)

function setFont(value: string): void {
  store.setDesign({ font: value as 'inter' | 'source' })
}
</script>

<template>
  <section class="design">
    <p class="mono">设计</p>

    <div class="layout-thumbs">
      <Button
        v-for="layout in layouts"
        :key="layout.key"
        variant="secondary"
        size="icon"
        class="flex-col gap-[3px] p-2"`n        style="width: 42px; height: 58px"
        :class="store.design.layout === layout.key ? 'border-brand ring-1 ring-brand' : ''"
        :aria-label="`版式 ${layout.label}`"
        :aria-pressed="store.design.layout === layout.key"
        @click="store.setDesign({ layout: layout.key })"
      >
        <span
          v-for="line in 5"
          :key="line"
          class="w-full flex-none rounded-[1px] bg-paper-strong"`n          style="height: 2px"
          :class="line === 1 && store.design.layout === layout.key ? 'bg-foreground' : ''"
        />
      </Button>
    </div>

    <div class="setting-row">
      <span>字体</span>
      <SegmentedControl
        :model-value="store.design.font"
        :options="fonts"
        aria-label="字体"
        @update:model-value="setFont"
      />
    </div>

    <div class="setting-row">
      <span>版式</span>
      <strong>{{ layoutLabel }}</strong>
    </div>

    <div class="setting-row">
      <span>主色</span>
      <span class="swatches">
        <ColorSwatch
          v-for="accent in accents"
          :key="accent.value"
          :color="accent.value"
          :label="accent.label"
          :selected="store.design.accent === accent.value"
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

.layout-thumbs {
  display: flex;
  gap: 8px;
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
