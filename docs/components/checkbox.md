# Checkbox 复选框

导出选项等场景的轻量复选控件。

<script setup lang="ts">
import { ref } from 'vue'
import { Checkbox } from '@10coding-resume/components'

const checked = ref(true)
</script>

## 基础

<div class="demo">
  <Checkbox v-model:checked="checked" aria-label="保留链接" />
  <span>{{ checked ? '已勾选' : '未勾选' }}</span>
</div>

```vue
<Checkbox v-model:checked="checked" aria-label="保留链接" />
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` | 是否勾选 |
| `ariaLabel` | `string` | — | 可访问名称 |

### 事件

| 名称 | 说明 |
| --- | --- |
| `update:checked` | 勾选状态变化 |
