<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'

import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { Button } from '@10coding-resume/components'

import ResumeBlockView from '@/components/editor/ResumeBlockView.vue'
import type { EditorResume } from '@/data/mock'
import {
  buildResumeBlocks,
  defaultSectionOrder,
  type ResumeBlock,
  paginateBlocks,
} from '@/lib/resume-pagination'
import { useResumeStore } from '@/stores'

const props = defineProps<{
  resume: EditorResume
  empty?: boolean
}>()

const emit = defineEmits<{
  fill: []
  templates: []
}>()

const store = useResumeStore()
const PAGE_CONTENT_HEIGHT = 712

const canvasEl = ref<HTMLElement>()
const measureEl = ref<HTMLElement>()
const blocks = computed(() =>
  buildResumeBlocks(props.resume, {
    order: store.sectionOrder.length ? store.sectionOrder : defaultSectionOrder(props.resume),
    hidden: store.hiddenSections,
    columns: store.design.layout === 'two-col',
  }),
)
const pages = ref<ResumeBlock[][]>([])

const canvasStyle = computed(() => ({
  '--paper-scale': String(
    store.design.layout === 'compact' || store.forceCompact
      ? 0.9
      : store.design.layout === 'two-col'
        ? 0.95
        : 1,
  ),
  '--paper-font':
    store.design.font === 'source'
      ? '"Noto Sans SC", "Source Han Sans SC", "PingFang SC", sans-serif'
      : 'var(--font-body)',
  '--paper-accent': store.design.accent,
}))
const overflow = ref(false)

let measureTimer: ReturnType<typeof setTimeout> | undefined

const currentPage = computed(() => pages.value[store.pageIndex] ?? [])
const pageStartsWithLine = computed(() => currentPage.value[0]?.kind === 'entry-line')

function measure(): void {
  const container = measureEl.value
  if (!container) return

  const nodes = container.querySelectorAll<HTMLElement>('[data-block]')
  const heights = blocks.value.map((_, index) => nodes[index]?.offsetHeight ?? 0)
  const result = paginateBlocks(blocks.value, heights, PAGE_CONTENT_HEIGHT)

  pages.value = result.pages
  overflow.value = result.overflow
  store.setPagination(result.pages.length, result.overflow)
}

function scheduleMeasure(): void {
  if (measureTimer) clearTimeout(measureTimer)
  measureTimer = setTimeout(() => {
    void nextTick(measure)
  }, 200)
}

function zoomIn(): void {
  store.setZoom(store.zoom + 10)
}

function zoomOut(): void {
  store.setZoom(store.zoom - 10)
}

function fitWidth(): void {
  const width = canvasEl.value?.clientWidth ?? 560
  store.setZoom(Math.floor(((width - 64) / 560) * 100))
}

onMounted(() => {
  void nextTick(measure)
  void document.fonts?.ready.then(() => measure())
})

watch(() => props.resume, scheduleMeasure, { deep: true })
watch(blocks, scheduleMeasure, { deep: true })
</script>

<template>
  <section ref="canvasEl" class="canvas" :style="canvasStyle">
    <div class="canvas-toolbar">
      <span class="mono">A4 · 210 × 297 MM · {{ store.pageCount }} 页</span>

      <div class="page-nav">
        <button
          type="button"
          class="icon-btn"
          aria-label="上一页"
          :disabled="store.pageIndex === 0"
          @click="store.setPageIndex(store.pageIndex - 1)"
        >
          <ChevronLeft :size="13" />
        </button>
        <span class="mono">第 {{ store.pageIndex + 1 }} / {{ store.pageCount }} 页</span>
        <button
          type="button"
          class="icon-btn"
          aria-label="下一页"
          :disabled="store.pageIndex >= store.pageCount - 1"
          @click="store.setPageIndex(store.pageIndex + 1)"
        >
          <ChevronRight :size="13" />
        </button>
      </div>

      <div class="zoom">
        <button type="button" class="icon-btn" aria-label="缩小" @click="zoomOut">−</button>
        <span class="mono">{{ store.zoom }}%</span>
        <button type="button" class="icon-btn" aria-label="放大" @click="zoomIn">＋</button>
        <button type="button" class="zoom-fit" @click="fitWidth">适合宽度</button>
      </div>
    </div>

    <div v-if="props.empty" class="empty-guide">
      <strong>简历还是空的</strong>
      <p>先填写基本信息，或从模板库挑一套版式开始。</p>
      <div class="empty-actions">
        <Button size="sm" @click="emit('fill')">填写基本信息</Button>
        <Button size="sm" variant="secondary" @click="emit('templates')">浏览模板</Button>
      </div>
    </div>

    <p v-if="overflow" class="overflow-banner">
      内容超出单页高度，建议压缩排版或拆分条目。
    </p>

    <div class="paper-stage" :style="{ transform: `scale(${store.zoom / 100})` }">
      <div class="paper screen-page">
        <ResumeBlockView
          v-for="(block, index) in currentPage"
          :key="block.id"
          :block="block"
          :resume="props.resume"
          :continuation="index === 0 && pageStartsWithLine"
        />
      </div>
    </div>

    <div class="print-pages">
      <div v-for="(page, pageIndex) in pages" :key="pageIndex" class="paper">
        <ResumeBlockView
          v-for="(block, index) in page"
          :key="block.id"
          :block="block"
          :resume="props.resume"
          :continuation="index === 0 && block.kind === 'entry-line'"
        />
      </div>
    </div>

    <div ref="measureEl" class="measure" aria-hidden="true">
      <ResumeBlockView
        v-for="block in blocks"
        :key="`m-${block.id}`"
        :block="block"
        :resume="props.resume"
      />
    </div>
  </section>
</template>

<style scoped>
.canvas {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  overflow: auto;
  padding: 16px 24px 32px;
}

.canvas-toolbar {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.canvas-toolbar .mono {
  font-size: 8.5px;
}

.page-nav {
  display: flex;
  gap: 6px;
  align-items: center;
}

.page-nav .mono {
  font-size: 9px;
}

.page-nav .icon-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.zoom {
  display: flex;
  gap: 8px;
  align-items: center;
}

.zoom .mono {
  font-size: 9px;
}

.zoom-fit {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-ink-3);
  font-size: 10px;
  cursor: pointer;
}

.empty-guide {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 6px;
  padding: 14px 16px;
  border: 1px dashed var(--color-line);
  border-radius: 10px;
  background: var(--color-panel);
}

.empty-guide strong {
  font-size: 12.5px;
}

.empty-guide p {
  margin: 0;
  color: var(--color-ink-3);
  font-size: 11px;
}

.empty-actions {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}

.overflow-banner {
  width: 100%;
  margin: 0;
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--color-warn-soft);
  color: var(--color-warn);
  font-size: 11px;
}

.paper-stage {
  flex: none;
  transform-origin: top center;
}

.paper {
  display: flex;
  font-family: var(--paper-font, var(--font-body));
  width: 560px;
  height: 792px;
  flex: none;
  flex-direction: column;
  padding: 40px 42px;
  overflow: hidden;
  background: var(--color-panel);
  box-shadow: var(--shadow-paper);
}

.print-pages {
  display: none;
}

.measure {
  position: absolute;
  top: -10000px;
  left: -10000px;
  width: 476px;
  visibility: hidden;
  pointer-events: none;
}
</style>
