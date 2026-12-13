<script setup lang="ts">
import { useResumeStore } from '../../../../stores'

const store = useResumeStore()

const layoutOptions = [
  { value: 'single', label: 'Stack', note: '单栏流式' },
  { value: 'two-col', label: 'TwoColumn', note: '双列主次' },
  { value: 'sidebar', label: 'Sidebar', note: '侧栏 + 正文' },
  { value: 'band', label: 'Band', note: '色带页眉' },
  { value: 'hero', label: 'Hero', note: '大图页眉' },
] as const

const headerOptions = ['left', 'centered', 'photo', 'band', 'hero'] as const

function setLayout(layout: typeof store.design.layout): void {
  store.setLayout(layout)
}

function setHeader(header: (typeof headerOptions)[number]): void {
  store.setDesign({ header })
}
</script>

<template>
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
