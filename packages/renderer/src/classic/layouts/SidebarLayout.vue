<script setup lang="ts">
import { computed, nextTick, onMounted, ref, useId, watch } from 'vue'

import { buildTemplateStyleCss } from '../../core/css'
import { paginateSectionHeights, type SectionPagination } from '../../core/pager'
import { contactLines } from '../../core/sections'
import { resolveTheme } from '../../core/theme'
import type { TemplateConfig, TemplateResume, ThemeName } from '../../core/types'
import TemplateStyle from '../components/TemplateStyle'
import { buildSectionUnits, type SectionUnit } from '../components/sections'

const PAGE_CONTENT_HEIGHT = 700

const props = withDefaults(
  defineProps<{
    resume: TemplateResume
    config?: TemplateConfig
    page?: number
    defaultTheme?: ThemeName
  }>(),
  {
    config: () => ({}),
    page: 0,
    defaultTheme: 'classic',
  },
)

const emit = defineEmits<{
  'update:page': [page: number]
  'pages-change': [pages: number, overflow: boolean]
}>()

const sideHeaderEl = ref<HTMLElement>()
const mainMeasureEl = ref<HTMLElement>()
const sideMeasureEl = ref<HTMLElement>()
const mainPagination = ref<SectionPagination>({ pages: [[]], overflow: false })
const sidePagination = ref<SectionPagination>({ pages: [[]], overflow: false })
const instanceId = useId()

const theme = computed(() => resolveTheme(props.config, props.defaultTheme))
const contact = computed(() => contactLines(props.resume.contact))

const mainKeys = computed(() => {
  const defaults = ['summary', 'experience', 'projects', 'education']
  return (props.config.sidebar?.mainSections ?? defaults).filter(
    (key) => !props.config.hiddenSections?.includes(key),
  )
})

