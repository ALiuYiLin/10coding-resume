# 模板包


`@10coding-resume/template` 是从 `ui/pencil/10coding-resume.pen` 提取的数据驱动简历模板包。模板只负责纸张版式，不依赖 Pinia、Vue Router 或 web 的业务状态。

当前内置：

| 模板 | ID | 版式 |
| --- | --- | --- |
| 模板 01 · 单栏经典 | `classic-single` | 单栏，560 × 792 |

## 在线预览

下面是 `ClassicSingleColumn` 使用 `TemplateResume` 数据实际渲染的效果。

:::demo 使用 TemplateResume 数据渲染模板 01，可切换页面
demo/template
:::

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
  experiences: [
    {
      id: 'exp-1',
      company: '字节跳动',
      role: '高级前端工程师',
      period: '2022.03 — 至今',
      description: '主导增长中台前端架构升级，活动页搭建耗时由 3 天降至 4 小时。\n建设统一投放组件库，接入 6 条业务线。',
    },
  ],
  projects: [],
  education: [
    { school: '浙江大学', degree: '计算机科学与技术 · 硕士', period: '2016 — 2019' },
  ],
  skills: 'TypeScript · React · Vue 3 · Node.js',
  languages: '英语 CET-6 · 普通话（母语）',
  awards: [],
}
</script>

<template>
  <ClassicSingleColumn v-model:page="page" :resume="resume" />
</template>
```

## 多页与分页

组件会根据内容自动分页，并把页数通过 `pages-change` 抛出：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { ClassicSingleColumn } from '@10coding-resume/template'

const page = ref(0)
const pageCount = ref(1)
</script>

<template>
  <ClassicSingleColumn
    v-model:page="page"
    :resume="resume"
    @pages-change="pageCount = $event"
  />

  <p>第 {{ page + 1 }} / {{ pageCount }} 页</p>
</template>
```

- `v-model:page` 是 0-based 页码
- `pages-change` 参数为 `(pageCount, overflow)`
- 区块标题会与首条目绑定，避免标题单独留在页尾
- 内容超过单页时自动生成新的 `.ct-page`

## 区块顺序与显隐

```vue
<ClassicSingleColumn
  :resume="resume"
  :section-order="['basic', 'experience', 'projects', 'education', 'skills']"
  :hidden-sections="['awards']"
/>
```

支持的 key：

`basic`、`objective`、`experience`、`projects`、`education`、`skills`、`languages`、`awards`、`custom:<id>`。

## 全屏预览

模板包提供独立的 `TemplateFullscreenPreview`，不依赖 `DialogShell`：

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
- 全屏内部同样使用 `ClassicSingleColumn`，分页与打印保持一致

## 打印

模板同时渲染屏幕单页和打印页：

- 屏幕只显示当前页
- `@media print` 下显示全部页面
- 每个 `.ct-page` 为 560 × 792，打印时按 A4 缩放
- 需要应用层提供 `@page { size: A4 portrait; margin: 0 }`

```ts
window.print()
```

## API

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `resume` | `TemplateResume` | 必填 | 简历数据 |
| `page` | `number` | `0` | 当前页，0-based |
| `sectionOrder` | `string[]` | 默认顺序 | 区块顺序 |
| `hiddenSections` | `string[]` | `[]` | 隐藏区块 |
| `accent` | `string` | `#14584A` | 强调色 |

### TemplateFullscreenPreview

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | 必填 | 是否显示全屏预览 |
| `resume` | `TemplateResume` | 必填 | 简历数据 |
| `title` | `string` | `模板预览` | 工具栏标题 |
| `page` | `number` | `0` | 当前页 |
| `sectionOrder` | `string[]` | 默认顺序 | 区块顺序 |
| `hiddenSections` | `string[]` | `[]` | 隐藏区块 |
| `accent` | `string` | `#14584A` | 强调色 |

| Event | 参数 | 说明 |
| --- | --- | --- |
| `close` | — | 关闭全屏 |
| `update:page` | `page: number` | 当前页变化 |
| `pages-change` | `(pageCount, overflow)` | 分页结果 |

| Event | 参数 | 说明 |
| --- | --- | --- |
| `update:page` | `page: number` | 当前页变化 |
| `pages-change` | `(pageCount, overflow)` | 分页完成 |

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

## 设计参数

模板 01 取自 Pencil 节点 `gkHAZ`：

- 页面：560 × 792，padding 46
- 姓名：26px / 700
- 小节标题：9.2px / 700 / letter-spacing 1.3
- 正文：9px / line-height 1.76
- 强调色：`#14584A`
- 字体：Bricolage Grotesque / Inter / IBM Plex Mono

颜色与字体优先使用宿主应用的 `--resume-*` / `--color-*` 变量，缺省时使用模板内置值。
