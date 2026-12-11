<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'


import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router'

import ExportDialog from '@/components/ExportDialog.vue'
import EditorBlockPanel from '@/components/editor/EditorBlockPanel.vue'
import EditorDrawers from '@/components/editor/EditorDrawers.vue'
import EditorToast from '@/components/editor/EditorToast.vue'
import PreviewBar from '@/components/editor/PreviewBar.vue'
import AtsPanel from '@/components/editor/AtsPanel.vue'
import EditorInspector from '@/components/editor/EditorInspector.vue'
import EditorPaper from '@/components/editor/EditorPaper.vue'
import ShareDialog from '@/components/ShareDialog.vue'
import EditorTopBar from '@/components/editor/EditorTopBar.vue'
import { confirm } from '@/composables/useConfirm'
import { useEditorExport } from '@/composables/useEditorExport'
import { useMediaQuery } from '@/composables/useMediaQuery'
import { useResumeStore } from '@/stores'

type EditorView = 'edit' | 'preview' | 'suggest'

const store = useResumeStore()
const route = useRoute()
const router = useRouter()

const view = ref<EditorView>('edit')
const activeBlock = ref('experience')
const shareOpen = ref(false)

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

const { dialogOpen, exporting, exportProgress, exportStage, onExport, cancelExport } =
  useEditorExport(showToast)

function printResume(): void {
  window.print()
}

function locateKeyword(blockKey: string): void {
  view.value = 'edit'
  activeBlock.value = blockKey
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
  const leave = await confirm({
    title: '有未保存的修改，确定离开吗？',
    description: '离开前会先保存当前草稿。',
    confirmText: '保存并离开',
  })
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

    <PreviewBar v-if="view === 'preview'" @exit="view = 'edit'" @print="printResume" />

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

    <EditorDrawers
      v-model:left-open="leftOpen"
      v-model:right-open="rightOpen"
      :media-left="mediaLeft"
      :media-right="mediaRight"
      :show-left="showLeft"
      :show-right="showRight"
      :active-block="activeBlock"
      :view="view"
      @update:active-block="onBlockSelect"
      @locate="locateKeyword"
    />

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

    <EditorToast :message="toast" />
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

@media (max-width: 900px) {
  .editor :deep(.topbar) {
    gap: 8px;
    padding: 8px 10px;
  }
}

</style>
