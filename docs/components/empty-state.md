# EmptyState 空态

列表或表单没有数据时的统一提示容器。

<script setup lang="ts">
import { Button, EmptyState } from '@10coding-resume/components'
</script>

## 基础

<div class="demo demo--stack" style="max-width: 360px">
  <EmptyState title="还没有项目" description="先添加一个项目，再补充职责与量化结果。">
    <Button size="sm">添加项目</Button>
  </EmptyState>
</div>

```vue
<EmptyState title="还没有项目" description="先添加一个项目，再补充职责与量化结果。">
  <Button size="sm">添加项目</Button>
</EmptyState>
```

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
