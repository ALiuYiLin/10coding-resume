# Badge 徽章

状态标记，对应设计稿「徽章」组：neutral / accent / warning / destructive。

<script setup lang="ts">
import { Badge } from '@10coding-resume/components'
</script>

## 变体

<div class="demo">
  <Badge>草稿</Badge>
  <Badge variant="accent">进行中</Badge>
  <Badge variant="warning">待完善</Badge>
  <Badge variant="destructive">已过期</Badge>
</div>

```vue
<Badge>草稿</Badge>
<Badge variant="accent">进行中</Badge>
<Badge variant="warning">待完善</Badge>
<Badge variant="destructive">已过期</Badge>
```

## 组合使用

<div class="demo demo--stack" style="max-width: 320px">
  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
    <span style="font-size:12.5px;font-weight:600">陈墨 · 高级前端工程师</span>
    <Badge variant="accent">ATS 92</Badge>
  </div>
  <div style="display:flex;gap:6px;flex-wrap:wrap">
    <Badge>6 个区块</Badge>
    <Badge variant="warning">待完善</Badge>
  </div>
</div>

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `'neutral' \| 'accent' \| 'warning' \| 'destructive'` | `'neutral'` | 视觉变体 |
| `as` | `string` | `'span'` | 渲染的标签 |
| `asChild` | `boolean` | `false` | 把样式交给唯一子元素 |
| `class` | `string` | — | 追加 class，经 `cn()` 合并 |

### 插槽

| 名称 | 说明 |
| --- | --- |
| `default` | 徽章文字 |
