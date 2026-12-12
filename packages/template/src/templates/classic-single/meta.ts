import type { ResumeTemplateDefinition } from '../../types'
import ClassicSingleColumn from './ClassicSingleColumn.vue'

export const classicSingleMeta: ResumeTemplateDefinition = {
  id: 'classic-single',
  name: '模板 01 · 单栏经典',
  description: '单栏经典版式：大标题抬头、细分隔线小节，适合技术与产品岗位。',
  page: { width: 560, height: 792, padding: 46 },
  accent: '#14584A',
  component: ClassicSingleColumn,
}
