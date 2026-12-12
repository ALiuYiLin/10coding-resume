const HTML_ESCAPE: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => HTML_ESCAPE[char] ?? char)

const SAFE_LINK = /^(https?:|mailto:|#|\/)/i

/** 行内 Markdown：粗体、斜体、行内代码、链接；先转义再渲染，避免注入。 */
export function renderInlineMarkdown(source: string): string {
  let text = escapeHtml(source)

  text = text.replace(/`([^`]+)`/g, '<code>$1</code>')
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  text = text.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>')
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_match, label: string, url: string) => {
    if (!SAFE_LINK.test(url)) return label
    return `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`
  })

  return text
}

/** 去掉已有的列表符号，渲染时统一只加一个「·」。 */
export function stripListMarker(line: string): string {
  return line.replace(/^\s*(?:[-*•·]|\d+\.)\s+/, '')
}

/** 描述按行拆分，空行直接丢弃，避免出现孤立「·」。 */
export function markdownLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}
