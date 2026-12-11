import { createPinia } from 'pinia'

/**
 * 全局 Pinia 实例：在 main.ts 中注册，store 内可直接使用。
 * 单测里也可以 `createTestingPinia` 覆盖它。
 */
export const pinia = createPinia()

export { useAppStore } from './app'
export { useCounterStore } from './counter'
export { useSessionStore } from './session'
export type { SessionUser } from './session'
