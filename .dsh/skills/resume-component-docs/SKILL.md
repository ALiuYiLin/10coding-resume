---
name: resume-component-docs
description: "为 docs/ 的 VitePress 文档站新增或修改组件页、侧边栏与主题时使用：页面结构、示例区约定，以及 VitePress 未分层样式覆盖组件库 utilities 的已知陷阱。"
whenToUse: "组件有改动需要补文档、新增组件页，或调整文档站配置/主题样式时。"
---

# 文档站改动

## 先读

- `docs/README.md`
- `docs/.vitepress/config.ts`（导航、侧边栏、端口 5175）
- `docs/.vitepress/theme/style.css`（示例区与 Tailwind 接入）
- 现有页面：`docs/components/button.md`（最完整）

## 页面结构

1. `# 组件名`（中文名 + 英文名）
2. 一段简介：用途 + 对应设计稿组件组
3. `<script setup lang="ts">` 从 `@10coding-resume/components` 导入
4. 每个状态：`<div class="demo">` 示例 → 紧跟 ` ```vue ` 用法 → 一句说明
5. `## API`：Props / Slots / Events 三张表

示例区修饰类：`demo--stack`、`demo--sidebar`、`demo--center`、`demo--grid`（定义在 theme/style.css）。

## 必须知道的陷阱

- **VitePress 的 reset / 排版规则不带 CSS layer**，会压过组件库 `@layer utilities`。因此文档站单独编译一份不分层 Tailwind（`theme.css` + `utilities.css` + tokens + 语义映射，不引 preflight），**不要**改成 `import '@10coding-resume/components/style.css'`，也不要“顺手统一”两套样式。
- `.vp-doc h3` / `.vp-doc p` 会覆盖组件内部标题和段落：文档示例里用 `CardTitle as="div"`、`CardDescription as="span"`；新组件若渲染 `p`/`h*`，同样加 `as` 或改用 `span`。
- 文档读的是 `dist`：先 `pnpm --filter @10coding-resume/components build`，再 `pnpm docs:build`。
- `appearance: false`：设计稿只有浅色，不提供暗色文档。
- 每加一页，必须同步 `.vitepress/config.ts` 的 sidebar，否则页面不可达。

## 流程

```bash
pnpm --filter @10coding-resume/components build
pnpm docs:dev        # 或根目录 pnpm docs:dev，会先构建组件库
pnpm docs:build
```

无头 Chrome 截图检查：按钮/徽章/导航 active 态没有被 reset 打回“纯文字”。

## 不要做

- 不为了文档好看去改组件库的 `@layer` 结构或用 `!important`。
- 不提交 `docs/.vitepress/dist` 与缓存。
- 不在文档里复制整份组件源码，只写用法。

页面骨架：`references/page-template.md`。
