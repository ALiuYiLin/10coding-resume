# DialogShell 对话框壳

统一对话框的遮罩、面板、标题、关闭按钮、焦点陷阱与焦点还原。业务内容通过默认插槽传入。

<script setup lang="ts">
import { ref } from 'vue'
import { Button, DialogShell, Field, Input } from '@10coding-resume/components'

const open = ref(false)
</script>

## 基础

<div class="demo">
  <Button @click="open = true">打开对话框</Button>
</div>

<DialogShell
  :open="open"
  title="导出简历"
  description="导出后仍可继续编辑。"
  width="420px"
  @close="open = false"
>
  <Field label="文件名" for="dialog-demo-name">
    <Input id="dialog-demo-name" model-value="陈墨-高级前端工程师" />
  </Field>
  <div class="flex justify-end">
    <Button @click="open = false">完成</Button>
  </div>
</DialogShell>

```vue
<DialogShell
  :open="open"
  title="导出简历"
  description="导出后仍可继续编辑。"
  width="420px"
  @close="open = false"
>
  <Field label="文件名" for="dialog-demo-name">
    <Input id="dialog-demo-name" model-value="陈墨-高级前端工程师" />
  </Field>
</DialogShell>
```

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
