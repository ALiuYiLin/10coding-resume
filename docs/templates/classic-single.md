# 经典单列

模板 01 · 单栏经典，来自 Pencil 节点 `gkHAZ`。大标题抬头、细分隔线小节，适合技术与产品岗位。

`classic-single` 是一个**布局组件**：

```text
ClassicSingleColumn + theme / tokens / section config
```

通过 `config` 可以切换主题、调整令牌、覆盖单个区块的小节头样式，而不需要新模板组件。

## 默认 classic

```ts
const config = {
  theme: 'classic',
}
```

:::demo 默认 classic 主题：绿色 accent、normal 小节头
demo/classic-single/default
:::

## brick 主题

brick 主题使用砖红 accent 和标签式小节头：

```ts
const config = {
  theme: 'brick',
}
```

:::demo 单栏布局 + brick 主题
demo/classic-single/brick
:::

## 混合小节头

主题只提供默认值，单个 section 可以覆盖：

```ts
const config = {
  theme: 'classic',
  sections: {
    experience: { head: 'brick' },
    projects: { head: 'normal' },
    awards: { head: 'brick' },
  },
}
```

:::demo classic 主题下，工作经历/荣誉使用 brick，项目经历使用 normal
demo/classic-single/mixed
:::

## 时间轴工作经历

`timeline` 是 `ExperienceSection` 的展现形态，不是页面布局：

```ts
const config = {
  theme: 'classic',
  header: { variant: 'left' },
  sections: {
    experience: {
      presentation: 'timeline',
      head: 'number',
    },
  },
}
```

:::demo 单栏布局 + 时间轴工作经历 + 编号小节头
demo/classic-single/timeline
:::

## 令牌覆盖

只改令牌，不碰组件 CSS：

```ts
const config = {
  theme: 'classic',
  tokens: {
    sectionPaddingTop: '12px',
    entryGap: '4px',
    summaryLineHeight: '1.85',
    headNameSize: '28px',
    sectionTitleSize: '10px',
  },
}
```

:::demo 调整 section 间距、条目间距、简介行高与抬头/标题字号
demo/classic-single/tokens
:::

常用令牌：

| 令牌 | 作用 |
| --- | --- |
| `sectionPaddingTop` | 小节之间的间距 |
| `sectionTitleSize` | normal 小节标题字号 |
| `sectionTitlePadding` | brick 标签内边距 |
| `entryGap` | 条目内部间距 |
| `entryPrimarySize` | 条目主标题字号 |
| `bulletLineHeight` | 要点行高 |
| `summaryLineHeight` | 个人简介行高 |
| `headNameSize` | 姓名字号 |

完整令牌表见 [模板包 · 令牌](/templates/#令牌)。

## 区块顺序与显隐

```ts
const config = {
  theme: 'classic',
  sectionOrder: ['basic', 'experience', 'projects', 'education', 'skills'],
  hiddenSections: ['awards', 'languages'],
}
```

:::demo 只保留简介、经历、项目、教育、技能
demo/classic-single/sections
:::

支持的 section key：

```text
basic
objective
experience
projects
education
skills
languages
awards
custom:<id>
```

## 使用

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { ClassicSingleColumn } from '@10coding-resume/template'

const page = ref(0)
const config = {
  theme: 'classic',
  sectionOrder: ['basic', 'experience', 'projects', 'education', 'skills'],
}
</script>

<template>
  <ClassicSingleColumn
    v-model:page="page"
    :resume="resume"
    :config="config"
  />
</template>
```

## 自行装配

各个区块也单独导出，可以组合自定义页面：

```vue
<script setup lang="ts">
import {
  ClassicHead,
  ExperienceSection,
  ProjectsSection,
  SectionHead,
  SummarySection,
} from '@10coding-resume/template'
</script>

<template>
  <ClassicHead :resume="resume" />
  <SummarySection :text="resume.summary" />
  <ExperienceSection :experiences="resume.experiences" />
  <ProjectsSection :projects="resume.projects" />
</template>
```

> 自行装配时，分页和页面容器由使用方负责；`ClassicSingleColumn` 已经包含这两部分。

## 相关样式组件

- [小节头样式](/templates/classic-section-head)
- [工作经历样式](/templates/classic-experience)
- [抬头样式](/templates/classic-header)

## 设计参数

- 页面：560 × 792，padding 46
- 姓名：26px / 700
- 小节标题：9.2px / 700 / letter-spacing 1.3
- 正文：9px / line-height 1.76
- 强调色：`#14584A`（classic）/ `#8A3B2E`（brick）
- 字体：Bricolage Grotesque / Inter / IBM Plex Mono

## API

### ClassicSingleColumn

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `resume` | `TemplateResume` | 必填 | 简历数据 |
| `config` | `TemplateConfig` | `{}` | 主题、令牌、区块配置 |
| `page` | `number` | `0` | 当前页，0-based |

| Event | 参数 | 说明 |
| --- | --- | --- |
| `update:page` | `page: number` | 当前页变化 |
| `pages-change` | `(pageCount, overflow)` | 分页完成 |

### TemplateConfig

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `theme` | `'classic' \| 'brick'` | 主题预设 |
| `sectionHead` | `'normal' \| 'brick'` | 全局小节头默认值 |
| `sections` | `Record<string, SectionStyleConfig>` | 单个区块的 head / class / tokens |
| `tokens` | `TemplateTokens` | 全局令牌覆盖 |
| `sectionOrder` | `string[]` | 区块顺序 |
| `hiddenSections` | `string[]` | 隐藏区块 |
| `accent` | `string` | 覆盖主题 accent |
| `font` | `'inter' \| 'source'` | 字体 |

## 全屏预览

```vue
<TemplateFullscreenPreview
  :open="open"
  :resume="resume"
  :page="page"
  :config="config"
  template-id="classic-single"
  title="模板 01 · 单栏经典"
/>
```

安装、数据映射、分页、打印与完整 API 见 [模板包](/templates/)。
