import type { Router } from 'vue-router'

import { pinia, useSessionStore } from '@/stores'

/**
 * 全局路由守卫：标题同步 + 登录态拦截。
 * 需要登录的页面在路由 meta 里声明 `requiresAuth: true`。
 */
export function setupRouterGuards(router: Router): void {
  router.beforeEach((to) => {
    if (!to.meta.requiresAuth) return true

    const session = useSessionStore(pinia)
    if (session.isAuthenticated) return true

    return { name: 'home', query: { redirect: to.fullPath } }
  })

  router.afterEach((to) => {
    const title = to.meta.title
    document.title = title ? `${title} · 10coding Resume` : '10coding Resume'
  })
}
