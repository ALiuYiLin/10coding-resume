import { computed, ref, watch, type ComputedRef } from 'vue'

import { useResumeStore } from '../stores'

import { confirm } from './useConfirm'

import { useDragSort } from './useDragSort'

/** 条目列表的通用编辑逻辑：新增、删除、上下移动、拖拽排序与选中索引。 */
export function useEntryEditor<T>(
  items: ComputedRef<T[]>,
  create: () => T,
  confirmText: string,
) {
  const store = useResumeStore()
  const index = ref(0)
  const current = computed(() => items.value[index.value])

  watch(
    () => items.value.length,
    (length) => {
      if (index.value > length - 1) index.value = Math.max(0, length - 1)
    },
  )

  function add(): void {
    items.value.push(create())
    index.value = items.value.length - 1
    store.markDirty()
  }

  async function remove(): Promise<void> {
    if (!current.value) return
    const ok = await confirm({
      title: confirmText,
      confirmText: '删除',
      tone: 'danger',
    })
    if (!ok) return
    items.value.splice(index.value, 1)
    index.value = Math.max(0, index.value - 1)
    store.markDirty()
  }

  function move(direction: -1 | 1): void {
    const target = index.value + direction
    if (target < 0 || target >= items.value.length) return
    const [item] = items.value.splice(index.value, 1)
    if (!item) return
    items.value.splice(target, 0, item)
    index.value = target
    store.markDirty()
  }

  function moveTo(from: number, to: number): void {
    if (from === to || from < 0 || to < 0 || from >= items.value.length || to >= items.value.length) {
      return
    }
    const [item] = items.value.splice(from, 1)
    if (!item) return
    items.value.splice(to, 0, item)
    index.value = to
    store.markDirty()
  }

  return {
    index,
    current,
    add,
    remove,
    move,
    moveTo,
    ...useDragSort(moveTo),
  }
}
