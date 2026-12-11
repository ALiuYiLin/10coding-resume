/**
 * TODO.md 检查：在仓库根目录执行
 *   node .dsh/skills/resume-todo/scripts/check-todo.mjs [path]
 * 退出码 0 通过，1 有失败项。文件不存在视为「待办已清空」。
 */
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

const file = process.argv[2] ? path.resolve(process.argv[2]) : path.join(process.cwd(), 'TODO.md')

if (!existsSync(file)) {
  console.log('✓ 待办已清空：TODO.md 不存在')
  process.exit(0)
}

const lines = readFileSync(file, 'utf8').split('\n')
const problems = []
const check = (ok, message) => {
  if (!ok) problems.push(message)
}

const tasks = []
let section = null
const seenGroups = []

lines.forEach((line, index) => {
  const lineNo = index + 1
  const trimmed = line.trim()

  if (/^- \[[ xX]\]/.test(trimmed)) {
    problems.push(`第 ${lineNo} 行使用了 checkbox 语法，完成任务应直接删除整行`)
    return
  }

  const heading = /^##\s+(P\d)\b/.exec(trimmed)
  if (heading) {
    section = heading[1]
    seenGroups.push(section)
    return
  }

  if (!trimmed.startsWith('- ')) return

  const task = /^-\s+(E\d{2})\s+(.+)$/.exec(trimmed)
  if (!task) {
    problems.push(`第 ${lineNo} 行任务缺少合法 ID（应为 E01 形式）：${trimmed.slice(0, 60)}`)
    return
  }

  const [, id, description] = task
  check(Boolean(section), `第 ${lineNo} 行任务 ${id} 不在任何 P0/P1/P2 分组下`)
  check(description.trim().length >= 6, `第 ${lineNo} 行任务 ${id} 描述过短，缺少可验收内容`)
  tasks.push({ id, lineNo, section: section ?? '?' })
})

const ids = tasks.map((task) => task.id)
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index)
check(duplicates.length === 0, `任务 ID 重复：${[...new Set(duplicates)].join(', ')}`)

const order = ['P0', 'P1', 'P2']
const indexes = seenGroups.map((group) => order.indexOf(group))
check(
  indexes.every((value, index) => value >= 0 && (index === 0 || value >= indexes[index - 1])),
  `分组顺序应为 P0 → P1 → P2，当前：${seenGroups.join(' → ')}`,
)
check(tasks.length > 0, 'TODO.md 存在但没有任务；全部完成时应删除该文件')

if (problems.length > 0) {
  console.error(`✗ TODO 检查失败（${problems.length} 项）：\n - ${problems.join('\n - ')}`)
  process.exit(1)
}

const counts = tasks.reduce((acc, task) => {
  acc[task.section] = (acc[task.section] ?? 0) + 1
  return acc
}, {})

console.log(
  `✓ TODO 检查通过：${tasks.length} 项待办（${order
    .filter((group) => counts[group])
    .map((group) => `${group} ${counts[group]}`)
    .join(' · ')}）`,
)
