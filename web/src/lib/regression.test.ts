import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'

import { editorResume } from '@/data/mock'
import { buildPlainText } from '@/lib/export-document'
import { paginateSectionHeights } from '@10coding-resume/template'
import { useResumeStore } from '@/stores'

describe('分页边界', () => {
  it('空内容返回一页空页', () => {
    const result = paginateSectionHeights([], 712)
    expect(result.pages).toHaveLength(1)
    expect(result.pages[0]).toEqual([])
    expect(result.overflow).toBe(false)
  })

  it('单个 section 高于整页时标记 overflow', () => {
    const result = paginateSectionHeights([800], 712)
    expect(result.overflow).toBe(true)
    expect(result.pages.flat()).toHaveLength(1)
  })

  it('section 作为原子单位分页，不丢内容', () => {
    const result = paginateSectionHeights([40, 40, 40], 100)
    expect(result.pages).toHaveLength(2)
    expect(result.pages.flat()).toEqual([0, 1, 2])
  })

  it('超多 section 分页后索引恰好出现一次', () => {
    const heights = Array.from({ length: 40 }, () => 30)
    const result = paginateSectionHeights(heights, 100)
    expect(result.pages.length).toBeGreaterThan(1)
    expect(result.pages.flat()).toEqual(heights.map((_, index) => index))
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
    const text = buildPlainText(resume, { fonts: true, links: true, compress: false }, {
      order: ['basic', 'objective', 'experience', 'projects', 'education', 'skills', 'languages', 'awards'],
      hidden: [],
    })

    for (const heading of ['个人简介', '求职意向', '工作经历', '项目经历', '教育经历', '技能标签', '语言与证书', '荣誉与奖项']) {
      expect(text).toContain(heading)
    }
  })
})
