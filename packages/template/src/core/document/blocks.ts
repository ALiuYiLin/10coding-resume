import type { TemplateResume } from '../../types'

import { markdownLines } from './markdown'


export type BlockKind =
  | 'head'
  | 'summary'
  | 'section'
  | 'entry-head'
  | 'entry-line'
  | 'plain'
  | 'plain-group'

export interface DocumentBlock {
  id: string
  kind: BlockKind
  text?: string
  primary?: string
  secondary?: string
  meta?: string
  /** entry-line 是否渲染为列表项（统一一个「·」） */
  list?: boolean
  /** plain-group 的多行内容（双栏版式） */
  lines?: string[]
}

export interface DocumentLayout {
  order: string[]
  hidden: string[]
  /** 双栏版式：技能/语言/自定义区块按两列渲染 */
  columns?: boolean
}

interface FixedSection {
  key: string
  label: string
}

export const DOCUMENT_SECTIONS: FixedSection[] = [
  { key: 'basic', label: '基本信息' },
  { key: 'objective', label: '求职意向' },
  { key: 'experience', label: '工作经历' },
  { key: 'projects', label: '项目经历' },
  { key: 'education', label: '教育经历' },
  { key: 'skills', label: '技能标签' },
  { key: 'languages', label: '语言与证书' },
  { key: 'awards', label: '荣誉与奖项' },
]

export function customDocumentSectionKey(id: string): string {
  return `custom:${id}`
}

export function defaultDocumentSectionOrder(resume: TemplateResume): string[] {
  return [
    ...DOCUMENT_SECTIONS.map((section) => section.key),
    ...resume.customSections.map((section) => customDocumentSectionKey(section.id)),
  ]
}

export function documentSectionLabel(resume: TemplateResume, key: string): string {
  if (key.startsWith('custom:')) {
    const id = key.slice('custom:'.length)
    return resume.customSections.find((section) => section.id === id)?.title ?? '自定义区块'
  }
  return DOCUMENT_SECTIONS.find((section) => section.key === key)?.label ?? key
}

