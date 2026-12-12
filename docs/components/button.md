# Button 按钮

触发操作的基础按钮。对应设计稿「按钮」组：primary / secondary / ghost，另提供 link、destructive、danger-ghost 形态。

## 变体

:::demo 六种视觉变体
components/button/variants
:::

`default` 用 `inverse #16191B` 作底色，`secondary` 是白底 + `line` 边框，`ghost` 只保留文字色，`danger-ghost` 用于文字型删除操作。

## 尺寸

:::demo 五种尺寸
components/button/sizes
:::

## 带图标

:::demo 插槽内放图标
components/button/icons
:::

按钮内的 `svg` 会被统一为 14px，直接放进插槽即可。

## 禁用

:::demo 禁用状态
components/button/disabled
:::

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'secondary' \| 'ghost' \| 'link' \| 'destructive' \| 'danger-ghost'` | `'default'` | 视觉变体 |
| `size` | `'default' \| 'sm' \| 'icon' \| 'xs' \| 'icon-xs'` | `'default'` | 尺寸 |
| `as` | `string` | `'button'` | 渲染的标签，例如 `'a'` |
| `asChild` | `boolean` | `false` | 把样式交给唯一子元素（reka-ui Slot） |
| `class` | `string` | — | 追加 class，经 `cn()` 合并 |

### 插槽

| 名称 | 说明 |
| --- | --- |
| `default` | 按钮内容，可放文字与图标 |

### 事件

原生按钮事件（`click` 等）直接透传。
