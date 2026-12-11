/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 后端 API 前缀，默认 `/api`（由 vite 代理或同源网关转发） */
  readonly VITE_API_BASE_URL?: string
}
