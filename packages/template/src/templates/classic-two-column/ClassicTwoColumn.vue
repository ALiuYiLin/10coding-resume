<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'

import { paginateSectionHeights, type SectionPagination } from '../../shared/pager'
import { contactLines } from '../../shared/sections'
import { resolveTheme } from '../../shared/theme'
import type { TemplateConfig, TemplateResume } from '../../types'
import type { SectionUnit } from '../classic-single/sections'
import { buildSectionUnits } from '../classic-single/sections'

const PAGE_CONTENT_HEIGHT = 700
const HEADER_GAP = 18

const props = withDefaults(
  defineProps<{
    resume: TemplateResume
    config?: TemplateConfig
    page?: number
  }>(),
  {
    config: () => ({}),
    page: 0,
  },
)

const emit = defineEmits<{
  'update:page': [page: number]
  'pages-change': [pages: number, overflow: boolean]
}>()

const headerEl = ref<HTMLElement>()
const mainMeasureEl = ref<HTMLElement>()
const sideMeasureEl = ref<HTMLElement>()
const mainPagination = ref<SectionPagination>({ pages: [[]], overflow: false })
const sidePagination = ref<SectionPagination>({ pages: [[]], overflow: false })

const theme = computed(() => resolveTheme(props.config, 'classic-color-block'))

const contact = computed(() => contactLines(props.resume.contact))

const mainKeys = computed(() => {
  const allowed = ['basic', 'experience', 'projects']
  const order = props.config.sectionOrder?.length
    ? props.config.sectionOrder.filter((key) => allowed.includes(key))
    : allowed
  return order
    .filter((key) => !props.config.hiddenSections?.includes(key))
    .map((key) => (key === 'basic' ? 'summary' : key))
})

const sideKeys = computed(() => {
  const allowed = ['education', 'awards', 'skills', 'languages']
  const order = props.config.sectionOrder?.length
    ? props.config.sectionOrder.filter((key) => allowed.includes(key))
    : allowed
  return order.filter((key) => !props.config.hiddenSections?.includes(key))
})

const mainUnits = computed<SectionUnit[]>(() =>
  buildSectionUnits(props.resume, mainKeys.value, props.config, theme.value),
)
const sideUnits = computed<SectionUnit[]>(() =>
  buildSectionUnits(props.resume, sideKeys.value, props.config, theme.value, { compact: true }),
)

const pageCount = computed(() =>
  Math.max(mainPagination.value.pages.length, sidePagination.value.pages.length, 1),
)
const currentMain = computed(
  () => mainPagination.value.pages[props.page] ?? mainPagination.value.pages[0] ?? [],
)
const currentSide = computed(
  () => sidePagination.value.pages[props.page] ?? sidePagination.value.pages[0] ?? [],
)

function measure(): void {
  const headerHeight = headerEl.value?.offsetHeight ?? 0
  const bodyHeight = Math.max(240, PAGE_CONTENT_HEIGHT - headerHeight - HEADER_GAP)
  const mainNodes = mainMeasureEl.value?.querySelectorAll<HTMLElement>('[data-section]') ?? []
  const sideNodes = sideMeasureEl.value?.querySelectorAll<HTMLElement>('[data-section]') ?? []
  const mainHeights = mainUnits.value.map((_, index) => mainNodes[index]?.offsetHeight ?? 0)
  const sideHeights = sideUnits.value.map((_, index) => sideNodes[index]?.offsetHeight ?? 0)
  mainPagination.value = paginateSectionHeights(mainHeights, bodyHeight, PAGE_CONTENT_HEIGHT)
  sidePagination.value = paginateSectionHeights(sideHeights, bodyHeight, PAGE_CONTENT_HEIGHT)
  emit(
    'pages-change',
    pageCount.value,
    mainPagination.value.overflow || sidePagination.value.overflow,
  )
  if (props.page >= pageCount.value) emit('update:page', Math.max(0, pageCount.value - 1))
}

function scheduleMeasure(): void {
  void nextTick(measure)
}

watch([mainUnits, sideUnits], scheduleMeasure, { deep: true })
watch(() => props.resume, scheduleMeasure, { deep: true })
watch(() => props.config, scheduleMeasure, { deep: true })

onMounted(() => {
  scheduleMeasure()
  void document.fonts?.ready.then(() => measure())
})
</script>

<template>
  <div class="ct-two-col classic-root" :class="theme.rootClasses" :style="theme.style">
    <div class="ct-two-col__screen">
      <div class="ct-two-col__page">
        <header v-if="props.page === 0" class="ct-two-col__header">
          <div class="ct-two-col__header-left">
            <h1 class="ct-two-col__name">{{ props.resume.name }}</h1>
            <p class="ct-two-col__headline">{{ props.resume.headline }}</p>
          </div>
          <div class="ct-two-col__header-right">
            <span v-for="line in contact" :key="line">{{ line }}</span>
          </div>
        </header>
        <div v-if="props.page === 0" class="ct-two-col__rule" />

        <div class="ct-two-col__body">
          <div class="ct-two-col__main">
            <component
              :is="mainUnits[index]?.component"
              v-for="index in currentMain"
              :key="`${mainUnits[index]?.key}-${index}`"
              v-bind="mainUnits[index]?.props"
            />
          </div>
          <div class="ct-two-col__side">
            <component
              :is="sideUnits[index]?.component"
              v-for="index in currentSide"
              :key="`${sideUnits[index]?.key}-${index}`"
              v-bind="sideUnits[index]?.props"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="ct-two-col__print">
      <div v-for="pageIndex in pageCount" :key="pageIndex" class="ct-two-col__page">
        <header v-if="pageIndex === 1" class="ct-two-col__header">
          <div class="ct-two-col__header-left">
            <h1 class="ct-two-col__name">{{ props.resume.name }}</h1>
            <p class="ct-two-col__headline">{{ props.resume.headline }}</p>
          </div>
          <div class="ct-two-col__header-right">
            <span v-for="line in contact" :key="line">{{ line }}</span>
          </div>
        </header>
        <div v-if="pageIndex === 1" class="ct-two-col__rule" />

        <div class="ct-two-col__body">
          <div class="ct-two-col__main">
            <component
              :is="mainUnits[index]?.component"
              v-for="index in mainPagination.pages[pageIndex - 1] ?? []"
              :key="`print-m-${index}`"
              v-bind="mainUnits[index]?.props"
            />
          </div>
          <div class="ct-two-col__side">
            <component
              :is="sideUnits[index]?.component"
              v-for="index in sidePagination.pages[pageIndex - 1] ?? []"
              :key="`print-s-${index}`"
              v-bind="sideUnits[index]?.props"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="ct-two-col__measure" aria-hidden="true">
      <header ref="headerEl" class="ct-two-col__header">
        <div class="ct-two-col__header-left">
          <h1 class="ct-two-col__name">{{ props.resume.name }}</h1>
          <p class="ct-two-col__headline">{{ props.resume.headline }}</p>
        </div>
        <div class="ct-two-col__header-right">
          <span v-for="line in contact" :key="line">{{ line }}</span>
        </div>
      </header>
      <div ref="mainMeasureEl" class="ct-two-col__main">
        <div v-for="(unit, index) in mainUnits" :key="`m-${index}`" data-section>
          <component :is="unit.component" v-bind="unit.props" />
        </div>
      </div>
      <div ref="sideMeasureEl" class="ct-two-col__side">
        <div v-for="(unit, index) in sideUnits" :key="`m-s-${index}`" data-section>
          <component :is="unit.component" v-bind="unit.props" />
        </div>
      </div>
    </div>
  </div>
</template>
