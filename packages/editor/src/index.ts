export { default as EditorApp } from './EditorApp.vue'
export { default as EditorPaper } from './components/editor/canvas/EditorPaper.vue'
export { default as DialogHost } from './components/DialogHost.vue'
export { default as ToastHost } from './components/ToastHost.vue'
export { default as ExportDialog } from './components/ExportDialog.vue'
export { default as ShareDialogContent } from './components/ShareDialogContent.vue'

export { useDialog } from './composables/useDialog'
export { confirm } from './composables/useConfirm'
export { useResumeStore } from './stores/resume'
export { useEditorUiStore } from './stores/editor-ui'
export { useExportStore } from './stores/export'
export { useToastStore } from './stores/toast'
export { buildPlainText } from './lib/export-document'

export type {
  DesignSettings,
  LayoutSnapshot,
  ResumeVersion,
  SaveState,
  SectionStyleSettings,
} from './stores/resume'
export type { EditorViewMode } from './stores/editor-ui'
export type { ExportPayload } from './stores/export'
export type {
  AwardItem,
  CustomSection,
  EditorResume,
  EducationItem,
  ExperienceItem,
  ProjectItem,
} from './data/resume'
export { editorResume } from './data/resume'
