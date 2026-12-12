# 模板包

`@10coding-resume/template` 是从 `ui/pencil/10coding-resume.pen` 提取的数据驱动简历模板包。每个模板都是独立的 `resume + config → 页面` 组件，不依赖 Pinia、Vue Router 或 web 的业务状态。

模板之间不共享通用 block 模型；只共享：

- `TemplateResume` 数据契约
- `TemplateConfig` 配置契约
- 分页测量工具
- 设计令牌与纸张样式

## 模板列表

| 模板 | ID | 版式 | 说明 |
| --- | --- | --- | --- |
| [经典单列](/templates/classic-single) | `classic-single` | 单栏，560 × 792 | 大标题抬头、细分隔线小节 |
| [经典双栏](/templates/classic-two-column) | `classic-two-column` | 双栏，560 × 792 | 左主列经历/项目，右次列教育/技能 |

## 安装与引入

```bash
pnpm add @10coding-resume/template
```

```ts
import '@10coding-resume/template/style.css'
```

## 基本用法

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { ClassicSingleColumn, type TemplateResume } from '@10coding-resume/template'

const page = ref(0)
const resume: TemplateResume = {
  name: '陈墨',
  headline: '高级前端工程师 · 6 年经验',
  contact: '上海 · 138 0013 8000 · chenmo@mail.com',
  targetRole: '高级前端工程师',
  targetCompanies: '字节跳动、小红书',
  summary: '6 年前端经验，专注 B 端与增长中台建设。',
  customSections: [],
  experiences: [],
  projects: [],
  education: [],
  skills: '',
  languages: '',
  awards: [],
}
</script>

<template>
  <ClassicSingleColumn v-model:page="page" :resume="resume" />
</template>
```

## 统一渲染

应用层不需要知道模板细节，可以用 `TemplateRenderer` 按 ID 分发：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { TemplateRenderer } from '@10coding-resume/template'

const page = ref(0)
const config = {
  sectionOrder: ['basic', 'experience', 'projects', 'education', 'skills'],
  hiddenSections: ['awards'],
  accent: '#14584A',
}
</script>

<template>
  <TemplateRenderer
    template-id="classic-two-column"
    :resume="resume"
    :config="config"
    :page="page"
    @update:page="page = $event"
  />
</template>
```

## 配置

```ts
type ThemeName = 'classic' | 'brick'
type SectionHeadVariant = 'normal' | 'brick' | 'number' | 'plain' | 'centered'
type SectionPresentation = 'standard' | 'timeline' | 'compact'

interface TemplateConfig {
  theme?: ThemeName
  header?: HeaderConfig
  sectionHead?: SectionHeadVariant
  sectionRule?: boolean
  tokens?: Partial<Record<TemplateToken, string>>
  sections?: Partial<Record<string, {
    head?: SectionHeadVariant
    rule?: boolean
    presentation?: SectionPresentation
    className?: string
    tokens?: Partial<Record<TemplateToken, string>>
  }>>
  classNames?: {
    root?: string
    sectionHead?: string
  }
  cssVars?: Record<string, string>
  sectionOrder?: string[]
  hiddenSections?: string[]
  accent?: string
  font?: 'inter' | 'source'
}
```

主题只是预设：

| 主题 | accent | 默认 section head |
| --- | --- | --- |
| `classic` | `#14584A` | `normal` |
| `brick` | `#8A3B2E` | `brick` |

用户可以只选主题：

```ts
const config = { theme: 'brick' }
```

也可以覆盖单个区块：

```ts
const config = {
  theme: 'classic',
  sections: {
    experience: { head: 'brick' },
    projects: { head: 'normal' },
  },
}
```

解析顺序：

```text
组件本地 fallback
  → theme tokens
  → config.tokens
  → config.sections[key].tokens
  → config.cssVars
```

### 令牌

常用语义令牌：

