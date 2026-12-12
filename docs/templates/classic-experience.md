# 工作经历样式

`ExperienceSection` 支持多种展现形态，**presentation 不是页面 layout**。

:::demo 同一份经历数据的 standard 与 timeline
demo/sections/experience
:::

## presentation

```ts
type SectionPresentation = 'standard' | 'timeline' | 'compact'
```

```ts
const config = {
  theme: 'classic',
  sections: {
    experience: {
      presentation: 'timeline',
      head: 'number',
    },
  },
}
```

- `standard`：公司/职位/时间 + 要点
- `timeline`：左侧时间列，右侧内容列
- `compact`：紧凑条目

## 单独使用

```vue
<script setup lang="ts">
import { ExperienceSection } from '@10coding-resume/template'
</script>

<template>
  <ExperienceSection
    :experiences="resume.experiences"
    variant="number"
    :section-number="1"
    presentation="timeline"
  />
</template>
```

## 和其他布局组合

timeline 不是 `TimelineLayout`：

```ts
// 单栏 + timeline
{
  layout: 'stack',
  sections: { experience: { presentation: 'timeline', head: 'number' } },
}

// 双栏主列 + timeline
{
  layout: 'two-column',
  sections: { experience: { presentation: 'timeline' } },
}
```

只要列宽允许，timeline 可以放在任何布局里。
