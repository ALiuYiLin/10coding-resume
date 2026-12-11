---
layout: home

hero:
  name: 10coding Resume
  text: 组件库
  tagline: 设计稿驱动的 Vue 3 组件 · shadcn-vue 实现方式 · rollup + gulp 独立构建
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 浏览组件
      link: /components/button

features:
  - title: 来自设计稿
    details: 颜色、字号、圆角全部取自 ui/pencil/10coding-resume.pen 的 variables，tokens.css 单点维护。
  - title: shadcn-vue 方式
    details: reka-ui 原语 + cva 变体 + cn() 合并，组件代码可直接复制改造，Tailwind v4 语义令牌。
  - title: 构建分离
    details: rollup 输出 ESM/CJS 与 d.ts，gulp 单独编译 Tailwind 样式，两条链路互不干扰。
  - title: 文档即预览
    details: 本站直接引入构建产物，示例、API 表格与代码同源，改完组件重新构建即可看到效果。
---
