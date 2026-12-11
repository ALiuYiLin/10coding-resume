import { defineStore } from 'pinia'

import { editorResume, type EditorResume } from '@/data/mock'

export type SaveState = 'saved' | 'saving' | 'dirty' | 'error'

interface DraftPayload {
  version: number
  resume: EditorResume
  savedAt: number
}

const DRAFT_PREFIX = 'resume:draft:'
const DRAFT_VERSION = 1
const HISTORY_LIMIT = 60

const clone = (resume: EditorResume): EditorResume => JSON.parse(JSON.stringify(resume)) as EditorResume
const draftKey = (id: string): string => `${DRAFT_PREFIX}${id}`

export const useResumeStore = defineStore('resume', {
  state: () => ({
    id: '',
    resume: clone(editorResume) as EditorResume,
    savedAt: 0,
    saveState: 'saved' as SaveState,
    restored: false,
    history: [] as EditorResume[],
    historyIndex: -1,
    pageCount: 1,
    pageIndex: 0,
    hasOverflow: false,
    zoom: 70,
  }),

  getters: {
    isDirty: (state) => state.saveState === 'dirty' || state.saveState === 'error',
    canUndo: (state) => state.historyIndex > 0,
    canRedo: (state) => state.historyIndex < state.history.length - 1,
  },

  actions: {
    load(id: string) {
      this.id = id || 'resume-chen'
      const raw = globalThis.localStorage?.getItem(draftKey(this.id))
      this.restored = false

      if (raw) {
        try {
          const draft = JSON.parse(raw) as DraftPayload
          if (draft?.version === DRAFT_VERSION && draft.resume?.experiences) {
            this.resume = draft.resume
            this.savedAt = draft.savedAt
            this.restored = true
            this.resetHistory()
            this.saveState = 'saved'
            return
          }
        } catch {
          /* 损坏的草稿直接忽略 */
        }
      }

      this.resume = clone(editorResume)
      this.savedAt = Date.now()
      this.resetHistory()
      this.saveState = 'saved'
    },

    resetHistory() {
      this.history = [clone(this.resume)]
      this.historyIndex = 0
    },

    markDirty() {
      if (this.saveState !== 'saving') this.saveState = 'dirty'
    },

    /** 把当前内容压入历史栈；与栈顶相同则忽略（输入合并由调用方防抖）。 */
    commitHistory() {
      const current = JSON.stringify(this.resume)
      const last = this.history[this.historyIndex]
      if (last && JSON.stringify(last) === current) return

      this.history = this.history.slice(0, this.historyIndex + 1)
      this.history.push(clone(this.resume))

      if (this.history.length > HISTORY_LIMIT) {
        this.history.shift()
      }
      this.historyIndex = this.history.length - 1
    },

    undo() {
      if (!this.canUndo) return
      this.historyIndex -= 1
      this.resume = clone(this.history[this.historyIndex]!)
      this.saveState = 'dirty'
    },

    redo() {
      if (!this.canRedo) return
      this.historyIndex += 1
      this.resume = clone(this.history[this.historyIndex]!)
      this.saveState = 'dirty'
    },

    async save() {
      if (this.saveState === 'saving') return
      this.saveState = 'saving'

      try {
        const payload: DraftPayload = {
          version: DRAFT_VERSION,
          resume: clone(this.resume),
          savedAt: Date.now(),
        }
        globalThis.localStorage?.setItem(draftKey(this.id), JSON.stringify(payload))
        this.savedAt = payload.savedAt
        this.saveState = 'saved'
      } catch {
        this.saveState = 'error'
      }
    },

    setPagination(pageCount: number, hasOverflow: boolean) {
      this.pageCount = Math.max(1, pageCount)
      this.hasOverflow = hasOverflow
      if (this.pageIndex > this.pageCount - 1) this.pageIndex = this.pageCount - 1
    },

    setPageIndex(index: number) {
      this.pageIndex = Math.min(Math.max(0, index), this.pageCount - 1)
    },

    setZoom(zoom: number) {
      this.zoom = Math.min(150, Math.max(50, Math.round(zoom)))
    },
  },
})
