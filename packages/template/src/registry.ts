import { classicCompactMeta } from './classic-compact/meta'
import { classicSingleMeta } from './classic-single/meta'
import { classicTwoColumnMeta } from './classic-two-column/meta'
import type { ResumeTemplateDefinition } from './types'

export interface RegisteredTemplate extends ResumeTemplateDefinition {}

export const templates: RegisteredTemplate[] = [
  classicSingleMeta,
  classicTwoColumnMeta,
  classicCompactMeta,
]

export function getTemplate(id: string): RegisteredTemplate | undefined {
  return templates.find((template) => template.id === id)
}
