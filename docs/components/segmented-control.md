# SegmentedControl 分段控制

少量互斥选项的紧凑切换控件，内部复用 `Button`。

## 基础

:::demo 字体切换
components/segmented-control/basic
:::

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string` | — | 当前选中值 |
| `options` | `{ value: string; label: string }[]` | — | 选项 |
| `ariaLabel` | `string` | — | 分组可访问名称 |

### 事件

| 名称 | 说明 |
| --- | --- |
| `update:modelValue` | 选中值变化 |
