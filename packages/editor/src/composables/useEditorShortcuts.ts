import { onBeforeUnmount, onMounted } from 'vue'

import { useEditorUiStore } from '../stores/editor-ui'
import { useExportStore } from '../stores/export'
import { useResumeStore } from '../stores'
import { useToastStore } from '../stores/toast'

/** 编辑器全局快捷键与浏览器关闭提示。 */
export function useEditorShortcuts(): void {
  const store = useResumeStore()
  const ui = useEditorUiStore()
  const exportStore = useExportStore()
  const toast = useToastStore()

  function onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && ui.isPreview) {
      ui.setView('edit')
      return
    }
    const modifier = event.metaKey || event.ctrlKey
    if (!modifier) return

    if (event.key.toLowerCase() === 'e') {
      event.preventDefault()
      exportStore.open()
      return
    }

    if (event.key.toLowerCase() === 'p' && event.shiftKey) {
      event.preventDefault()
      ui.togglePreview()
      return
    }

    if (event.key.toLowerCase() === 's') {
      event.preventDefault()
      void store.save()
      toast.show('已保存')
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

  onMounted(() => {
    window.addEventListener('keydown', onKeydown)
    window.addEventListener('beforeunload', onBeforeUnload)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('keydown', onKeydown)
    window.removeEventListener('beforeunload', onBeforeUnload)
  })
}
