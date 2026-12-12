import tailwindcss from '@tailwindcss/vite'
import { demoPlugin } from '@vitepress-extension/demo'
import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '10coding Resume',
  titleTemplate: ':title · 10coding Resume 组件库',
  description: '从 ui/pencil 设计稿提取的 Vue 3 组件库，shadcn-vue 实现方式',
  cleanUrls: true,
  lastUpdated: true,
  // 设计稿只有浅色一套，关掉暗色切换避免组件与站点主题不一致
  appearance: false,
  head: [['link', { rel: 'icon', href: '/favicon.svg' }]],

  themeConfig: {
    logo: '/favicon.svg',

    nav: [
      { text: '指南', link: '/guide/getting-started', activeMatch: '/guide/' },
      { text: '组件', link: '/components/button', activeMatch: '/components/' },
      { text: '模板', link: '/templates/', activeMatch: '/templates/' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '设计令牌', link: '/guide/tokens' },
          ],
        },
      ],
      '/templates/': [
        {
          text: '模板',
          items: [
            { text: '模板包', link: '/templates/' },
            { text: '经典单列', link: '/templates/classic-single' },
            { text: '经典双栏', link: '/templates/classic-two-column' },
          ],
        },
        {
          text: '样式组件',
          items: [
            { text: '布局', link: '/templates/classic-layouts' },
            {
              text: '布局示例',
              items: [
                { text: '单栏 Stack', link: '/templates/classic-layout-stack' },
                { text: '页眉带 Band', link: '/templates/classic-layout-band' },
                { text: '左侧栏 Sidebar', link: '/templates/classic-layout-sidebar' },
                { text: '时间轴', link: '/templates/classic-layout-timeline' },
                { text: '双栏 TwoColumn', link: '/templates/classic-layout-two-column' },
                { text: '大图 Hero', link: '/templates/classic-layout-hero' },
              ],
            },
            { text: '小节头', link: '/templates/classic-section-head' },
            { text: '工作经历', link: '/templates/classic-experience' },
            { text: '抬头', link: '/templates/classic-header' },
          ],
        },
      ],
      '/components/': [
        {
          text: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Badge 徽章', link: '/components/badge' },
            { text: 'Chip 标签', link: '/components/chip' },
            { text: 'SegmentedControl 分段控制', link: '/components/segmented-control' },
            { text: 'ColorSwatch 色板', link: '/components/color-swatch' },
            { text: 'Checkbox 复选框', link: '/components/checkbox' },
            { text: 'DialogShell 对话框', link: '/components/dialog-shell' },
            { text: 'Alert 提示条', link: '/components/alert' },
            { text: 'EmptyState 空态', link: '/components/empty-state' },
            { text: 'Card 卡片', link: '/components/card' },
            { text: 'Input 输入框', link: '/components/input' },
            { text: 'Field 字段', link: '/components/field' },
          ],
        },
        {
          text: '业务组件',
          items: [
            { text: 'NavItem 导航项', link: '/components/nav-item' },
            { text: 'ResumeCard 简历卡片', link: '/components/resume-card' },
          ],
        },
      ],
    },

    search: { provider: 'local' },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    footer: {
      message: '设计参数取自 ui/pencil/10coding-resume.pen',
      copyright: '© 2026 10coding Resume',
    },
  },

  markdown: {
    config(md) {
      md.use(demoPlugin, { examplesDir: 'examples' })
    },
  },

  vite: {
    // 文档站自己编译一份不分层的 Tailwind，避免 VitePress 样式覆盖组件
    plugins: [tailwindcss()],
    server: { port: 5175 },
  },
})
