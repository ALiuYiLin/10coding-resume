# DialogShell 对话框壳

统一对话框的遮罩、面板、标题、关闭按钮、焦点陷阱与焦点还原。业务内容通过默认插槽传入。

## 基础

:::demo 打开带表单的对话框
components/dialog-shell/basic
:::

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | — | 是否打开 |
| `title` | `string` | — | 标题（必填） |
| `description` | `string` | — | 标题下说明 |
| `width` | `string` | `'520px'` | 面板宽度 |

### 事件

| 名称 | 说明 |
| --- | --- |
| `close` | 点击遮罩、关闭按钮或按 Esc |

### 插槽

| 名称 | 说明 |
| --- | --- |
| `default` | 对话框内容与底部操作 |
