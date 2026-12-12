import type { SectionHeadVariant, TemplateConfig, ThemeName } from '../types'

interface ThemePreset {
  accent: string
  sectionHead: SectionHeadVariant
}

const THEMES: Record<ThemeName, ThemePreset> = {
  classic: {
    accent: '#14584A',
    sectionHead: 'normal',
  },
  'classic-color-block': {
    accent: '#8A3B2E',
    sectionHead: 'brick',
  },
}

export interface ResolvedTheme {
  name: ThemeName
  accent: string
  sectionHead: SectionHeadVariant
  rootClasses: string[]
  style: Record<string, string>
}

export function resolveTheme(config: TemplateConfig | undefined, fallback: ThemeName): ResolvedTheme {
  const name = config?.theme ?? fallback
  const preset = THEMES[name]
  const accent = config?.accent ?? preset.accent
  const sectionHead = config?.sectionHead ?? preset.sectionHead
  const style: Record<string, string> = {
    '--classic-accent': accent,
    '--classic-font':
      config?.font === 'source'
        ? '"Noto Sans SC", "Source Han Sans SC", "PingFang SC", sans-serif'
        : 'var(--font-body)',
    ...config?.cssVars,
  }

  return {
    name,
    accent,
    sectionHead,
    rootClasses: ['classic-template', name, config?.classNames?.root ?? ''].filter(Boolean),
    style,
  }
}

export function resolveSectionHead(
  config: TemplateConfig | undefined,
  sectionKey: string,
  theme: ResolvedTheme,
): SectionHeadVariant {
  return config?.sections?.[sectionKey]?.head ?? config?.sectionHead ?? theme.sectionHead
}

export function resolveSectionClassName(
  config: TemplateConfig | undefined,
  sectionKey: string,
): string {
  return config?.sections?.[sectionKey]?.className ?? config?.classNames?.sectionHead ?? ''
}
