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

export type TemplateBlockKind = 'header' | 'summary' | 'section' | 'entry' | 'line' | 'plain'

export interface TemplateBlock {
  id: string
  kind: TemplateBlockKind
  text?: string
  primary?: string
  secondary?: string
  meta?: string
}

export interface ResumeTemplateDefinition {
  id: string
  name: string
  description: string
  page: {
    width: number
    height: number
    padding: number
  }
  accent: string
  component: Component
}
