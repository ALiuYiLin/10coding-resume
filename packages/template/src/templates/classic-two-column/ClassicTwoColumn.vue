<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'

import DocumentBlockView from '../../core/document/DocumentBlockView.vue'
import {
  buildDocumentBlocks,
  paginateDocumentBlocks,
  type DocumentBlock,
} from '../../core/document/blocks'
import type { TemplateResume } from '../../types'

const PAGE_CONTENT_HEIGHT = 700
const HEADER_GAP = 18

const props = withDefaults(
  defineProps<{
    resume: TemplateResume
    sectionOrder?: string[]
    hiddenSections?: string[]
    page?: number
    accent?: string
    font?: 'inter' | 'source'
  }>(),
  {
    sectionOrder: () => [],
    hiddenSections: () => [],
    page: 0,
    accent: '#8A3B2E',
    font: 'inter',
  },
)

const emit = defineEmits<{
  'update:page': [page: number]
  'pages-change': [pages: number, overflow: boolean]
}>()

const headerEl = ref<HTMLElement>()
const mainMeasureEl = ref<HTMLElement>()
const sideMeasureEl = ref<HTMLElement>()
const pages = ref<{ main: DocumentBlock[]; side: DocumentBlock[] }[]>([])
const pageStartsWithLine = ref(false)

const pageStyle = computed(() => ({
  '--paper-font':
    props.font === 'source'
      ? '"Noto Sans SC", "Source Han Sans SC", "PingFang SC", sans-serif'
      : 'var(--font-body)',
  '--paper-accent': props.accent,
}))

const contactLines = computed(() =>
  props.resume.contact
    .split('·')
    .map((line) => line.trim())
    .filter(Boolean),
)

const mainOrder = computed(() => {
  const allowed = ['basic', 'experience', 'projects']
  return props.sectionOrder.length
    ? props.sectionOrder.filter((key) => allowed.includes(key))
    : allowed
})

const sideOrder = computed(() => {
  const allowed = ['education', 'awards', 'skills', 'languages']
  return props.sectionOrder.length
    ? props.sectionOrder.filter((key) => allowed.includes(key))
    : allowed
})

const mainBlocks = computed(() =>
  buildDocumentBlocks(props.resume, {
    order: mainOrder.value,
    hidden: props.hiddenSections,
  }).filter((block) => block.kind !== 'head'),
)

const sideBlocks = computed(() =>
  buildDocumentBlocks(props.resume, {
    order: sideOrder.value,
    hidden: props.hiddenSections,
  }),
)

const current = computed(() => pages.value[props.page] ?? pages.value[0] ?? { main: [], side: [] })

function measure(): void {
  const headerHeight = headerEl.value?.offsetHeight ?? 0
  const bodyHeight = Math.max(240, PAGE_CONTENT_HEIGHT - headerHeight - HEADER_GAP)
  const mainNodes = mainMeasureEl.value?.querySelectorAll<HTMLElement>('[data-block]') ?? []
  const sideNodes = sideMeasureEl.value?.querySelectorAll<HTMLElement>('[data-block]') ?? []
  const mainHeights = mainBlocks.value.map((_, index) => mainNodes[index]?.offsetHeight ?? 0)
  const sideHeights = sideBlocks.value.map((_, index) => sideNodes[index]?.offsetHeight ?? 0)
  const mainPages = paginateDocumentBlocks(mainBlocks.value, mainHeights, bodyHeight)
  const sidePages = paginateDocumentBlocks(sideBlocks.value, sideHeights, bodyHeight)
  const count = Math.max(mainPages.pages.length, sidePages.pages.length, 1)

  pages.value = Array.from({ length: count }, (_, index) => ({
    main: mainPages.pages[index] ?? [],
    side: sidePages.pages[index] ?? [],
  }))
  pageStartsWithLine.value = current.value.main[0]?.kind === 'entry-line'
  emit('pages-change', count, mainPages.overflow || sidePages.overflow)
  if (props.page >= count) emit('update:page', Math.max(0, count - 1))
}

function scheduleMeasure(): void {
  void nextTick(measure)
}

watch([mainBlocks, sideBlocks], scheduleMeasure, { deep: true })
watch(() => props.resume, scheduleMeasure, { deep: true })

onMounted(scheduleMeasure)
</script>

<template>
  <div class="ct-two-col" :style="pageStyle">
    <div class="ct-two-col__screen">
      <div class="ct-two-col__page">
        <header v-if="props.page === 0" class="ct-two-col__header">
          <div class="ct-two-col__header-left">
            <h1 class="ct-two-col__name">{{ props.resume.name }}</h1>
            <p class="ct-two-col__headline">{{ props.resume.headline }}</p>
          </div>
          <div class="ct-two-col__header-right">
            <span v-for="line in contactLines" :key="line">{{ line }}</span>
          </div>
        </header>
        <div v-if="props.page === 0" class="ct-two-col__rule" />

        <div class="ct-two-col__body">
          <div class="ct-two-col__main">
            <DocumentBlockView
              v-for="(block, index) in current.main"
              :key="block.id"
              :block="block"
              :resume="props.resume"
              section-variant="tag"
              :continuation="index === 0 && pageStartsWithLine"
            />
          </div>
          <div class="ct-two-col__side">
            <DocumentBlockView
              v-for="block in current.side"
              :key="block.id"
              :block="block"
              :resume="props.resume"
              section-variant="tag"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="ct-two-col__print">
      <div v-for="(page, pageIndex) in pages" :key="pageIndex" class="ct-two-col__page">
        <header v-if="pageIndex === 0" class="ct-two-col__header">
          <div class="ct-two-col__header-left">
            <h1 class="ct-two-col__name">{{ props.resume.name }}</h1>
            <p class="ct-two-col__headline">{{ props.resume.headline }}</p>
          </div>
          <div class="ct-two-col__header-right">
            <span v-for="line in contactLines" :key="line">{{ line }}</span>
          </div>
        </header>
        <div v-if="pageIndex === 0" class="ct-two-col__rule" />

        <div class="ct-two-col__body">
          <div class="ct-two-col__main">
            <DocumentBlockView
              v-for="block in page.main"
              :key="block.id"
              :block="block"
              :resume="props.resume"
              section-variant="tag"
            />
          </div>
          <div class="ct-two-col__side">
            <DocumentBlockView
              v-for="block in page.side"
              :key="block.id"
              :block="block"
              :resume="props.resume"
              section-variant="tag"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="ct-two-col__measure" aria-hidden="true">
      <header ref="headerEl" class="ct-two-col__header ct-two-col__header--measure">
        <div class="ct-two-col__header-left">
          <h1 class="ct-two-col__name">{{ props.resume.name }}</h1>
          <p class="ct-two-col__headline">{{ props.resume.headline }}</p>
        </div>
        <div class="ct-two-col__header-right">
          <span v-for="line in contactLines" :key="line">{{ line }}</span>
        </div>
      </header>
      <div ref="mainMeasureEl" class="ct-two-col__main ct-two-col__main--measure">
        <DocumentBlockView
          v-for="block in mainBlocks"
          :key="`m-${block.id}`"
          :block="block"
          :resume="props.resume"
          section-variant="tag"
        />
      </div>
      <div ref="sideMeasureEl" class="ct-two-col__side ct-two-col__side--measure">
        <DocumentBlockView
          v-for="block in sideBlocks"
          :key="`m-${block.id}`"
          :block="block"
          :resume="props.resume"
          section-variant="tag"
        />
      </div>
    </div>
  </div>
</template>
