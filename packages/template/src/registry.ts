import { classicSingleMeta } from './classic-single/meta'
import type { ResumeTemplateDefinition } from './types'

export interface RegisteredTemplate extends ResumeTemplateDefinition {}

export const templates: RegisteredTemplate[] = [
  classicSingleMeta,
]

export function getTemplate(id: string): RegisteredTemplate | undefined {
  return templates.find((template) => template.id === id)
}
