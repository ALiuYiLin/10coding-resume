import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'

import { configureDemo, createDemoPlugin, type DemoModule } from '@vitepress-extension/demo/runtime'
import '@vitepress-extension/demo/style.css'
import '@10coding-resume/template/style.css'
import './style.css'

configureDemo(import.meta.glob<DemoModule>('../../examples/**/*.vue', { eager: true }), {
  dir: 'examples',
})

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.use(createDemoPlugin())
  },
} satisfies Theme