const sideKeys = computed(() => {
  const defaults = ['skills', 'languages', 'awards']
  return (props.config.sidebar?.sections ?? defaults).filter(
    (key) => !props.config.hiddenSections?.includes(key),
  )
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
  const headerHeight = sideHeaderEl.value?.offsetHeight ?? 0
  const mainNodes = mainMeasureEl.value?.querySelectorAll<HTMLElement>('[data-section]') ?? []
  const sideNodes = sideMeasureEl.value?.querySelectorAll<HTMLElement>('[data-section]') ?? []
  const mainHeights = mainUnits.value.map((_, index) => mainNodes[index]?.offsetHeight ?? 0)
  const sideHeights = sideUnits.value.map((_, index) => sideNodes[index]?.offsetHeight ?? 0)
  mainPagination.value = paginateSectionHeights(mainHeights, PAGE_CONTENT_HEIGHT, PAGE_CONTENT_HEIGHT)
  sidePagination.value = paginateSectionHeights(
    sideHeights,
    Math.max(220, PAGE_CONTENT_HEIGHT - headerHeight),
    PAGE_CONTENT_HEIGHT,
  )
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
    class="classic-sidebar classic-root"
    :class="[theme.rootClasses, `classic-sidebar--${props.config.sidebar?.tone ?? 'light'}`]"
    data-resume-root
    :data-resume-instance="instanceId"
  >
    <TemplateStyle :css="styleCss" />
    <div class="classic-sidebar__screen">
      <div class="classic-sidebar__page" data-resume-page="0">
        <aside class="classic-sidebar__side" :style="{ width: `${props.config.sidebar?.width ?? 186}px` }">
          <header v-if="props.page === 0" class="classic-sidebar__head" data-resume-part="header">
            <h1 class="classic-sidebar__name">{{ props.resume.name }}</h1>
            <p class="classic-sidebar__headline">{{ props.resume.headline }}</p>
            <span class="classic-sidebar__rule" />
            <span v-for="line in contact" :key="line" class="classic-sidebar__contact">
              {{ line }}
            </span>
          </header>
          <component
            :is="sideUnits[index]?.component"
            v-for="index in currentSide"
            :key="`side-${index}`"
            v-bind="sideUnits[index]?.props"
          />
        </aside>

        <main class="classic-sidebar__main">
          <component
            :is="mainUnits[index]?.component"
            v-for="index in currentMain"
            :key="`main-${index}`"
            v-bind="mainUnits[index]?.props"
          />
        </main>
      </div>
    </div>

    <div class="classic-sidebar__print">
      <div v-for="pageIndex in pageCount" :key="pageIndex" class="classic-sidebar__page" :data-resume-page="pageIndex - 1">
        <aside class="classic-sidebar__side" :style="{ width: `${props.config.sidebar?.width ?? 186}px` }">
          <header v-if="pageIndex === 1" class="classic-sidebar__head" data-resume-part="header">
            <h1 class="classic-sidebar__name">{{ props.resume.name }}</h1>
            <p class="classic-sidebar__headline">{{ props.resume.headline }}</p>
            <span class="classic-sidebar__rule" />
            <span v-for="line in contact" :key="line" class="classic-sidebar__contact">
              {{ line }}
            </span>
          </header>
          <component
            :is="sideUnits[index]?.component"
            v-for="index in sidePagination.pages[pageIndex - 1] ?? []"
            :key="`print-side-${index}`"
            v-bind="sideUnits[index]?.props"
          />
        </aside>

        <main class="classic-sidebar__main">
          <component
            :is="mainUnits[index]?.component"
            v-for="index in mainPagination.pages[pageIndex - 1] ?? []"
            :key="`print-main-${index}`"
            v-bind="mainUnits[index]?.props"
          />
        </main>
      </div>
    </div>

    <div class="classic-sidebar__measure" aria-hidden="true">
      <header ref="sideHeaderEl" class="classic-sidebar__head">
        <h1 class="classic-sidebar__name">{{ props.resume.name }}</h1>
        <p class="classic-sidebar__headline">{{ props.resume.headline }}</p>
        <span class="classic-sidebar__rule" />
        <span v-for="line in contact" :key="line" class="classic-sidebar__contact">{{ line }}</span>
      </header>
      <div ref="mainMeasureEl" class="classic-sidebar__main">
        <div v-for="(unit, index) in mainUnits" :key="`m-main-${index}`" data-section>
          <component :is="unit.component" v-bind="unit.props" />
        </div>
      </div>
      <div ref="sideMeasureEl" class="classic-sidebar__side">
        <div v-for="(unit, index) in sideUnits" :key="`m-side-${index}`" data-section>
          <component :is="unit.component" v-bind="unit.props" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.classic-sidebar {
  width: 560px;
  font-family: var(--classic-font, var(--font-body));
}

.classic-sidebar__screen {
  display: block;
}

.classic-sidebar__print {
  display: none;
}

.classic-sidebar__page {
  display: flex;
  width: 560px;
  height: 792px;
  overflow: hidden;
  background: var(--color-panel, #fff);
  box-shadow: var(--shadow-paper, 0 12px 32px rgb(20 23 26 / 10%));
}

.classic-sidebar__side {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 14px;
  padding: 34px 20px;
  background: #f0f4f3;
}

.classic-sidebar--dark .classic-sidebar__side {
  background: var(--classic-accent);
}

.classic-sidebar__head {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.classic-sidebar__name {
  margin: 0;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 700;
  line-height: 1.1;
}

.classic-sidebar--dark .classic-sidebar__name {
  color: #fff;
}

.classic-sidebar__headline {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 8.4px;
}

.classic-sidebar--dark .classic-sidebar__headline {
  color: #ffffffcc;
}

.classic-sidebar__rule {
  width: 24px;
  height: 1.6px;
  margin: 6px 0;
  background: var(--classic-accent);
}

.classic-sidebar--dark .classic-sidebar__rule {
  background: #ffffff80;
}

.classic-sidebar__contact {
  color: var(--color-ink-2);
  font-family: var(--font-mono);
  font-size: 7.9px;
  line-height: 1.5;
}

.classic-sidebar--dark .classic-sidebar__contact {
  color: #ffffffcc;
}

.classic-sidebar__main {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 11px;
  padding: 30px 24px;
  overflow: hidden;
}

.classic-sidebar__measure {
  position: absolute;
  top: -10000px;
  left: -10000px;
  visibility: hidden;
  pointer-events: none;
}

@media print {
  .classic-sidebar__screen {
    display: none;
  }

  .classic-sidebar__print {
    display: block;
  }

  .classic-sidebar__page {
    box-shadow: none;
    break-after: page;
  }

  .classic-sidebar__page:last-child {
    break-after: auto;
  }
}
</style>
