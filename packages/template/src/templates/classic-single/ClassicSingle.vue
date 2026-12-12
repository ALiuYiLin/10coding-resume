<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'

import { paginateSectionHeights, type SectionPagination } from '../../shared/pager'
import { sectionCount, visibleSections } from '../../shared/sections'
import type { TemplateConfig, TemplateResume } from '../../types'
import ClassicHead from './ClassicHead.vue'
import ClassicSection from './ClassicSection.vue'

const PAGE_CONTENT_HEIGHT = 700
const SECTION_GAP = 8

const props = withDefaults(
  defineProps<{
    resume: TemplateResume
    config?: TemplateConfig
    page?: number
    sectionVariant?: 'line' | 'tag'
  }>(),
  {
    config: () => ({}),
    page: 0,
    sectionVariant: 'line',
  },
)

const emit = defineEmits<{
  'update:page': [page: number]
  'pages-change': [pages: number, overflow: boolean]
}>()

const measureEl = ref<HTMLElement>()
const pagination = ref<SectionPagination>({ pages: [[]], overflow: false })

const listSections = new Set(['experience', 'projects', 'education', 'awards'])

const sectionKeys = computed(() =>
  visibleSections(props.resume, props.config).map((key) => (key === 'basic' ? 'summary' : key)),
)

interface SectionUnit {
  key: string
  start: number
  end: number
  showHeading: boolean
}

const units = computed<SectionUnit[]>(() =>
  sectionKeys.value.flatMap((key) => {
    const count = sectionCount(props.resume, key) ?? 0
    if (!listSections.has(key) || count <= 1) {
      return [{ key, start: 0, end: count, showHeading: true }]
    }
    return Array.from({ length: count }, (_, index) => ({
      key,
      start: index,
      end: index + 1,
      showHeading: index === 0,
    }))
  }),
)

const pages = computed(() => pagination.value.pages)
const currentUnits = computed(() =>
  (pages.value[props.page] ?? pages.value[0] ?? [])
    .map((index) => units.value[index])
    .filter((unit): unit is SectionUnit => Boolean(unit)),
)

const pageStyle = computed(() => ({
  '--classic-accent': props.config.accent ?? '#14584A',
  '--classic-font':
    props.config.font === 'source'
      ? '"Noto Sans SC", "Source Han Sans SC", "PingFang SC", sans-serif'
      : 'var(--font-body)',
}))

function measure(): void {
  const headerHeight = measureEl.value?.querySelector<HTMLElement>('[data-header]')?.offsetHeight ?? 0
  const nodes = measureEl.value?.querySelectorAll<HTMLElement>('[data-section]') ?? []
  const heights = units.value.map((_, index) => {
    const node = nodes[index]
    return node ? node.offsetHeight + SECTION_GAP : 0
  })
  const firstHeight = Math.max(180, PAGE_CONTENT_HEIGHT - headerHeight - SECTION_GAP)
  const result = paginateSectionHeights(heights, firstHeight, PAGE_CONTENT_HEIGHT)
  pagination.value = result
  emit('pages-change', result.pages.length, result.overflow)
  if (props.page >= result.pages.length) {
    emit('update:page', Math.max(0, result.pages.length - 1))
  }
}

function scheduleMeasure(): void {
  void nextTick(measure)
}

watch(units, scheduleMeasure, { deep: true })
watch(() => props.resume, scheduleMeasure, { deep: true })
watch(() => props.config, scheduleMeasure, { deep: true })

onMounted(() => {
  scheduleMeasure()
  void document.fonts?.ready.then(() => measure())
})
</script>

<template>
  <div class="classic-root" :style="pageStyle">
    <div class="classic-screen">
      <div class="classic-page">
        <ClassicHead v-if="props.page === 0" :resume="props.resume" />
        <ClassicSection
          v-for="unit in currentUnits"
          :key="`${unit.key}-${unit.start}`"
          :resume="props.resume"
          :section-key="unit.key"
          :variant="props.sectionVariant"
          :start="unit.start"
          :end="unit.end"
          :show-heading="unit.showHeading"
        />
      </div>
    </div>

    <div class="classic-print">
      <div v-for="(page, pageIndex) in pages" :key="pageIndex" class="classic-page">
        <ClassicHead v-if="pageIndex === 0" :resume="props.resume" />
        <ClassicSection
          v-for="index in page"
          :key="`${pageIndex}-${index}`"
          :resume="props.resume"
          :section-key="units[index]?.key ?? 'summary'"
          :variant="props.sectionVariant"
          :start="units[index]?.start ?? 0"
          :end="units[index]?.end ?? 0"
          :show-heading="units[index]?.showHeading ?? true"
        />
      </div>
    </div>

    <div ref="measureEl" class="classic-measure" aria-hidden="true">
      <div data-header>
        <ClassicHead :resume="props.resume" />
      </div>
      <div v-for="(unit, index) in units" :key="`m-${index}`" data-section>
        <ClassicSection
          :resume="props.resume"
          :section-key="unit.key"
          :variant="props.sectionVariant"
          :start="unit.start"
          :end="unit.end"
          :show-heading="unit.showHeading"
        />
      </div>
    </div>
  </div>
</template>
