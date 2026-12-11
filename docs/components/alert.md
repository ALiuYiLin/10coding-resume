# Alert 提示条

用于表单内提示、恢复成功、危险操作反馈等一行式信息。

<script setup lang="ts">
import { Alert } from '@10coding-resume/components'
</script>

## 语气

<div class="demo demo--stack" style="max-width: 420px">
  <Alert tone="accent">已应用 AI 改写</Alert>
  <Alert tone="warning">压缩后仍超出单页，请精简内容</Alert>
  <Alert tone="danger">导出失败，请重试</Alert>
  <Alert tone="muted">草稿已自动保存</Alert>
</div>

```vue
<Alert tone="accent">已应用 AI 改写</Alert>
<Alert tone="warning">压缩后仍超出单页，请精简内容</Alert>
<Alert tone="danger">导出失败，请重试</Alert>
<Alert tone="muted">草稿已自动保存</Alert>
```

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
