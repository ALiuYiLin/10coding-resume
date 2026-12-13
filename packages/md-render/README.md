# @10coding-resume/md-render

基于 `markdown-it` + `@mdit/plugin-attrs` 的 Markdown → HTML 渲染器。

## 使用

```bash
pnpm add @10coding-resume/md-render
```

```ts
import { renderMarkdown, renderMarkdownInline } from '@10coding-resume/md-render'

renderMarkdown('# 标题 {#hero .title}')
// <h1 id="hero" class="title">标题</h1>

renderMarkdownInline('**重点**{.accent}')
// <strong class="accent">重点</strong>
```

## 自定义实例

```ts
import { createMarkdownRenderer } from '@10coding-resume/md-render'

const md = createMarkdownRenderer({
  linkify: true,
  typographer: true,
  attrs: {
    allowed: ['class', 'id', 'title', 'style', /^data-/, /^aria-/],
  },
})

md.render('# 标题 {#hero .title}')
md.renderInline('**重点**{.accent}')
```

## 默认值

| 选项 | 默认值 |
| --- | --- |
| `html` | `false` |
| `linkify` | `true` |
| `typographer` | `true` |
| `breaks` | `false` |
| `attrs` | 启用 |

默认不允许原始 HTML。需要原始 HTML 时显式传 `html: true`，并自行保证输入可信。

`attrs` 默认只放行：

```text
class
id
title
style
data-*
aria-*
```

`on*`、`href`、`src` 等属性不会被 attrs 插件写入。需要更多属性时覆盖 `attrs.allowed`。

## 输出

```ts
const md = createMarkdownRenderer()
md.md          // 原始 MarkdownIt 实例
md.render()    // 块级 Markdown → HTML
md.renderInline()
```

## 构建

```bash
pnpm --filter @10coding-resume/md-render build
pnpm --filter @10coding-resume/md-render test
```