| 令牌 | CSS 变量 | 默认 |
| --- | --- | --- |
| `sectionPaddingTop` | `--classic-section-padding-top` | `8px` |
| `sectionHeadGap` | `--classic-section-head-gap` | `7px` |
| `sectionHeadPaddingTop` | `--classic-section-head-padding-top` | `6px` |
| `sectionTitleSize` | `--classic-section-title-size` | `9.2px` |
| `sectionTitleLetterSpacing` | `--classic-section-title-letter-spacing` | `1.3px` |
| `sectionTitleBrickSize` | `--classic-section-title-brick-size` | `8.6px` |
| `sectionTitleBrickLetterSpacing` | `--classic-section-title-brick-letter-spacing` | `1.4px` |
| `sectionTitlePadding` | `--classic-section-title-padding` | `2.8px 7px` |
| `entryGap` | `--classic-entry-gap` | `2.4px` |
| `entryPaddingTop` | `--classic-entry-padding-top` | `3px` |
| `entryPrimarySize` | `--classic-entry-primary-size` | `10.1px` |
| `entrySecondarySize` | `--classic-entry-secondary-size` | `8.8px` |
| `entryMetaSize` | `--classic-entry-meta-size` | `8px` |
| `bulletGap` | `--classic-bullet-gap` | `3px` |
| `bulletSize` | `--classic-bullet-size` | `9px` |
| `bulletLineHeight` | `--classic-bullet-line-height` | `1.76` |
| `summarySize` | `--classic-summary-size` | `9px` |
| `summaryLineHeight` | `--classic-summary-line-height` | `1.74` |
| `plainSize` | `--classic-plain-size` | `9px` |
| `plainLineHeight` | `--classic-plain-line-height` | `1.74` |
| `skillSize` | `--classic-skill-size` | `8.6px` |
| `skillGap` | `--classic-skill-gap` | `1px` |
| `headNameSize` | `--classic-head-name-size` | `26px` |
| `headHeadlineSize` | `--classic-head-headline-size` | `9.5px` |
| `headContactSize` | `--classic-head-contact-size` | `7.6px` |
| `headRuleHeight` | `--classic-head-rule-height` | `1.6px` |
| `headRuleMarginTop` | `--classic-head-rule-margin-top` | `5px` |

示例：

```ts
const config = {
  theme: 'classic',
  tokens: {
    sectionPaddingTop: '10px',
    entryGap: '3px',
  },
  sections: {
    awards: {
      tokens: {
        sectionPaddingTop: '14px',
      },
    },
  },
}
```

`SectionHead` 的变体独立于主题：

```text
normal      普通标题 + 分隔线
brick       砖红标签 + 分隔线
number      编号 + 标题 + 分隔线
plain       只有标题
centered    居中标题
```

```html
<div class="classic-section-head classic-section-head--normal">
```

```html
<div class="classic-section-head classic-section-head--brick">
```

CSS 通过根主题设置 accent：

```css
.classic-template { --classic-accent: #14584A; }
.brick { --classic-accent: #8A3B2E; }

.classic-section-head--brick .classic-section-title {
  background: var(--classic-accent);
  color: #fff;
}
```

支持的 section key：

`basic`、`objective`、`experience`、`projects`、`education`、`skills`、`languages`、`awards`、`custom:<id>`。

不同模板会按自身版式重新组织这些区块，例如双栏会把 `education/awards/skills/languages` 放入右侧次列。

## 多页与分页

每个模板内部负责自己的分页，并通过 `pages-change` 抛出页数：

```vue
<ClassicSingleColumn
  v-model:page="page"
  :resume="resume"
  :config="{ sectionOrder, hiddenSections }"
  @pages-change="(count, overflow) => { pageCount = count; hasOverflow = overflow }"
/>
```

- `v-model:page` 是 0-based 页码
- `pages-change` 参数为 `(pageCount, overflow)`
- 单栏以 section 为分页单位
- 双栏的主列/次列分别测量页码
- 打印时输出全部页面

## 区块顺序与显隐

```vue
<ClassicSingleColumn
  :resume="resume"
  :config="{
    sectionOrder: ['basic', 'experience', 'projects', 'education', 'skills'],
    hiddenSections: ['awards'],
  }"
/>
```

