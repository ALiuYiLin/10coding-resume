<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'

import { paginateSectionHeights, type SectionPagination } from '../../shared/pager'
import { contactLines } from '../../shared/sections'
import type { TemplateConfig, TemplateResume } from '../../types'
import ClassicSection from '../classic-single/ClassicSection.vue'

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

const pageStyle = computed(() => ({
  '--classic-accent': props.config.accent ?? '#8A3B2E',
  '--classic-font':
    props.config.font === 'source'
      ? '"Noto Sans SC", "Source Han Sans SC", "PingFang SC", sans-serif'
      : 'var(--font-body)',
}))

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
  const nodesMain = mainMeasureEl.value?.querySelectorAll<HTMLElement>('[data-section]') ?? []
  const nodesSide = sideMeasureEl.value?.querySelectorAll<HTMLElement>('[data-section]') ?? []
  const mainHeights = mainKeys.value.map((_, index) => nodesMain[index]?.offsetHeight ?? 0)
  const sideHeights = sideKeys.value.map((_, index) => nodesSide[index]?.offsetHeight ?? 0)
  mainPagination.value = paginateSectionHeights(mainHeights, bodyHeight, PAGE_CONTENT_HEIGHT)
  sidePagination.value = paginateSectionHeights(sideHeights, bodyHeight, PAGE_CONTENT_HEIGHT)
  const count = pageCount.value
  emit(
    'pages-change',
    count,
    mainPagination.value.overflow || sidePagination.value.overflow,
  )
  if (props.page >= count) emit('update:page', Math.max(0, count - 1))
}

function scheduleMeasure(): void {
  void nextTick(measure)
}

watch([mainKeys, sideKeys], scheduleMeasure, { deep: true })
watch(() => props.resume, scheduleMeasure, { deep: true })
watch(() => props.config, scheduleMeasure, { deep: true })

onMounted(() => {
  scheduleMeasure()
  void document.fonts?.ready.then(() => measure())
})
</script>

<template>
  <div class="ct-two-col classic-root" :style="pageStyle">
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
            <ClassicSection
              v-for="index in currentMain"
              :key="mainKeys[index]"
              :resume="props.resume"
              :section-key="mainKeys[index] ?? 'summary'"
              variant="tag"
            />
          </div>
          <div class="ct-two-col__side">
            <ClassicSection
              v-for="index in currentSide"
              :key="sideKeys[index]"
              :resume="props.resume"
              :section-key="sideKeys[index] ?? 'education'"
              variant="tag"
              compact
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
            <ClassicSection
              v-for="index in mainPagination.pages[pageIndex - 1] ?? []"
              :key="mainKeys[index]"
              :resume="props.resume"
              :section-key="mainKeys[index] ?? 'summary'"
              variant="tag"
            />
          </div>
          <div class="ct-two-col__side">
            <ClassicSection
              v-for="index in sidePagination.pages[pageIndex - 1] ?? []"
              :key="sideKeys[index]"
              :resume="props.resume"
              :section-key="sideKeys[index] ?? 'education'"
              variant="tag"
              compact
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
        <div v-for="key in mainKeys" :key="`m-${key}`" data-section>
          <ClassicSection :resume="props.resume" :section-key="key" variant="tag" />
        </div>
      </div>
      <div ref="sideMeasureEl" class="ct-two-col__side">
        <div v-for="key in sideKeys" :key="`m-${key}`" data-section>
          <ClassicSection :resume="props.resume" :section-key="key" variant="tag" compact />
        </div>
      </div>
    </div>
  </div>
</template>
