<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import TemplateDocument from '../core/document/TemplateDocument.vue'
import type { TemplateResume } from '../types'

const PAGE_WIDTH = 560
const PAGE_HEIGHT = 792
const STAGE_PADDING = 20
const TOOLBAR_HEIGHT = 58

const props = withDefaults(
  defineProps<{
    open: boolean
    resume: TemplateResume
    title?: string
    page?: number
    layout?: 'single' | 'two-col' | 'compact'
    font?: 'inter' | 'source'
    sectionVariant?: 'line' | 'tag'
    sectionOrder?: string[]
    hiddenSections?: string[]
    accent?: string
  }>(),
  {
    title: '模板预览',
    page: 0,
    layout: 'single',
    font: 'inter',
    sectionVariant: 'line',
    sectionOrder: () => [],
    hiddenSections: () => [],
    accent: '#14584A',
  },
)

const emit = defineEmits<{
  close: []
  'update:page': [page: number]
  'pages-change': [pages: number, overflow: boolean]
}>()

const rootEl = ref<HTMLElement>()
const closeEl = ref<HTMLElement>()
const viewport = ref({ width: 0, height: 0 })
const pageCount = ref(1)
const overflow = ref(false)
const zoomMode = ref<'fit-page' | 'manual'>('fit-page')
const manualZoom = ref(1)

let previousFocus: HTMLElement | null = null
let previousOverflow = ''
let listening = false

const fitScale = computed(() => {
  const width = Math.max(320, viewport.value.width - STAGE_PADDING * 2)
  const height = Math.max(320, viewport.value.height - TOOLBAR_HEIGHT - STAGE_PADDING * 2)
  return Math.min(width / PAGE_WIDTH, height / PAGE_HEIGHT)
})

const scale = computed(() => (zoomMode.value === 'fit-page' ? fitScale.value : manualZoom.value))

const zoomPercent = computed(() => Math.round(scale.value * 100))
const canPrev = computed(() => props.page > 0)
const canNext = computed(() => props.page < pageCount.value - 1)

function updateViewport(): void {
  viewport.value = {
    width: window.innerWidth,
    height: window.innerHeight,
  }
}

function close(): void {
  emit('close')
}

function goPrev(): void {
  if (canPrev.value) emit('update:page', props.page - 1)
}

function goNext(): void {
  if (canNext.value) emit('update:page', props.page + 1)
}

function toggleFit(): void {
  zoomMode.value = 'fit-page'
}

function setManualZoom(value: number): void {
  zoomMode.value = 'manual'
  manualZoom.value = Math.min(3, Math.max(0.5, Math.round(value * 100) / 100))
}

function zoomIn(): void {
  setManualZoom(scale.value + 0.1)
}

function zoomOut(): void {
  setManualZoom(scale.value - 0.1)
}

function onWheel(event: WheelEvent): void {
  if (!event.ctrlKey && !event.metaKey) return
  event.preventDefault()
  setManualZoom(scale.value + (event.deltaY < 0 ? 0.1 : -0.1))
}

function handlePagesChange(count: number, isOverflow: boolean): void {
  pageCount.value = count
  overflow.value = isOverflow
  emit('pages-change', count, isOverflow)
  if (props.page >= count) emit('update:page', Math.max(0, count - 1))
}

function onKeydown(event: KeyboardEvent): void {
  if (!props.open) return
  if (event.key === 'Escape') {
    event.preventDefault()
    close()
    return
  }
  if ((event.ctrlKey || event.metaKey) && (event.key === '=' || event.key === '+')) {
    event.preventDefault()
    zoomIn()
    return
  }
  if ((event.ctrlKey || event.metaKey) && event.key === '-') {
    event.preventDefault()
    zoomOut()
    return
  }
  if ((event.ctrlKey || event.metaKey) && event.key === '0') {
    event.preventDefault()
    toggleFit()
    return
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    goPrev()
    return
  }
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    goNext()
    return
  }
  if (event.key !== 'Tab') return
  const root = rootEl.value
  if (!root) return
  const focusable = [...root.querySelectorAll<HTMLElement>('button:not([disabled])')]
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (!first || !last) return

  if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  } else if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  }
}

function startSession(): void {
  previousFocus = document.activeElement as HTMLElement | null
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  zoomMode.value = 'fit-page'
  manualZoom.value = 1
  updateViewport()
  window.addEventListener('resize', updateViewport)
  document.addEventListener('keydown', onKeydown)
  listening = true
  void nextTick(() => closeEl.value?.focus())
}

function endSession(): void {
  document.body.style.overflow = previousOverflow
  window.removeEventListener('resize', updateViewport)
  if (listening) {
    document.removeEventListener('keydown', onKeydown)
    listening = false
  }
  previousFocus?.focus()
  previousFocus = null
}

watch(
  () => props.open,
  (open) => {
    if (open) startSession()
    else endSession()
  },
  { flush: 'post' },
)

onMounted(() => {
  if (props.open) startSession()
})

onBeforeUnmount(() => {
  if (props.open) endSession()
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="props.open"
      ref="rootEl"
      class="tpl-fullscreen"
      role="dialog"
      aria-modal="true"
      :aria-label="props.title"
      @wheel="onWheel"
      @click.self="close"
    >
      <header class="tpl-fullscreen__toolbar">
        <div class="tpl-fullscreen__title">
          <strong>{{ props.title }}</strong>
        </div>

        <div class="tpl-fullscreen__pager">
          <button
            type="button"
            class="tpl-fullscreen__button"
            :disabled="!canPrev"
            @click="goPrev"
          >
            上一页
          </button>
          <span class="tpl-fullscreen__page">第 {{ props.page + 1 }} / {{ pageCount }} 页</span>
          <button
            type="button"
            class="tpl-fullscreen__button"
            :disabled="!canNext"
            @click="goNext"
          >
            下一页
          </button>
        </div>

        <div class="tpl-fullscreen__actions">
          <span v-if="overflow" class="tpl-fullscreen__warn">内容已分页</span>
          <div class="tpl-fullscreen__zoom">
            <button
              type="button"
              class="tpl-fullscreen__button tpl-fullscreen__button--icon"
              aria-label="缩小"
              @click="zoomOut"
            >
              −
            </button>
            <span class="tpl-fullscreen__zoom-value">{{ zoomPercent }}%</span>
            <button
              type="button"
              class="tpl-fullscreen__button tpl-fullscreen__button--icon"
              aria-label="放大"
              @click="zoomIn"
            >
              ＋
            </button>
          </div>
          <button type="button" class="tpl-fullscreen__button" @click="toggleFit">
            适合页面
          </button>
          <span class="tpl-fullscreen__hint">Ctrl + 滚轮</span>
          <button
            ref="closeEl"
            type="button"
            class="tpl-fullscreen__button tpl-fullscreen__button--close"
            aria-label="关闭全屏预览"
            @click="close"
          >
            ×
          </button>
        </div>
      </header>

      <div class="tpl-fullscreen__stage" @click.self="close">
        <div
          class="tpl-fullscreen__frame"
          :style="{ width: `${PAGE_WIDTH * scale}px`, height: `${PAGE_HEIGHT * scale}px` }"
        >
          <div class="tpl-fullscreen__scale" :style="{ transform: `scale(${scale})` }">
            <TemplateDocument
              :resume="props.resume"
              :layout="props.layout"
              :font="props.font"
              :section-variant="props.sectionVariant"
              :page="props.page"
              :section-order="props.sectionOrder"
              :hidden-sections="props.hiddenSections"
              :accent="props.accent"
              @update:page="emit('update:page', $event)"
              @pages-change="handlePagesChange"
            />
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
