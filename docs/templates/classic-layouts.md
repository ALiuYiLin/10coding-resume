# 布局

Layout 只负责页面结构，不负责 Section 内部的展现形态。

30 个设计稿按布局分组：

- [单栏 Stack](/templates/classic-layout-stack)
- [页眉带 Band](/templates/classic-layout-band)
- [左侧栏 Sidebar](/templates/classic-layout-sidebar)
- [时间轴](/templates/classic-layout-timeline)
- [双栏 TwoColumn](/templates/classic-layout-two-column)
- [大图 Hero](/templates/classic-layout-hero)

## 当前布局

| 布局 | 组件 | 对应设计 |
| --- | --- | --- |
| Stack | `StackLayout` / `ClassicSingleColumn` | 01–10、15/16、21/22/28/30 |
| TwoColumn | `TwoColumnLayout` / `ClassicTwoColumn` | 17–20、26 |
| Sidebar | `SidebarLayout` | 11–14、23/24/29 |
| Band | `BandLayout` | 08–10、25 |
| Hero | `HeroLayout` | 27 |

## Stack

```vue
<ClassicSingleColumn :resume="resume" :config="config" />
```

## TwoColumn

```vue
<ClassicTwoColumn :resume="resume" :config="config" />
```

## Sidebar

```vue
<SidebarLayout
  :resume="resume"
  :config="{
    sidebar: {
      width: 186,
      tone: 'light',
      sections: ['skills', 'languages', 'awards'],
      mainSections: ['summary', 'experience', 'projects', 'education'],
    },
  }"
/>
```

## Band

```vue
<BandLayout :resume="resume" :config="config" />
```

Band 布局默认使用 `HeaderBand`。

## Hero

```vue
<HeroLayout :resume="resume" :config="config" />
```

Hero 布局默认使用 `HeaderHero`，照片来自 `resume.photo`。

## 组合原则

```text
Layout      页面怎么排
Header      抬头怎么展示
Section     内容怎么展现
SectionHead 小节头怎么画
Theme       颜色/字体/令牌
Preset      以上组合成模板
```

例如：

```ts
{
  layout: 'sidebar',
  theme: 'classic',
  header: { variant: 'left' },
  sections: {
    experience: { presentation: 'timeline', head: 'number' },
  },
}
```
