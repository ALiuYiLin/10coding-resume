/**
 * dist 产物检查：在仓库根目录执行
 *   node .dsh/skills/resume-verify/scripts/check-dist.mjs
 * 退出码 0 表示通过，1 表示有失败项（逐条打印）。
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const dist = path.join(root, 'packages/components/dist')

if (!existsSync(path.join(dist, 'index.mjs'))) {
  console.error(
    '✗ 未找到 packages/components/dist，先执行：pnpm --filter @10coding-resume/components build',
  )
  process.exit(1)
}

const problems = []
const check = (ok, message) => {
  if (!ok) problems.push(message)
}

const REQUIRED_FILES = ['index.mjs', 'index.cjs', 'style.css', 'tokens.css', 'types/index.d.ts']
for (const file of REQUIRED_FILES) {
  check(existsSync(path.join(dist, file)), `缺少 dist/${file}`)
}

const REQUIRED_EXPORTS = [
  'Badge',
  'Button',
  'Card',
  'CardContent',
  'CardDescription',
  'CardFooter',
  'CardHeader',
  'CardTitle',
  'Field',
  'Input',
  'Label',
  'NavItem',
  'ResumeCard',
  'Textarea',
  'badgeVariants',
  'buttonVariants',
  'cn',
]

const CSS_MARKERS = [
  '--resume-accent',
  '--resume-line',
  '.bg-primary',
  '.bg-card',
  '.rounded-control',
  '.rounded-card',
  '.bg-canvas',
  '.text-subtle',
]

let exports = []
try {
  const mod = await import(pathToFileURL(path.join(dist, 'index.mjs')).href)
  exports = Object.keys(mod).sort()
  for (const name of REQUIRED_EXPORTS) {
    check(exports.includes(name), `dist/index.mjs 缺少导出 ${name}`)
  }
} catch (error) {
  problems.push(`无法加载 dist/index.mjs：${error.message}`)
}

if (existsSync(path.join(dist, 'style.css'))) {
  const css = readFileSync(path.join(dist, 'style.css'), 'utf8')
  for (const marker of CSS_MARKERS) {
    check(css.includes(marker), `style.css 缺少 ${marker}`)
  }
}

const typesDir = path.join(dist, 'types')
const dtsFiles = existsSync(typesDir)
  ? readdirSync(typesDir, { recursive: true })
      .map(String)
      .filter((file) => file.endsWith('.d.ts'))
  : []

check(dtsFiles.length > 0, 'dist/types 下没有 .d.ts')
for (const file of dtsFiles) {
  const content = readFileSync(path.join(typesDir, file), 'utf8')
  check(!content.includes("'@/") && !content.includes('"@/'), `.d.ts 含 @/ 别名：${file}`)
}

if (problems.length > 0) {
  console.error(`✗ dist 检查失败（${problems.length} 项）：\n - ${problems.join('\n - ')}`)
  process.exit(1)
}

console.log(`✓ dist 检查通过：${exports.length} 个导出，${dtsFiles.length} 个 .d.ts，CSS 标记齐全`)
