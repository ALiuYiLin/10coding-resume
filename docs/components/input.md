# Input 输入框

单行输入与多行文本。受控组件，使用 `v-model` 绑定字符串。

## 单行输入

:::demo 受控输入
components/input/single
:::

## 多行文本

:::demo 多行文本
components/input/textarea
:::

`Textarea` 默认最小高度 88px，字号 12px，行高更宽松。

## 占位与禁用

:::demo 占位与禁用状态
components/input/disabled
:::

## API

### Input

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` / `v-model` | `string` | `''` | 输入值 |
| `class` | `string` | — | 追加 class |

其余属性（`placeholder`、`type`、`id`、`disabled` 等）透传到原生 `<input>`。

### Textarea

与 `Input` 相同的 `v-model` 与 `class`，其余属性透传到原生 `<textarea>`。

### Label

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `for` | `string` | — | 关联控件的 id |
| `class` | `string` | — | 追加 class |

`Label` 基于 reka-ui 的 `Label`，点击标签会聚焦对应控件。
