import type { TemplateResume } from '../types'

const FIXED_SECTIONS = [
  { key: 'basic', label: '基本信息' },
  { key: 'objective', label: '求职意向' },
  { key: 'experience', label: '工作经历' },
  { key: 'projects', label: '项目经历' },
  { key: 'education', label: '教育经历' },
  { key: 'skills', label: '技能标签' },
  { key: 'languages', label: '语言与证书' },
  { key: 'awards', label: '荣誉与奖项' },
] as const

export type FixedSectionKey = (typeof FIXED_SECTIONS)[number]['key']

export const DEFAULT_SECTION_ORDER: string[] = [
  ...FIXED_SECTIONS.map((section) => section.key),
]

export function customSectionKey(id: string): string {
  return `custom:${id}`
}

export function defaultSectionOrder(resume: TemplateResume): string[] {
  return [
    ...DEFAULT_SECTION_ORDER,
    ...resume.customSections.map((section) => `custom:${section.id}`),
  ]
}

export function sectionLabel(resume: TemplateResume, key: string): string {
  if (key.startsWith('custom:')) {
    const id = key.slice('custom:'.length)
    return resume.customSections.find((section) => section.id === id)?.title ?? '自定义区块'
  }
  return FIXED_SECTIONS.find((section) => section.key === key)?.label ?? key
}

export function sectionCount(resume: TemplateResume, key: string): number | undefined {
  switch (key) {
    case 'experience':
      return resume.experiences.length
    case 'projects':
      return resume.projects.length
    case 'education':
      return resume.education.length
    case 'awards':
      return resume.awards.length
    case 'skills':
      return resume.skills.split('·').map((item) => item.trim()).filter(Boolean).length
    default:
      return undefined
  }
}

export function visibleSections(resume: TemplateResume, config?: {
  sectionOrder?: string[]
  hiddenSections?: string[]
}): string[] {
  const order = config?.sectionOrder?.length
    ? config.sectionOrder
    : defaultSectionOrder(resume)
  const hidden = new Set(config?.hiddenSections ?? [])
  return order.filter((key) => !hidden.has(key))
}

export function contactLines(contact: string): string[] {
  return contact
    .split('·')
    .map((line) => line.trim())
    .filter(Boolean)
}

export function descriptionLines(description: string): string[] {
  return description
    .split('\n')
    .map((line) => line.trim().replace(/^[·•-]\s*/, ''))
    .filter(Boolean)
}
