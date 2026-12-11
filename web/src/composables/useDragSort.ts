import { ref } from 'vue'

/** 列表项拖拽排序：把 dragstart/dragover/drop 的距离与落点状态集中管理。 */
export function useDragSort(onMove: (from: number, to: number) => void) {
  const dragIndex = ref<number | null>(null)
  const overIndex = ref<number | null>(null)

  function onDragStart(index: number, event: DragEvent): void {
    dragIndex.value = index
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = 'move'
      event.dataTransfer.setData('text/plain', String(index))
    }
  }

  function onDragOver(index: number, event: DragEvent): void {
    event.preventDefault()
    overIndex.value = index
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'move'
  }

  function onDrop(index: number, event: DragEvent): void {
    event.preventDefault()
    if (dragIndex.value !== null && dragIndex.value !== index) {
      onMove(dragIndex.value, index)
    }
    reset()
  }

  function reset(): void {
    dragIndex.value = null
    overIndex.value = null
  }

  return {
    dragIndex,
    overIndex,
    onDragStart,
    onDragOver,
    onDrop,
    onDragEnd: reset,
  }
}
