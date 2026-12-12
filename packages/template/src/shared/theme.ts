import type {
  SectionHeadVariant,
  TemplateConfig,
  TemplateToken,
  TemplateTokens,
  ThemeName,
} from '../types'

const TOKEN_VARS: Record<TemplateToken, string> = {
  sectionPaddingTop: '--classic-section-padding-top',
  sectionHeadGap: '--classic-section-head-gap',
  sectionHeadPaddingTop: '--classic-section-head-padding-top',
  sectionTitleSize: '--classic-section-title-size',
  sectionTitleLetterSpacing: '--classic-section-title-letter-spacing',
  sectionTitleBrickSize: '--classic-section-title-brick-size',
  sectionTitleBrickLetterSpacing: '--classic-section-title-brick-letter-spacing',
  sectionTitlePadding: '--classic-section-title-padding',
  entryGap: '--classic-entry-gap',
  entryPaddingTop: '--classic-entry-padding-top',
  entryPrimarySize: '--classic-entry-primary-size',
  entrySecondarySize: '--classic-entry-secondary-size',
  entryMetaSize: '--classic-entry-meta-size',
  bulletGap: '--classic-bullet-gap',
  bulletSize: '--classic-bullet-size',
  bulletLineHeight: '--classic-bullet-line-height',
  summarySize: '--classic-summary-size',
  summaryLineHeight: '--classic-summary-line-height',
  plainSize: '--classic-plain-size',
  plainLineHeight: '--classic-plain-line-height',
  skillSize: '--classic-skill-size',
  skillGap: '--classic-skill-gap',
  headNameSize: '--classic-head-name-size',
  headHeadlineSize: '--classic-head-headline-size',
  headContactSize: '--classic-head-contact-size',
  headRuleHeight: '--classic-head-rule-height',
  headRuleMarginTop: '--classic-head-rule-margin-top',
}

const BASE_TOKENS: Required<TemplateTokens> = {
  sectionPaddingTop: '8px',
  sectionHeadGap: '7px',
  sectionHeadPaddingTop: '6px',
  sectionTitleSize: '9.2px',
  sectionTitleLetterSpacing: '1.3px',
  sectionTitleBrickSize: '8.6px',
  sectionTitleBrickLetterSpacing: '1.4px',
  sectionTitlePadding: '2.8px 7px',
  entryGap: '2.4px',
  entryPaddingTop: '3px',
  entryPrimarySize: '10.1px',
  entrySecondarySize: '8.8px',
  entryMetaSize: '8px',
  bulletGap: '3px',
  bulletSize: '9px',
  bulletLineHeight: '1.76',
  summarySize: '9px',
  summaryLineHeight: '1.74',
  plainSize: '9px',
  plainLineHeight: '1.74',
  skillSize: '8.6px',
  skillGap: '1px',
  headNameSize: '26px',
  headHeadlineSize: '9.5px',
  headContactSize: '7.6px',
  headRuleHeight: '1.6px',
  headRuleMarginTop: '5px',
}

interface ThemePreset {
  accent: string
  sectionHead: SectionHeadVariant
  tokens?: TemplateTokens
}

const THEMES: Record<ThemeName, ThemePreset> = {
  classic: {
    accent: '#14584A',
    sectionHead: 'normal',
  },
  'classic-color-block': {
    accent: '#8A3B2E',
    sectionHead: 'brick',
    tokens: {
      sectionTitlePadding: '2.8px 7px',
    },
  },
}

export interface ResolvedTheme {
  name: ThemeName
  accent: string
  sectionHead: SectionHeadVariant
  rootClasses: string[]
  style: Record<string, string>
}

function tokenStyle(tokens: TemplateTokens | undefined): Record<string, string> {
  if (!tokens) return {}
  return Object.fromEntries(
    Object.entries(tokens)
      .filter(([key]) => key in TOKEN_VARS)
      .map(([key, value]) => [TOKEN_VARS[key as TemplateToken], value as string]),
  )
}

export function resolveTheme(config: TemplateConfig | undefined, fallback: ThemeName): ResolvedTheme {
  const name = config?.theme ?? fallback
  const preset = THEMES[name]
  const accent = config?.accent ?? preset.accent
  const sectionHead = config?.sectionHead ?? preset.sectionHead
  const style: Record<string, string> = {
    ...tokenStyle(BASE_TOKENS),
    ...tokenStyle(preset.tokens),
    ...tokenStyle(config?.tokens),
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

export function resolveSectionTokens(
  config: TemplateConfig | undefined,
  sectionKey: string,
): Record<string, string> {
  return tokenStyle(config?.sections?.[sectionKey]?.tokens)
}
