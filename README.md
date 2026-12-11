# 10coding Resume

在线简历项目。pnpm workspace + TypeScript 单仓：`web/` 为 Vite + Vue 3 应用，`packages/components` 为组件库（shadcn-vue 风格，rollup + gulp 构建），`ui/` 存放 Pencil 设计稿。

## 目录结构

```
.
├── packages/
│   └── components/       # @10coding-resume/components 组件库
│       ├── src/
│       │   ├── components/    # button / badge / card / input / textarea / label / field / nav-item / resume-card
│       │   ├── lib/utils.ts   # cn()
│       │   ├── styles/        # tokens.css 设计令牌 + style.css（Tailwind v4 入口）
│       │   └── index.ts
│       ├── playground/        # 组件预览（vite，端口 5174）
│       ├── rollup.config.mjs  # JS + 类型构建
│       └── gulpfile.mjs       # 样式构建
├── ui/                   # 设计稿与交付素材，不参与构建
│   ├── pencil/           # .pen 设计文件
│   └── README.md
├── web/                  # Vite + Vue 3 + Pinia + Vue Router 应用
│   ├── public/
│   ├── src/
│   │   ├── components/   # 应用内组件
│   │   ├── router/       # 路由定义
│   │   ├── stores/       # Pinia store
│   │   ├── styles/       # 全局样式
│   │   ├── views/        # 页面级组件
│   │   ├── App.vue
│   │   └── main.ts
│   ├── index.html
│   ├── vite.config.ts
│   └── tsconfig*.json
├── tsconfig.base.json    # 共享 TS 配置（strict）
├── pnpm-workspace.yaml
└── package.json
```

## 环境要求

- Node.js `^20.19.0 || >=22.12.0`
- pnpm `>=10`（`packageManager` 已固定为当前使用的 pnpm 版本）

## 快速开始

```bash
pnpm install      # 安装 workspace 依赖
pnpm dev          # web 开发服务器（http://localhost:5173）
pnpm build        # 递归构建所有包（web + components）
pnpm preview      # 预览 web 构建产物
pnpm type-check   # 递归做 vue-tsc 类型检查

# 组件库单独操作
pnpm --filter @10coding-resume/components dev        # 组件预览（http://localhost:5174）
pnpm --filter @10coding-resume/components build      # rollup（JS/类型）+ gulp（样式）
pnpm --filter @10coding-resume/components build:js   # 只构建 JS 与 .d.ts
pnpm --filter @10coding-resume/components build:css  # 只构建样式
```

## 技术栈

| 关注点   | 选型                                                    |
| -------- | ------------------------------------------------------- |
| 包管理   | pnpm workspace                                          |
| 语言     | TypeScript（strict + 项目引用）                          |
| 应用     | Vite 8 + Vue 3 + Pinia + Vue Router（`web/`）            |
| 组件库   | shadcn-vue 风格（reka-ui + cva + Tailwind v4）           |
| 组件构建 | rollup（ESM/CJS + vue-tsc 声明）+ gulp（Tailwind 样式）  |
| 样式     | 设计令牌 CSS 变量 + Tailwind 语义色                      |

## 组件库用法

```ts
import { Button, Badge, ResumeCard } from '@10coding-resume/components'
import '@10coding-resume/components/style.css'
```

组件清单、令牌表、构建细节见 [packages/components/README.md](packages/components/README.md)。

## 约定

- 路径别名：`@/` → `web/src/`（同时配置在 `web/vite.config.ts` 与 `web/tsconfig.app.json`）。
- 设计令牌以 `ui/pencil/10coding-resume.pen` 为准，落地在
  `packages/components/src/styles/tokens.css`（accent `#14584A`、line `#E1E5E5`）。
  `web/src/styles/main.css` 目前仍是早期的一份副本（accent `#0E7C66`），迁移到组件库时一并替换。
- 新增 workspace 包：在 `packages/<name>/` 下建 `package.json`，`pnpm-workspace.yaml`
  已用 `packages/*` 通配，无需再改配置。
- 提交前建议执行 `pnpm type-check && pnpm build`。
