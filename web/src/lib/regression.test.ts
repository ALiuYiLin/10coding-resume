import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'

import { editorResume } from '@/data/mock'
import { buildPlainText } from '@/lib/export-document'
import { buildDocumentBlocks, paginateDocumentBlocks, type DocumentBlock } from '@10coding-resume/template'
import { useResumeStore } from '@/stores'

const plain = (id: string, text = id): DocumentBlock => ({ id, kind: 'plain', text })

describe('分页边界', () => {
  it('空内容返回一页空页', () => {
    const result = paginateDocumentBlocks([], [], 712)
    expect(result.pages).toHaveLength(1)
    expect(result.pages[0]).toEqual([])
    expect(result.overflow).toBe(false)
  })

  it('单块高于整页时标记 overflow', () => {
    const blocks = [plain('tall')]
    const result = paginateDocumentBlocks(blocks, [800], 712)
    expect(result.overflow).toBe(true)
    expect(result.pages.flat()).toHaveLength(1)
  })

  it('区块标题、条目头与首条要点不会被拆开', () => {
    const blocks: DocumentBlock[] = [
      { id: 'section', kind: 'section', text: '工作经历' },
      { id: 'head', kind: 'entry-head', primary: '字节跳动', secondary: '前端' },
      { id: 'line-1', kind: 'entry-line', text: '第一条' },
      { id: 'line-2', kind: 'entry-line', text: '第二条' },
    ]
    const result = paginateDocumentBlocks(blocks, [20, 20, 20, 60], 100)

    expect(result.pages).toHaveLength(2)
    expect(result.pages[0]?.map((block) => block.id)).toEqual(['section', 'head', 'line-1'])
    expect(result.pages[1]?.map((block) => block.id)).toEqual(['line-2'])
  })

  it('超长条目按要点拆页且不丢块', () => {
    const blocks = Array.from({ length: 40 }, (_, index) => plain(`line-${index}`))
    const result = paginateDocumentBlocks(
      blocks,
      blocks.map(() => 30),
      100,
    )
    expect(result.pages.length).toBeGreaterThan(1)
    expect(result.pages.flat().map((block) => block.id)).toEqual(blocks.map((block) => block.id))
  })

  it('超多经历分页后每个块恰好出现一次', () => {
    const resume = JSON.parse(JSON.stringify(editorResume))
    resume.experiences = Array.from({ length: 30 }, (_, index) => ({
      id: `exp-${index}`,
      company: `公司 ${index}`,
      role: '前端工程师',
      start: '2020-01',
      end: '至今',
      period: '2020.01 — 至今',
      description: '- 负责核心模块\n- 性能优化 30%\n- 组件库建设',
    }))

    const blocks = buildDocumentBlocks(resume)
    const { pages, overflow } = paginateDocumentBlocks(
      blocks,
      blocks.map(() => 25),
      120,
    )

    expect(overflow).toBe(false)
    expect(pages.length).toBeGreaterThan(1)
    expect(pages.flat().map((block) => block.id)).toEqual(blocks.map((block) => block.id))
  })
})

describe('保存与恢复', () => {
  beforeEach(() => {
    globalThis.localStorage.clear()
    setActivePinia(createPinia())
  })

  it('保存后重新加载可以恢复草稿', async () => {
    const store = useResumeStore()
    store.load('regression-resume')
    store.resume.name = '测试姓名'
    store.markDirty()
    await store.save()

    setActivePinia(createPinia())
    const reloaded = useResumeStore()
    reloaded.load('regression-resume')

    expect(reloaded.restored).toBe(true)
    expect(reloaded.resume.name).toBe('测试姓名')
  })

  it('撤销与重做回到上一步内容', () => {
    const store = useResumeStore()
    store.load('regression-resume')
    const original = store.resume.name

    store.resume.name = '改过的名字'
    store.commitHistory()
    expect(store.canUndo).toBe(true)

    store.undo()
    expect(store.resume.name).toBe(original)
    store.redo()
    expect(store.resume.name).toBe('改过的名字')
  })
})

describe('导出一致性', () => {
  it('导出的纯文本跳过隐藏区块并保留可见区块', () => {
    const resume = JSON.parse(JSON.stringify(editorResume))
    const text = buildPlainText(resume, { fonts: true, links: true, compress: false }, {
      order: ['basic', 'experience', 'projects'],
      hidden: ['projects'],
    })

    expect(text).toContain('陈墨')
    expect(text).toContain('工作经历')
    expect(text).toContain('字节跳动')
    expect(text).not.toContain('项目经历')
  })

  it('导出的纯文本覆盖所有可见区块', () => {
    const resume = JSON.parse(JSON.stringify(editorResume))
    const blocks = buildDocumentBlocks(resume)
    const text = buildPlainText(resume, { fonts: true, links: true, compress: false }, {
      order: ['basic', 'objective', 'experience', 'projects', 'education', 'skills', 'languages', 'awards'],
      hidden: [],
    })

    for (const section of blocks.filter((block) => block.kind === 'section')) {
      expect(text).toContain(section.text ?? '')
    }
  })
})
