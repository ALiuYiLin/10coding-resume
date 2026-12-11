import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import { useResumeStore } from './resume'

export type EditorViewMode = 'edit' | 'preview' | 'suggest'

export const useEditorUiStore = defineStore('editor-ui', () => {
  const resumeStore = useResumeStore()

  const view = ref<EditorViewMode>('edit')
  const activeBlock = ref('experience')
  const compactLeft = ref(false)
  const compactRight = ref(false)
  const leftOpen = ref(false)
  const rightOpen = ref(false)

  const isPreview = computed(() => view.value === 'preview')
  const showLeft = computed(() => view.value !== 'preview')
  const showRight = computed(() => view.value !== 'preview')

  function setView(next: EditorViewMode): void {
    if (next === view.value) return
    view.value = next
    leftOpen.value = false
    rightOpen.value = false
    if (next === 'preview') resumeStore.setZoom(100)
  }

  function togglePreview(): void {
    setView(view.value === 'preview' ? 'edit' : 'preview')
  }

  function setActiveBlock(key: string): void {
    activeBlock.value = key
    if (compactLeft.value) leftOpen.value = false
  }

  function locate(key: string): void {
    setView('edit')
    setActiveBlock(key)
  }

  function setBreakpoints(left: boolean, right: boolean): void {
    compactLeft.value = left
    compactRight.value = right
    leftOpen.value = false
    rightOpen.value = false
  }

  function openLeft(): void {
    leftOpen.value = true
  }

  function openRight(): void {
    rightOpen.value = true
  }

  function closeDrawers(): void {
    leftOpen.value = false
    rightOpen.value = false
  }

  return {
    view,
    activeBlock,
    compactLeft,
    compactRight,
    leftOpen,
    rightOpen,
    isPreview,
    showLeft,
    showRight,
    setView,
    togglePreview,
    setActiveBlock,
    locate,
    setBreakpoints,
    openLeft,
    openRight,
    closeDrawers,
  }
})
