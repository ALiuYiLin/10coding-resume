# 经典双栏

模板 02 · 经典双栏，使用与单栏相同的数据模型。左主列放简介、工作与项目，右次列放教育、奖项、技能与语言。

:::demo 使用 TemplateResume 数据渲染模板 02，可切换页面与全屏预览
demo/template-two-column
:::

## 设计参数

- 页面：560 × 792，padding 46
- 抬头：左右分栏，gap 18
- 双列：主列 `fill_container`，次列固定 176px，gap 24
- 抬头线：1.6px / `#8A3B2E`
- 小节标签：8.6px / 700 / letter-spacing 1.4，砖红底白字
- 字体：Bricolage Grotesque / Inter / IBM Plex Mono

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
