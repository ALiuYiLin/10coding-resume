# Card 卡片

容器组件，圆角 12、`line` 边框、`panel` 底色。提供 Header / Title / Description / Content / Footer 五个分区。

<script setup lang="ts">
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@10coding-resume/components'
</script>

## 基础用法

<div class="demo demo--center">
  <Card style="width: 320px">
    <CardHeader>
      <CardTitle as="div">工作经历</CardTitle>
      <CardDescription as="span">最近三年 · 2 段</CardDescription>
    </CardHeader>
    <CardContent>
      <p style="margin:0;font-size:12.5px;color:var(--resume-ink-2)">
        主导增长中台前端架构升级，将活动页搭建耗时从 3 天缩短至 4 小时。
      </p>
    </CardContent>
    <CardFooter>
      <Button size="sm">继续编辑</Button>
      <Button size="sm" variant="ghost">删除</Button>
    </CardFooter>
  </Card>
</div>

```vue
<Card>
  <CardHeader>
    <CardTitle>工作经历</CardTitle>
    <CardDescription>最近三年 · 2 段</CardDescription>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter>
    <Button size="sm">继续编辑</Button>
  </CardFooter>
</Card>
```

## 带徽章

<div class="demo demo--center">
  <Card style="width: 320px">
    <CardHeader>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
        <CardTitle as="div">字节跳动 · 增长团队</CardTitle>
        <Badge variant="accent">进行中</Badge>
      </div>
      <CardDescription as="span">2021.06 — 至今</CardDescription>
    </CardHeader>
  </Card>
</div>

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
