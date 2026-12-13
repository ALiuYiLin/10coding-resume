<script setup lang="ts">
import { computed, nextTick, onMounted, ref, useId, watch } from 'vue'

import { buildTemplateStyleCss } from '../../core/css'
import { paginateSectionHeights, type SectionPagination } from '../../core/pager'
import { contactLines } from '../../core/sections'
import { resolveTheme } from '../../core/theme'
import type { TemplateConfig, TemplateResume } from '../../core/types'
import TemplateStyle from '../components/TemplateStyle'
import type { SectionUnit } from '../components/sections'
import { buildSectionUnits } from '../components/sections'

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
const instanceId = useId()

const theme = computed(() => resolveTheme(props.config, 'brick'))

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

const styleCss = computed(() =>
  buildTemplateStyleCss(
    props.config,
    theme.value,
    [...mainUnits.value, ...sideUnits.value].map((unit) => unit.key),
    `[data-resume-instance="${instanceId}"]`,
  ),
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
  <div
    class="ct-two-col classic-root"
    :class="theme.rootClasses"
    data-resume-root
    :data-resume-instance="instanceId"
  >
    <TemplateStyle :css="styleCss" />
    <div class="ct-two-col__screen">
      <div class="ct-two-col__page" data-resume-page="0">
        <header v-if="props.page === 0" class="ct-two-col__header" data-resume-part="header">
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
      <div v-for="pageIndex in pageCount" :key="pageIndex" class="ct-two-col__page" :data-resume-page="pageIndex - 1">
        <header v-if="pageIndex === 1" class="ct-two-col__header" data-resume-part="header">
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

<style scoped>
.ct-two-col {
  width: 560px;
  font-family: var(--classic-font, var(--font-body));
}

.ct-two-col__screen {
  display: block;
}

.ct-two-col__print {
  display: none;
}

.ct-two-col__page {
  display: flex;
  width: 560px;
  height: 792px;
  flex-direction: column;
  gap: 0;
  padding: 46px;
  overflow: hidden;
  background: var(--color-panel, #fff);
  box-shadow: var(--shadow-paper, 0 12px 32px rgb(20 23 26 / 10%));
}

.ct-two-col__header {
  display: flex;
  flex: none;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
}

.ct-two-col__header-left {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 3px;
}

.ct-two-col__name {
  margin: 0;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 25px;
  font-weight: 700;
  line-height: 1.1;
}

.ct-two-col .ct-two-col__headline {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 9.5px;
  letter-spacing: 0.4px;
}

.ct-two-col__header-right {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 2px;
  align-items: flex-end;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 7px;
  line-height: 1.5;
}

.ct-two-col .ct-two-col__rule {
  height: 1.6px;
  margin-top: 18px;
  margin-bottom: 18px;
  flex: none;
  background: var(--classic-accent);
}

.ct-two-col__body {
  display: flex;
  flex: 1;
  min-height: 0;
  gap: 24px;
  overflow: hidden;
}

.ct-two-col__main {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
}

.ct-two-col__side {
  display: flex;
  width: 176px;
  flex: none;
  flex-direction: column;
}

.ct-two-col__side :deep(.classic-entry-head) {
  display: flex;
  flex-direction: column;
  gap: 1px;
  align-items: flex-start;
}

.ct-two-col__side :deep(.classic-entry-left) {
  flex-direction: column;
  gap: 1.5px;
  align-items: flex-start;
}

.ct-two-col__side :deep(.classic-entry-head) strong {
  font-size: 9.4px;
}

.ct-two-col__side :deep(.classic-entry-left) span {
  font-size: 8.2px;
}

.ct-two-col__side .classic-entry-meta {
  font-size: 7.6px;
}

.ct-two-col__side :deep(.classic-bullet),
.ct-two-col__side :deep(.classic-plain) {
  font-size: 8.6px;
}

.ct-two-col__side .classic-section-title {
  font-size: 8.6px;
}

.ct-two-col__measure {
  position: absolute;
  top: -10000px;
  left: -10000px;
  visibility: hidden;
  pointer-events: none;
}

.ct-two-col__header--measure {
  width: 468px;
}

.ct-two-col__main--measure {
  width: 268px;
}

.ct-two-col__side--measure {
  width: 176px;
}

.ct-two-col__side :deep(.classic-section-head .classic-section-title) {
  color: #fff;
  background: var(--classic-accent);
  padding: 2.8px 7px;
  font-size: 8.6px;
  letter-spacing: 1.4px;
}

@media print {
  .ct-two-col__screen {
    display: none;
  }

  .ct-two-col__print {
    display: block;
  }

  .ct-two-col__page {
    box-shadow: none;
    break-after: page;
  }

  .ct-two-col__page:last-child {
    break-after: auto;
  }
}

.ct-two-col :deep(.classic-summary),
.ct-two-col :deep(.classic-plain),
.ct-two-col :deep(.classic-bullet) {
  margin: 0;
}

</style>
