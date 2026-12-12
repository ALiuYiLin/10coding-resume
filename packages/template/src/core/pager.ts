export interface SectionPagination {
  pages: number[][]
  overflow: boolean
}

/**
 * 按 section 高度装箱。firstHeight 用于首页（扣除抬头），
 * nextHeight 用于后续页。section 是原子单位，不拆分。
 */
export function paginateSectionHeights(
  heights: number[],
  firstHeight: number,
  nextHeight = firstHeight,
): SectionPagination {
  const pages: number[][] = []
  let current: number[] = []
  let used = 0
  let limit = firstHeight
  let overflow = false

  heights.forEach((height, index) => {
    if (height > limit) overflow = true
    if (current.length > 0 && used + height > limit) {
      pages.push(current)
      current = []
      used = 0
      limit = nextHeight
    }
    current.push(index)
    used += height
  })

  if (current.length > 0) pages.push(current)
  if (pages.length === 0) pages.push([])

  return { pages, overflow }
}
