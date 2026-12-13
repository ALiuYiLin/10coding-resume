<script setup lang="ts">
import { computed } from 'vue'

import { useResumeStore } from '../../../stores'

const store = useResumeStore()

const pages = computed(() =>
  Array.from({ length: store.pageCount }, (_, index) => ({
    index,
    label: `第 ${index + 1} 页`,
    note: index === 0 ? '主简历' : '附加经历',
  })),
)
</script>

<template>
  <div class="page-block">
    <div class="page-list-head">
      <strong>页面</strong>
      <span class="mono">{{ store.pageCount }} 页</span>
    </div>
    <div class="page-list">
      <button
        v-for="pageItem in pages"
        :key="pageItem.index"
        type="button"
        class="page-row"
        :class="{ 'page-row--active': store.pageIndex === pageItem.index }"
        @click="store.setPageIndex(pageItem.index)"
      >
        <span>{{ pageItem.label }}</span>
        <span>{{ pageItem.note }}</span>
      </button>
    </div>
    <p class="panel-hint">点击区块可在右侧编辑</p>
  </div>
</template>

<style scoped>
.page-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.page-list-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.page-list-head strong {
  font-size: var(--text-lg);
  font-weight: 600;
}

.page-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.page-row {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 6px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--color-ink-2);
  font-size: var(--text-sm);
  text-align: left;
  cursor: pointer;
}

.page-row:hover,
.page-row--active {
  background: var(--color-panel-soft);
}

.page-row span:last-child {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
}

.panel-hint {
  margin: 0;
  color: var(--color-ink-3);
  font-size: var(--text-2xs);
}
</style>
