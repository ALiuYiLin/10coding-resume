/**
 * web/src 结构检查：在仓库根目录执行
 *   node .dsh/skills/resume-web-app/scripts/check-web-structure.mjs
 * 退出码 0 通过，1 有失败项。
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const src = path.join(root, 'web/src')

if (!existsSync(src)) {
  console.error('✗ 未找到 web/src，请在仓库根目录执行')
  process.exit(1)
}

const files = []
const walk = (dir) => {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry)
    if (statSync(full).isDirectory()) walk(full)
    else if (/\.(vue|ts)$/.test(entry)) files.push(full)
  }
}
walk(src)

const rel = (file) => path.relative(root, file).split(path.sep).join('/')
const contents = new Map(files.map((file) => [file, readFileSync(file, 'utf8')]))
const problems = []
const check = (ok, message) => {
  if (!ok) problems.push(message)
}

// 1. views 之间不互相 import
for (const [file, code] of contents) {
  if (!rel(file).includes('/views/')) continue
  check(!/from\s+'@\/views\//.test(code), `${rel(file)} 直接 import 了另一个 view`)
}

// 2. components 不依赖 views / router
for (const [file, code] of contents) {
  if (!rel(file).includes('/components/')) continue
  check(
    !/from\s+'@\/(views|router)['/]/.test(code),
    `${rel(file)} 依赖了 views 或 router，应改为 props/emits`,
  )
}

// 3. 只有 api/client.ts 可以直接 fetch
for (const [file, code] of contents) {
  if (rel(file) === 'web/src/api/client.ts') continue
  check(!/\bfetch\s*\(/.test(code), `${rel(file)} 直接调用了 fetch，请走 api/client`)
}

// 4. 每条路由都有 meta.title
const routerFile = path.join(src, 'router/index.ts')
if (existsSync(routerFile)) {
  const code = readFileSync(routerFile, 'utf8')
  const routeCount = (code.match(/path:\s*'[^']*'/g) ?? []).length
  const titledCount = (
    code.match(/path:\s*'[^']*'[\s\S]{0,400}?meta:\s*{[\s\S]{0,240}?title:/g) ?? []
  ).length
  check(
    routeCount === titledCount,
    `router/index.ts 有 ${routeCount} 条路由，其中 ${titledCount} 条缺少 meta.title`,
  )
  check(routeCount > 0, 'router/index.ts 没有解析到任何 route')
} else {
  problems.push('缺少 web/src/router/index.ts')
}

// 5. utils 保持纯函数：不依赖 Vue / store / router
for (const [file, code] of contents) {
  if (!rel(file).includes('/utils/')) continue
  check(
    !/from\s+'(vue|pinia|vue-router)'/.test(code) && !/from\s+'@\/(stores|router)['/]/.test(code),
    `${rel(file)} 引入了 Vue/store/router，utils 应保持纯函数`,
  )
}

// 6. 单文件不超过 300 行（模板 + scoped 样式都算）
for (const [file, code] of contents) {
  if (!file.endsWith('.vue')) continue
  const lines = code.split('\n').length
  check(lines <= 300, `${rel(file)} 有 ${lines} 行，超过 300 行上限，请拆分为子组件`)
}

if (problems.length > 0) {
  console.error(`✗ web/src 结构检查失败（${problems.length} 项）：\n - ${problems.join('\n - ')}`)
  process.exit(1)
}

console.log(`✓ web/src 结构检查通过：${files.length} 个文件，路由与分层规则正常`)
