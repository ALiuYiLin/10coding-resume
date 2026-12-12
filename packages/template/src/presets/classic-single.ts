import ClassicSingleColumn from '../classic/ClassicSingleColumn.vue'
import type { TemplatePreset } from '../core/types'

export const classicSinglePreset: TemplatePreset = {
  id: 'classic-single',
  name: '模板 01 · 单栏经典',
  description: '大标题抬头、细分隔线小节，适合技术与产品岗位。',
  page: { width: 560, height: 792, padding: 46 },
  accent: '#14584A',
  component: ClassicSingleColumn,
  defaultConfig: {
    theme: 'classic',
  },
}
