# @10coding-resume/template

从 `ui/pencil/10coding-resume.pen` 提取的数据驱动简历模板包。

## 模板

| 模板 | ID | 尺寸 |
| --- | --- | --- |
| 模板 01 · 单栏经典 | `classic-single` | 560 × 792 |
| 模板 02 · 经典双栏 | `classic-two-column` | 560 × 792 |
| 模板 03 · 单栏色块 | `classic-color-block` | 560 × 792 |

## 使用

```bash
pnpm add @10coding-resume/template
```

```ts
import '@10coding-resume/template/style.css'
```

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

## 分页与打印

- `v-model:page`：0-based 页码
- `@pages-change="(pageCount, overflow) => ..."`：分页结果
- 屏幕只显示当前页；`@media print` 输出全部 `.ct-page`
- 每个 `.ct-page` 为 560 × 792，宿主应用负责 A4 打印缩放

## 全屏预览

```vue
<TemplateFullscreenPreview
  :open="open"
  :resume="resume"
  v-model:page="page"
  title="模板 01 · 单栏经典"
  @close="open = false"
/>
```

独立全屏覆盖层，不使用 DialogShell：

- 默认适合页面，完整显示 A4
- − / ＋ 调整缩放（50%–300%），Ctrl + 滚轮 连续缩放
- Ctrl + 0 恢复适合页面
- Esc 关闭、锁定背景滚动、焦点还原
- 工具栏保留翻页、缩放与关闭

## 边界

- 模板包不依赖 Pinia、Vue Router、web store
- 只负责版式与分页，不处理保存、分享、导出流程
- CSS 通过 `@10coding-resume/template/style.css` 显式引入

详细属性见 `docs/templates/index.md` 与 `docs/templates/classic-single.md`。
