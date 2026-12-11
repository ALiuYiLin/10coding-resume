# Button 按钮

触发操作的基础按钮。对应设计稿「按钮」组：primary / secondary / ghost，另提供 link、destructive、danger-ghost 形态。

<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { Button } from '@10coding-resume/components'
</script>

## 变体

<div class="demo">
  <Button>继续编辑</Button>
  <Button variant="secondary">导出 PDF</Button>
  <Button variant="ghost">取消</Button>
  <Button variant="link">查看全部</Button>
  <Button variant="destructive">删除</Button>
  <Button variant="danger-ghost">移除</Button>
</div>

```vue
<Button>继续编辑</Button>
<Button variant="secondary">导出 PDF</Button>
<Button variant="ghost">取消</Button>
<Button variant="link">查看全部</Button>
<Button variant="destructive">删除</Button>
<Button variant="danger-ghost">移除</Button>
```

`default` 用 `inverse #16191B` 作底色，`secondary` 是白底 + `line` 边框，`ghost` 只保留文字色，`danger-ghost` 用于文字型删除操作。

## 尺寸

<div class="demo">
  <Button size="default">默认 36px</Button>
  <Button size="sm">小号 32px</Button>
  <Button size="icon" aria-label="更多操作">···</Button>
  <Button size="xs" variant="secondary">xs</Button>
  <Button size="icon-xs" variant="ghost" aria-label="上移">↑</Button>
</div>

```vue
<Button size="default">默认 36px</Button>
<Button size="sm">小号 32px</Button>
<Button size="icon" aria-label="更多操作">···</Button>
<Button size="xs" variant="secondary">xs</Button>
<Button size="icon-xs" variant="ghost" aria-label="上移">↑</Button>
```

## 带图标

<div class="demo">
  <Button>继续编辑 <ArrowRight /></Button>
  <Button variant="secondary">导出 PDF <ArrowRight /></Button>
</div>

按钮内的 `svg` 会被统一为 14px，直接放进插槽即可。

## 禁用

<div class="demo">
  <Button disabled>禁用</Button>
  <Button variant="secondary" disabled>禁用</Button>
  <Button variant="ghost" disabled>禁用</Button>
</div>

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'secondary' \| 'ghost' \| 'link' \| 'destructive' \| 'danger-ghost'` | `'default'` | 视觉变体 |
| `size` | `'default' \| 'sm' \| 'icon' \| 'xs' \| 'icon-xs'` | `'default'` | 尺寸 |
| `as` | `string` | `'button'` | 渲染的标签，例如 `'a'` |
| `asChild` | `boolean` | `false` | 把样式交给唯一子元素（reka-ui Slot） |
| `class` | `string` | — | 追加 class，经 `cn()` 合并 |

### 插槽

| 名称 | 说明 |
| --- | --- |
| `default` | 按钮内容，可放文字与图标 |

### 事件

原生按钮事件（`click` 等）直接透传。
