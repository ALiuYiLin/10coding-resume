import { defineStore } from 'pinia'

export interface SessionUser {
  id: string
  name: string
  email: string
}

const TOKEN_KEY = 'resume:token'
const USER_KEY = 'resume:user'

function readUser(): SessionUser | null {
  const raw = globalThis.localStorage?.getItem(USER_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw) as SessionUser
  } catch {
    return null
  }
}

/**
 * 登录态：token + 当前用户。
 * 只放跨页面共享的会话信息，表单等局部状态留在组件里。
 */
export const useSessionStore = defineStore('session', {
  state: () => ({
    token: globalThis.localStorage?.getItem(TOKEN_KEY) ?? '',
    user: readUser(),
  }),

  getters: {
    isAuthenticated: (state) => state.token.length > 0,
  },

  actions: {
    setSession(token: string, user: SessionUser) {
      this.token = token
      this.user = user
      globalThis.localStorage?.setItem(TOKEN_KEY, token)
      globalThis.localStorage?.setItem(USER_KEY, JSON.stringify(user))
    },

    clearSession() {
      this.token = ''
      this.user = null
      globalThis.localStorage?.removeItem(TOKEN_KEY)
      globalThis.localStorage?.removeItem(USER_KEY)
    },
  },
})
