# 模板包

<script setup lang="ts">
import { ref } from 'vue'

import { Button } from '@10coding-resume/components'
import { ClassicSingleColumn, type TemplateResume } from '@10coding-resume/template'

const page = ref(0)
const pageCount = ref(1)
const overflow = ref(false)

const demoResume: TemplateResume = {
  name: '陈墨',
  headline: '高级前端工程师 · 6 年经验',
  contact: '上海 · 138 0013 8000 · chenmo@mail.com · github.com/chenmo',
  targetRole: '高级前端工程师',
  targetCompanies: '字节跳动、小红书',
  summary:
    '6 年前端经验，专注 B 端与增长中台建设。主导 3 次架构升级，将核心页面 LCP 从 3.2s 优化至 0.9s，支撑日均 2600 万 PV。熟悉跨端渲染、数据可视化与低代码搭建，习惯用量化结果衡量技术价值。',
  customSections: [],
  experiences: [
    {
      id: 'exp-bytedance',
      company: '字节跳动',
      role: '高级前端工程师',
      period: '2022.03 — 至今',
      description:
        '主导增长中台前端架构升级，活动页搭建耗时由 3 天降至 4 小时，覆盖 120+ 营销页。\n建设统一投放组件库（48 个组件），接入 6 条业务线。\n推动首屏性能专项，LCP 由 3.2s 降至 0.9s，活动页转化率提升 4.6%。',
    },
    {
      id: 'exp-meituan',
      company: '美团',
      role: '前端工程师',
      period: '2019.07 — 2022.02',
      description:
        '重构外卖商家后台 12 个核心模块，代码量减少 40%，线上缺陷率下降 28%。\n搭建可视化数据看板，支持 30+ 指标自由组合，团队日活使用率 76%。',
    },
  ],
  projects: [
    {
      name: '增长中台可视化搭建平台',
      role: '技术负责人',
      year: '2023',
      description:
        '面向运营的低代码活动页平台，拖拽生成页面；模板复用率 68%，人力投入减少 50%。',
    },
    {
      name: '营销数据看板',
      role: '核心开发',
      year: '2022',
      description: '封装 18 类图表组件，支持 200 万行数据分片渲染，交互帧率稳定在 55fps。',
    },
  ],
  education: [
    { school: '浙江大学', degree: '计算机科学与技术 · 硕士', period: '2016 — 2019' },
    { school: '华中科技大学', degree: '软件工程 · 本科', period: '2012 — 2016' },
  ],
  skills:
    'TypeScript · React · Vue 3 · Node.js · 性能优化 · 数据可视化 · Webpack / Vite · 低代码搭建',
  languages: '英语 CET-6（可作为工作语言）· 普通话（母语）',
  awards: [
    {
      title: '年度技术突破奖',
      source: '字节跳动 · 团队奖',
      year: '2023',
      description: '主导的增长中台项目获年度技术突破奖，服务 6 条业务线。',
    },
    {
      title: '优秀毕业生',
      source: '浙江大学 · 计算机学院',
      year: '2019',
      description: '计算机学院优秀毕业生，毕业设计获评优秀。',
    },
  ],
}

function onPagesChange(count: number, isOverflow: boolean): void {
  pageCount.value = count
  overflow.value = isOverflow
}
</script>

`@10coding-resume/template` 是从 `ui/pencil/10coding-resume.pen` 提取的数据驱动简历模板包。模板只负责纸张版式，不依赖 Pinia、Vue Router 或 web 的业务状态。

当前内置：

| 模板 | ID | 版式 |
| --- | --- | --- |
| 模板 01 · 单栏经典 | `classic-single` | 单栏，560 × 792 |

## 在线预览

下面是 `ClassicSingleColumn` 使用 `TemplateResume` 数据实际渲染的效果，共 {{ pageCount }} 页，可切换页面。

<div class="template-demo">
  <ClassicSingleColumn
    v-model:page="page"
    :resume="demoResume"
    @pages-change="onPagesChange"
  />
</div>

<div class="template-demo-bar">
  <Button size="sm" variant="secondary" :disabled="page <= 0" @click="page -= 1">
    上一页
  </Button>
  <span class="template-demo-page">第 {{ page + 1 }} / {{ pageCount }} 页</span>
  <Button size="sm" variant="secondary" :disabled="page >= pageCount - 1" @click="page += 1">
    下一页
  </Button>
</div>

<p v-if="overflow" class="template-demo-warn">内容超过单页，已自动分页。</p>

<style scoped>
.template-demo {
  display: flex;
  justify-content: center;
  overflow: auto;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-alt);
}

.template-demo :deep(.ct-page) {
  flex: none;
}

.template-demo-bar {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  margin-top: 12px;
}

.template-demo-page {
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.template-demo-warn {
  margin: 8px 0 0;
  color: var(--vp-c-warning-text);
  font-size: 12px;
  text-align: center;
}
</style>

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
