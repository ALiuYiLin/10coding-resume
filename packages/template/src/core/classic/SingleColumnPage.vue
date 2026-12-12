<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import type { TemplateBlock, TemplateResume } from '../../types'
import ClassicBlock from './ClassicBlock.vue'
import { buildTemplateBlocks, defaultSectionOrder } from './build'
import { paginateTemplateBlocks } from './paginate'

const BLOCK_GAP = 8
const PAGE_CONTENT_HEIGHT = 700

const props = withDefaults(
  defineProps<{
    resume: TemplateResume
    sectionOrder?: string[]
    hiddenSections?: string[]
    page?: number
    accent?: string
    sectionVariant?: 'line' | 'tag'
  }>(),
  {
    sectionOrder: () => [],
    hiddenSections: () => [],
    page: 0,
    accent: '#14584A',
    sectionVariant: 'line',
  },
)

const emit = defineEmits<{
  'update:page': [page: number]
  'pages-change': [pages: number, overflow: boolean]
}>()

const blocks = computed(() =>
  buildTemplateBlocks(
    props.resume,
    props.sectionOrder.length ? props.sectionOrder : defaultSectionOrder(props.resume),
    props.hiddenSections,
  ),
)
const pages = ref<TemplateBlock[][]>([])
const overflow = ref(false)
const measureEl = ref<HTMLElement>()

let measureTimer: ReturnType<typeof setTimeout> | undefined
let resizeObserver: ResizeObserver | undefined

const currentPage = computed(() => pages.value[props.page] ?? pages.value[0] ?? [])

function measure(): void {
  const container = measureEl.value
  if (!container) return

  const nodes = container.querySelectorAll<HTMLElement>('[data-ct-block]')
  const heights = blocks.value.map((_, index) => {
    const node = nodes[index]
    return node ? node.offsetHeight + BLOCK_GAP : 0
  })
  const result = paginateTemplateBlocks(blocks.value, heights, PAGE_CONTENT_HEIGHT)
  pages.value = result.pages
  overflow.value = result.overflow
  emit('pages-change', result.pages.length, result.overflow)
  if (props.page >= result.pages.length) {
    emit('update:page', Math.max(0, result.pages.length - 1))
  }
}

function scheduleMeasure(): void {
  if (measureTimer) clearTimeout(measureTimer)
  measureTimer = setTimeout(() => {
    void nextTick(measure)
  }, 180)
}

watch(blocks, scheduleMeasure, { deep: true })
watch(() => props.resume, scheduleMeasure, { deep: true })

onMounted(() => {
  scheduleMeasure()
  void document.fonts?.ready.then(() => measure())
  if (measureEl.value) {
    resizeObserver = new ResizeObserver(scheduleMeasure)
    resizeObserver.observe(measureEl.value)
  }
})

onBeforeUnmount(() => {
  if (measureTimer) clearTimeout(measureTimer)
  resizeObserver?.disconnect()
})
</script>

<template>
  <div class="ct-root" :style="{ '--ct-accent': props.accent }">
    <div class="ct-screen">
      <div class="ct-page">
        <div class="ct-body">
          <ClassicBlock
            v-for="block in currentPage"
            :key="block.id"
            :block="block"
            :resume="props.resume"
            :section-variant="props.sectionVariant"
          />
        </div>
      </div>
    </div>

    <div class="ct-print-pages">
      <div v-for="(page, pageIndex) in pages" :key="pageIndex" class="ct-page">
        <div class="ct-body">
          <ClassicBlock
            v-for="block in page"
            :key="block.id"
            :block="block"
            :resume="props.resume"
            :section-variant="props.sectionVariant"
          />
        </div>
      </div>
    </div>

    <div ref="measureEl" class="ct-measure" aria-hidden="true">
      <div class="ct-body">
        <div v-for="block in blocks" :key="`m-${block.id}`" data-ct-block>
          <ClassicBlock
            :block="block"
            :resume="props.resume"
            :section-variant="props.sectionVariant"
          />
        </div>
      </div>
    </div>
  </div>
</template>