export function documentSectionCount(resume: TemplateResume, key: string): number | undefined {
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


/** 把简历拆成可测量的原子块；区块顺序与显隐由 layout 控制。 */
export function buildDocumentBlocks(resume: TemplateResume, layout?: DocumentLayout): DocumentBlock[] {
  const order = layout?.order.length ? layout.order : defaultDocumentSectionOrder(resume)
  const hidden = new Set(layout?.hidden ?? [])
  const blocks: DocumentBlock[] = []

  for (const key of order) {
    if (hidden.has(key)) continue

    if (key === 'basic') {
      blocks.push({ id: 'head', kind: 'head' })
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

    if (key.startsWith('custom:')) {
      const id = key.slice('custom:'.length)
      const section = resume.customSections.find((item) => item.id === id)
      if (!section) continue
      const lines = markdownLines(section.content)
      blocks.push({ id: `${key}-title`, kind: 'section', text: section.title })
      if (layout?.columns && lines.length > 0) {
        blocks.push({ id: `${key}-group`, kind: 'plain-group', lines })
      } else {
        lines.forEach((line, index) => {
          blocks.push({ id: `${key}-line-${index}`, kind: 'plain', text: line })
        })
      }
      continue
    }

    if (key === 'experience' && resume.experiences.length > 0) {
      blocks.push({ id: 'section-experience', kind: 'section', text: '工作经历' })
      for (const item of resume.experiences) {
        blocks.push({
          id: `${item.id}-head`,
          kind: 'entry-head',
          primary: item.company,
          secondary: item.role,
          meta: item.period,
        })
        markdownLines(item.description).forEach((line, index) => {
          blocks.push({ id: `${item.id}-line-${index}`, kind: 'entry-line', text: line, list: true })
        })
      }
      continue
    }

    if (key === 'projects' && resume.projects.length > 0) {
      blocks.push({ id: 'section-projects', kind: 'section', text: '项目经历' })
      for (const item of resume.projects) {
        blocks.push({
          id: `project-${item.name}-head`,
          kind: 'entry-head',
          primary: item.name,
          secondary: item.role,
          meta: item.year,
        })
        blocks.push({
          id: `project-${item.name}-line`,
          kind: 'entry-line',
          text: item.description,
          list: true,
        })
      }
      continue
    }

    if (key === 'education' && resume.education.length > 0) {
      blocks.push({ id: 'section-education', kind: 'section', text: '教育经历' })
      for (const item of resume.education) {
        blocks.push({
          id: `edu-${item.school}-head`,
          kind: 'entry-head',
          primary: item.school,
          secondary: item.degree,
          meta: item.period,
        })
      }
      continue
    }

    if (key === 'skills') {
      const lines = markdownLines(resume.skills)
      if (lines.length > 0) {
        blocks.push({ id: 'section-skills', kind: 'section', text: '技能标签' })
        if (layout?.columns && lines.length > 0) {
          blocks.push({ id: 'skills-group', kind: 'plain-group', lines })
        } else {
          lines.forEach((line, index) => {
            blocks.push({ id: `skill-${index}-${line}`, kind: 'plain', text: line })
          })
        }
      }
      continue
    }

    if (key === 'languages') {
      const lines = markdownLines(resume.languages)
      if (lines.length > 0) {
        blocks.push({ id: 'section-languages', kind: 'section', text: '语言与证书' })
        if (layout?.columns && lines.length > 0) {
          blocks.push({ id: 'languages-group', kind: 'plain-group', lines })
        } else {
          lines.forEach((line, index) => {
            blocks.push({ id: `language-${index}-${line}`, kind: 'plain', text: line })
          })
        }
      }
      continue
    }

    if (key === 'awards' && resume.awards.length > 0) {
      blocks.push({ id: 'section-awards', kind: 'section', text: '荣誉与奖项' })
      for (const item of resume.awards) {
        blocks.push({
          id: `award-${item.title}-head`,
          kind: 'entry-head',
          primary: item.title,
          secondary: item.source,
          meta: item.year,
        })
        blocks.push({
          id: `award-${item.title}-line`,
          kind: 'entry-line',
          text: item.description,
          list: true,
        })
      }
    }
  }

  if (blocks.length === 0) {
    blocks.push({ id: 'empty', kind: 'plain', text: '' })
  }

  return blocks
}

/**
 * 把块按页高装箱：
 * - 区块标题与下一条目头绑定（再加首条 bullet），避免标题孤行；
 * - 其余条目按 bullet 独立换行，跨页时首行加“（续）”；
 * - 单个块高于整页时标记 overflow，由界面提示压缩排版。
 */
export function paginateDocumentBlocks(
  blocks: DocumentBlock[],
  heights: number[],
  pageHeight: number,
): { pages: DocumentBlock[][]; overflow: boolean } {
  const units: DocumentBlock[][] = []
  let index = 0

  while (index < blocks.length) {
    const block = blocks[index]
    if (!block) break

    if (block.kind === 'section') {
      const unit = [block]
      const next = blocks[index + 1]
      if (next?.kind === 'entry-head') {
        unit.push(next)
        const line = blocks[index + 2]
        if (line?.kind === 'entry-line') unit.push(line)
      }
      units.push(unit)
      index += unit.length
      continue
    }

    if (block.kind === 'entry-head') {
      const unit = [block]
      const line = blocks[index + 1]
      if (line?.kind === 'entry-line') unit.push(line)
      units.push(unit)
      index += unit.length
      continue
    }

    units.push([block])
    index += 1
  }

  const heightsById = new Map(blocks.map((block, i) => [block.id, heights[i] ?? 0]))
  const pages: DocumentBlock[][] = []
  let current: DocumentBlock[] = []
  let currentHeight = 0
  let overflow = false

  for (const unit of units) {
    const unitHeight = unit.reduce((sum, block) => sum + (heightsById.get(block.id) ?? 0), 0)
    if (unitHeight > pageHeight) overflow = true

    if (current.length > 0 && currentHeight + unitHeight > pageHeight) {
      pages.push(current)
      current = []
      currentHeight = 0
    }

    for (const block of unit) {
      current.push(block)
      currentHeight += heightsById.get(block.id) ?? 0
    }
  }

  if (current.length > 0) pages.push(current)
  if (pages.length === 0) pages.push([])

  return { pages, overflow }
}
