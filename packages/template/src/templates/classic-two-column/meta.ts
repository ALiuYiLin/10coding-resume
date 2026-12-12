import type { ResumeTemplateDefinition } from '../../types'
import ClassicTwoColumn from './ClassicTwoColumn.vue'

export const classicTwoColumnMeta: ResumeTemplateDefinition = {
  id: 'classic-two-column',
  name: '模板 02 · 经典双栏',
  description: '双栏经典版式：左栏信息与技能，右栏经历与项目，适合技术与管理岗位。',
  page: { width: 560, height: 792, padding: 40 },
  accent: '#14584A',
  component: ClassicTwoColumn,
}
