# 紧凑单栏

模板 03 · 紧凑单栏，使用与经典单栏相同的数据模型，通过更紧凑的缩放适配内容较多的简历。

:::demo 使用 TemplateResume 数据渲染模板 03，可切换页面与全屏预览
demo/template-compact
:::

## 设计参数

- 页面：560 × 792
- 版式：`compact`
- 强调色：`#14584A`
- 字体：Bricolage Grotesque / Inter / IBM Plex Mono

## 使用

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { ClassicCompact } from '@10coding-resume/template'

const page = ref(0)
</script>

<template>
  <ClassicCompact v-model:page="page" :resume="resume" />
</template>
```

安装、数据映射、分页、打印与 API 见 [模板包](/templates/)。
