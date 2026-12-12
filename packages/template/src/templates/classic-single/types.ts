import type { TemplateConfig, TemplateResume } from '../../types'
import ClassicHead from './ClassicHead.vue'
import ClassicSection from './ClassicSection.vue'

export interface ClassicSingleProps {
  resume: TemplateResume
  config?: TemplateConfig
  page?: number
  sectionVariant?: 'line' | 'tag'
}

export { ClassicHead, ClassicSection }
