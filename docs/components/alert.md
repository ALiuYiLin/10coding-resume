# Alert 提示条

用于表单内提示、恢复成功、危险操作反馈等一行式信息。

## 语气

:::demo 四种提示语气
components/alert/tones
:::

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `tone` | `'accent' \| 'warning' \| 'danger' \| 'muted'` | `'muted'` | 提示语气 |
| `class` | `string` | — | 追加 class |

### 插槽

| 名称 | 说明 |
| --- | --- |
| `default` | 提示文案与行内操作 |
