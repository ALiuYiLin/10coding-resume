import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

import DashboardView from '@/views/DashboardView.vue'
import { setupRouterGuards } from './guards'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    /** 为 true 时由 router/guards.ts 的登录守卫拦截 */
    requiresAuth?: boolean
    /** blank：无侧边栏的全屏布局（编辑器等） */
    layout?: 'default' | 'blank'
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardView,
    meta: { title: '工作台' },
  },
  {
    path: '/resumes',
    name: 'resumes',
    component: () => import('@/views/ResumesView.vue'),
    meta: { title: '我的简历' },
  },
  {
    path: '/editor/:resumeId?',
    name: 'editor',
    component: () => import('@/views/EditorView.vue'),
    meta: { title: '编辑器', layout: 'blank' },
  },
  {
    path: '/share/:token',
    name: 'share',
    component: () => import('@/views/SharedResumeView.vue'),
    meta: { title: '分享预览', layout: 'blank' },
  },
  {
    path: '/templates',
    name: 'templates',
    component: () => import('@/views/TemplatesView.vue'),
    meta: { title: '模板库' },
  },
  {
    path: '/applications',
    name: 'applications',
    component: () => import('@/views/ApplicationsView.vue'),
    meta: { title: '投递进度' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: '页面不存在' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

setupRouterGuards(router)

export default router
