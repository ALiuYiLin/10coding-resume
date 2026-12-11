import { ref, shallowRef } from 'vue'

export interface UseAsyncOptions<T> {
  /** 创建后立即执行一次 */
  immediate?: boolean
  /** 初始数据，避免模板里判空 */
  initialData?: T
}

/**
 * 异步任务的最小状态机：data / error / pending + execute。
 * 页面里加载数据用它，避免每个页面重复写 try/catch/loading。
 * 并发时只保留最后一次请求的结果。
 */
export function useAsync<T>(task: () => Promise<T>, options: UseAsyncOptions<T> = {}) {
  const data = shallowRef<T | undefined>(options.initialData)
  const error = shallowRef<unknown>()
  const pending = ref(false)
  let requestId = 0

  async function execute(): Promise<T | undefined> {
    const id = ++requestId
    pending.value = true
    error.value = undefined

    try {
      const result = await task()
      if (id === requestId) data.value = result
      return result
    } catch (reason) {
      if (id === requestId) error.value = reason
      return undefined
    } finally {
      if (id === requestId) pending.value = false
    }
  }

  if (options.immediate) void execute()

  return { data, error, pending, execute }
}
