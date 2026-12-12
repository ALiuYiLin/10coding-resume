export { default as ClassicSingleColumn } from './classic-single/ClassicSingleColumn.vue'
export { default as TemplateFullscreenPreview } from './fullscreen/TemplateFullscreenPreview.vue'
export { classicSingleMeta } from './classic-single/meta'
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
