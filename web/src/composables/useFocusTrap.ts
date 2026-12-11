import { nextTick, onBeforeUnmount, watch, type Ref } from 'vue'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** 对话框焦点陷阱：打开时聚焦首个可交互元素，Tab 在内部循环，关闭后还原焦点。 */
export function useFocusTrap(active: Ref<boolean>, container: Ref<HTMLElement | undefined>) {
  let previous: HTMLElement | null = null
  let listening = false

  const onKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Tab' || !active.value) return
    const root = container.value
    if (!root) return
    const nodes = [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
      (node) => node.offsetParent !== null || node === document.activeElement,
    )
    if (nodes.length === 0) return
    const first = nodes[0]
    const last = nodes[nodes.length - 1]
    if (!first || !last) return

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  watch(
    active,
    async (open) => {
      if (open) {
        previous = document.activeElement as HTMLElement | null
        await nextTick()
        const root = container.value
        const preferred = root?.querySelector<HTMLElement>('[data-autofocus]')
        const first = preferred ?? root?.querySelector<HTMLElement>(FOCUSABLE)
        first?.focus()
        if (!listening) {
          document.addEventListener('keydown', onKeydown)
          listening = true
        }
      } else {
        if (listening) {
          document.removeEventListener('keydown', onKeydown)
          listening = false
        }
        previous?.focus()
        previous = null
      }
    },
    { immediate: true, flush: 'post' },
  )

  onBeforeUnmount(() => {
    if (listening) document.removeEventListener('keydown', onKeydown)
  })
}
