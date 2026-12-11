<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { Button } from '@10coding-resume/components'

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
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label="上一页"
        :disabled="pageIndex === 0"
        @click="emit('prev')"
      >
        <ChevronLeft />
      </Button>
      <span class="mono">第 {{ pageIndex + 1 }} / {{ pageCount }} 页</span>
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label="下一页"
        :disabled="pageIndex >= pageCount - 1"
        @click="emit('next')"
      >
        <ChevronRight />
      </Button>
    </div>

    <div class="zoom">
      <Button variant="ghost" size="icon-xs" aria-label="缩小" @click="emit('zoomOut')">−</Button>
      <span class="mono">{{ zoom }}%</span>
      <Button variant="ghost" size="icon-xs" aria-label="放大" @click="emit('zoomIn')">＋</Button>
      <Button variant="link" size="xs" @click="emit('fit')">适合宽度</Button>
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

.page-nav,
.zoom {
  display: flex;
  gap: 4px;
  align-items: center;
}
</style>
