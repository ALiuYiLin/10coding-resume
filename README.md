# 10coding Resume

在线简历项目。pnpm workspace + TypeScript 单仓：`web/` 为 Vite + Vue 3 应用，`packages/components` 为组件库（shadcn-vue 风格，rollup + gulp 构建），`packages/renderer` 为数据驱动简历渲染器，`packages/editor` 为编辑器模块，`packages/md-render` 为 Markdown 渲染器，`docs/` 为 VitePress 文档站，`ui/` 存放 Pencil 设计稿。

## 目录结构

```
.
├── packages/
│   ├── components/       # @10coding-resume/components 组件库
│   │   ├── src/
│   │   │   ├── components/    # button / badge / card / input / textarea / label / field / nav-item / resume-card
│   │   │   ├── lib/utils.ts   # cn()
│   │   │   ├── styles/        # tokens.css 设计令牌 + theme.css 语义映射 + style.css 入口
│   │   │   └── index.ts
│   │   ├── rollup.config.mjs  # JS + 类型构建
│   │   └── gulpfile.mjs       # 样式构建
│   ├── renderer/         # @10coding-resume/renderer 数据驱动简历渲染器
│   │   ├── src/classic/       # Layout / Section / Header
│   │   ├── src/core/          # types / theme / pager / CSS
│   │   ├── src/presets/       # 模板预设
│   │   └── CSS-CONTRACT.md    # 稳定 DOM 与 CSS 契约
│   ├── editor/           # @10coding-resume/editor 编辑器模块
│   │   ├── src/components/    # 编辑区组件
│   │   ├── src/stores/        # 编辑器 Pinia store
│   │   ├── src/composables/   # 编辑器生命周期与快捷键
│   │   └── src/index.ts
│   └── md-render/        # @10coding-resume/md-render Markdown 渲染器
│       ├── src/index.ts
│       └── README.md
├── playground/           # 本地调试应用
│   └── editor/           # 编辑器单页 playground（端口 5177）
├── docs/                 # @10coding-resume/docs 组件文档站（VitePress，端口 5175）
│   ├── .vitepress/       # 站点配置与主题
│   ├── guide/            # 快速开始、设计令牌
│   ├── templates/        # 模板包与各模板示例（经典单列等）
│   └── components/       # 每个组件一页，含在线示例与 API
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
pnpm build        # 递归构建所有包（components/renderer/md-render → docs/web/playground）
pnpm preview      # 预览 web 构建产物
pnpm type-check   # 递归做 vue-tsc 类型检查

# 编辑器 playground
pnpm --filter @10coding-resume/playground-editor dev      # http://localhost:5177
pnpm --filter @10coding-resume/playground-editor build

# 组件库
pnpm --filter @10coding-resume/components build      # rollup（JS/类型）+ gulp（样式）
pnpm --filter @10coding-resume/components build:js   # 只构建 JS 与 .d.ts
pnpm --filter @10coding-resume/components build:css  # 只构建样式

# 文档站（会先构建组件库）
pnpm docs:dev      # http://localhost:5175
pnpm docs:build    # 静态站点输出到 docs/.vitepress/dist
pnpm docs:preview  # 预览文档站构建结果
```

## 应用页面（web）

按 `ui/pencil/10coding-resume.pen` 实现，页面内视觉参数全部走组件库设计令牌：

| 路由 | 页面 | 说明 |
| --- | --- | --- |
| `/` | 工作台 | 问候、继续编辑卡（ATS 指标 / 建议）、简历网格与筛选 |
| `/resumes` | 我的简历 | 全部简历、状态筛选、从模板新建 |
| `/editor` | 编辑器 | 全屏布局：区块栏、A4 预览、字段面板、AI 建议、ATS、导出对话框 |
| `/templates` | 模板库 | 分类筛选、当前模板详情、模板网格切换 |
| `/applications` | 投递进度 | 统计条 + 已投递 / 沟通中 / 面试 / Offer 看板 |

交互均为可用的本地状态：筛选、搜索、区块切换、字段编辑实时同步到 A4 预览、模板切换、看板加岗位、导出对话框（格式与选项）。

## 技术栈

| 关注点   | 选型                                                    |
| -------- | ------------------------------------------------------- |
| 包管理   | pnpm workspace                                          |
| 语言     | TypeScript（strict + 项目引用）                          |
| 应用     | Vite 8 + Vue 3 + Pinia + Vue Router（`web/`）            |
| 组件库   | shadcn-vue 风格（reka-ui + cva + Tailwind v4）           |
| 组件构建 | rollup（ESM/CJS + vue-tsc 声明）+ gulp（Tailwind 样式）  |
| 文档站   | VitePress（`docs/`，示例直接使用组件库构建产物）         |
| 样式     | 设计令牌 CSS 变量 + Tailwind 语义色                      |

## 组件库用法

```ts
import { Button, Badge, ResumeCard } from '@10coding-resume/components'
import '@10coding-resume/components/style.css'
```

组件清单、构建细节见 [packages/components/README.md](packages/components/README.md)；
在线文档与示例见 `docs/`（`pnpm docs:dev`）。

## 约定

- 路径别名：`@/` → `web/src/`（同时配置在 `web/vite.config.ts` 与 `web/tsconfig.app.json`）。
- 设计令牌以 `ui/pencil/10coding-resume.pen` 为准，落地在
  `packages/components/src/styles/tokens.css`（accent `#14584A`、line `#E1E5E5`）。
  `web/src/styles/main.css` 只做 `--color-*` / `--font-*` 别名并定义应用级版式类，页面不写死颜色。
- 新增 workspace 包：在 `packages/<name>/` 下建 `package.json`，`pnpm-workspace.yaml`
  已用 `packages/*` 通配，无需再改配置。
- 新增组件：同步补 `docs/components/<name>.md` 与文档站侧边栏。
- 提交前建议执行 `pnpm type-check && pnpm build`。
