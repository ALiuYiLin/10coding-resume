<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'

import ClassicSingleColumn from '../classic-single/ClassicSingleColumn.vue'
import type { TemplateResume } from '../types'
import DocumentBlockView from './DocumentBlockView.vue'
import {
  buildDocumentBlocks,
  defaultDocumentSectionOrder,
  paginateDocumentBlocks,
  type DocumentBlock,
} from './blocks'

const PAGE_CONTENT_HEIGHT = 712

const props = withDefaults(
  defineProps<{
    resume: TemplateResume
    layout?: 'single' | 'two-col' | 'compact'
    font?: 'inter' | 'source'
    sectionOrder?: string[]
    hiddenSections?: string[]
    page?: number
    accent?: string
    forceCompact?: boolean
    sectionVariant?: 'line' | 'tag'
  }>(),
  {
    layout: 'single',
    font: 'inter',
    sectionOrder: () => [],
    hiddenSections: () => [],
    page: 0,
    accent: '#14584A',
    forceCompact: false,
    sectionVariant: 'line',
  },
)

const emit = defineEmits<{
  'update:page': [page: number]
  'pages-change': [pages: number, overflow: boolean]
}>()

const isSingle = computed(() => props.layout === 'single')
const blocks = computed(() =>
  buildDocumentBlocks(props.resume, {
    order: props.sectionOrder.length
      ? props.sectionOrder
      : defaultDocumentSectionOrder(props.resume),
    hidden: props.hiddenSections,
    columns: props.layout === 'two-col',
  }),
)
const pages = ref<DocumentBlock[][]>([])
const measureEl = ref<HTMLElement>()

let measureTimer: ReturnType<typeof setTimeout> | undefined
let resizeObserver: ResizeObserver | undefined

const currentPage = computed(() => pages.value[props.page] ?? pages.value[0] ?? [])
const pageStartsWithLine = computed(() => currentPage.value[0]?.kind === 'entry-line')

const paperStyle = computed(() => ({
  '--paper-scale': String(
    props.layout === 'compact' || props.forceCompact ? 0.9 : props.layout === 'two-col' ? 0.95 : 1,
  ),
  '--paper-font':
    props.font === 'source'
      ? '"Noto Sans SC", "Source Han Sans SC", "PingFang SC", sans-serif'
      : 'var(--font-body)',
  '--paper-accent': props.accent,
}))

function measure(): void {
  const container = measureEl.value
  if (!container) return
  const nodes = container.querySelectorAll<HTMLElement>('[data-block]')
  const heights = blocks.value.map((_, index) => nodes[index]?.offsetHeight ?? 0)
  const result = paginateDocumentBlocks(blocks.value, heights, PAGE_CONTENT_HEIGHT)
  pages.value = result.pages
  emit('pages-change', result.pages.length, result.overflow)
  if (props.page >= result.pages.length) {
    emit('update:page', Math.max(0, result.pages.length - 1))
  }
}

function scheduleMeasure(): void {
  if (measureTimer) clearTimeout(measureTimer)
  measureTimer = setTimeout(() => {
    void nextTick(measure)
  }, 200)
}

function onSinglePages(count: number, isOverflow: boolean): void {
  emit('pages-change', count, isOverflow)
}

watch(blocks, () => {
  if (!isSingle.value) scheduleMeasure()
}, { deep: true })
watch(() => props.resume, () => {
  if (!isSingle.value) scheduleMeasure()
}, { deep: true })
watch(isSingle, (single) => {
  if (!single) scheduleMeasure()
})

onMounted(() => {
  if (isSingle.value) return
  scheduleMeasure()
  void document.fonts?.ready.then(() => measure())
  if (measureEl.value) {
    resizeObserver = new ResizeObserver(scheduleMeasure)
    resizeObserver.observe(measureEl.value)
  }
})
</script>

<template>
  <ClassicSingleColumn
    v-if="isSingle"
    :resume="props.resume"
    :section-order="props.sectionOrder"
    :hidden-sections="props.hiddenSections"
    :page="props.page"
    :accent="props.accent"
    :section-variant="props.sectionVariant"
    @update:page="emit('update:page', $event)"
    @pages-change="onSinglePages"
  />

  <div v-else class="ct-doc-root" :style="paperStyle">
    <div class="ct-doc-screen">
      <div class="ct-doc-page">
        <DocumentBlockView
          v-for="(block, index) in currentPage"
          :key="block.id"
          :block="block"
          :resume="props.resume"
          :section-variant="props.sectionVariant"
          :continuation="index === 0 && pageStartsWithLine"
        />
      </div>
    </div>

    <div class="ct-doc-print">
      <div v-for="(page, pageIndex) in pages" :key="pageIndex" class="ct-doc-page">
        <DocumentBlockView
          v-for="(block, index) in page"
          :key="block.id"
          :block="block"
          :resume="props.resume"
          :section-variant="props.sectionVariant"
          :continuation="index === 0 && block.kind === 'entry-line'"
        />
      </div>
    </div>

    <div ref="measureEl" class="ct-doc-measure" aria-hidden="true">
      <DocumentBlockView
        v-for="block in blocks"
        :key="`m-${block.id}`"
        :block="block"
        :resume="props.resume"
      />
    </div>
  </div>
</template>
