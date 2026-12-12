# 小节头样式

`SectionHead` 是纯展示组件，可以在任何小节、任何布局里复用。

:::demo 同一个标题的 5 种小节头形态
demo/sections/section-heads
:::

## 变体

```ts
type SectionHeadVariant = 'normal' | 'brick' | 'number' | 'plain' | 'centered'
```

| 变体 | 效果 |
| --- | --- |
| `normal` | accent 标题 + 分隔线 |
| `brick` | accent 标签块 + 分隔线 |
| `number` | `01` + 标题 + 分隔线 |
| `plain` | 只有标题 |
| `centered` | 居中标题 |

## 在模板配置里指定

```ts
const config = {
  theme: 'classic',
  sections: {
    experience: { head: 'brick' },
    projects: { head: 'number' },
    education: { head: 'plain' },
  },
}
```

不指定时使用主题默认：

```text
classic → normal
brick   → brick
```

也可以在任意主题下覆盖单个 section：

```ts
const config = {
  theme: 'brick',
  sections: {
    awards: { head: 'normal' },
  },
}
```

## 单独使用

```vue
<script setup lang="ts">
import { SectionHead } from '@10coding-resume/template'
</script>

<template>
  <SectionHead label="工作经历" variant="number" :number="1" />
</template>
```

`number` 只对 `number` 变体生效，编号由 `ClassicSingleColumn` / `ClassicTwoColumn` 的分页顺序自动传入。
