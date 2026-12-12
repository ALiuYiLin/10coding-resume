import { Document, Packer, Paragraph, TextRun } from 'docx'

import type { EditorResume } from '@/data/mock'
import { buildDocumentBlocks, type DocumentLayout } from '@10coding-resume/template'

export interface ExportOptions {
  fonts: boolean
  links: boolean
  compress: boolean
}

export interface ExportLayout extends DocumentLayout {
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

/** 用与纸张一致的分页块生成导出文本结构，保证内容/顺序一致。 */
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

  const skip = new Set(['head'])
  for (const block of buildDocumentBlocks(resume, layout)) {
    if (skip.has(block.kind)) continue
    const text = block.text ?? ''
    switch (block.kind) {
      case 'summary':
        blocks.push({ kind: 'heading', text: '个人简介' })
        blocks.push({ kind: 'text', text: stripInline(text, options.links) })
        break
      case 'section':
        blocks.push({ kind: 'heading', text: text })
        break
      case 'entry-head':
        blocks.push({
          kind: 'entry',
          text: [block.primary, block.secondary, block.meta].filter(Boolean).join(' · '),
        })
        break
      case 'entry-line':
        blocks.push({ kind: 'bullet', text: stripInline(text, options.links) })
        break
      case 'plain':
        blocks.push({ kind: 'text', text: stripInline(text, options.links) })
        break
      case 'plain-group':
        for (const line of block.lines ?? []) {
          blocks.push({ kind: 'text', text: stripInline(line, options.links) })
        }
        break
      default:
        break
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
