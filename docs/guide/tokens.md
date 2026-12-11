# 设计令牌

所有颜色、字体、圆角都来自 `ui/pencil/10coding-resume.pen` 的 `variables`，定义在 `packages/components/src/styles/tokens.css`，统一以 `resume-` 前缀避免和宿主冲突。

## 颜色

<div class="demo demo--grid">
  <span class="swatch" style="background:#EFF1F1;color:#14171A"><strong>bg</strong>#EFF1F1</span>
  <span class="swatch" style="background:#FFFFFF;color:#14171A"><strong>panel</strong>#FFFFFF</span>
  <span class="swatch" style="background:#F5F7F7;color:#14171A"><strong>panel-soft</strong>#F5F7F7</span>
  <span class="swatch" style="background:#14171A;color:#FFFFFF"><strong>ink</strong>#14171A</span>
  <span class="swatch" style="background:#5C6366;color:#FFFFFF"><strong>ink-2</strong>#5C6366</span>
  <span class="swatch" style="background:#8B9295;color:#FFFFFF"><strong>ink-3</strong>#8B9295</span>
  <span class="swatch" style="background:#E1E5E5;color:#14171A"><strong>line</strong>#E1E5E5</span>
  <span class="swatch" style="background:#14584A;color:#FFFFFF"><strong>accent</strong>#14584A</span>
  <span class="swatch" style="background:#E2EFEB;color:#14584A"><strong>accent-soft</strong>#E2EFEB</span>
  <span class="swatch" style="background:#9A6512;color:#FFFFFF"><strong>warn</strong>#9A6512</span>
  <span class="swatch" style="background:#FAEEDA;color:#9A6512"><strong>warn-soft</strong>#FAEEDA</span>
  <span class="swatch" style="background:#B23B30;color:#FFFFFF"><strong>danger</strong>#B23B30</span>
  <span class="swatch" style="background:#F8E4E1;color:#B23B30"><strong>danger-soft</strong>#F8E4E1</span>
  <span class="swatch" style="background:#16191B;color:#FFFFFF"><strong>inverse</strong>#16191B</span>
</div>

| 令牌 | 值 | 用途 |
| --- | --- | --- |
| `--resume-bg` | `#EFF1F1` | 页面底色 |
| `--resume-panel` | `#FFFFFF` | 卡片、面板 |
| `--resume-panel-soft` | `#F5F7F7` | 次级面板、徽章底 |
| `--resume-ink` | `#14171A` | 主文字、primary 按钮底 |
| `--resume-ink-2` | `#5C6366` | 次级文字、ghost 按钮 |
| `--resume-ink-3` | `#8B9295` | 注释文字 |
| `--resume-line` | `#E1E5E5` | 分隔线、输入框边框 |
| `--resume-accent` | `#14584A` | 品牌绿：active、徽章、进度条 |
| `--resume-accent-soft` | `#E2EFEB` | 品牌浅底 |
| `--resume-warn` / `--resume-warn-soft` | `#9A6512` / `#FAEEDA` | 警告 |
| `--resume-danger` / `--resume-danger-soft` | `#B23B30` / `#F8E4E1` | 危险 |
| `--resume-inverse` | `#16191B` | primary 按钮底色 |

卡片插图另有 `--resume-cover`、`--resume-paper-line`、`--resume-paper-strong`、`--resume-track` 四个辅助色。

## 字体与圆角

| 令牌 | 值 |
| --- | --- |
| `--resume-font-display` | Bricolage Grotesque, Inter, system-ui |
| `--resume-font-body` | Inter, PingFang SC, Hiragino Sans GB, Microsoft YaHei |
| `--resume-font-mono` | IBM Plex Mono, ui-monospace |
| `--resume-radius-chip` | `4px` |
| `--resume-radius-control` | `8px` |
| `--resume-radius-card` | `12px` |

字体文件未随包提供，由宿主按需加载；未加载时回退到系统字体。

## 语义映射

`src/styles/style.css` 用 Tailwind v4 的 `@theme inline` 把原始令牌映射成 shadcn-vue 语义色，组件里只写语义类名：

| 语义 | 来源 | 常用类 |
| --- | --- | --- |
| `background` / `foreground` | bg / ink | `bg-background` `text-foreground` |
| `card` / `card-foreground` | panel / ink | `bg-card` `text-card-foreground` |
| `muted` / `muted-foreground` | panel-soft / ink-2 | `bg-muted` `text-muted-foreground` |
| `subtle` | ink-3 | `text-subtle` |
| `border` / `input` / `ring` | line / line / accent | `border-border` `border-input` `ring-ring` |
| `primary` / `primary-foreground` | inverse / panel | `bg-primary` `text-primary-foreground` |
| `secondary` / `secondary-foreground` | panel / ink | `bg-secondary` `text-secondary-foreground` |
| `accent` / `accent-foreground` | accent-soft / accent | `bg-accent` `text-accent-foreground` |
| `brand` | accent | `bg-brand` `text-brand` |
| `warning` / `warning-foreground` | warn-soft / warn | `bg-warning` `text-warning-foreground` |
| `destructive` / `destructive-foreground` | danger-soft / danger | `bg-destructive` `text-destructive-foreground` |
| `canvas` / `paper-line` / `paper-strong` / `track` | 卡片插图辅助色 | `bg-canvas` `bg-track` |
| 圆角 | chip / control / card | `rounded-chip` `rounded-control` `rounded-card` |
| 字体 | display / body / mono | `font-display` `font-sans` `font-mono` |

## 使用方式

原始 CSS 变量（适合自定义样式）：

```css
.panel {
  background: var(--resume-panel);
  border: 1px solid var(--resume-line);
  border-radius: var(--resume-radius-card);
  color: var(--resume-ink);
}
```

Tailwind 语义类（组件内部写法）：

```vue
<template>
  <div class="rounded-card border border-border bg-card p-3.5 text-foreground">
    <span class="text-subtle">6 个区块</span>
    <span class="text-accent-foreground">ATS 92</span>
  </div>
</template>
```

换皮时只改 `tokens.css` 的变量值，组件代码无需改动。
