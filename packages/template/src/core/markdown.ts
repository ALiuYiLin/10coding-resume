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

export function stripListMarker(line: string): string {
  return line.replace(/^\s*(?:[-*•·]|\d+\.)\s+/, '')
}
