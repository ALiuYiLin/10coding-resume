export { ClassicSingleColumn } from './templates/classic-single'
export { ClassicTwoColumn } from './templates/classic-two-column'
export { ClassicColorBlock } from './templates/classic-color-block'
export { TemplateFullscreenPreview } from './fullscreen'
export { DocumentBlockView, TemplateDocument } from './core/document'
export {
  buildDocumentBlocks,
  customDocumentSectionKey,
  defaultDocumentSectionOrder,
  documentSectionCount,
  documentSectionLabel,
  paginateDocumentBlocks,
} from './core/document/blocks'
export type { BlockKind, DocumentBlock, DocumentLayout } from './core/document/blocks'
export { buildTemplateBlocks, defaultSectionOrder } from './core/classic/build'
export { paginateTemplateBlocks } from './core/classic/paginate'
export { classicSingleMeta } from './templates/classic-single/meta'
export { classicTwoColumnMeta } from './templates/classic-two-column/meta'
export { classicColorBlockMeta } from './templates/classic-color-block/meta'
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
