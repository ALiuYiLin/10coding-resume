import { createPinia } from 'pinia'

/**
 * 全局 Pinia 实例：在 main.ts 中注册，store 内可直接使用。
 * 单测里也可以 `createTestingPinia` 覆盖它。
 */
export const pinia = createPinia()

export { useResumeStore } from './resume'
export { useSessionStore } from './session'
export { useApplicationsStore } from './applications'
export { useEditorUiStore } from './editor-ui'
export { useResumesStore } from './resumes'
export { useSharedResumeStore } from './shared'
export { useTemplatesStore } from './templates'
export { useExportStore } from './export'
export { useToastStore } from './toast'
export type { SessionUser } from './session'
export type { DesignSettings, LayoutSnapshot, ResumeVersion, SaveState } from './resume'
export type { EditorViewMode } from './editor-ui'
export type { ResumeFilterStatus, ResumeSort } from './resumes'
export type { SharedStatus } from './shared'
export type { TemplateCategory, TemplateSort } from './templates'
export type { ExportPayload } from './export'
