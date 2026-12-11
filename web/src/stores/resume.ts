import { defineStore } from 'pinia'

import { editorResume, type EditorResume } from '@/data/mock'
import { customSectionKey, defaultSectionOrder } from '@/lib/resume-pagination'
import { validateResume } from '@/lib/validation'

export type SaveState = 'saved' | 'saving' | 'dirty' | 'error'

interface DraftPayload {
  version: number
  resume: EditorResume
  layout: { order: string[]; hidden: string[] }
  design: { font: 'inter' | 'source'; layout: 'single' | 'two-col' | 'compact'; accent: string }
  savedAt: number
}

const DRAFT_PREFIX = 'resume:draft:'
const DRAFT_VERSION = 3
const HISTORY_LIMIT = 60

const clone = (resume: EditorResume): EditorResume => JSON.parse(JSON.stringify(resume)) as EditorResume
const draftKey = (id: string): string => `${DRAFT_PREFIX}${id}`
const KNOWN_RESUME_IDS = ['resume-chen', 'resume-pm', 'resume-en', 'resume-ops']

function blankResume(): EditorResume {
  const resume = clone(editorResume)
  resume.name = ''
  resume.headline = ''
  resume.contact = ''
  resume.summary = ''
  resume.targetRole = ''
  resume.targetCompanies = ''
  resume.experiences = []
  resume.projects = []
  resume.education = []
  resume.awards = []
  resume.skills = ''
  resume.languages = ''
  resume.customSections = []
  return resume
}

export const useResumeStore = defineStore('resume', {
  state: () => ({
    id: '',
    resume: clone(editorResume) as EditorResume,
    savedAt: 0,
    saveState: 'saved' as SaveState,
    restored: false,
    loadError: false,
    history: [] as EditorResume[],
    historyIndex: -1,
    pageCount: 1,
    pageIndex: 0,
    hasOverflow: false,
    zoom: 70,
    forceCompact: false,
    readonly: false,
    sectionOrder: [] as string[],
    hiddenSections: [] as string[],
    design: {
      font: 'inter' as 'inter' | 'source',
      layout: 'single' as 'single' | 'two-col' | 'compact',
      accent: '#14584a',
    },
  }),

  getters: {
    isDirty: (state) => state.saveState === 'dirty' || state.saveState === 'error',
    canUndo: (state) => state.historyIndex > 0,
    canRedo: (state) => state.historyIndex < state.history.length - 1,
    issues: (state) => validateResume(state.resume),
    isEmpty: (state) =>
      !state.resume.name.trim() &&
      state.resume.experiences.length === 0 &&
      state.resume.projects.length === 0 &&
      state.resume.education.length === 0 &&
      state.resume.awards.length === 0 &&
      !state.resume.summary.trim(),
  },

  actions: {
    load(id: string) {
      this.readonly = false
      this.id = id || 'resume-chen'
      const raw = globalThis.localStorage?.getItem(draftKey(this.id))
      this.restored = false

      if (raw) {
        try {
          const draft = JSON.parse(raw) as DraftPayload
          if (draft?.version === DRAFT_VERSION && draft.resume?.experiences) {
            this.resume = draft.resume
            this.sectionOrder = draft.layout?.order ?? defaultSectionOrder(draft.resume)
            this.hiddenSections = draft.layout?.hidden ?? []
            this.design = draft.design ?? this.design
            this.savedAt = draft.savedAt
            this.restored = true
            this.resetHistory()
            this.saveState = 'saved'
            return
          }
        } catch {
          this.loadError = true
        }
      }

      this.resume = KNOWN_RESUME_IDS.includes(this.id) ? clone(editorResume) : blankResume()
      this.sectionOrder = defaultSectionOrder(this.resume)
      this.hiddenSections = []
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
          layout: { order: [...this.sectionOrder], hidden: [...this.hiddenSections] },
          design: { ...this.design },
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

    setDesign(patch: Partial<{ font: 'inter' | 'source'; layout: 'single' | 'two-col' | 'compact'; accent: string }>) {
      this.design = { ...this.design, ...patch }
      this.saveState = 'dirty'
    },

    toggleSection(key: string) {
      const index = this.hiddenSections.indexOf(key)
      if (index >= 0) this.hiddenSections.splice(index, 1)
      else this.hiddenSections.push(key)
      this.saveState = 'dirty'
    },

    moveSection(key: string, direction: -1 | 1) {
      const index = this.sectionOrder.indexOf(key)
      const target = index + direction
      if (index < 0 || target < 0 || target >= this.sectionOrder.length) return
      const [item] = this.sectionOrder.splice(index, 1)
      if (!item) return
      this.sectionOrder.splice(target, 0, item)
      this.saveState = 'dirty'
    },

    addCustomSection(): string {
      const id = `custom-${Date.now()}`
      this.resume.customSections.push({ id, title: '自定义区块', content: '' })
      this.sectionOrder.push(customSectionKey(id))
      this.saveState = 'dirty'
      return customSectionKey(id)
    },

    removeCustomSection(key: string) {
      const id = key.slice('custom:'.length)
      this.resume.customSections = this.resume.customSections.filter((item) => item.id !== id)
      this.sectionOrder = this.sectionOrder.filter((item) => item !== key)
      this.hiddenSections = this.hiddenSections.filter((item) => item !== key)
      this.saveState = 'dirty'
    },

    setForceCompact(value: boolean) {
      this.forceCompact = value
    },

    setZoom(zoom: number) {
      this.zoom = Math.min(150, Math.max(50, Math.round(zoom)))
    },

    createShareLink(): { url: string; expiresAt: number } {
      const token = globalThis.crypto?.randomUUID?.() ?? `share-${Date.now()}`
      const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000
      const payload = {
        resume: clone(this.resume),
        design: { ...this.design },
        layout: { order: [...this.sectionOrder], hidden: [...this.hiddenSections] },
        expiresAt,
      }
      globalThis.localStorage?.setItem(`resume:share:${token}`, JSON.stringify(payload))
      const origin = globalThis.location?.origin ?? ''
      return { url: `${origin}/share/${token}`, expiresAt }
    },

    loadShare(token: string): 'ok' | 'expired' | 'invalid' {
      const raw = globalThis.localStorage?.getItem(`resume:share:${token}`)
      if (!raw) return 'invalid'
      try {
        const payload = JSON.parse(raw) as {
          resume?: EditorResume
          design?: {
            font: 'inter' | 'source'
            layout: 'single' | 'two-col' | 'compact'
            accent: string
          }
          layout?: { order: string[]; hidden: string[] }
          expiresAt?: number
        }
        if (!payload.resume) return 'invalid'
        if (!payload.expiresAt || payload.expiresAt < Date.now()) return 'expired'
        this.resume = payload.resume
        this.design = payload.design ?? this.design
        this.sectionOrder = payload.layout?.order ?? defaultSectionOrder(payload.resume)
        this.hiddenSections = payload.layout?.hidden ?? []
        this.readonly = true
        this.resetHistory()
        this.saveState = 'saved'
        return 'ok'
      } catch {
        return 'invalid'
      }
    },
  },
})
