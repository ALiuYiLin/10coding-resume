import ClassicTwoColumn from '../classic/ClassicTwoColumn.vue'
import type { TemplatePreset } from '../core/types'

export const classicTwoColumnPreset: TemplatePreset = {
  id: 'classic-two-column',
  name: '模板 02 · 经典双栏',
  description: '左主列简介/经历/项目，右次列教育/奖项/技能/语言。',
  page: { width: 560, height: 792, padding: 46 },
  accent: '#8A3B2E',
  component: ClassicTwoColumn,
  defaultConfig: {
    theme: 'classic-color-block',
  },
}
