import { markRaw, reactive, type Component } from 'vue'

export interface DialogConfig {
  dialogProps?: {
    title?: string
    description?: string
    width?: string
  }
  componentProps?: Record<string, unknown>
}

export type DialogResult<T = unknown> = [ok: true, data: T] | [ok: false]

interface DialogRequest {
  id: number
  component: Component
  props: Record<string, unknown>
  config: DialogConfig
  resolve: (result: DialogResult) => void
}

interface DialogState {
  current: DialogRequest | null
  queue: DialogRequest[]
}

export const dialogState = reactive<DialogState>({
  current: null,
  queue: [],
})

let sequence = 0

function nextRequest(): void {
  const next = dialogState.queue.shift()
  dialogState.current = next ?? null
}

/** 结束当前命令式弹窗，并把结果交给调用方的 Promise。 */
export function resolveDialog(result: DialogResult): void {
  const current = dialogState.current
  if (!current) return
  dialogState.current = null
  current.resolve(result)
  nextRequest()
}

export function cancelDialog(): void {
  resolveDialog([false])
}

/** 命令式打开弹窗：不依赖调用方组件树，由全局 DialogHost 渲染。 */
export function openDialog<T = unknown>(
  component: Component,
  props: Record<string, unknown> = {},
  config: DialogConfig = {},
): Promise<DialogResult<T>> {
  return new Promise<DialogResult<T>>((resolve) => {
    const request: DialogRequest = {
      id: ++sequence,
      component: markRaw(component),
      props,
      config,
      resolve: resolve as (result: DialogResult) => void,
    }

    if (dialogState.current) dialogState.queue.push(request)
    else dialogState.current = request
  })
}

function mergeConfig(defaults?: DialogConfig, config?: DialogConfig): DialogConfig {
  return {
    dialogProps: { ...defaults?.dialogProps, ...config?.dialogProps },
    componentProps: { ...defaults?.componentProps, ...config?.componentProps },
  }
}

/** React 版 useDialog 的 Vue 对应：open(props, config) 返回 [ok, data]。 */
export function useDialog(component: Component, defaults?: DialogConfig) {
  function open<T = unknown>(
    props: Record<string, unknown> = {},
    config?: DialogConfig,
  ): Promise<DialogResult<T>> {
    return openDialog<T>(
      component,
      { ...defaults?.componentProps, ...props },
      mergeConfig(defaults, config),
    )
  }

  return {
    open,
    close: cancelDialog,
  }
}
