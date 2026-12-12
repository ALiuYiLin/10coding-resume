import type { ResumeTemplateDefinition } from '../types'
import ClassicCompact from './ClassicCompact.vue'

export const classicCompactMeta: ResumeTemplateDefinition = {
  id: 'classic-compact',
  name: '模板 03 · 紧凑单栏',
  description: '紧凑单栏版式：缩小行距与字号，适合内容较多、希望控制在一页内的简历。',
  page: { width: 560, height: 792, padding: 40 },
  accent: '#14584A',
  component: ClassicCompact,
}
