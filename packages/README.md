# packages — 共享包

pnpm workspace 成员，例如：

```
packages/
├── components/     # Vue 组件库（含 src/styles/tokens.css 设计令牌）
├── shared/         # 通用工具函数、类型定义
└── ...
```

约定：

- 包名统一带 `@10coding-resume/` 前缀，`private: true` 且不发布。
- 每个包自带 `package.json` 与 `tsconfig.json`（继承根目录 `tsconfig.base.json`）。
- 设计令牌只维护一份：`ui/` 设计稿 → `packages/components/src/styles/tokens.css`，
  `web/` 直接引用，不在应用里重写一套。
