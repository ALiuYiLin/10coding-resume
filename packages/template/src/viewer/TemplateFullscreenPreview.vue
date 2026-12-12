<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import TemplateRenderer from '../core/TemplateRenderer.vue'
import type { TemplateConfig, TemplateResume } from '../core/types'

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
    templateId?: string
    config?: TemplateConfig
  }>(),
  {
    title: '模板预览',
    page: 0,
    templateId: 'classic-single',
    config: () => ({}),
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
            <TemplateRenderer
              :template-id="props.templateId"
              :resume="props.resume"
              :config="props.config"
              :page="props.page"
              @update:page="emit('update:page', $event)"
              @pages-change="handlePagesChange"
            />
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style>
.tpl-fullscreen {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  background: #e8ecec;
  color: #14171a;
  font-family: 'Inter', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', system-ui, sans-serif;
}

.tpl-fullscreen *,
.tpl-fullscreen *::before,
.tpl-fullscreen *::after {
  box-sizing: border-box;
}

.tpl-fullscreen__toolbar {
  display: flex;
  flex: none;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  height: 58px;
  padding: 0 16px;
  border-bottom: 1px solid #d8dede;
  background: #ffffff;
}

.tpl-fullscreen__title {
  display: flex;
  min-width: 0;
  gap: 10px;
  align-items: baseline;
}

.tpl-fullscreen__title strong {
  overflow: hidden;
  font-size: 13px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tpl-fullscreen__title span {
  color: #8b9295;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  white-space: nowrap;
}

.tpl-fullscreen__pager,
.tpl-fullscreen__actions {
  display: flex;
  flex: none;
  gap: 6px;
  align-items: center;
}

.tpl-fullscreen__zoom {
  display: flex;
  gap: 2px;
  align-items: center;
}

.tpl-fullscreen__zoom-value {
  min-width: 44px;
  color: #5c6366;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  text-align: center;
}

.tpl-fullscreen__hint {
  color: #8b9295;
  font-size: 9.5px;
  white-space: nowrap;
}

.tpl-fullscreen__page {
  min-width: 78px;
  color: #5c6366;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  text-align: center;
}

.tpl-fullscreen__button {
  height: 30px;
  padding: 0 10px;
  border: 1px solid #d8dede;
  border-radius: 6px;
  background: #ffffff;
  color: #5c6366;
  font-family: inherit;
  font-size: 11px;
  cursor: pointer;
}

.tpl-fullscreen__button:hover:not(:disabled) {
  border-color: #b7c1c1;
  color: #14171a;
}

.tpl-fullscreen__button:disabled {
  cursor: not-allowed;
  opacity: 0.42;
}

.tpl-fullscreen__button--icon {
  width: 30px;
  padding: 0;
  font-size: 15px;
  line-height: 1;
}

.tpl-fullscreen__button--close {
  width: 30px;
  padding: 0;
  font-size: 18px;
  line-height: 1;
}

.tpl-fullscreen__warn {
  color: #9a6512;
  font-size: 10px;
}

.tpl-fullscreen__stage {
  display: block;
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 20px;
}

.tpl-fullscreen__frame {
  flex: none;
  margin: 0 auto;
}

.tpl-fullscreen__scale {
  width: 560px;
  transform-origin: top left;
}

@media (max-width: 760px) {
  .tpl-fullscreen__toolbar {
    flex-wrap: wrap;
    height: auto;
    min-height: 58px;
    padding: 8px 10px;
  }

  .tpl-fullscreen__pager {
    order: 3;
  }

  .tpl-fullscreen__stage {
    padding: 10px;
  }
}

</style>
