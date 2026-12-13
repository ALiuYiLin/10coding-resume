# CSS Contract

本文件冻结简历模板对外暴露的 DOM 与 CSS 约定。  
高级设置、`advancedCss`、PDF 导出和样式导出都依赖这份契约。

## 1. 选择器契约

以下类名与数据属性属于长期稳定接口：

```html
<div class="classic-root" data-resume-root data-resume-instance="v-0">
  <div class="classic-page" data-resume-page="0">
    <header class="classic-head" data-resume-part="header">...</header>

    <section
      class="classic-section classic-section--projects"
      data-resume-section="projects"
    >
      <div class="classic-section-head" data-resume-part="head">
        <span class="classic-section-title" data-resume-part="title">项目经历</span>
        <span class="classic-section-rule" data-resume-part="rule"></span>
      </div>

      <article class="classic-entry" data-resume-entry>
        <div class="classic-entry-head" data-resume-part="entry-head">
          <div class="classic-entry-left">...</div>
          <span class="classic-entry-meta">...</span>
        </div>
      </article>
    </section>
  </div>
</div>
```

### 稳定类名

```text
.classic-root
.classic-page
.classic-head
.classic-section
.classic-section--{sectionKey}
.classic-section-head
.classic-section-title
.classic-section-rule
.classic-entry
.classic-entry-head
.classic-entry-left
.classic-entry-meta
```

### 稳定数据属性

```text
data-resume-root
data-resume-instance
data-resume-page
data-resume-section="{sectionKey}"
data-resume-part="header | head | title | rule | entry-head"
data-resume-entry
```

优先使用数据属性定位：

```css
[data-resume-section='projects'] {
  padding-bottom: 8px;
}

[data-resume-section='projects'] .classic-entry-meta {
  letter-spacing: 0.2px;
}
```

### 不作为契约

以下内容属于内部实现，可能变化：

- 分页辅助类
- 布局状态类
- 组件内部临时 variant 类
- 滚动测量节点
- 打印专用容器

## 2. 样式顺序

模板样式按以下顺序生效：

```text
组件基础样式（style.css）
  < 主题令牌 / 全局 Tokens / Section Tokens
  < advancedCss
```

不使用全局 `@layer`，避免宿主页面未分层的样式（如文档站 `.vp-doc p`）反向覆盖模板基础样式。

`advancedCss` 在同一个实例样式标签中最后输出，因此同优先级规则可以覆盖前面的 Token 规则。

## 3. 实例隔离

每个模板实例有唯一实例属性：

```html
<div class="classic-root" data-resume-instance="v-0">
```

生成的选择器都带实例前缀：

```css
[data-resume-instance='v-0'] {
  --classic-section-padding-top: 8px;
}

[data-resume-instance='v-0'] [data-resume-section='projects'] {
  --classic-section-padding-top: 18px;
}
```

因此同一页面渲染多个模板示例时，令牌和自定义 CSS 不会互相污染。

## 4. `advancedCss`

配置结构：

```ts
type AdvancedCssMode = 'declarations' | 'stylesheet'

interface AdvancedCssConfig {
  mode?: AdvancedCssMode
  css?: string
}
```

文档级：

```ts
const config = {
  advancedCss: {
    mode: 'stylesheet',
    css: `
      .classic-entry-meta {
        letter-spacing: 0.2px;
      }
    `,
  },
}
```

区块级：

```ts
const config = {
  sections: {
    projects: {
      advancedCss: {
        mode: 'declarations',
        css: `
          padding-bottom: 8px;
          border-left: 2px solid var(--classic-accent);
        `,
      },
    },
  },
}
```

### 模式

- `declarations`：只写声明，系统自动套用当前作用域选择器。
- `stylesheet`：写完整 CSS，允许后代选择器、伪元素、`@media print`。
- 文档级默认 `stylesheet`；区块级默认 `declarations`。

### 作用域

- 文档级完整样式表会嵌套在 `[data-resume-instance='...']` 内，选择器相对实例根节点解析。
- 区块级 `declarations` 会自动套用 `[data-resume-section='key']`。
- 区块级 `stylesheet` 会嵌套在实例根节点内；作用域选择只用于定位和选择器提示，完整样式表应自行使用稳定选择器限定目标。
- 在完整样式表中，`&` 指向实例根节点。

示例：

```css
/* 完整样式表：按实例隔离 */
.classic-section--projects {
  border-left: 2px solid var(--classic-accent);
}

/* 需要直接指向实例根节点时 */
& {
  --classic-accent: #8A3B2E;
}
```

### 不与 Token 重复

`advancedCss` 不是令牌表单。常用场景：

```css
[data-resume-section='projects'] {
  border-left: 2px solid var(--classic-accent);
}

[data-resume-section='projects'] .classic-entry-meta {
  font-size: 8.4px;
}
```

高级 CSS 可以设置令牌变量，也可以直接覆盖组件属性。它是最后一层，但不应被用来替代 `head`、`presentation`、`rule` 等语义配置。

## 5. 当前状态

已完成：

- 稳定 DOM 数据属性
- 组件基础样式 + Token + `advancedCss` 的顺序覆盖
- Section Tokens 从内联 style 改为实例级 CSS 规则
- `advancedCss` 运行时注入
- 文档级 / 区块级完整 CSS 按实例嵌套隔离
- 画布与文档共用同一份生成的 CSS
- web 高级面板的持久化与基础编辑

尚未完成：

- 高级编辑器全屏与规则管理
- 独立 `.css` 导出
- PDF 导出样式注入
- CSS 校验与错误提示
