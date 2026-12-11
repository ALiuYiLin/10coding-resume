---
name: resume-add-component
description: "在 10coding Resume 仓库新增或修改 @10coding-resume/components 的 Vue 组件时使用：shadcn-vue 约定、设计令牌、reka-ui/cva、rollup+vue-tsc 产物与 gulp 样式的校验流程。"
whenToUse: "要新增组件、加 variant/size、改 props/slots，或调整组件样式与包导出时。"
---

# 新增或修改组件

## 先读

- `packages/components/README.md`
- `packages/components/src/index.ts`
- `packages/components/src/styles/tokens.css`、`theme.css`、`style.css`
- 最近似的现有组件：`src/components/ui/button`（最完整）、`nav-item`（业务组件）

## 形态判断

| 类型 | 位置 |
| --- | --- |
| 通用原子（按钮、输入、容器） | `src/components/ui/<name>/` |
| 设计稿业务组件（字段、导航项、卡片） | `src/components/<name>/` |

每个组件目录：`<Name>.vue` +（可选 `variants.ts`）+ `index.ts`。

## 硬性约定

- `<script setup lang="ts">`；需要多态标签时用 reka-ui `Primitive` 的 `as` / `asChild`。
- 变体放 `variants.ts`（cva），导出 `XxxVariants` 类型；class 一律 `cn(base, props.class)`。
- 只用语义类：`bg-card`、`text-muted-foreground`、`rounded-control`、`border-border`……**不写 hex**。
- 新颜色/圆角/字体：先加 `tokens.css` 的 `--resume-*`，再在 `theme.css` 的 `@theme inline` 映射，组件只消费映射后的类名。
- 组件内部只用**相对路径**引用 `lib/utils`；`@/` 会让 `vue-tsc` 发出的 `.d.ts` 在消费方解析失败。
- 输入类组件用 `defineModel<string>()`；其余属性自然透传到原生元素。
- 两个导出点都要改：组件 `index.ts` 与 `src/index.ts`。
- 渲染 `h1`–`h6` / `p` 的组件，提供 `as` prop（文档站 `.vp-doc` 会覆盖这些标签的排版）。
- 单个 `.vue` 不超过 300 行（模板、script、样式都算）；超出拆子组件，不要靠压缩样式硬塞。

## 构建与验证

```bash
pnpm --filter @10coding-resume/components type-check
pnpm --filter @10coding-resume/components build
node .dsh/skills/resume-verify/scripts/check-dist.mjs
```

- 确认 `dist/style.css` 里出现新用到的工具类（Tailwind 从 `src/` 扫描，没写进模板就不会生成）。
- 组件有对外变化时同步文档：见 `resume-component-docs`。

## 不要做

- 不提交 `dist/`。
- 不改 `style.css` 顶部的 `@layer` 顺序（文档站依赖自己那份不分层 Tailwind）。
- 不把 shadcn-vue CLI 生成的 `@/` 导入片段直接粘进来。
- 不为“看起来接近”而发明令牌值；缺令牌先补令牌并说明来源。

## 交付

- 文档页 `docs/components/<name>.md` + 侧边栏。
- 中文 conventional commit：`feat(components): ...`（新增）/ `fix(components): ...`（修复）。

细节清单：`references/component-checklist.md`。
