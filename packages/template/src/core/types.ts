import type { Component } from 'vue'

export interface TemplateCustomSection {
  id: string
  title: string
  content: string
}

export interface TemplateExperience {
  id: string
  company: string
  role: string
  period: string
  description: string
}

export interface TemplateProject {
  name: string
  role: string
  year: string
  description: string
}

export interface TemplateEducation {
  school: string
  degree: string
  period: string
}

export interface TemplateAward {
  title: string
  source: string
  year: string
  description: string
}

/** Structural shape accepted by resume templates; web `EditorResume` is compatible. */
export interface TemplateResume {
  name: string
  headline: string
  contact: string
  photo?: string
  photoAlt?: string
  strengths?: string[]
  targetRole: string
  targetCompanies: string
  summary: string
  customSections: TemplateCustomSection[]
  experiences: TemplateExperience[]
  projects: TemplateProject[]
  education: TemplateEducation[]
  skills: string
  languages: string
  awards: TemplateAward[]
}

export type ThemeName = 'classic' | 'brick'
export type SectionHeadVariant = 'normal' | 'brick' | 'number' | 'plain' | 'centered'
export type SectionPresentation = 'standard' | 'timeline' | 'compact'
export type HeaderVariant = 'left' | 'centered' | 'photo' | 'band' | 'hero'

export interface HeaderConfig {
  variant?: HeaderVariant
  photo?: 'left' | 'right' | 'circle'
}

export interface SidebarConfig {
  width?: number
  tone?: 'light' | 'dark'
  sections?: string[]
  mainSections?: string[]
}

export type TemplateToken =
  | 'sectionPaddingTop'
  | 'sectionHeadGap'
  | 'sectionHeadPaddingTop'
  | 'sectionTitleSize'
  | 'sectionTitleLetterSpacing'
  | 'sectionTitleBrickSize'
  | 'sectionTitleBrickLetterSpacing'
  | 'sectionTitlePadding'
  | 'entryGap'
  | 'entryPaddingTop'
  | 'entryPrimarySize'
  | 'entrySecondarySize'
  | 'entryMetaSize'
  | 'bulletGap'
  | 'bulletSize'
  | 'bulletLineHeight'
  | 'summarySize'
  | 'summaryLineHeight'
  | 'plainSize'
  | 'plainLineHeight'
  | 'skillSize'
  | 'skillGap'
  | 'headNameSize'
  | 'headHeadlineSize'
  | 'headContactSize'
  | 'headRuleHeight'
  | 'headRuleMarginTop'

export type TemplateTokens = Partial<Record<TemplateToken, string>>

export type AdvancedCssMode = 'declarations' | 'stylesheet'

export interface AdvancedCssConfig {
  mode?: AdvancedCssMode
  css?: string
}

export interface SectionStyleConfig {
  head?: SectionHeadVariant
  rule?: boolean
  presentation?: SectionPresentation
  className?: string
  tokens?: TemplateTokens
  advancedCss?: AdvancedCssConfig
}

export interface TemplateConfig {
  theme?: ThemeName
  header?: HeaderConfig
  sidebar?: SidebarConfig
  sectionHead?: SectionHeadVariant
  sectionRule?: boolean
  sections?: Partial<Record<string, SectionStyleConfig>>
  classNames?: {
    root?: string
    sectionHead?: string
  }
  tokens?: TemplateTokens
  cssVars?: Record<string, string>
  advancedCss?: AdvancedCssConfig
  sectionOrder?: string[]
  hiddenSections?: string[]
  accent?: string
  font?: 'inter' | 'source'
}

export interface LayoutDefinition {
  component: Component
  page: {
    width: number
    height: number
    padding: number
  }
}

export interface TemplatePreset {
  id: string
  name: string
  description: string
  layout: LayoutDefinition
  theme: ThemeName
  config?: TemplateConfig
}

export type ResumeTemplateDefinition = TemplatePreset