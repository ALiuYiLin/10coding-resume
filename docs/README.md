# docs — 组件文档站

基于 VitePress 的组件文档与在线预览，直接引入 `@10coding-resume/components` 的**构建产物**（`dist/index.mjs` + `dist/style.css`），所以看到的示例与消费方拿到的一致。

## 命令

```bash
# 在仓库根目录（推荐，会先构建组件库）
pnpm docs:dev      # http://localhost:5175
pnpm docs:build    # 静态站点输出到 docs/.vitepress/dist
pnpm docs:preview  # 预览构建结果

# 或进入 docs/ 单独执行（需先确保组件库已构建）
pnpm dev
pnpm build
pnpm preview
```

## 目录

```
docs
├── .vitepress
│   ├── config.ts          # 站点配置：导航、侧边栏、端口 5175
│   └── theme
│       ├── index.ts       # 继承默认主题 + 引入组件库样式
│       └── style.css      # 品牌色、示例区 .demo、令牌色卡
├── guide
│   ├── getting-started.md # 安装、引入、构建、目录约定
│   └── tokens.md          # 设计令牌与语义映射
├── components
│   ├── button.md
│   ├── badge.md
│   ├── card.md
│   ├── input.md
│   ├── field.md
│   ├── nav-item.md
│   └── resume-card.md
├── public/favicon.svg
└── index.md               # 首页
```

## 约定

- 组件库有改动时先 `pnpm --filter @10coding-resume/components build`，文档站读取的是 `dist`。
- 示例统一放在 `<div class="demo">`（可选 `demo--stack` / `demo--sidebar` / `demo--center` / `demo--grid`）里，样式见 `.vitepress/theme/style.css`。
- 设计稿只有浅色一套，因此站点关闭了暗色切换（`appearance: false`）。
- 新增组件：在 `docs/components/` 加一页，并同步 `.vitepress/config.ts` 的侧边栏。
