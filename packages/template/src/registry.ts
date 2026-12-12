import { classicColorBlockPreset } from './presets/classic-color-block'
import { classicSinglePreset } from './presets/classic-single'
import { classicTwoColumnPreset } from './presets/classic-two-column'
import type { TemplatePreset } from './core/types'

export interface RegisteredTemplate extends TemplatePreset {}

export const templates: RegisteredTemplate[] = [
  classicSinglePreset,
  classicTwoColumnPreset,
  classicColorBlockPreset,
]

export function getTemplate(id: string): RegisteredTemplate | undefined {
  return templates.find((template) => template.id === id)
}
