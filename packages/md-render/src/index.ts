import MarkdownIt, { type MarkdownIt as MarkdownItInstance, type MarkdownItOptions } from 'markdown-it'
import { attrs, type AllowedAttrs, type MarkdownItAttrsOptions } from '@mdit/plugin-attrs'

export interface MarkdownRenderOptions {
  /** 允许原始 HTML。默认关闭，避免 Markdown 内容注入。 */
  html?: boolean
  linkify?: boolean
  typographer?: boolean
  breaks?: boolean
  highlight?: MarkdownItOptions['highlight']
  /** 关闭或自定义 attrs 插件。 */
  attrs?: boolean | MarkdownItAttrsOptions
}

/**
 * attrs 的默认可写属性。
 *
 * 不放行 on* / href / src 等可执行或可外链属性；
 * 需要更多属性时由调用方显式覆盖 `attrs.allowed`。
 */
export const SAFE_ATTRS = [
  'class',
  'id',
  'title',
  'style',
  /^data-/,
  /^aria-/,
] as AllowedAttrs

const DEFAULT_OPTIONS: Required<
  Pick<MarkdownRenderOptions, 'html' | 'linkify' | 'typographer' | 'breaks'>
> = {
  html: false,
  linkify: true,
  typographer: true,
  breaks: false,
}

export interface MarkdownRenderer {
  readonly md: MarkdownItInstance
  render(source: string): string
  renderInline(source: string): string
}

/**
 * 创建一个独立的 MarkdownIt 实例。
 *
 * `attrs` 默认启用，并限制为安全属性白名单。
 */
export function createMarkdownRenderer(options: MarkdownRenderOptions = {}): MarkdownRenderer {
  const md = new MarkdownIt({
    html: options.html ?? DEFAULT_OPTIONS.html,
    linkify: options.linkify ?? DEFAULT_OPTIONS.linkify,
    typographer: options.typographer ?? DEFAULT_OPTIONS.typographer,
    breaks: options.breaks ?? DEFAULT_OPTIONS.breaks,
    highlight: options.highlight,
  })

  if (options.attrs !== false) {
    const attrsOptions = options.attrs === true || options.attrs === undefined ? {} : options.attrs
    md.use(attrs, {
      ...attrsOptions,
      allowed: attrsOptions.allowed ?? SAFE_ATTRS,
    })
  }

  return {
    md,
    render: (source) => md.render(source),
    renderInline: (source) => md.renderInline(source),
  }
}

export const markdown = createMarkdownRenderer()

/** Markdown → HTML，使用共享默认实例。 */
export function renderMarkdown(source: string): string {
  return markdown.render(source)
}

/** 行内 Markdown → HTML，使用共享默认实例。 */
export function renderMarkdownInline(source: string): string {
  return markdown.renderInline(source)
}
