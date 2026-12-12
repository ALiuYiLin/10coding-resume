export { default as ClassicSingleColumn } from './classic-single/ClassicSingleColumn.vue'
export { default as ClassicTwoColumn } from './classic-two-column/ClassicTwoColumn.vue'
export { default as ClassicColorBlock } from './classic-color-block/ClassicColorBlock.vue'
export { default as TemplateFullscreenPreview } from './fullscreen/TemplateFullscreenPreview.vue'
export { default as DocumentBlockView } from './document/DocumentBlockView.vue'
export { default as TemplateDocument } from './document/TemplateDocument.vue'
export {
  buildDocumentBlocks,
  customDocumentSectionKey,
  defaultDocumentSectionOrder,
  documentSectionCount,
  documentSectionLabel,
  paginateDocumentBlocks,
} from './document/blocks'
export type { BlockKind, DocumentBlock, DocumentLayout } from './document/blocks'
export { classicSingleMeta } from './classic-single/meta'
export { classicTwoColumnMeta } from './classic-two-column/meta'
export { classicColorBlockMeta } from './classic-color-block/meta'
export { buildTemplateBlocks, defaultSectionOrder } from './classic-single/build'
export { paginateTemplateBlocks } from './classic-single/paginate'
export { getTemplate, templates } from './registry'
export type { RegisteredTemplate } from './registry'
export type {
  ResumeTemplateDefinition,
  TemplateAward,
  TemplateBlock,
  TemplateBlockKind,
  TemplateCustomSection,
  TemplateEducation,
  TemplateExperience,
  TemplateProject,
  TemplateResume,
} from './types'
