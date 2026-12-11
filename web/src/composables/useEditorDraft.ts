import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'

import { useResumeStore } from '@/stores'
import { useToastStore } from '@/stores/toast'

/** 编辑器文档生命周期：加载、防抖历史、自动保存与离开时 flush。 */
export function useEditorDraft(): void {
  const store = useResumeStore()
  const toast = useToastStore()
  const route = useRoute()

  let hydrating = 0
  let historyTimer: ReturnType<typeof setTimeout> | undefined
  let autosaveTimer: ReturnType<typeof setTimeout> | undefined

  function load(resumeId: string): void {
    hydrating += 1
    try {
      store.load(resumeId)
      if (store.restored) toast.show('已恢复上次编辑的草稿')
      if (store.loadError) toast.show('草稿数据损坏，已加载默认内容')
    } finally {
      void nextTick(() => {
        hydrating -= 1
      })
    }
  }

  watch(
    () => route.params.resumeId,
    (resumeId) => load(String(resumeId ?? 'resume-chen')),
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

  onMounted(() => {
    load(String(route.params.resumeId ?? 'resume-chen'))
  })

  onBeforeUnmount(() => {
    if (historyTimer) clearTimeout(historyTimer)
    if (autosaveTimer) clearTimeout(autosaveTimer)
    if (store.isDirty) void store.save()
  })
}
