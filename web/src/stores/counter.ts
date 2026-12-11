import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

/**
 * 脚手架示例 store：演示 setup 写法与 Pinia 组合式 API。
 * 接入真实业务后可以删除，或替换成 `resume` / `user` 等 store。
 */
export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubled = computed(() => count.value * 2)

  function increment() {
    count.value += 1
  }

  function reset() {
    count.value = 0
  }

  return { count, doubled, increment, reset }
})
