import { defineStore } from 'pinia'

export type Theme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'resume:theme'

function readStoredTheme(): Theme | null {
  const stored = globalThis.localStorage?.getItem(THEME_STORAGE_KEY)
  return stored === 'light' || stored === 'dark' ? stored : null
}

function prefersDark(): boolean {
  return globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

/**
 * 应用级 UI 状态：主题、导航栏折叠。
 * 只放“跨页面共享且非服务端数据”的东西。
 */
export const useAppStore = defineStore('app', {
  state: () => ({
    theme: 'light' as Theme,
    navOpen: false,
  }),

  getters: {
    isDark: (state) => state.theme === 'dark',
  },

  actions: {
    /** 首次挂载时调用：按 storage → 系统偏好 → 默认值 的顺序决定主题。 */
    initTheme() {
      this.setTheme(readStoredTheme() ?? (prefersDark() ? 'dark' : 'light'))
    },

    setTheme(theme: Theme) {
      this.theme = theme
      document.documentElement.dataset['theme'] = theme
      globalThis.localStorage?.setItem(THEME_STORAGE_KEY, theme)
    },

    toggleTheme() {
      this.setTheme(this.isDark ? 'light' : 'dark')
    },

    toggleNav() {
      this.navOpen = !this.navOpen
    },

    closeNav() {
      this.navOpen = false
    },
  },
})
