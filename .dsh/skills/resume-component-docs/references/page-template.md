# 组件文档页骨架

复制后替换 `<Name>`、示例内容与 API 表格。

```md
# Button 按钮

触发操作的基础按钮。对应设计稿「按钮」组：primary / secondary / ghost。

<script setup lang="ts">
import { Button } from '@10coding-resume/components'
</script>

## 变体

<div class="demo">
  <Button>继续编辑</Button>
  <Button variant="secondary">导出 PDF</Button>
  <Button variant="ghost">取消</Button>
</div>

```vue
<Button>继续编辑</Button>
<Button variant="secondary">导出 PDF</Button>
<Button variant="ghost">取消</Button>
```

`default` 用 `inverse` 底色，`secondary` 是白底 + `line` 边框。

## 状态

<div class="demo">
  <Button disabled>禁用</Button>
</div>

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'secondary'` | `'default'` | 视觉变体 |
| `class` | `string` | — | 追加 class，经 `cn()` 合并 |

### 插槽

| 名称 | 说明 |
| --- | --- |
| `default` | 内容 |
```

## 版式约定

- 示例区一律 `<div class="demo">`；需要纵向排列加 `demo--stack`，宽度受限用内联 `style="max-width: 320px"`。
- 代码块只展示调用方式，不贴组件实现。
- API 表格用 `attribute | type | default | 说明` 四列，类型用反引号。
- 每页 2–4 个示例足够；边界情况（空值、超长文本、禁用）挑关键的写。

## 侧边栏注册

```ts
// docs/.vitepress/config.ts
sidebar: {
  '/components/': [
    { text: '基础组件', items: [
      { text: 'Button 按钮', link: '/components/button' },
      // 新增页加在这里
    ] },
  ],
}
```
