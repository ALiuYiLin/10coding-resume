import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useToastStore = defineStore('toast', () => {
  const message = ref('')
  let timer: ReturnType<typeof setTimeout> | undefined

  function show(text: string, duration = 2600): void {
    message.value = text
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      message.value = ''
    }, duration)
  }

  function clear(): void {
    if (timer) clearTimeout(timer)
    message.value = ''
  }

  return { message, show, clear }
})