## 全屏预览

模板包提供独立的 `TemplateFullscreenPreview`，通过 `templateId` 预览任意模板：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { TemplateFullscreenPreview } from '@10coding-resume/template'

const open = ref(false)
const page = ref(0)
</script>

<template>
  <button type="button" @click="open = true">全屏预览</button>

  <TemplateFullscreenPreview
    :open="open"
    :resume="resume"
    v-model:page="page"
    template-id="classic-single"
    title="模板 01 · 单栏经典"
    @close="open = false"
  />
</template>
```

- 全屏覆盖整个视口，顶部工具栏保留翻页、缩放与关闭
- 默认「适合页面」，完整显示 A4
- `− / ＋` 调整缩放（50%–300%），`Ctrl + 滚轮` 连续缩放
- `Ctrl + 0` 恢复适合页面
- 支持 `Esc` 关闭、锁定背景滚动、焦点还原

## 打印

模板同时渲染屏幕单页和打印页：

- 屏幕只显示当前页
- `@media print` 下显示全部页面
- 每个模板页面为 560 × 792，打印时按 A4 缩放
- 需要应用层提供 `@page { size: A4 portrait; margin: 0 }`

```ts
window.print()
```

## API

### ClassicSingleColumn

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `resume` | `TemplateResume` | 必填 | 简历数据 |
| `config` | `TemplateConfig` | `{}` | 区块顺序、显隐、强调色、字体 |
| `page` | `number` | `0` | 当前页，0-based |

| Event | 参数 | 说明 |
| --- | --- | --- |
| `update:page` | `page: number` | 当前页变化 |
| `pages-change` | `(pageCount, overflow)` | 分页完成 |

### ClassicTwoColumn

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `resume` | `TemplateResume` | 必填 | 简历数据 |
| `config` | `TemplateConfig` | `{}` | 区块配置；主列/次列由模板分配 |
| `page` | `number` | `0` | 当前页，0-based |

### 单栏色块主题

“单栏色块”不是独立模板，而是单栏布局 + `brick` 主题：

```vue
<ClassicSingleColumn
  :resume="resume"
  :config="{ theme: 'brick' }"
/>
```

不再注册 `classic-color-block` templateId；需要该视觉时直接使用 `brick` 主题。

### TemplateRenderer

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `templateId` | `string` | `classic-single` | 模板 ID |
| `resume` | `TemplateResume` | 必填 | 简历数据 |
| `config` | `TemplateConfig` | `{}` | 模板配置 |
| `page` | `number` | `0` | 当前页 |

| Event | 参数 | 说明 |
| --- | --- | --- |
| `update:page` | `page: number` | 当前页变化 |
| `pages-change` | `(pageCount, overflow)` | 分页完成 |

### TemplateFullscreenPreview

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | 必填 | 是否显示全屏预览 |
| `resume` | `TemplateResume` | 必填 | 简历数据 |
| `title` | `string` | `模板预览` | 工具栏标题 |
| `page` | `number` | `0` | 当前页 |
| `templateId` | `string` | `classic-single` | 预览的模板 ID |
| `config` | `TemplateConfig` | `{}` | 模板配置 |

| Event | 参数 | 说明 |
| --- | --- | --- |
| `close` | — | 关闭全屏 |
| `update:page` | `page: number` | 当前页变化 |
| `pages-change` | `(pageCount, overflow)` | 分页结果 |

## 数据映射

| 模板位置 | 数据字段 |
| --- | --- |
| 姓名 | `resume.name` |
| 职位 | `resume.headline` |
| 联系方式 | `resume.contact` |
| 个人简介 | `resume.summary` |
| 工作经历 | `resume.experiences` |
| 项目经历 | `resume.projects` |
| 教育经历 | `resume.education` |
| 技能 | `resume.skills` |
| 语言 | `resume.languages` |
| 荣誉奖项 | `resume.awards` |
| 自定义区块 | `resume.customSections` |
