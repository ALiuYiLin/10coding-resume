<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import { Check } from '@lucide/vue'
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router'

import ExportDialog from '@/components/ExportDialog.vue'
import EditorBlockPanel from '@/components/editor/EditorBlockPanel.vue'
import EditorInspector from '@/components/editor/EditorInspector.vue'
import EditorPaper from '@/components/editor/EditorPaper.vue'
import EditorTopBar from '@/components/editor/EditorTopBar.vue'
import { useResumeStore } from '@/stores'

type EditorView = 'edit' | 'preview' | 'suggest'

const store = useResumeStore()
const route = useRoute()
const router = useRouter()

const view = ref<EditorView>('edit')
const activeBlock = ref('experience')
const dialogOpen = ref(false)
const toast = ref('')

let toastTimer: ReturnType<typeof setTimeout> | undefined
let historyTimer: ReturnType<typeof setTimeout> | undefined
let autosaveTimer: ReturnType<typeof setTimeout> | undefined
let hydrating = 0

const resume = computed(() => store.resume)

const showLeft = computed(() => view.value !== 'preview')
const showRight = computed(() => view.value !== 'preview')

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

function onExport(payload: { format: string; filename: string }): void {
  dialogOpen.value = false
  const extension = payload.format === '纯文本' ? 'txt' : payload.format.toLowerCase()
  showToast(`已生成 ${payload.filename}.${extension}`)
}

function onKeydown(event: KeyboardEvent): void {
  const modifier = event.metaKey || event.ctrlKey
  if (!modifier) return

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
  <div class="editor">
    <EditorTopBar v-model:view="view" @export="dialogOpen = true" />

    <div class="editor-body">
      <EditorBlockPanel v-if="showLeft" v-model:active-block="activeBlock" />

      <EditorPaper
        :resume="resume"
        :empty="store.isEmpty"
        @fill="activeBlock = 'basic'"
        @templates="router.push('/templates')"
      />

      <EditorInspector v-if="showRight" :active-block="activeBlock" />
    </div>

    <ExportDialog :open="dialogOpen" @close="dialogOpen = false" @export="onExport" />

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
