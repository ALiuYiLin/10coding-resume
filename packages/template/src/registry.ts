import { classicColorBlockMeta } from './classic-color-block/meta'
import { classicSingleMeta } from './classic-single/meta'
import { classicTwoColumnMeta } from './classic-two-column/meta'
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
