<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import { Check, X } from '@lucide/vue'
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router'

import ExportDialog from '@/components/ExportDialog.vue'
import EditorBlockPanel from '@/components/editor/EditorBlockPanel.vue'
import AtsPanel from '@/components/editor/AtsPanel.vue'
import EditorInspector from '@/components/editor/EditorInspector.vue'
import EditorPaper from '@/components/editor/EditorPaper.vue'
import ShareDialog from '@/components/ShareDialog.vue'
import EditorTopBar from '@/components/editor/EditorTopBar.vue'
import {
  buildDocxBlob,
  buildPlainText,
  downloadBlob,
  normalizeFilename,
} from '@/lib/export-document'
import { useMediaQuery } from '@/composables/useMediaQuery'
import { useResumeStore } from '@/stores'

type EditorView = 'edit' | 'preview' | 'suggest'

const store = useResumeStore()
const route = useRoute()
const router = useRouter()

const view = ref<EditorView>('edit')
const activeBlock = ref('experience')
const dialogOpen = ref(false)
const shareOpen = ref(false)
const exporting = ref(false)
const exportProgress = ref(0)
const exportStage = ref('')
let exportCancelled = false

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const toast = ref('')

let toastTimer: ReturnType<typeof setTimeout> | undefined
let historyTimer: ReturnType<typeof setTimeout> | undefined
let autosaveTimer: ReturnType<typeof setTimeout> | undefined
let hydrating = 0

const resume = computed(() => store.resume)

const showLeft = computed(() => view.value !== 'preview')
const showRight = computed(() => view.value !== 'preview')

const mediaLeft = useMediaQuery('(max-width: 1199px)')
const mediaRight = useMediaQuery('(max-width: 899px)')
const leftOpen = ref(false)
const rightOpen = ref(false)

watch([mediaLeft, mediaRight], () => {
  leftOpen.value = false
  rightOpen.value = false
})

function onBlockSelect(key: string): void {
  activeBlock.value = key
  if (mediaLeft.value) leftOpen.value = false
}

function showToast(message: string, duration = 2600): void {
  toast.value = message
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = ''
  }, duration)
}

function loadResume(resumeId: string): void {
  hydrating += 1
  try {
    store.load(resumeId)
    if (store.restored) showToast('已恢复上次编辑的草稿')
    if (store.loadError) showToast('草稿数据损坏，已加载默认内容')
  } finally {
    void nextTick(() => {
      hydrating -= 1
    })
  }
}

interface ExportPayload {
  format: string
  filename: string
  options: { fonts: boolean; links: boolean; compress: boolean }
}

function onExport(payload: ExportPayload): void {
  void runExport(payload)
}

function cancelExport(): void {
  exportCancelled = true
  exporting.value = false
  exportProgress.value = 0
  exportStage.value = ''
  showToast('已取消导出')
}

async function runExport(payload: ExportPayload): Promise<void> {
  if (exporting.value) return
  exporting.value = true
  exportCancelled = false
  exportProgress.value = 10
  exportStage.value = '准备内容…'

  try {
    await sleep(120)
    exportProgress.value = 35
    exportStage.value = '排版分页…'
    await sleep(120)
    if (exportCancelled) return

    const layout = { order: [...store.sectionOrder], hidden: [...store.hiddenSections] }
    const filename = normalizeFilename(payload.filename, payload.format)

    if (payload.format === 'PDF') {
      exportProgress.value = 70
      exportStage.value = '正在打开打印对话框…'
      await sleep(120)
      if (exportCancelled) return

      if (payload.options.compress && store.design.layout !== 'compact') {
        exportStage.value = '压缩排版并重新分页…'
        store.setForceCompact(true)
        await sleep(400)
        if (store.hasOverflow) {
          exportStage.value = '压缩后仍超出单页'
          showToast('压缩后仍超出单页，请精简内容')
          return
        }
      }

      document.documentElement.classList.toggle('print-compact', payload.options.compress)
      document.documentElement.classList.toggle('print-fonts', payload.options.fonts)
      exportProgress.value = 100
      exportStage.value = '已打开打印对话框'
      window.print()
      document.documentElement.classList.remove('print-compact', 'print-fonts')
      dialogOpen.value = false
      showToast('已打开打印对话框，选择「另存为 PDF」即可')
      return
    }

    if (payload.format === '纯文本') {
      const text = buildPlainText(store.resume, payload.options, layout)
      downloadBlob(new Blob([text], { type: 'text/plain;charset=utf-8' }), filename)
    } else {
      exportProgress.value = 60
      exportStage.value = '生成 DOCX…'
      const blob = await buildDocxBlob(store.resume, payload.options, layout)
      downloadBlob(blob, filename)
    }

    exportProgress.value = 100
    dialogOpen.value = false
    showToast(`已下载 ${filename}`)
  } catch {
    exportStage.value = '导出失败'
    showToast('导出失败，请重试')
  } finally {
    store.setForceCompact(false)
    setTimeout(() => {
      exporting.value = false
      exportProgress.value = 0
      exportStage.value = ''
    }, 600)
  }
}

