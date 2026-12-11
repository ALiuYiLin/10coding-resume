const dateFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** 日期格式化为 2026/12/11；非法输入返回占位符。 */
export function formatDate(value: string | number | Date): string {
  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? '—' : dateFormatter.format(date)
}

/** 超过 max 个字符时截断并追加省略号（按码点计数，中文不会被截半）。 */
export function truncate(text: string, max = 60): string {
  const characters = Array.from(text)
  return characters.length <= max ? text : `${characters.slice(0, max).join('')}…`
}
