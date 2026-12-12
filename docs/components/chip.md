# Chip 标签

用于经历切换、筛选、关键词等紧凑标签。支持默认、选中、虚线新增、警告与强调五种形态。

## 变体

:::demo 五种视觉形态
components/chip/variants
:::

## 可选组

:::demo 关键词单选组
components/chip/group
:::

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'selected' \| 'dashed' \| 'warning' \| 'accent'` | `'default'` | 视觉变体 |
| `as` | `string` | `'button'` | 渲染标签，文字展示可用 `'span'` |
| `asChild` | `boolean` | `false` | 把样式交给唯一子元素 |
| `class` | `string` | — | 追加 class |

### 插槽

| 名称 | 说明 |
| --- | --- |
| `default` | 标签文字，可放 11px 图标 |
