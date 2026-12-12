# 快速开始

`@10coding-resume/components` 是从 `ui/pencil/10coding-resume.pen` 提取的 Vue 3 组件库，实现方式对齐 shadcn-vue：reka-ui 原语 + `class-variance-authority` 变体 + `cn()` 合并类名，样式用 Tailwind v4 语义令牌。

## 环境要求

- Node.js `^20.19.0 || >=22.12.0`
- pnpm `>=10`
- Vue `^3.5.22`（peerDependency，reka-ui 的要求）

## 安装

仓内使用（workspace 包，直接声明依赖即可）：

```json
{
  "dependencies": {
    "@10coding-resume/components": "workspace:*"
  }
}
```

外部项目：

```bash
pnpm add @10coding-resume/components
```

如果组件库尚未构建，先在仓库根目录执行：

```bash
pnpm --filter @10coding-resume/components build
```

## 引入

```ts
import { createApp } from 'vue'
import { Button } from '@10coding-resume/components'
import '@10coding-resume/components/style.css'

createApp(App).mount('#app')
```

- `style.css`：Tailwind v4 编译产物，包含设计令牌、preflight 与组件用到的原子类。
- 宿主已经有自己的 Tailwind 时，可以改用 `@10coding-resume/components/tokens.css`（只含 CSS 变量），并自行 `@source` 组件源码，避免 preflight 重复。

## 第一个组件

```vue
<script setup lang="ts">
import { Button, Badge } from '@10coding-resume/components'
</script>

<template>
  <div>
    <Button>继续编辑</Button>
    <Badge variant="accent">进行中</Badge>
  </div>
</template>
```

## 交互示例

文档站使用 `@vitepress-extension/demo` 渲染可交互示例和对应源码：

:::demo 一个计数器，点击按钮会增加计数
demo/counter
:::

## 构建与脚本

```bash
pnpm --filter @10coding-resume/components build      # clean → build:js → build:css
pnpm --filter @10coding-resume/components build:js   # rollup（ESM/CJS）+ vue-tsc 声明
pnpm --filter @10coding-resume/components build:css  # gulp：style.css + tokens.css
pnpm --filter @10coding-resume/components type-check # vue-tsc --noEmit
```

仓库根目录还提供了带依赖预构建的文档命令：

```bash
pnpm docs:dev      # 构建组件库并启动文档站：http://localhost:5175
pnpm docs:build    # 构建组件库 + VitePress 静态站点
pnpm docs:preview  # 预览文档站构建结果
```

## 目录结构

```
packages/components
├── src
│   ├── components
│   │   ├── ui          # button / badge / card / input / textarea / label
│   │   ├── field       # 设计稿「字段」
│   │   ├── nav-item    # 设计稿「导航项」
│   │   └── resume-card # 设计稿「简历卡片」
│   ├── lib/utils.ts    # cn()
│   ├── styles          # tokens.css + style.css
│   └── index.ts
├── rollup.config.mjs   # JS + 类型
└── gulpfile.mjs        # 样式
```

## 约定

- 组件内部用相对路径引用 `lib/utils`，保证 `vue-tsc` 产出的 `.d.ts` 在消费方可解析。
- 样式只写语义类名（`bg-card`、`text-muted-foreground`），颜色值统一在 `tokens.css` 里换。
- 目前只有浅色一套令牌（设计稿如此），暗色主题需要先补设计。
