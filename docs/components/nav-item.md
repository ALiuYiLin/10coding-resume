# NavItem 导航项

侧边栏导航条目，对应设计稿「导航项」的 active / default 两种状态。图标由调用方传入（设计稿使用 lucide）。

<script setup lang="ts">
import { FileText, LayoutDashboard, Send, Sparkles } from 'lucide-vue-next'
import { ref } from 'vue'
import { NavItem } from '@10coding-resume/components'

const active = ref('工作台')

const items = [
  { label: '工作台', icon: LayoutDashboard },
  { label: '我的简历', icon: FileText },
  { label: '投递进度', icon: Send },
  { label: '模板库', icon: Sparkles },
]
</script>

## 基础用法

<div class="demo demo--sidebar">
  <div class="demo-nav">
    <NavItem
      v-for="item in items"
      :key="item.label"
      :label="item.label"
      :icon="item.icon"
      :active="active === item.label"
      @click="active = item.label"
    />
  </div>
</div>

```vue
<script setup lang="ts">
import { LayoutDashboard } from 'lucide-vue-next'
import { ref } from 'vue'
import { NavItem } from '@10coding-resume/components'

const active = ref('工作台')
</script>

<template>
  <NavItem
    label="工作台"
    :icon="LayoutDashboard"
    :active="active === '工作台'"
    @click="active = '工作台'"
  />
</template>
```

active 状态用 `accent-soft` 底色 + `accent` 文字，默认状态是 `ink-2` 文字，悬停时变成 `muted` 底色。

## 作为链接

`NavItem` 基于 reka-ui 的 `Primitive`，默认渲染 `button`；传入 `as="a"` 与 `href` 即可变成链接：

```vue
<NavItem as="a" href="/resumes" label="我的简历" :icon="FileText" />
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label` | `string` | — | 导航文字；也可以用默认插槽覆盖 |
| `icon` | `Component` | — | 图标组件，渲染为 16px |
| `active` | `boolean` | `false` | 是否为当前项 |
| `as` | `string` | `'button'` | 渲染的标签 |
| `asChild` | `boolean` | `false` | 把样式交给唯一子元素 |
| `class` | `string` | — | 追加 class |

### 插槽

| 名称 | 说明 |
| --- | --- |
| `default` | 覆盖 `label` 的内容（图标仍会自动渲染） |
