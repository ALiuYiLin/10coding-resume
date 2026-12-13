import { Document, Packer, Paragraph, TextRun } from 'docx'

import type { EditorResume } from '../data/resume'

export interface ExportOptions {
  fonts: boolean
  links: boolean
  compress: boolean
}

export interface ExportLayout {
  order: string[]
  hidden: string[]
}

interface TextBlock {
  kind: 'title' | 'subtitle' | 'meta' | 'heading' | 'entry' | 'bullet' | 'text'
  text: string
}

const stripInline = (text: string, links: boolean): string =>
  text
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_match, label: string, url: string) =>
      links ? `${label} (${url})` : label,
    )

const lines = (text: string): string[] =>
  text
    .split('\n')
    .map((line) => line.trim().replace(/^[·•-]\s*/, ''))
    .filter(Boolean)

const sectionLabel = (resume: EditorResume, key: string): string => {
  const labels: Record<string, string> = {
    basic: '个人简介',
    objective: '求职意向',
    experience: '工作经历',
    projects: '项目经历',
    education: '教育经历',
    skills: '技能标签',
    languages: '语言与证书',
    awards: '荣誉与奖项',
  }
  if (key.startsWith('custom:')) {
    return (
      resume.customSections.find((section) => section.id === key.slice('custom:'.length))?.title ??
      '自定义区块'
    )
  }
  return labels[key] ?? key
}

const defaultOrder = (resume: EditorResume): string[] => [
  'basic',
  'objective',
  'experience',
  'projects',
  'education',
  'skills',
  'languages',
  'awards',
  ...resume.customSections.map((section) => `custom:${section.id}`),
]

/** 直接从 ResumeData 生成语义文本，不依赖视觉 block。 */
export function buildTextBlocks(
  resume: EditorResume,
  options: ExportOptions,
  layout: ExportLayout,
): TextBlock[] {
  const blocks: TextBlock[] = [
    { kind: 'title', text: resume.name },
    { kind: 'subtitle', text: resume.headline },
    { kind: 'meta', text: resume.contact },
  ]

  const order = layout.order.length ? layout.order : defaultOrder(resume)
  const hidden = new Set(layout.hidden)

  for (const key of order) {
    if (hidden.has(key)) continue

    if (key === 'basic') {
      if (resume.summary.trim()) {
        blocks.push({ kind: 'heading', text: '个人简介' })
        blocks.push({ kind: 'text', text: stripInline(resume.summary, options.links) })
      }
      continue
    }

    if (key === 'objective') {
      if (resume.targetRole.trim() || resume.targetCompanies.trim()) {
        blocks.push({
          kind: 'text',
          text: `求职意向：${resume.targetRole} · ${resume.targetCompanies}`,
        })
      }
      continue
    }

    if (key === 'experience' && resume.experiences.length) {
      blocks.push({ kind: 'heading', text: sectionLabel(resume, key) })
      for (const item of resume.experiences) {
        blocks.push({
          kind: 'entry',
          text: [item.company, item.role, item.period].filter(Boolean).join(' · '),
        })
        for (const line of lines(item.description)) {
          blocks.push({ kind: 'bullet', text: stripInline(line, options.links) })
        }
      }
      continue
    }

    if (key === 'projects' && resume.projects.length) {
      blocks.push({ kind: 'heading', text: sectionLabel(resume, key) })
      for (const item of resume.projects) {
        blocks.push({
          kind: 'entry',
          text: [item.name, item.role, item.year].filter(Boolean).join(' · '),
        })
        for (const line of lines(item.description)) {
          blocks.push({ kind: 'bullet', text: stripInline(line, options.links) })
        }
      }
      continue
    }

    if (key === 'education' && resume.education.length) {
      blocks.push({ kind: 'heading', text: sectionLabel(resume, key) })
      for (const item of resume.education) {
        blocks.push({
          kind: 'entry',
          text: [item.school, item.degree, item.period].filter(Boolean).join(' · '),
        })
      }
      continue
    }

    if (key === 'awards' && resume.awards.length) {
      blocks.push({ kind: 'heading', text: sectionLabel(resume, key) })
      for (const item of resume.awards) {
        blocks.push({
          kind: 'entry',
          text: [item.title, item.source, item.year].filter(Boolean).join(' · '),
        })
        if (item.description) {
          blocks.push({ kind: 'text', text: stripInline(item.description, options.links) })
        }
      }
      continue
    }

    if (key === 'skills' && resume.skills.trim()) {
      blocks.push({ kind: 'heading', text: sectionLabel(resume, key) })
      blocks.push({ kind: 'text', text: stripInline(resume.skills, options.links) })
      continue
    }

    if (key === 'languages' && resume.languages.trim()) {
      blocks.push({ kind: 'heading', text: sectionLabel(resume, key) })
      blocks.push({ kind: 'text', text: stripInline(resume.languages, options.links) })
      continue
    }

    if (key.startsWith('custom:')) {
      const section = resume.customSections.find((item) => item.id === key.slice('custom:'.length))
      if (!section) continue
      blocks.push({ kind: 'heading', text: section.title })
      for (const line of lines(section.content)) {
        blocks.push({ kind: 'text', text: stripInline(line, options.links) })
      }
    }
  }

  return blocks
}

export function buildPlainText(
  resume: EditorResume,
  options: ExportOptions,
  layout: ExportLayout,
): string {
  const lines = buildTextBlocks(resume, options, layout).map((block) => {
    if (block.kind === 'bullet') return `- ${block.text}`
    if (block.kind === 'heading') return `\n${block.text}`
    return block.text
  })

  return lines.filter((line) => line.trim().length > 0).join('\n')
}

export async function buildDocxBlob(
  resume: EditorResume,
  options: ExportOptions,
  layout: ExportLayout,
): Promise<Blob> {
  const paragraphs = buildTextBlocks(resume, options, layout).map((block) => {
    switch (block.kind) {
      case 'title':
        return new Paragraph({
          spacing: { after: 120 },
          children: [new TextRun({ text: block.text, bold: true, size: 36 })],
        })
      case 'subtitle':
        return new Paragraph({ children: [new TextRun({ text: block.text, size: 22 })] })
      case 'meta':
        return new Paragraph({
          spacing: { after: 240 },
          children: [new TextRun({ text: block.text, size: 18, color: '5C6366' })],
        })
      case 'heading':
        return new Paragraph({
          spacing: { before: 240, after: 80 },
          children: [new TextRun({ text: block.text, bold: true, size: 22, color: '14584A' })],
        })
      case 'entry':
        return new Paragraph({
          spacing: { before: 120 },
          children: [new TextRun({ text: block.text, bold: true, size: 20 })],
        })
      case 'bullet':
        return new Paragraph({
          bullet: { level: 0 },
          children: [new TextRun({ text: block.text, size: 19 })],
        })
      default:
        return new Paragraph({ children: [new TextRun({ text: block.text, size: 19 })] })
    }
  })

  const document = new Document({
    creator: '简册 Resume Studio',
    title: resume.name || '我的简历',
    sections: [{ properties: {}, children: paragraphs }],
  })

  return Packer.toBlob(document)
}

export function normalizeFilename(name: string, format: string): string {
  const extension = format === 'PDF' ? 'pdf' : format === 'DOCX' ? 'docx' : 'txt'
  const base =
    name
      .trim()
      .replace(/[\\/:*?"<>|]+/g, '-')
      .replace(/\.(pdf|docx|txt)$/i, '')
      .slice(0, 60) || '我的简历'
  return `${base}.${extension}`
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
