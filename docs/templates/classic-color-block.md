# 单栏色块

模板 03 · 单栏色块，使用与经典单栏相同的数据模型，以砖红色小节标签和页眉线强化层级。

:::demo 使用 TemplateResume 数据渲染模板 03，可切换页面与全屏预览
demo/template-color-block
:::

## 设计参数

- 页面：560 × 792，padding 46
- 小节标签：8.6px / 700 / letter-spacing 1.4，砖红底白字
- 抬头线：1.6px / `#8A3B2E`
- 强调色：`#8A3B2E`
- 字体：Bricolage Grotesque / Inter / IBM Plex Mono

## 使用

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { ClassicSingleColumn } from '@10coding-resume/template'

const page = ref(0)
</script>

<template>
  <ClassicSingleColumn
    v-model:page="page"
    :resume="resume"
    :config="{ theme: 'classic-color-block' }"
  />
</template>
```

安装、数据映射、分页、打印与 API 见 [模板包](/templates/)。
