# EmptyState 空态

列表或表单没有数据时的统一提示容器。

## 基础

:::demo 带操作按钮的空态
components/empty-state/basic
:::

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | `string` | — | 空态标题（必填） |
| `description` | `string` | — | 补充说明 |

### 插槽

| 名称 | 说明 |
| --- | --- |
| `default` | 操作区，通常放一个 `Button` |
