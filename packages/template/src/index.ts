export {
  ClassicEntry,
  ClassicHead,
  ClassicSingle,
  ClassicSingleColumn,
  SectionHead,
  SummarySection,
  ObjectiveSection,
  ExperienceSection,
  ProjectsSection,
  EducationSection,
  SkillsSection,
  LanguagesSection,
  AwardsSection,
  CustomSection,
  type SectionUnit,
} from './templates/classic-single'
export { default as TemplateRenderer } from './TemplateRenderer.vue'
export { ClassicTwoColumn } from './templates/classic-two-column'
export { ClassicColorBlock } from './templates/classic-color-block'
export { TemplateFullscreenPreview } from './fullscreen'
export {
  customSectionKey,
  defaultSectionOrder,
  sectionCount,
  sectionLabel,
} from './shared/sections'
export { paginateSectionHeights } from './shared/pager'
export { classicSingleMeta } from './templates/classic-single/meta'
export { classicTwoColumnMeta } from './templates/classic-two-column/meta'
export { classicColorBlockMeta } from './templates/classic-color-block/meta'
export { getTemplate, templates } from './registry'
export type { RegisteredTemplate } from './registry'
export type {
  ResumeTemplateDefinition,
  TemplateAward,
  TemplateConfig,
  TemplateToken,
  TemplateTokens,
  ThemeName,
  SectionHeadVariant,
  SectionStyleConfig,
  TemplateCustomSection,
  TemplateEducation,
  TemplateExperience,
  TemplateProject,
  TemplateResume,
} from './types'
