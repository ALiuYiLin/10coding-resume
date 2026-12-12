import { stackLayout } from '../classic/layouts/definitions'
import type { TemplatePreset } from '../core/types'

export const classicPortraitPreset: TemplatePreset = {
  id: 'classic-portrait',
  name: '模板 21 · 右上肖像',
  description: '单栏布局 + 右侧肖像抬头。',
  layout: stackLayout,
  theme: 'classic',
  config: {
    header: {
      variant: 'photo',
      photo: 'right',
    },
  },
}
