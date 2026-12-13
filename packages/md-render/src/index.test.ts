import { describe, expect, it } from 'vitest'

import { createMarkdownRenderer, renderMarkdown, renderMarkdownInline } from './index'

describe('renderMarkdown', () => {
  it('renders headings with attrs', () => {
    const html = renderMarkdown('# 标题 {#hero .title data-kind="resume"}')
    expect(html).toContain('<h1 id="hero" class="title" data-kind="resume">标题</h1>')
  })

  it('renders inline attrs', () => {
    const html = renderMarkdownInline('**重点**{.accent}')
    expect(html).toContain('<strong class="accent">重点</strong>')
  })

  it('keeps unsafe attributes out by default', () => {
    const html = renderMarkdown('# 标题 {onclick="alert(1)"}')
    expect(html).not.toContain('onclick')
  })

  it('does not render raw html by default', () => {
    const html = renderMarkdown('<script>alert(1)</script>')
    expect(html).not.toContain('<script>')
    expect(html).toContain('&lt;script&gt;')
  })

  it('can disable attrs', () => {
    const html = createMarkdownRenderer({ attrs: false }).render('# 标题 {.title}')
    expect(html).not.toContain('class="title"')
  })
})