function printResume(): void {
  window.print()
}

function locateKeyword(blockKey: string): void {
  view.value = 'edit'
  activeBlock.value = blockKey
}

function onDrawerLocate(blockKey: string): void {
  locateKeyword(blockKey)
  rightOpen.value = false
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && view.value === 'preview') {
    view.value = 'edit'
    return
  }
  const modifier = event.metaKey || event.ctrlKey
  if (!modifier) return

  if (event.key.toLowerCase() === 'e') {
    event.preventDefault()
    dialogOpen.value = true
    return
  }

  if (event.key.toLowerCase() === 'p' && event.shiftKey) {
    event.preventDefault()
    view.value = view.value === 'preview' ? 'edit' : 'preview'
    return
  }

  if (event.key.toLowerCase() === 's') {
    event.preventDefault()
    void store.save()
    showToast('已保存')
    return
  }

  if (event.key.toLowerCase() === 'z' && !event.shiftKey) {
    event.preventDefault()
    store.undo()
    return
  }

  if ((event.key.toLowerCase() === 'z' && event.shiftKey) || event.key.toLowerCase() === 'y') {
    event.preventDefault()
    store.redo()
  }
}

function onBeforeUnload(event: BeforeUnloadEvent): void {
  if (!store.isDirty) return
  event.preventDefault()
  event.returnValue = ''
}

watch(
  () => route.params.resumeId,
  (resumeId) => loadResume(String(resumeId ?? 'resume-chen')),
)

watch(
  [
    () => store.resume,
    () => store.design,
    () => store.sectionOrder,
    () => store.hiddenSections,
  ],
  () => {
    if (hydrating > 0) return
    store.markDirty()

    if (historyTimer) clearTimeout(historyTimer)
    historyTimer = setTimeout(() => store.commitHistory(), 600)

    if (autosaveTimer) clearTimeout(autosaveTimer)
    autosaveTimer = setTimeout(() => {
      void store.save()
    }, 1500)
  },
  { deep: true },
)

onBeforeRouteLeave(async () => {
  if (!store.isDirty) return true
  const leave = window.confirm('有未保存的修改，确定离开吗？')
  if (leave) await store.save()
  return leave
})

watch(view, (next) => {
  if (next === 'preview') store.setZoom(100)
})

onMounted(() => {
  loadResume(String(route.params.resumeId ?? 'resume-chen'))
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('beforeunload', onBeforeUnload)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('beforeunload', onBeforeUnload)
  if (toastTimer) clearTimeout(toastTimer)
  if (historyTimer) clearTimeout(historyTimer)
  if (autosaveTimer) clearTimeout(autosaveTimer)
  if (store.isDirty) void store.save()
})
</script>

