import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'

import '@10coding-resume/template/style.css'
import './style.css'

export default {
  extends: DefaultTheme,
} satisfies Theme
