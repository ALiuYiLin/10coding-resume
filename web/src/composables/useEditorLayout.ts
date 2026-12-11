import { watch } from 'vue'

import { useMediaQuery } from '@/composables/useMediaQuery'
import { useEditorUiStore } from '@/stores/editor-ui'

/** 编辑器断点与抽屉的单一来源；页面只调用一次。 */
export function useEditorLayout(): void {
  const ui = useEditorUiStore()
  const compactLeft = useMediaQuery('(max-width: 1199px)')
  const compactRight = useMediaQuery('(max-width: 899px)')

  watch(
    [compactLeft, compactRight],
    ([left, right]) => ui.setBreakpoints(left, right),
    { immediate: true },
  )
}
