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
  // 每个 section 顶部的垂直间距，决定小节之间的留白
  sectionPaddingTop: '--classic-section-padding-top',
  // 小节标题与右侧分割线之间的间距
  sectionHeadGap: '--classic-section-head-gap',
  // 小节标题块顶部与上一段内容的间距
  sectionHeadPaddingTop: '--classic-section-head-padding-top',

  // normal 小节标题的字号
  sectionTitleSize: '--classic-section-title-size',
  // normal 小节标题的字距
  sectionTitleLetterSpacing: '--classic-section-title-letter-spacing',
  // brick 标签式小节标题的字号
  sectionTitleBrickSize: '--classic-section-title-brick-size',
  // brick 标签式小节标题的字距
  sectionTitleBrickLetterSpacing: '--classic-section-title-brick-letter-spacing',
  // brick 标签式小节标题的内边距；normal 变体不使用
  sectionTitlePadding: '--classic-section-title-padding',

  // 条目内部（标题行、职责、要点）的垂直间距
  entryGap: '--classic-entry-gap',
  // 条目顶部与上一个条目的间距
  entryPaddingTop: '--classic-entry-padding-top',
  // 条目主标题字号，如公司、项目、学校
  entryPrimarySize: '--classic-entry-primary-size',
  // 条目副标题字号，如职位、专业
  entrySecondarySize: '--classic-entry-secondary-size',
  // 条目时间/元信息字号
  entryMetaSize: '--classic-entry-meta-size',

  // 要点行中圆点与文字的间距
  bulletGap: '--classic-bullet-gap',
  // 要点行文字字号
  bulletSize: '--classic-bullet-size',
  // 要点行行高
  bulletLineHeight: '--classic-bullet-line-height',

  // 个人简介字号
  summarySize: '--classic-summary-size',
  // 个人简介行高
  summaryLineHeight: '--classic-summary-line-height',
  // 普通段落字号，如技能、语言、自定义区块
  plainSize: '--classic-plain-size',
  // 普通段落行高
  plainLineHeight: '--classic-plain-line-height',

  // 技能列表项字号
  skillSize: '--classic-skill-size',
  // 技能列表项之间的间距
  skillGap: '--classic-skill-gap',

  // 抬头姓名字号
  headNameSize: '--classic-head-name-size',
  // 抬头职位字号
  headHeadlineSize: '--classic-head-headline-size',
  // 抬头联系方式字号
  headContactSize: '--classic-head-contact-size',
  // 抬头分隔线高度
  headRuleHeight: '--classic-head-rule-height',
  // 抬头分隔线与联系方式之间的间距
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
 * - brick：砖红 accent，brick 小节头
 *
 * 两者都渲染 ClassicSingleColumn，只是传入的 config 不同。
 */
const THEMES: Record<ThemeName, ThemePreset> = {
  classic: {
    accent: '#14584A',
    sectionHead: 'normal',
  },
  brick: {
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

export function resolveSectionRule(
  config: TemplateConfig | undefined,
  sectionKey: string,
): boolean | undefined {
  return config?.sections?.[sectionKey]?.rule ?? config?.sectionRule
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
