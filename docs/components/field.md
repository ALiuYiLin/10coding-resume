# Field 字段

设计稿「字段」的落地：标签 + 控件 + 可选提示，间距与字号按设计稿取值。适合表单里的每一行。

## 单行

:::demo 标签与单行输入
components/field/single
:::

## 多行与提示

:::demo 多行文本与帮助文字
components/field/hint
:::

`hint` 渲染在控件下方，字号 10.5，颜色 `ink-3`。

## 错误

:::demo 校验错误
components/field/error
:::

`error` 渲染在 hint 下方，使用 `danger` 色；非 Field 场景可单独使用 `FieldError`。

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label` | `string` | — | 字段名（必填） |
| `for` | `string` | — | 关联控件的 id，透传给 `Label` |
| `hint` | `string` | — | 控件下方的帮助文字 |
| `error` | `string` | — | 校验错误文案 |
| `class` | `string` | — | 追加 class |

### 插槽

| 名称 | 说明 |
| --- | --- |
| `default` | 控件，通常是 `Input` / `Textarea` / 自定义选择器 |
