<script setup lang="ts">
import { computed, onBeforeUnmount, reactive, ref } from 'vue'

import { Check } from '@lucide/vue'

import ExportDialog from '@/components/ExportDialog.vue'
import EditorBlockPanel from '@/components/editor/EditorBlockPanel.vue'
import EditorInspector from '@/components/editor/EditorInspector.vue'
import EditorPaper from '@/components/editor/EditorPaper.vue'
import EditorTopBar from '@/components/editor/EditorTopBar.vue'
import { editorResume } from '@/data/mock'

type EditorView = 'edit' | 'preview' | 'suggest'

const resume = reactive(structuredClone(editorResume))
const experience = resume.experiences[0]!

const view = ref<EditorView>('edit')
const activeBlock = ref('工作经历')
const dialogOpen = ref(false)
const toast = ref('')
let toastTimer: ReturnType<typeof setTimeout> | undefined

const showLeft = computed(() => view.value !== 'preview')
const showRight = computed(() => view.value !== 'preview')

function applySuggestion(text: string): void {
  const rest = experience.description.split('\n').slice(1).join('\n')
  experience.description = rest ? `${text}\n${rest}` : text
}

function onExport(payload: { format: string; filename: string }): void {
  dialogOpen.value = false
  const extension = payload.format === '纯文本' ? 'txt' : payload.format.toLowerCase()
  toast.value = `已生成 ${payload.filename}.${extension}`
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = ''
  }, 2600)
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>

<template>
  <div class="editor">
    <EditorTopBar v-model:view="view" @export="dialogOpen = true" />

    <div class="editor-body">
      <EditorBlockPanel v-if="showLeft" v-model:active-block="activeBlock" />

      <EditorPaper :resume="resume" />

      <EditorInspector
        v-if="showRight"
        :experience="experience"
        :others="resume.experiences.slice(1)"
        @apply-suggestion="applySuggestion"
      />
    </div>

    <ExportDialog :open="dialogOpen" @close="dialogOpen = false" @export="onExport" />

    <Transition name="toast">
      <div v-if="toast" class="toast">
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
