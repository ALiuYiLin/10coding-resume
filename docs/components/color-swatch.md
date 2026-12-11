# ColorSwatch 色板

主色选择用的圆形色块按钮。

<script setup lang="ts">
import { ref } from 'vue'
import { ColorSwatch } from '@10coding-resume/components'

const accent = ref('#14584a')
const colors = [
  { value: '#14584a', label: '品牌绿' },
  { value: '#16191b', label: '墨黑' },
  { value: '#9a6512', label: '暖棕' },
]
</script>

## 基础

<div class="demo">
  <ColorSwatch
    v-for="color in colors"
    :key="color.value"
    :color="color.value"
    :label="color.label"
    :selected="accent === color.value"
    @click="accent = color.value"
  />
</div>

```vue
<ColorSwatch
  v-for="color in colors"
  :key="color.value"
  :color="color.value"
  :label="color.label"
  :selected="accent === color.value"
  @click="accent = color.value"
/>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `color` | `string` | — | CSS 颜色值 |
| `label` | `string` | — | 可访问名称 |
| `selected` | `boolean` | `false` | 是否选中 |
| `class` | `string` | — | 追加 class |