<template>
  <div class="editor" :class="{ 'editor--preview': view === 'preview' }">
    <EditorTopBar
      v-if="view !== 'preview'"
      v-model:view="view"
      @export="dialogOpen = true"
      @share="shareOpen = true"
    />

    <div v-if="view === 'preview'" class="preview-bar">
      <span class="mono">只读预览</span>
      <button type="button" @click="view = 'edit'">退出预览</button>
      <button type="button" class="preview-print" @click="printResume">打印 / 导出 PDF</button>
    </div>

    <div id="editor-panel" class="editor-body" role="tabpanel" aria-label="简历编辑区">
      <EditorBlockPanel v-if="showLeft && !mediaLeft" v-model:active-block="activeBlock" />

      <EditorPaper
        :resume="resume"
        :empty="store.isEmpty"
        @fill="activeBlock = 'basic'"
        @templates="router.push('/templates')"
      />

      <component
        :is="view === 'suggest' ? AtsPanel : EditorInspector"
        v-if="showRight && !mediaRight"
        :active-block="activeBlock"
        @locate="locateKeyword"
      />
    </div>

    <div v-if="showLeft && (mediaLeft || mediaRight)" class="panel-toggles">
      <button v-if="mediaLeft" type="button" @click="leftOpen = true">区块</button>
      <button v-if="mediaRight" type="button" @click="rightOpen = true">属性</button>
    </div>

    <div
      v-if="showLeft && mediaLeft && leftOpen"
      class="drawer-backdrop drawer-backdrop--left"
      @click.self="leftOpen = false"
    >
      <div class="drawer drawer--left">
        <button type="button" class="drawer-close" aria-label="关闭区块面板" @click="leftOpen = false">
          <X :size="14" />
        </button>
        <EditorBlockPanel
          :active-block="activeBlock"
          @update:active-block="onBlockSelect"
        />
      </div>
    </div>

    <div
      v-if="showRight && mediaRight && rightOpen"
      class="drawer-backdrop drawer-backdrop--bottom"
      @click.self="rightOpen = false"
    >
      <div class="drawer drawer--bottom">
        <button type="button" class="drawer-close" aria-label="关闭属性面板" @click="rightOpen = false">
          <X :size="14" />
        </button>
        <component
          :is="view === 'suggest' ? AtsPanel : EditorInspector"
          :active-block="activeBlock"
          @locate="onDrawerLocate"
        />
      </div>
    </div>

    <ShareDialog :open="shareOpen" @close="shareOpen = false" />

    <ExportDialog
      :open="dialogOpen"
      :busy="exporting"
      :progress="exportProgress"
      :stage="exportStage"
      @close="dialogOpen = false"
      @cancel="cancelExport"
      @export="onExport"
    />

    <Transition name="toast">
      <div v-if="toast" class="toast" role="status" aria-live="polite">
        <Check :size="14" />
        {{ toast }}
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.editor {
  display: flex;
  height: 100vh;
  flex-direction: column;
  overflow: hidden;
  background: var(--color-bg);
}

.editor-body {
  display: flex;
  flex: 1;
  min-height: 0;
}

.editor--preview :deep(.canvas) {
  padding-top: 58px;
}

.preview-bar {
  position: fixed;
  top: 14px;
  left: 50%;
  z-index: 30;
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 6px 8px 6px 14px;
  border: 1px solid var(--color-line);
  border-radius: 999px;
  background: var(--color-panel);
  box-shadow: 0 8px 24px rgb(20 23 26 / 10%);
  transform: translateX(-50%);
}

.preview-bar .mono {
  color: var(--color-ink-3);
  font-size: 9px;
}

.preview-bar button {
  padding: 4px 10px;
  border: 1px solid var(--color-line);
  border-radius: 999px;
  background: var(--color-panel-soft);
  color: var(--color-ink-2);
  font-size: 10.5px;
  cursor: pointer;
}

.preview-bar .preview-print {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: #fff;
}

.panel-toggles {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 40;
  display: flex;
  gap: 8px;
}

.panel-toggles button {
  padding: 8px 14px;
  border: 1px solid var(--color-line);
  border-radius: 999px;
  background: var(--color-panel);
  color: var(--color-ink-2);
  font-size: 11px;
  box-shadow: 0 8px 24px rgb(20 23 26 / 12%);
  cursor: pointer;
}

.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 55;
  display: flex;
  background: rgb(20 23 26 / 30%);
}

.drawer-backdrop--left {
  justify-content: flex-start;
}

.drawer-backdrop--bottom {
  align-items: flex-end;
}

.drawer {
  position: relative;
  background: var(--color-panel);
}

.drawer--left {
  height: 100%;
}

.drawer--left :deep(.left-panel) {
  height: 100%;
}

.drawer--bottom {
  width: 100%;
  max-height: 62vh;
  overflow: hidden;
  border-radius: 14px 14px 0 0;
}

.drawer--bottom :deep(.right-panel) {
  width: 100%;
  max-height: 62vh;
  border-left: 0;
  border-top: 1px solid var(--color-line);
}

.drawer-close {
  position: absolute;
  top: 8px;
  right: 10px;
  z-index: 2;
  display: grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: var(--color-panel);
  color: var(--color-ink-3);
  cursor: pointer;
}

@media (max-width: 900px) {
  .editor :deep(.topbar) {
    gap: 8px;
    padding: 8px 10px;
  }
}

.toast {
  position: fixed;
  bottom: 28px;
  left: 50%;
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 10px 16px;
  border-radius: 10px;
  background: var(--color-ink);
  color: var(--color-panel);
  font-size: 12px;
  transform: translateX(-50%);
  box-shadow: 0 12px 32px rgb(20 23 26 / 25%);
}

.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px);
}
</style>
