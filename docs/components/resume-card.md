# ResumeCard 简历卡片

设计稿「简历卡片」的复合组件：封面缩略图 + 标题 + ATS 评分 + 备注 + 区块进度。内部由 `Card` 组合而成。

## 基础用法

:::demo 标准简历卡片
components/resume-card/basic
:::

## 不同进度

:::demo 不同完成度
components/resume-card/progress
:::

`progress` 会被裁剪到 0–100，超出范围不会溢出进度条。

## 评分色调

:::demo accent / muted / warning 三种色调
components/resume-card/tones
:::

`scoreTone` 同时作用于右上角评分与底部进度条。

## 尺寸

卡片固定宽 312px、封面高 168px，与设计稿一致；需要更宽时通过 `class` 覆盖宽度：

:::demo 覆盖宽度
components/resume-card/size
:::

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | `string` | — | 卡片标题（必填） |
| `score` | `string` | `''` | 右上角评分，如 `ATS 92` |
| `note` | `string` | `''` | 底部备注，如更新时间 |
| `progress` | `number` | `0` | 进度百分比，自动裁剪到 0–100 |
| `scoreTone` | `'accent' \| 'muted' \| 'warning'` | `'accent'` | 评分与进度条色调 |
| `class` | `string` | — | 追加 class |

### 说明

- 封面是按设计稿 1:1 复刻的纸张缩略图，不接收图片；需要真实封面时可以用 `class` 覆盖封面区域或另做组件。
- 组件不包含交互，点击行为由外层包裹（`<button>` / `<a>`）提供。
