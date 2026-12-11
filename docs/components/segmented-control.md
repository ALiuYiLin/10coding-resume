# SegmentedControl 分段控制

少量互斥选项的紧凑切换控件，内部复用 `Button`。

<script setup lang="ts">
import { ref } from 'vue'
import { SegmentedControl } from '@10coding-resume/components'

const value = ref('inter')
const options = [
  { value: 'inter', label: 'Inter' },
  { value: 'source', label: '思源黑体' },
]
</script>

## 基础

<div class="demo">
  <SegmentedControl v-model="value" :options="options" aria-label="字体" />
</div>

```vue
<SegmentedControl v-model="value" :options="options" aria-label="字体" />
```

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
