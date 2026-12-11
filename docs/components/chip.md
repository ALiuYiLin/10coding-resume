# Chip 标签

用于经历切换、筛选、关键词等紧凑标签。支持默认、选中、虚线新增、警告与强调五种形态。

<script setup lang="ts">
import { ref } from 'vue'
import { Plus } from '@lucide/vue'
import { Chip } from '@10coding-resume/components'

const selected = ref(0)
const keywords = ['TypeScript', 'Vue', '性能优化']
</script>

## 变体

<div class="demo">
  <Chip>默认</Chip>
  <Chip variant="selected">选中</Chip>
  <Chip variant="dashed"><Plus /> 新增</Chip>
  <Chip variant="warning">缺失关键词</Chip>
  <Chip variant="accent">已命中</Chip>
</div>

```vue
<Chip>默认</Chip>
<Chip variant="selected">选中</Chip>
<Chip variant="dashed"><Plus /> 新增</Chip>
<Chip variant="warning">缺失关键词</Chip>
<Chip variant="accent">已命中</Chip>
```

## 可选组

<div class="demo">
  <Chip
    v-for="(keyword, index) in keywords"
    :key="keyword"
    :variant="selected === index ? 'selected' : 'default'"
    @click="selected = index"
  >
    {{ keyword }}
  </Chip>
</div>

```vue
<Chip
  v-for="(keyword, index) in keywords"
  :key="keyword"
  :variant="selected === index ? 'selected' : 'default'"
  @click="selected = index"
>
  {{ keyword }}
</Chip>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'selected' \| 'dashed' \| 'warning' \| 'accent'` | `'default'` | 视觉变体 |
| `as` | `string` | `'button'` | 渲染标签，文字展示可用 `'span'` |
| `asChild` | `boolean` | `false` | 把样式交给唯一子元素 |
| `class` | `string` | — | 追加 class |

### 插槽

| 名称 | 说明 |
| --- | --- |
| `default` | 标签文字，可放 11px 图标 |
