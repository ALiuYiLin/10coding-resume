import type { Component } from 'vue'

import { sectionCount } from '../../core/sections'
import {
  resolveSectionClassName,
  resolveSectionHead,
  resolveSectionRule,
  resolveSectionTokens,
  type ResolvedTheme,
} from '../../core/theme'
import type { TemplateConfig, TemplateResume } from '../../core/types'
import AwardsSection from './AwardsSection.vue'
import CustomSection from './CustomSection.vue'
import EducationSection from './EducationSection.vue'
import ExperienceSection from './ExperienceSection.vue'
import LanguagesSection from './LanguagesSection.vue'
import ObjectiveSection from './ObjectiveSection.vue'
import ProjectsSection from './ProjectsSection.vue'
import SkillsSection from './SkillsSection.vue'
import SummarySection from './SummarySection.vue'

export interface SectionUnit {
  key: string
  component: Component
  props: Record<string, unknown>
  start: number
  end: number
}

const LIST_SECTIONS = new Set(['experience', 'projects', 'education', 'awards'])

function baseProps(
  resume: TemplateResume,
  key: string,
  config: TemplateConfig | undefined,
  theme: ResolvedTheme,
  compact: boolean,
): { component: Component; props: Record<string, unknown> } | null {
  const variant = resolveSectionHead(config, key, theme)
  const className = resolveSectionClassName(config, key)
  const presentation = config?.sections?.[key]?.presentation ?? 'standard'

  if (key === 'summary') {
    return { component: SummarySection, props: { text: resume.summary } }
  }
  if (key === 'objective') {
    return {
      component: ObjectiveSection,
      props: { targetRole: resume.targetRole, targetCompanies: resume.targetCompanies },
    }
  }
  if (key === 'experience') {
    return {
      component: ExperienceSection,
      props: { experiences: resume.experiences, variant, className, compact, presentation },
    }
  }
  if (key === 'projects') {
    return {
      component: ProjectsSection,
      props: { projects: resume.projects, variant, className, compact },
    }
  }
  if (key === 'education') {
    return {
      component: EducationSection,
      props: { education: resume.education, variant, className, compact },
    }
  }
  if (key === 'awards') {
    return {
      component: AwardsSection,
      props: { awards: resume.awards, variant, className, compact },
    }
  }
  if (key === 'skills') {
    return {
      component: SkillsSection,
      props: { skills: resume.skills, variant, className, compact },
    }
  }
  if (key === 'languages') {
    return {
      component: LanguagesSection,
      props: { languages: resume.languages, variant, className },
    }
  }
  if (key.startsWith('custom:')) {
    const id = key.slice('custom:'.length)
    const section = resume.customSections.find((item) => item.id === id)
    if (!section) return null
    return {
      component: CustomSection,
      props: { title: section.title, content: section.content, variant, className },
    }
  }

  return null
}

export function buildSectionUnits(
  resume: TemplateResume,
  keys: string[],
  config: TemplateConfig | undefined,
  theme: ResolvedTheme,
  options: { compact?: boolean } = {},
): SectionUnit[] {
  let headingIndex = 0
  const sectionNumbers = new Map<string, number>()
  for (const key of keys) {
    if (key !== 'summary' && key !== 'objective') {
      sectionNumbers.set(key, ++headingIndex)
    }
  }

  return keys.flatMap((key) => {
    const base = baseProps(resume, key, config, theme, options.compact ?? false)
    if (!base) return []

    const rule = resolveSectionRule(config, key)
    const tokens = resolveSectionTokens(config, key)
    const count = sectionCount(resume, key) ?? 0
    if (!LIST_SECTIONS.has(key) || count <= 1) {
      return [{ key, component: base.component, props: { ...base.props, style: tokens, sectionNumber: sectionNumbers.get(key) ?? 0, rule }, start: 0, end: count }]
    }

    return Array.from({ length: count }, (_, index) => ({
      key,
      component: base.component,
      props: {
        ...base.props,
        style: tokens,
        sectionNumber: sectionNumbers.get(key) ?? 0,
        rule,
        start: index,
        end: index + 1,
        showHeading: index === 0,
      },
      start: index,
      end: index + 1,
    }))
  })
}
