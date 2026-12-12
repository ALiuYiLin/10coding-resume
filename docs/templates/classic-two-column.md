# 经典双栏

模板 02 · 经典双栏，使用与单栏相同的数据模型。左侧信息与技能，右侧经历与项目。

:::demo 使用 TemplateResume 数据渲染模板 02，可切换页面与全屏预览
demo/template-two-column
:::

## 设计参数

- 页面：560 × 792
- 版式：`two-col`，左栏信息/技能，右栏经历/项目
- 字体：Bricolage Grotesque / Inter / IBM Plex Mono
- 强调色：`#14584A`

## 使用

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { ClassicTwoColumn } from '@10coding-resume/template'

const page = ref(0)
</script>

<template>
  <ClassicTwoColumn v-model:page="page" :resume="resume" />
</template>
```

安装、数据映射、分页、打印与 API 见 [模板包](/templates/)。
