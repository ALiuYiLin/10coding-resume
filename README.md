# 10coding Resume

在线简历项目。pnpm workspace + TypeScript 单仓，`web/` 为 Vite + Vue 3 应用，
`ui/` 存放 Pencil 设计稿，`packages/` 预留给共享包（组件库、工具函数等）。

## 目录结构

```
.
├── packages/            # pnpm workspace 成员（共享包，待补充）
├── ui/                  # 设计稿与交付素材，不参与构建
│   ├── pencil/          # .pen 设计文件
│   └── README.md
├── web/                 # Vite + Vue 3 + Pinia + Vue Router 应用
│   ├── public/
│   ├── src/
│   │   ├── components/  # 通用组件
│   │   ├── router/      # 路由定义
│   │   ├── stores/      # Pinia store
│   │   ├── styles/      # 全局样式与设计变量
│   │   ├── views/       # 页面级组件
│   │   ├── App.vue
│   │   └── main.ts
│   ├── index.html
│   ├── vite.config.ts
│   └── tsconfig*.json
├── tsconfig.base.json   # 共享 TS 配置（strict）
├── pnpm-workspace.yaml
└── package.json
```

## 环境要求

- Node.js `^20.19.0 || >=22.12.0`
- pnpm `>=10`（`packageManager` 已固定为当前使用的 pnpm 版本）

## 快速开始

```bash
pnpm install      # 安装 workspace 依赖
pnpm dev          # 启动 web 开发服务器（默认 http://localhost:5173）
pnpm build        # 类型检查 + 生产构建（输出 web/dist）
pnpm preview      # 预览构建产物
pnpm type-check   # 仅做 vue-tsc 类型检查
```

## 技术栈

| 关注点   | 选型                                    |
| -------- | --------------------------------------- |
| 包管理   | pnpm workspace                          |
| 语言     | TypeScript（strict + 项目引用）          |
| 构建     | Vite 8                                  |
| 框架     | Vue 3（`<script setup lang="ts">`）      |
| 状态     | Pinia（options / setup 两种写法示例）    |
| 路由     | Vue Router（history 模式、懒加载、404）  |
| 样式     | 原生 CSS + 设计变量（无 UI 框架依赖）     |

## 约定

- 路径别名：`@/` → `web/src/`（同时配置在 `vite.config.ts` 与 `tsconfig.app.json`）。
- 设计令牌：`web/src/styles/main.css` 顶部的 CSS 变量，颜色取自 `ui/` 设计稿
  （accent `#0E7C66`、line `#E4E7EC`），后续迁移到组件库时以 `packages/components` 为准。
- 新增 workspace 包：在 `packages/<name>/` 下建 `package.json`，`pnpm-workspace.yaml`
  已用 `packages/*` 通配，无需再改配置。
- 提交前建议执行 `pnpm type-check && pnpm build`。
