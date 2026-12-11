# `.pen` 结构速查

## 顶层

```json
{
  "version": "2.25",
  "children": [ /* 顶层画板与组件组 */ ],
  "variables": {
    "accent": { "type": "color", "value": "#14584A" },
    "font-body": { "type": "string", "value": "Inter" }
  }
}
```

## 节点类型

| type | 说明 |
| --- | --- |
| `frame` | 容器/画板；可有 `layout: "vertical"`、`gap`、`padding`、`fill`、`cornerRadius`、`stroke` |
| `variants` | 组件组；`reusable.state` 列出状态，子帧命名 `组件/状态` |
| `text` | 文本；`content`、`fontSize`、`fontWeight`、`fill` |
| `icon` | 图标；`icon`（名字）、`library: "lucide"`、`fill` |
| `rectangle` | 装饰条；`width`/`height`/`fill`/`cornerRadius` |

## 遍历脚本（只读，用于临时分析）

```js
import { readFileSync } from 'node:fs'

const doc = JSON.parse(
  readFileSync('ui/pencil/10coding-resume.pen', 'utf8'),
)

const pick = (node, keys) => Object.fromEntries(keys.filter((k) => node[k] != null).map((k) => [k, node[k]]))
const KEYS = ['name', 'type', 'content', 'fill', 'width', 'height', 'cornerRadius', 'fontSize', 'fontWeight', 'padding', 'gap']

const walk = (node, depth = 0) => {
  const pad = '  '.repeat(depth)
  console.log(pad + JSON.stringify(pick(node, KEYS)))
  for (const child of node.children ?? []) walk(child, depth + 1)
}

for (const group of doc.children.filter((n) => n.type === 'variants')) {
  console.log(`\n=== ${group.name} ===`)
  walk(group)
}
```

只遍历目标子树，避免把 580KB 设计稿灌进上下文。

## 规格 → 令牌映射

| 设计稿 | 令牌 / 类 |
| --- | --- |
| `$accent` | `--resume-accent` → `text-accent-foreground` / `bg-brand` |
| `$accent-soft` | `--resume-accent-soft` → `bg-accent` |
| `$ink` / `$ink-2` / `$ink-3` | `--resume-ink*` → `text-foreground` / `text-muted-foreground` / `text-subtle` |
| `$panel` / `$panel-soft` | `--resume-panel*` → `bg-card` / `bg-muted` |
| `cornerRadius 4 / 8 / 12` | `rounded-chip` / `rounded-control` / `rounded-card` |
| `fontSize 12.5 / 11.5 / 10.5` | `text-[12.5px]` / `text-[11.5px]` / `text-[10.5px]` |
