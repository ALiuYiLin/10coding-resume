import { onBeforeRouteLeave } from 'vue-router'

import { confirm } from '@/composables/useConfirm'
import { useResumeStore } from '@/stores'

/** 未保存时离开编辑器前的确认与保存。 */
export function useEditorLeaveGuard(): void {
  const store = useResumeStore()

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
}
