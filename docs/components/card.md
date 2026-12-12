# Card 卡片

容器组件，圆角 12、`line` 边框、`panel` 底色。提供 Header / Title / Description / Content / Footer 五个分区。

## 基础用法

:::demo 标准卡片结构
components/card/basic
:::

## 带徽章

:::demo 标题与状态徽章
components/card/badge
:::

`CardTitle` 默认渲染 `h3`，`CardDescription` 默认渲染 `p`；在已有排版规则的容器（例如文档站）里可以用 `as` 换成 `div` / `span`。

## API

### Card

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `class` | `string` | 追加 class |

### CardTitle / CardDescription

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `as` | `string` | `'h3'` / `'p'` | 渲染的标签 |
| `class` | `string` | — | 追加 class |

### 其他分区

`CardHeader`、`CardContent`、`CardFooter` 都是带内边距的容器，只接受 `class` 与默认插槽。
