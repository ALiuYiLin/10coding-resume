import type { EditorResume } from '@/data/mock'

export type BlockKind = 'head' | 'summary' | 'section' | 'entry-head' | 'entry-line' | 'plain'

export interface ResumeBlock {
  id: string
  kind: BlockKind
  text?: string
  primary?: string
  secondary?: string
  meta?: string
}

const splitLines = (text: string): string[] =>
  text
    .split('\n')
    .map((line) => line.replace(/^\s*[-·•]\s*/, '').trim())
    .filter(Boolean)

/** 把简历拆成可测量的原子块：标题、条目头、每条 bullet。 */
export function buildResumeBlocks(resume: EditorResume): ResumeBlock[] {
  const blocks: ResumeBlock[] = [{ id: 'head', kind: 'head' }]
  if (resume.summary.trim()) {
    blocks.push({ id: 'summary', kind: 'summary', text: resume.summary })
  }
  if (resume.targetRole.trim() || resume.targetCompanies.trim()) {
    blocks.push({
      id: 'objective',
      kind: 'plain',
      text: `求职意向：${resume.targetRole} · ${resume.targetCompanies}`,
    })
  }

  blocks.push({ id: 'section-experience', kind: 'section', text: '工作经历' })
  for (const item of resume.experiences) {
    blocks.push({
      id: `${item.id}-head`,
      kind: 'entry-head',
      primary: item.company,
      secondary: item.role,
      meta: item.period,
    })
    splitLines(item.description).forEach((line, index) => {
      blocks.push({ id: `${item.id}-line-${index}`, kind: 'entry-line', text: line })
    })
  }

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
    })
  }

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

  blocks.push({ id: 'section-skills', kind: 'section', text: '技能与语言' })
  for (const line of [...splitLines(resume.skills), ...splitLines(resume.languages)]) {
    blocks.push({ id: `plain-${line}`, kind: 'plain', text: line })
  }

  blocks.push({ id: 'section-awards', kind: 'section', text: '荣誉与奖项' })
  for (const item of resume.awards) {
    blocks.push({
      id: `award-${item.title}-head`,
      kind: 'entry-head',
      primary: item.title,
      secondary: item.source,
      meta: item.year,
    })
    blocks.push({ id: `award-${item.title}-line`, kind: 'entry-line', text: item.description })
  }

  return blocks
}

/**
 * 把块按页高装箱：
 * - 区块标题与下一条目头绑定（再加首条 bullet），避免标题孤行；
 * - 其余条目按 bullet 独立换行，跨页时首行加“（续）”；
 * - 单个块高于整页时标记 overflow，由界面提示压缩排版。
 */
export function paginateBlocks(
  blocks: ResumeBlock[],
  heights: number[],
  pageHeight: number,
): { pages: ResumeBlock[][]; overflow: boolean } {
  const units: ResumeBlock[][] = []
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
  const pages: ResumeBlock[][] = []
  let current: ResumeBlock[] = []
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
