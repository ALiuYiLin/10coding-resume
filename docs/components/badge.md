# Badge 徽章

状态标记，对应设计稿「徽章」组：neutral / accent / warning / destructive。

## 变体

:::demo 四种视觉变体
components/badge/variants
:::

## 组合使用

:::demo 标题与状态徽章组合
components/badge/composition
:::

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
