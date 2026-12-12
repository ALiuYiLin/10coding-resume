import { classicColorBlockMeta } from './templates/classic-color-block/meta'
import { classicSingleMeta } from './templates/classic-single/meta'
import { classicTwoColumnMeta } from './templates/classic-two-column/meta'
import type { ResumeTemplateDefinition } from './types'

export interface RegisteredTemplate extends ResumeTemplateDefinition {}

export const templates: RegisteredTemplate[] = [
  classicSingleMeta,
  classicTwoColumnMeta,
  classicColorBlockMeta,
]

export function getTemplate(id: string): RegisteredTemplate | undefined {
  return templates.find((template) => template.id === id)
}
