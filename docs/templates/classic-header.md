# 抬头样式

抬头是独立展示层，不属于某个模板 layout。

:::demo 同一个简历的 left / centered / photo / band / hero
demo/headers/headers
:::

## 配置

```ts
interface HeaderConfig {
  variant?: 'left' | 'centered' | 'photo' | 'band' | 'hero'
  photo?: 'left' | 'right' | 'circle'
}
```

```ts
const config = {
  theme: 'classic',
  header: {
    variant: 'photo',
    photo: 'right',
  },
}
```

| 变体 | 说明 |
| --- | --- |
| `left` | 默认左对齐抬头 |
| `centered` | 居中姓名/职位/联系方式 |
| `photo` | 姓名信息 + 肖像 |
| `band` | 色带式抬头 |
| `hero` | 大图页眉 |

## 照片数据

照片属于 `TemplateResume`，不属于主题：

```ts
const resume = {
  ...resume,
  photo: '/portrait.jpg',
  photoAlt: '陈墨头像',
}
```

`photo` 位置只影响展示，不影响数据：

```ts
header: {
  variant: 'photo',
  photo: 'circle',
}
```

## 单独使用

```vue
<script setup lang="ts">
import { ClassicHead, HeaderBand, HeaderHero } from '@10coding-resume/template'
</script>

<template>
  <ClassicHead :resume="resume" align="center" />
  <ClassicHead :resume="resume" photo-position="right" />
  <HeaderBand :resume="resume" />
  <HeaderHero :resume="resume" />
</template>
```
