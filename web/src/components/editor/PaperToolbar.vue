<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'

defineProps<{
  pageIndex: number
  pageCount: number
  zoom: number
}>()

const emit = defineEmits<{
  prev: []
  next: []
  zoomIn: []
  zoomOut: []
  fit: []
}>()
</script>

<template>
  <div class="canvas-toolbar">
    <span class="mono">A4 · 210 × 297 MM · {{ pageCount }} 页</span>

    <div class="page-nav">
      <button
        type="button"
        class="icon-btn"
        aria-label="上一页"
        :disabled="pageIndex === 0"
        @click="emit('prev')"
      >
        <ChevronLeft :size="13" />
      </button>
      <span class="mono">第 {{ pageIndex + 1 }} / {{ pageCount }} 页</span>
      <button
        type="button"
        class="icon-btn"
        aria-label="下一页"
        :disabled="pageIndex >= pageCount - 1"
        @click="emit('next')"
      >
        <ChevronRight :size="13" />
      </button>
    </div>

    <div class="zoom">
      <button type="button" class="icon-btn" aria-label="缩小" @click="emit('zoomOut')">−</button>
      <span class="mono">{{ zoom }}%</span>
      <button type="button" class="icon-btn" aria-label="放大" @click="emit('zoomIn')">＋</button>
      <button type="button" class="zoom-fit" @click="emit('fit')">适合宽度</button>
    </div>
  </div>
</template>

<style scoped>
.canvas-toolbar {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  padding: 0 2px;
}

.canvas-toolbar .mono {
  color: var(--color-ink-3);
  font-size: 8.5px;
}

.page-nav,
.zoom {
  display: flex;
  gap: 4px;
  align-items: center;
}

.page-nav .mono,
.zoom .mono {
  color: var(--color-ink-2);
  font-size: 9px;
}

.page-nav .icon-btn:disabled {
  opacity: 0.4;
  cursor: default;
}

.zoom-fit {
  padding: 3px 6px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--color-ink-3);
  font-size: 9px;
  cursor: pointer;
}
</style>
