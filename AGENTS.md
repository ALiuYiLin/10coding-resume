# 10coding Resume — AGENTS.md

pnpm + TypeScript 单仓，当前只保留 `@10coding-resume/md-render`（Markdown → HTML 渲染器）。

## 包

| 路径 | 包 | 说明 |
| --- | --- | --- |
| `packages/md-render/` | `@10coding-resume/md-render` | Markdown → HTML，markdown-it + attrs |
| `ui/` | — | Pencil 设计稿与导出图，不参与构建 |

## 命令

```bash
pnpm install
pnpm type-check           # 递归 tsc
pnpm test                 # 递归 vitest
pnpm build                # 递归构建
```

## 硬约束

- TypeScript 固定 `~5.9.3`，不要升级。
- 不提交构建产物：`dist/`。
- 换行统一 LF（`.gitattributes`），编辑器不要引入 CRLF。

## 提交

- 中文 conventional commits：`feat(md-render): ...`、`chore: ...`。
- 提交前：`pnpm type-check && pnpm test && pnpm build`。
