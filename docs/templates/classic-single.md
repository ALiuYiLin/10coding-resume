# 经典单列

模板 01 · 单栏经典，来自 Pencil 节点 `gkHAZ`。大标题抬头、细分隔线小节，适合技术与产品岗位。

:::demo 使用 TemplateResume 数据渲染模板 01，可切换页面与全屏预览
demo/template
:::

## 设计参数

- 页面：560 × 792，padding 46
- 姓名：26px / 700
- 小节标题：9.2px / 700 / letter-spacing 1.3
- 正文：9px / line-height 1.76
- 强调色：`#14584A`
- 字体：Bricolage Grotesque / Inter / IBM Plex Mono

## 使用

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { ClassicSingleColumn } from '@10coding-resume/template'

const page = ref(0)
</script>

<template>
  <ClassicSingleColumn v-model:page="page" :resume="resume" />
</template>
```

安装、数据映射、分页、打印与 API 见 [模板包](/templates/)。
