<script setup lang="ts">
import { computed, nextTick, onMounted, ref, useId, watch } from 'vue'

import { buildTemplateStyleCss } from '../../core/css'
import { paginateSectionHeights, type SectionPagination } from '../../core/pager'
import { visibleSections } from '../../core/sections'
import { resolveTheme } from '../../core/theme'
import type { TemplateConfig, TemplateResume, ThemeName } from '../../core/types'
import ClassicHead from '../components/ClassicHead.vue'
import HeaderBand from '../components/HeaderBand.vue'
import HeaderHero from '../components/HeaderHero.vue'
import TemplateStyle from '../components/TemplateStyle'
import { buildSectionUnits, type SectionUnit } from '../components/sections'

const PAGE_CONTENT_HEIGHT = 700
const SECTION_GAP = 8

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

const measureEl = ref<HTMLElement>()
const pagination = ref<SectionPagination>({ pages: [[]], overflow: false })
const instanceId = useId()
const instanceSelector = `[data-resume-instance="${instanceId}"]`

const theme = computed(() => resolveTheme(props.config, props.defaultTheme))

const headerVariant = computed(() => props.config?.header?.variant ?? 'left')
const headerComponent = computed(() => {
  if (headerVariant.value === 'band') return HeaderBand
  if (headerVariant.value === 'hero') return HeaderHero
  return ClassicHead
})
const headerProps = computed(() => ({
  resume: props.resume,
  align: headerVariant.value === 'centered' ? 'center' : 'left',
  photoPosition: headerVariant.value === 'photo' ? (props.config?.header?.photo ?? 'right') : 'none',
}))

const sectionKeys = computed(() =>
  visibleSections(props.resume, props.config).map((key) => (key === 'basic' ? 'summary' : key)),
)

const units = computed<SectionUnit[]>(() =>
  buildSectionUnits(props.resume, sectionKeys.value, props.config, theme.value),
)

const styleCss = computed(() =>
  buildTemplateStyleCss(
    props.config,
    theme.value,
    units.value.map((unit) => unit.key),
    instanceSelector,
  ),
)

const pages = computed(() => pagination.value.pages)
const currentUnits = computed(() =>
  (pages.value[props.page] ?? pages.value[0] ?? [])
    .map((index) => units.value[index])
    .filter((unit): unit is SectionUnit => Boolean(unit)),
)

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
  <div
    class="classic-root"
    :class="theme.rootClasses"
    data-resume-root
    :data-resume-instance="instanceId"
  >
    <TemplateStyle :css="styleCss" />
    <div class="classic-screen">
      <div class="classic-page" data-resume-page="0">
        <component :is="headerComponent" v-if="props.page === 0" v-bind="headerProps" />
        <component
          :is="unit.component"
          v-for="unit in currentUnits"
          :key="`${unit.key}-${unit.start}`"
          v-bind="unit.props"
        />
      </div>
    </div>

    <div class="classic-print">
      <div
        v-for="(page, pageIndex) in pages"
        :key="pageIndex"
        class="classic-page"
        :data-resume-page="pageIndex"
      >
        <component :is="headerComponent" v-if="pageIndex === 0" v-bind="headerProps" />
        <component
          :is="units[index]?.component"
          v-for="index in page"
          :key="`${pageIndex}-${index}`"
          v-bind="units[index]?.props"
        />
      </div>
    </div>

    <div ref="measureEl" class="classic-measure" aria-hidden="true">
      <div data-header>
        <component :is="headerComponent" v-bind="headerProps" />
      </div>
      <div v-for="(unit, index) in units" :key="`m-${index}`" data-section>
        <component :is="unit.component" v-bind="unit.props" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.classic-root {
  width: 560px;
  font-family: var(--classic-font, var(--font-body));
}

.classic-screen {
  display: block;
}

.classic-print {
  display: none;
}

.classic-page {
  display: flex;
  width: 560px;
  height: 792px;
  flex-direction: column;
  padding: 46px;
  overflow: hidden;
  background: var(--color-panel, #fff);
  box-shadow: var(--shadow-paper, 0 12px 32px rgb(20 23 26 / 10%));
}

.classic-measure {
  position: absolute;
  top: -10000px;
  left: -10000px;
  width: 468px;
  visibility: hidden;
  pointer-events: none;
}

@media print {
  .classic-screen {
    display: none;
  }

  .classic-print {
    display: block;
  }

  .classic-page {
    box-shadow: none;
    break-after: page;
  }

  .classic-page:last-child {
    break-after: auto;
  }
}

</style>
