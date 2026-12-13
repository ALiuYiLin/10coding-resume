import { resolveSectionTokens, type ResolvedTheme } from './theme'
import type { TemplateConfig } from './types'

function escapeAttribute(value: string): string {
  return value.replaceAll('\\', '\\\\').replaceAll('"', '\\"')
}

function serializeStyle(style: Record<string, string>): string {
  return Object.entries(style)
    .map(([property, value]) => `${property}: ${value};`)
    .join('\n')
}

function advancedCssFor(
  config: TemplateConfig | undefined,
  rootSelector: string,
  sectionKeys: string[],
): string {
  const rules: string[] = []

  const documentCss = config?.advancedCss?.css?.trim()
  if (documentCss) {
    const mode = config?.advancedCss?.mode ?? 'stylesheet'
    if (mode === 'declarations') {
      rules.push(`@scope (${rootSelector}) {\n:scope {\n${documentCss}\n}\n}`)
    } else {
      rules.push(`@scope (${rootSelector}) {\n${documentCss}\n}`)
    }
  }

  for (const key of sectionKeys) {
    const advancedCss = config?.sections?.[key]?.advancedCss?.css?.trim()
    if (!advancedCss) continue

    const selector = `${rootSelector} [data-resume-section="${escapeAttribute(key)}"]`
    const mode = config?.sections?.[key]?.advancedCss?.mode ?? 'declarations'
    if (mode === 'declarations') {
      rules.push(`${selector} {\n${advancedCss}\n}`)
    } else {
      rules.push(`@scope (${selector}) {\n${advancedCss}\n}`)
    }
  }

  return rules.join('\n\n')
}

/**
 * 生成模板实例的最终 CSS。
 *
 * - token、section token、advanced CSS 都按实例选择器隔离，
 *   页面里同时渲染多个模板时不会互相覆盖。
 * - token 与 advanced CSS 按注入顺序输出，advanced 在后。
 * - advanced CSS 最后输出，可以覆盖 token 变量和组件基础样式。
 */
export function buildTemplateStyleCss(
  config: TemplateConfig | undefined,
  theme: ResolvedTheme,
  sectionKeys: string[],
  rootSelector: string,
): string {
  const uniqueKeys = [...new Set(sectionKeys)]
  const rootRule = `${rootSelector} {\n${serializeStyle(theme.style)}\n}`

  const sectionRules = uniqueKeys.flatMap((key) => {
    const tokens = resolveSectionTokens(config, key)
    if (!Object.keys(tokens).length) return []
    return [`${rootSelector} [data-resume-section="${escapeAttribute(key)}"] {\n${serializeStyle(tokens)}\n}`]
  })

  const tokenCss = [rootRule, ...sectionRules].join('\n\n')
  const advancedCss = advancedCssFor(config, rootSelector, uniqueKeys)

  const parts = [tokenCss]
  if (advancedCss) parts.push(advancedCss)

  return parts.join('\n\n')
}
