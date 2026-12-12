import { twoColumnLayout } from '../classic/layouts/definitions'
import type { TemplatePreset } from '../core/types'

export const classicTwoColumnPreset: TemplatePreset = {
  id: 'classic-two-column',
  name: '模板 02 · 经典双栏',
  description: '左主列简介/经历/项目，右次列教育/奖项/技能/语言。',
  layout: twoColumnLayout,
  theme: 'brick',
}
