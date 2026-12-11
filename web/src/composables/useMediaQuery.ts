import { onBeforeUnmount, onMounted, ref } from 'vue'

/** 响应式断点：返回 matchMedia 的实时结果，供抽屉开关使用。 */
export function useMediaQuery(query: string) {
  const matches = ref(false)
  let media: MediaQueryList | undefined

  const update = (): void => {
    matches.value = media?.matches ?? false
  }

  onMounted(() => {
    media = window.matchMedia(query)
    update()
    media.addEventListener('change', update)
  })

  onBeforeUnmount(() => {
    media?.removeEventListener('change', update)
  })

  return matches
}
