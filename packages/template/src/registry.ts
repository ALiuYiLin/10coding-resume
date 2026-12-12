import { classicBandPreset } from './presets/classic-band'
import { classicHeroPreset } from './presets/classic-hero'
import { classicPortraitPreset } from './presets/classic-portrait'
import { classicSidebarPreset } from './presets/classic-sidebar'
import { classicSinglePreset } from './presets/classic-single'
import { classicTimelinePreset } from './presets/classic-timeline'
import { classicTwoColumnPreset } from './presets/classic-two-column'
import type { TemplatePreset } from './core/types'

export interface RegisteredTemplate extends TemplatePreset {}

export const templates: RegisteredTemplate[] = [
  classicSinglePreset,
  classicTwoColumnPreset,
  classicSidebarPreset,
  classicBandPreset,
  classicHeroPreset,
  classicTimelinePreset,
  classicPortraitPreset,
]

export function getTemplate(id: string): RegisteredTemplate | undefined {
  return templates.find((template) => template.id === id)
}
