# @10coding-resume/components

10coding Resume 的组件库：**shadcn-vue 的实现方式**（reka-ui 原语 + `class-variance-authority` 变体 + `cn` 类名合并 + Tailwind v4 语义令牌），视觉参数取自 `ui/pencil/10coding-resume.pen`。

构建链路：**rollup** 负责 JS 与类型声明，**gulp** 单独负责样式（Tailwind v4 → `dist/style.css` + 原样发布的 `tokens.css`），两者互不干扰。

## 目录

```
packages/components
├── src
│   ├── lib/utils.ts              # cn()
│   ├── styles
│   │   ├── tokens.css            # 设计令牌（来自 .pen 的 variables）
│   │   └── style.css             # Tailwind 入口：preflight + @theme inline 语义映射
│   ├── components
│   │   ├── ui                    # shadcn-vue 风格基础组件
│   │   │   ├── button
│   │   │   ├── badge
│   │   │   ├── card
│   │   │   ├── input
│   │   │   ├── textarea
│   │   │   └── label
│   │   ├── field                 # 设计稿「字段」：label + 控件 + hint
│   │   ├── nav-item              # 设计稿「导航项」：active / default
│   │   └── resume-card           # 设计稿「简历卡片」复合组件
│   └── index.ts                  # 包入口
├── rollup.config.mjs             # JS/类型构建
├── gulpfile.mjs                  # 样式构建
└── tsconfig.json / tsconfig.build.json
```

组件预览与说明文档在仓库根目录的 `docs/`（VitePress，见 [docs/README.md](../../docs/README.md)）。

## 组件

| 组件                                                                              | 变体 / 关键 props                                                                   |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `Button`                                                                          | `variant`: `default`(primary) / `secondary` / `ghost` / `link`；`size`: `default` / `sm` / `icon` |
| `Badge`                                                                           | `variant`: `neutral` / `accent` / `warning` / `destructive`                          |
| `Card` + `CardHeader` / `CardTitle` / `CardDescription` / `CardContent` / `CardFooter` | 容器与分区，圆角 12、边框 `line`                                                |
| `Input` / `Textarea`                                                              | 受控 `v-model`，圆角 8、字号 12.5 / 12、边框 `line`                                  |
| `Label`                                                                           | 基于 reka-ui `Label`，11.5/500、`ink-2`                                              |
| `Field`                                                                           | `label` / `for` / `hint`，内部组合 `Label` + 插槽                                    |
| `NavItem`                                                                         | `label` / `icon`(lucide 组件) / `active` / `as`，active 用 `accent-soft` + `accent`     |
| `ResumeCard`                                                                      | `title` / `score` / `note` / `progress`，含 1:1 封面缩略图与进度条                    |

所有组件都接受 `class` 覆盖（走 `cn()`），`Button` / `Badge` / `NavItem` 还支持 `as` / `asChild` 换标签。

## 使用

```ts
// 宿主应用（同一 workspace 内）
import { Button, Badge, ResumeCard } from '@10coding-resume/components'
import '@10coding-resume/components/style.css'
```

- `style.css`：Tailwind v4 编译产物，含 tokens、preflight 与组件用到的原子类，**不含暗色主题**（设计稿只有浅色）。
- `tokens.css`：只有 CSS 变量。宿主已有 Tailwind 时改成 `@import '@10coding-resume/components/tokens.css'`，并自行 `@source` 本包 `dist` 或源码，避免 preflight 重复。
- `vue` 是 peerDependency（`^3.5.22`，reka-ui 的要求）。

## 构建

```bash
pnpm build     # clean → build:js → build:css
pnpm build:js  # rollup（dist/index.mjs + dist/index.cjs）+ vue-tsc 声明（dist/types）
pnpm build:css # gulp：dist/style.css + dist/tokens.css
pnpm clean     # 删除 dist
```

预览组件请启动仓库根目录的文档站：`pnpm docs:dev`（会先构建本包）。

产物：

```
dist/
├── index.mjs / index.cjs        # ESM / CJS，vue、reka-ui 等保持 external
├── index.mjs.map / index.cjs.map
├── style.css                    # Tailwind v4 编译结果
├── tokens.css                   # 设计令牌原文件
└── types/                       # vue-tsc 生成的 .d.ts（含 .vue.d.ts）
```

## 设计令牌

`src/styles/tokens.css` 与 `.pen` 的 variables 一一对应（前缀 `resume-`）：

| 令牌 | 值 | 用途 |
| --- | --- | --- |
| `--resume-bg` | `#EFF1F1` | 页面底色 |
| `--resume-panel` / `--resume-panel-soft` | `#FFFFFF` / `#F5F7F7` | 卡片 / 浅色块 |
| `--resume-ink` / `ink-2` / `ink-3` | `#14171A` / `#5C6366` / `#8B9295` | 三级文字 |
| `--resume-line` | `#E1E5E5` | 分隔线 / 输入框边框 |
| `--resume-accent` / `accent-soft` | `#14584A` / `#E2EFEB` | 品牌绿（active、徽章、进度） |
| `--resume-warn` / `warn-soft` | `#9A6512` / `#FAEEDA` | 警告 |
| `--resume-danger` / `danger-soft` | `#B23B30` / `#F8E4E1` | 危险 |
| `--resume-inverse` | `#16191B` | primary 按钮底色 |
| `--resume-font-display` / `body` / `mono` | Bricolage Grotesque / Inter / IBM Plex Mono | 字体 |

`src/styles/style.css` 再用 `@theme inline` 映射成 shadcn-vue 语义色：`background` / `foreground` / `card` / `muted` / `subtle` / `border` / `input` / `ring` / `primary` / `secondary` / `accent` / `brand` / `warning` / `destructive`，组件里只写语义类名。

## 约定

- 组件写法对齐 shadcn-vue：`<script setup lang="ts">` + `Primitive` + cva 变体 + `cn()`，方便后续用 `shadcn-vue add` 的代码替换。
- 组件内部使用**相对路径**导入（如 `../../../lib/utils`），不配置 `@/` 别名：这样 `vue-tsc` 发出的 `.d.ts` 里的模块路径对使用方同样可解析。
- 新增组件：在 `src/components/ui/<name>/` 下加 `<Name>.vue`、`variants.ts`（可选）、`index.ts`，并在 `src/index.ts` 导出；同时在 `docs/components/` 补一页说明与示例。
- 暂无暗色主题、暂无 `components.json`（未接入 shadcn CLI 的初始化流程），需要时再加。
