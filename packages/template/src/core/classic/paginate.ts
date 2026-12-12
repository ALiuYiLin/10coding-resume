import type { TemplateBlock } from '../../types'

/**
 * 按页高装箱。区块标题与首条目头/首条 bullet 绑定，
 * 避免标题单独留在页尾；其余条目可跨页拆分。
 */
export function paginateTemplateBlocks(
  blocks: TemplateBlock[],
  heights: number[],
  pageHeight: number,
): { pages: TemplateBlock[][]; overflow: boolean } {
  const units: TemplateBlock[][] = []
  let index = 0

  while (index < blocks.length) {
    const block = blocks[index]
    if (!block) break

    if (block.kind === 'section') {
      const unit = [block]
      const next = blocks[index + 1]
      if (next?.kind === 'entry') {
        unit.push(next)
        const line = blocks[index + 2]
        if (line?.kind === 'line') unit.push(line)
      }
      units.push(unit)
      index += unit.length
      continue
    }

    if (block.kind === 'entry') {
      const unit = [block]
      const line = blocks[index + 1]
      if (line?.kind === 'line') unit.push(line)
      units.push(unit)
      index += unit.length
      continue
    }

    units.push([block])
    index += 1
  }

  const heightsById = new Map(blocks.map((block, i) => [block.id, heights[i] ?? 0]))
  const pages: TemplateBlock[][] = []
  let current: TemplateBlock[] = []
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
