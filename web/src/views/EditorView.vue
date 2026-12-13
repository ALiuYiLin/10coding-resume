<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import ExportDialog from '@/components/ExportDialog.vue'
import AtsPanel from '@/components/editor/inspector/AtsPanel.vue'
import EditorBlockPanel from '@/components/editor/structure/EditorBlockPanel.vue'
import EditorDrawers from '@/components/editor/shell/EditorDrawers.vue'
import EditorInspector from '@/components/editor/inspector/EditorInspector.vue'
import EditorPaper from '@/components/editor/canvas/EditorPaper.vue'
import EditorStatusBar from '@/components/editor/shell/EditorStatusBar.vue'
import EditorTopBar from '@/components/editor/shell/EditorTopBar.vue'
import PreviewBar from '@/components/editor/shell/PreviewBar.vue'
import { useEditorDraft } from '@/composables/useEditorDraft'
import { useEditorLayout } from '@/composables/useEditorLayout'
import { useEditorLeaveGuard } from '@/composables/useEditorLeaveGuard'
import { useEditorShortcuts } from '@/composables/useEditorShortcuts'
import { useEditorUiStore, useResumeStore } from '@/stores'

const store = useResumeStore()
const ui = useEditorUiStore()
const router = useRouter()
const route = useRoute()

useEditorDraft()
useEditorLayout()
useEditorShortcuts()
useEditorLeaveGuard()

onMounted(() => {
  if (route.query.preview === '1') ui.setView('preview')
})
</script>

<template>
  <div class="editor" :class="{ 'editor--preview': ui.isPreview }">
    <EditorTopBar v-if="!ui.isPreview" />
    <PreviewBar v-if="ui.isPreview" />

    <div id="editor-panel" class="editor-body" role="tabpanel" aria-label="简历编辑区">
      <EditorBlockPanel v-if="ui.showLeft && !ui.compactLeft" />

      <EditorPaper
        :resume="store.resume"
        :empty="store.isEmpty"
        @fill="ui.setActiveBlock('basic')"
        @templates="router.push('/templates')"
      />

      <component
        :is="ui.view === 'suggest' ? AtsPanel : EditorInspector"
        v-if="ui.showRight && !ui.compactRight"
      />
    </div>

    <EditorStatusBar v-if="!ui.isPreview" />
    <EditorDrawers />
    <ExportDialog />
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
