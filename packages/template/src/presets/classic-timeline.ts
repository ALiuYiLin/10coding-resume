import { stackLayout } from '../classic/layouts/definitions'
import type { TemplatePreset } from '../core/types'

export const classicTimelinePreset: TemplatePreset = {
  id: 'classic-timeline',
  name: '模板 15 · 时间轴·绿',
  description: '单栏布局 + 工作经历时间轴 + 编号小节头。',
  layout: stackLayout,
  theme: 'classic',
  config: {
    sections: {
      experience: { presentation: 'timeline', head: 'number' },
      projects: { head: 'number' },
      education: { head: 'number' },
      skills: { head: 'number' },
      languages: { head: 'number' },
      awards: { head: 'number' },
    },
  },
}
