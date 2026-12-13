# 10coding Resume — AGENTS.md

pnpm + TypeScript 单仓。包边界与命令是硬约束，任务流程见 `.dsh/skills/`。

## 包

| 路径 | 包 | 说明 |
| --- | --- | --- |
| `web/` | `@10coding-resume/web` | Vite 8 + Vue 3 + Pinia + Vue Router，端口 5173 |
| `packages/components/` | `@10coding-resume/components` | 组件库，rollup（JS/类型）+ gulp（样式） |
| `packages/renderer/` | `@10coding-resume/renderer` | 简历渲染器：Layout / Section / Theme / Token / 预设 |
| `packages/editor/` | `@10coding-resume/editor` | 编辑器模块：UI、Pinia store、编辑器生命周期 |
| `packages/md-render/` | `@10coding-resume/md-render` | Markdown → HTML，markdown-it + attrs |
| `playground/editor/` | `@10coding-resume/playground-editor` | 编辑器单页调试应用，端口 5177 |
| `docs/` | `@10coding-resume/docs` | VitePress 文档站，端口 5175，读组件库 `dist` |
| `ui/` | — | Pencil 设计稿，不参与构建 |

## 命令

```bash
pnpm install
pnpm dev                  # web
pnpm type-check           # 递归 vue-tsc
pnpm build                # components/renderer/md-render → docs/web/playground
pnpm docs:dev             # 先构建组件库，再起文档站
node .dsh/skills/resume-verify/scripts/check-dist.mjs
node .dsh/skills/resume-web-app/scripts/check-web-structure.mjs
node .dsh/skills/resume-todo/scripts/check-todo.mjs
```

## 硬约束

- TypeScript 固定 `~5.9.3`：`vue-tsc@3` 不支持 TS 7，不要升级。
- 不提交构建产物：`dist/`、`docs/.vitepress/dist`、`.vitepress/cache`。
- 换行统一 LF（`.gitattributes`），编辑器不要引入 CRLF。
- 组件内部只用相对路径引用 `lib/utils`；`@/` 会破坏产出的 `.d.ts`。
- 样式只写语义类（`bg-card`、`text-muted-foreground`），设计值进 `tokens.css`，映射进 `theme.css`。
- 设计稿 `ui/pencil/10coding-resume.pen` 是令牌来源（accent `#14584A`）。web 通过组件库 `style.css` 的 `--resume-*` 取色，`web/src/styles/main.css` 只做 `--color-*` 别名，不要在页面里写死 hex。
- 组件库 `dist/style.css` 的 `@layer` 顺序是刻意为之：VitePress 的样式不分层，文档站必须单独编译不分层 Tailwind，不要“统一”两套样式。
- 文档示例里 `CardTitle`/`CardDescription` 用 `as="div"` / `as="span"`，避免 `.vp-doc h3/p` 覆盖。

## 提交

- 中文 conventional commits：`feat(components): ...`、`docs: ...`、`chore: ...`。
- 提交前：`pnpm type-check && pnpm build`；涉及 dist 断言时跑上面那条 check-dist。

## Skills

- 新增/改组件 → `resume-add-component`
- 读设计稿/加令牌 → `resume-pen-extract`
- 写文档页 → `resume-component-docs`
- 改 web 页面/路由/API/目录 → `resume-web-app`
- 推进待办/更新 TODO → `resume-todo`
- 提交前验证 → `resume-verify`
