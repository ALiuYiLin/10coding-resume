import ClassicSingleColumn from '../classic/ClassicSingleColumn.vue'
import type { TemplatePreset } from '../core/types'

export const classicColorBlockPreset: TemplatePreset = {
  id: 'classic-color-block',
  name: '模板 03 · 单栏色块',
  description: '单栏色块版式：砖红色小节标签与页眉线。',
  page: { width: 560, height: 792, padding: 46 },
  accent: '#8A3B2E',
  component: ClassicSingleColumn,
  defaultConfig: {
    theme: 'classic-color-block',
  },
}
