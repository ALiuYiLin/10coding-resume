# 10coding Resume

在线简历项目。重构后的 pnpm + TypeScript 单仓目前只保留 `@10coding-resume/md-render`：基于 `markdown-it` + `@mdit/plugin-attrs` 的 Markdown → HTML 渲染器；`ui/` 存放 Pencil 设计稿。

## 目录结构

```
.
├── packages/
│   └── md-render/       # @10coding-resume/md-render
│       ├── src/
│       ├── scripts/
│       ├── package.json
│       └── README.md
├── ui/                   # 设计稿与交付素材，不参与构建
├── tsconfig.base.json    # 共享 TS 配置（strict）
├── pnpm-workspace.yaml
└── package.json
```

## 环境要求

- Node.js `^20.19.0 || >=22.12.0`
- pnpm `>=10`（`packageManager` 已固定为 `pnpm@11.22.0`）

## 快速开始

```bash
pnpm install      # 安装 workspace 依赖
pnpm type-check   # 递归类型检查
pnpm test         # 递归运行测试
pnpm build        # 递归构建所有包
```

包级命令：

```bash
pnpm --filter @10coding-resume/md-render type-check
pnpm --filter @10coding-resume/md-render test
pnpm --filter @10coding-resume/md-render build
```

## 使用

```ts
import { renderMarkdown, renderMarkdownInline } from '@10coding-resume/md-render'

renderMarkdown('# 标题 {#hero .title}')
renderMarkdownInline('**重点**{.accent}')
```

完整 API、默认值与自定义实例见 [packages/md-render/README.md](packages/md-render/README.md)。

## 约定

- TypeScript 固定 `~5.9.3`，不要升级。
- 不提交构建产物：`dist/`。
- 换行统一 LF（`.gitattributes`）。
- 提交中文 conventional commits，例如 `feat(md-render): ...`、`chore: ...`。
- 提交前执行 `pnpm type-check && pnpm test && pnpm build`。
