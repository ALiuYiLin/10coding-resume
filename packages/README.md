# packages — 共享包

pnpm workspace 成员，包名统一带 `@10coding-resume/` 前缀。

```
packages/
├── components/     # Vue 组件库（shadcn-vue + Tailwind v4 + rollup/gulp 构建）
└── template/       # 数据驱动简历模板包（模板 01 · 单栏经典）
```

约定：

- 每个包自带 `package.json` 与 `tsconfig.json`（继承根目录 `tsconfig.base.json`）。
- 设计令牌只维护一份：`ui/` 设计稿 → `packages/components/src/styles/tokens.css`，
  `web/` 等宿主应用通过 `@10coding-resume/components/style.css`（或 `tokens.css`）引用，
  不要在应用里再抄一套。
- 构建各自独立：`components` 用 rollup（JS/类型）+ gulp（样式），不依赖 `web/` 的 vite 配置。
