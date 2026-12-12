import type { ResumeTemplateDefinition } from '../../types'
import ClassicColorBlock from './ClassicColorBlock.vue'

export const classicColorBlockMeta: ResumeTemplateDefinition = {
  id: 'classic-color-block',
  name: '模板 03 · 单栏色块',
  description: '单栏色块版式：砖红色小节标签与页眉线，信息密度高，适合技术岗位。',
  page: { width: 560, height: 792, padding: 46 },
  accent: '#8A3B2E',
  component: ClassicColorBlock,
}
