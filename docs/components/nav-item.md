# NavItem 导航项

侧边栏导航条目，对应设计稿「导航项」的 active / default 两种状态。图标由调用方传入（设计稿使用 lucide）。

## 基础用法

:::demo 侧边栏导航与 active 状态
components/nav-item/basic
:::

active 状态用 `accent-soft` 底色 + `accent` 文字，默认状态是 `ink-2` 文字，悬停时变成 `muted` 底色。

## 作为链接

`NavItem` 基于 reka-ui 的 `Primitive`，默认渲染 `button`；传入 `as="a"` 与 `href` 即可变成链接：

:::demo 渲染为链接
components/nav-item/link
:::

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
