import type {
  SectionHeadVariant,
  TemplateConfig,
  TemplateToken,
  TemplateTokens,
  ThemeName,
} from './types'

/**
 * 语义令牌 → CSS 自定义属性。
 *
 * 组件 CSS 只消费变量，不直接写视觉数值，例如：
 *   .classic-section { padding-top: var(--classic-section-padding-top, 8px); }
 *
 * 调用链：
 *   theme preset / config.tokens / config.sections[key].tokens
 *     → 语义令牌
 *     → CSS 变量
 *     → 根节点 / section 根节点的内联 style
 *
 * 命名分组：
 * - section*：小节之间的间距、小节标题
 * - entry*：工作/项目/教育/奖项条目
 * - bullet*：条目下的要点行
 * - summary / plain：个人简介、技能/语言等普通段落
 * - skill*：技能标签列表
 * - head*：姓名、职位、联系方式、抬头线
 *
 * 注意：这里的 CSS 变量名必须和组件 SFC 里 var(...) 使用的名字一致。
 */
const TOKEN_VARS: Record<TemplateToken, string> = {
  // 小节
  sectionPaddingTop: '--classic-section-padding-top',
  sectionHeadGap: '--classic-section-head-gap',
  sectionHeadPaddingTop: '--classic-section-head-padding-top',

  // 小节标题
  sectionTitleSize: '--classic-section-title-size',
  sectionTitleLetterSpacing: '--classic-section-title-letter-spacing',
  sectionTitleBrickSize: '--classic-section-title-brick-size',
  sectionTitleBrickLetterSpacing: '--classic-section-title-brick-letter-spacing',
  sectionTitlePadding: '--classic-section-title-padding',

  // 条目
  entryGap: '--classic-entry-gap',
  entryPaddingTop: '--classic-entry-padding-top',
  entryPrimarySize: '--classic-entry-primary-size',
  entrySecondarySize: '--classic-entry-secondary-size',
  entryMetaSize: '--classic-entry-meta-size',

  // 要点
  bulletGap: '--classic-bullet-gap',
  bulletSize: '--classic-bullet-size',
  bulletLineHeight: '--classic-bullet-line-height',

  // 简介/普通段落
  summarySize: '--classic-summary-size',
  summaryLineHeight: '--classic-summary-line-height',
  plainSize: '--classic-plain-size',
  plainLineHeight: '--classic-plain-line-height',

  // 技能
  skillSize: '--classic-skill-size',
  skillGap: '--classic-skill-gap',

  // 抬头
  headNameSize: '--classic-head-name-size',
  headHeadlineSize: '--classic-head-headline-size',
  headContactSize: '--classic-head-contact-size',
  headRuleHeight: '--classic-head-rule-height',
  headRuleMarginTop: '--classic-head-rule-margin-top',
}

/**
 * 令牌默认值。
 *
 * 组件 CSS 里的 var(--token, fallback) 只是兜底；
 * 正常渲染时这些值会被 resolveTheme 注入到根节点 style。
 */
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

/**
 * 主题预设。
 *
 * 主题不是组件，只是一组令牌 + 默认小节头变体：
 * - classic：绿色 accent，normal 小节头
 * - classic-color-block：砖红 accent，brick 小节头
 *
 * 两者都渲染 ClassicSingleColumn，只是传入的 config 不同。
 */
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
