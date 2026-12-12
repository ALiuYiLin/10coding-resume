import type { TemplateBlock, TemplateResume } from '../../types'

export const SECTION_KEYS = [
  'basic',
  'objective',
  'experience',
  'projects',
  'education',
  'skills',
  'languages',
  'awards',
] as const

const SECTION_LABELS: Record<(typeof SECTION_KEYS)[number], string> = {
  basic: '基本信息',
  objective: '求职意向',
  experience: '工作经历',
  projects: '项目经历',
  education: '教育经历',
  skills: '技能标签',
  languages: '语言与证书',
  awards: '荣誉与奖项',
}

const cleanLines = (value: string): string[] =>
  value
    .split('\n')
    .map((line) => line.trim().replace(/^[·•-]\s*/, ''))
    .filter(Boolean)

export function defaultSectionOrder(resume: TemplateResume): string[] {
  return [
    ...SECTION_KEYS,
    ...resume.customSections.map((section) => `custom:${section.id}`),
  ]
}

export function buildTemplateBlocks(
  resume: TemplateResume,
  order?: string[],
  hidden: string[] = [],
): TemplateBlock[] {
  const sectionOrder = order?.length ? order : defaultSectionOrder(resume)
  const hiddenSet = new Set(hidden)
  const blocks: TemplateBlock[] = []

  for (const key of sectionOrder) {
    if (hiddenSet.has(key)) continue

    if (key === 'basic') {
      blocks.push({ id: 'header', kind: 'header' })
      if (resume.summary.trim()) {
        blocks.push({ id: 'summary', kind: 'summary', text: resume.summary })
      }
      continue
    }

    if (key === 'objective') {
      if (resume.targetRole.trim() || resume.targetCompanies.trim()) {
        blocks.push({
          id: 'objective',
          kind: 'plain',
          text: `求职意向：${resume.targetRole} · ${resume.targetCompanies}`,
        })
      }
      continue
    }

    if (key === 'experience' && resume.experiences.length) {
      blocks.push({ id: 'section-experience', kind: 'section', text: SECTION_LABELS.experience })
      for (const item of resume.experiences) {
        blocks.push({
          id: `${item.id}-entry`,
          kind: 'entry',
          primary: item.company,
          secondary: item.role,
          meta: item.period,
        })
        cleanLines(item.description).forEach((line, index) => {
          blocks.push({ id: `${item.id}-line-${index}`, kind: 'line', text: line })
        })
      }
      continue
    }

    if (key === 'projects' && resume.projects.length) {
      blocks.push({ id: 'section-projects', kind: 'section', text: SECTION_LABELS.projects })
      for (const item of resume.projects) {
        blocks.push({
          id: `project-${item.name}-entry`,
          kind: 'entry',
          primary: item.name,
          secondary: item.role,
          meta: item.year,
        })
        cleanLines(item.description).forEach((line, index) => {
          blocks.push({ id: `project-${item.name}-line-${index}`, kind: 'line', text: line })
        })
      }
      continue
    }

    if (key === 'education' && resume.education.length) {
      blocks.push({ id: 'section-education', kind: 'section', text: SECTION_LABELS.education })
      for (const item of resume.education) {
        blocks.push({
          id: `education-${item.school}-entry`,
          kind: 'entry',
          primary: item.school,
          secondary: item.degree,
          meta: item.period,
        })
      }
      continue
    }

    if (key === 'skills' && resume.skills.trim()) {
      blocks.push({ id: 'section-skills', kind: 'section', text: SECTION_LABELS.skills })
      blocks.push({ id: 'skills', kind: 'plain', text: resume.skills })
      continue
    }

    if (key === 'languages' && resume.languages.trim()) {
      blocks.push({ id: 'section-languages', kind: 'section', text: SECTION_LABELS.languages })
      blocks.push({ id: 'languages', kind: 'plain', text: resume.languages })
      continue
    }

    if (key === 'awards' && resume.awards.length) {
      blocks.push({ id: 'section-awards', kind: 'section', text: SECTION_LABELS.awards })
      for (const item of resume.awards) {
        blocks.push({
          id: `award-${item.title}-entry`,
          kind: 'entry',
          primary: item.title,
          secondary: item.source,
          meta: item.year,
        })
        cleanLines(item.description).forEach((line, index) => {
          blocks.push({ id: `award-${item.title}-line-${index}`, kind: 'line', text: line })
        })
      }
      continue
    }

    if (key.startsWith('custom:')) {
      const id = key.slice('custom:'.length)
      const section = resume.customSections.find((item) => item.id === id)
      if (!section) continue
      blocks.push({ id: `${key}-title`, kind: 'section', text: section.title })
      cleanLines(section.content).forEach((line, index) => {
        blocks.push({ id: `${key}-line-${index}`, kind: 'line', text: line })
      })
    }
  }

  if (blocks.length === 0) blocks.push({ id: 'empty', kind: 'plain', text: '' })
  return blocks
}
