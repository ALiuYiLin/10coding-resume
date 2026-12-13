import { defineStore } from 'pinia'

import { editorResume, type EditorResume } from '../data/resume'
import { customSectionKey, defaultSectionOrder } from '@10coding-resume/renderer'
import type {
  AdvancedCssConfig,
  HeaderVariant,
  SectionHeadVariant,
  SectionPresentation,
  TemplateTokens,
  ThemeName,
} from '@10coding-resume/renderer'
import { validateResume } from '../lib/validation'

export type SaveState = 'saved' | 'saving' | 'dirty' | 'error'

export interface SectionStyleSettings {
  head?: SectionHeadVariant
  presentation?: SectionPresentation
  rule?: boolean
  advancedCss?: AdvancedCssConfig
}

export interface DesignSettings {
  font: 'inter' | 'source'
  layout: 'single' | 'two-col' | 'compact' | 'sidebar' | 'band' | 'hero'
  accent: string
  theme?: ThemeName
  header?: HeaderVariant
  sectionRule?: boolean
  sectionStyles?: Record<string, SectionStyleSettings>
  tokens?: TemplateTokens
  advancedCss?: AdvancedCssConfig
  /** 兼容旧配置；高级 CSS 应优先使用 advancedCss。 */
  cssVars?: Record<string, string>
}

const DEFAULT_DESIGN: DesignSettings = {
  font: 'inter',
  layout: 'single',
  accent: '#14584a',
  sectionStyles: {},
  tokens: {},
  cssVars: {},
}

function normalizeDesign(input?: Partial<DesignSettings> | null): DesignSettings {
  const legacyCompact = input?.layout === 'compact'
  return {
    ...DEFAULT_DESIGN,
    ...input,
    layout: legacyCompact ? 'single' : (input?.layout ?? DEFAULT_DESIGN.layout),
    theme: input?.theme ?? (legacyCompact ? 'brick' : undefined),
    sectionStyles: { ...input?.sectionStyles },
    tokens: { ...input?.tokens },
    cssVars: { ...input?.cssVars },
  }
}

export interface LayoutSnapshot {
  order: string[]
  hidden: string[]
}

export interface ResumeVersion {
  id: string
  name: string
  createdAt: number
  resume: EditorResume
  design: DesignSettings
  layout: LayoutSnapshot
}

interface DraftPayload {
  version: number
  resume: EditorResume
  layout: LayoutSnapshot
  design: DesignSettings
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
    zoom: 100,
    forceCompact: false,
    readonly: false,
    versions: [] as ResumeVersion[],
    lastRestore: null as null | {
      resume: EditorResume
      design: DesignSettings
      layout: LayoutSnapshot
    },
    sectionOrder: [] as string[],
    hiddenSections: [] as string[],
    design: normalizeDesign(),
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
            this.design = normalizeDesign(draft.design)
            this.savedAt = draft.savedAt
            this.restored = true
            this.resetHistory()
            this.saveState = 'saved'
            this.loadVersions()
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
      this.loadVersions()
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

    setDesign(patch: Partial<DesignSettings>) {
      this.design = normalizeDesign({ ...this.design, ...patch })
      this.saveState = 'dirty'
    },

    setLayout(layout: DesignSettings['layout']) {
      this.setDesign({ layout })
    },

    setSectionStyle(key: string, patch: Partial<SectionStyleSettings>) {
      this.design = normalizeDesign({
        ...this.design,
        sectionStyles: {
          ...this.design.sectionStyles,
          [key]: { ...this.design.sectionStyles?.[key], ...patch },
        },
      })
      this.saveState = 'dirty'
    },

    setSectionRule(rule: boolean | undefined) {
      this.setDesign({ sectionRule: rule })
    },

    setTokens(tokens: TemplateTokens) {
      this.setDesign({ tokens: { ...this.design.tokens, ...tokens } })
    },

    setDocumentAdvancedCss(value: AdvancedCssConfig) {
      this.setDesign({ advancedCss: value })
    },

    setSectionAdvancedCss(key: string, value: AdvancedCssConfig) {
      this.setSectionStyle(key, { advancedCss: value })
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

    moveSectionTo(fromKey: string, toKey: string) {
      if (fromKey === toKey) return
      const from = this.sectionOrder.indexOf(fromKey)
      const to = this.sectionOrder.indexOf(toKey)
      if (from < 0 || to < 0) return
      const [item] = this.sectionOrder.splice(from, 1)
      if (!item) return
      this.sectionOrder.splice(to, 0, item)
      this.saveState = 'dirty'
    },

    moveArray<T>(list: T[], from: number, to: number): void {
      if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) return
      const [item] = list.splice(from, 1)
      if (!item) return
      list.splice(to, 0, item)
    },

    moveEntry(
      kind: 'experiences' | 'projects' | 'education' | 'awards',
      from: number,
      to: number,
    ) {
      if (kind === 'experiences') this.moveArray(this.resume.experiences, from, to)
      else if (kind === 'projects') this.moveArray(this.resume.projects, from, to)
      else if (kind === 'education') this.moveArray(this.resume.education, from, to)
      else this.moveArray(this.resume.awards, from, to)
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

    loadVersions() {
      const raw = globalThis.localStorage?.getItem(`resume:versions:${this.id}`)
      if (raw) {
        try {
          const parsed = JSON.parse(raw) as ResumeVersion[]
          this.versions = Array.isArray(parsed) ? parsed : []
          return
        } catch {
          this.versions = []
        }
      }
      this.versions = []
      this.createVersion('初稿')
    },

    persistVersions() {
      globalThis.localStorage?.setItem(
        `resume:versions:${this.id}`,
        JSON.stringify(this.versions),
      )
    },

    createVersion(label?: string): ResumeVersion {
      const version: ResumeVersion = {
        id: globalThis.crypto?.randomUUID?.() ?? `v-${Date.now()}`,
        name: label ?? `v${this.versions.length + 1}`,
        createdAt: Date.now(),
        resume: clone(this.resume),
        design: { ...this.design },
        layout: { order: [...this.sectionOrder], hidden: [...this.hiddenSections] },
      }
      this.versions.unshift(version)
      this.persistVersions()
      return version
    },

    restoreVersion(id: string): boolean {
      const version = this.versions.find((item) => item.id === id)
      if (!version) return false
      this.lastRestore = {
        resume: clone(this.resume),
        design: { ...this.design },
        layout: { order: [...this.sectionOrder], hidden: [...this.hiddenSections] },
      }
      this.resume = clone(version.resume)
      this.design = normalizeDesign(version.design)
      this.sectionOrder = [...version.layout.order]
      this.hiddenSections = [...version.layout.hidden]
      this.commitHistory()
      this.markDirty()
      return true
    },

    undoRestore() {
      if (!this.lastRestore) return
      this.resume = this.lastRestore.resume
      this.design = normalizeDesign(this.lastRestore.design)
      this.sectionOrder = [...this.lastRestore.layout.order]
      this.hiddenSections = [...this.lastRestore.layout.hidden]
      this.lastRestore = null
      this.commitHistory()
      this.markDirty()
    },

    deleteVersion(id: string) {
      this.versions = this.versions.filter((item) => item.id !== id)
      this.persistVersions()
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
          design?: Partial<DesignSettings>
          layout?: { order: string[]; hidden: string[] }
          expiresAt?: number
        }
        if (!payload.resume) return 'invalid'
        if (!payload.expiresAt || payload.expiresAt < Date.now()) return 'expired'
        this.resume = payload.resume
        this.design = normalizeDesign(payload.design ?? this.design)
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
