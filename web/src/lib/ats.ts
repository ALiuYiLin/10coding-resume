import type { EditorResume } from '@/data/mock'
import { documentSectionLabel } from '@10coding-resume/template'

export interface AtsKeyword {
  label: string
  blockKey: string
}

export interface AtsResult {
  score: number
  matched: AtsKeyword[]
  missing: AtsKeyword[]
  total: number
  breakdown: { label: string; ok: boolean; points: number }[]
}

const COMMON_KEYWORDS: AtsKeyword[] = [
  { label: 'TypeScript', blockKey: 'skills' },
  { label: 'Vue', blockKey: 'skills' },
  { label: 'React', blockKey: 'skills' },
  { label: 'Node.js', blockKey: 'skills' },
  { label: '性能优化', blockKey: 'experience' },
  { label: '工程化', blockKey: 'projects' },
  { label: '微前端', blockKey: 'projects' },
  { label: '数据可视化', blockKey: 'projects' },
  { label: '低代码', blockKey: 'projects' },
  { label: 'CI/CD', blockKey: 'skills' },
  { label: '自动化测试', blockKey: 'skills' },
  { label: '跨端', blockKey: 'skills' },
]

const ROLE_KEYWORDS: Record<string, string[]> = {
  前端: ['TypeScript', 'Vue', 'React', '性能优化', '工程化'],
  产品: ['需求分析', '用户研究', '数据分析', 'A/B 测试'],
  运营: ['用户增长', '活动策划', '数据分析', '转化率'],
}

function corpusOf(resume: EditorResume): string {
  const parts: string[] = [
    resume.name,
    resume.headline,
    resume.contact,
    resume.summary,
    resume.targetRole,
    resume.targetCompanies,
    resume.skills,
    resume.languages,
  ]
  for (const item of resume.experiences) {
    parts.push(item.company, item.role, item.description)
  }
  for (const item of resume.projects) {
    parts.push(item.name, item.role, item.description)
  }
  for (const item of resume.education) {
    parts.push(item.school, item.degree)
  }
  for (const item of resume.awards) {
    parts.push(item.title, item.source, item.description)
  }
  for (const item of resume.customSections) {
    parts.push(item.title, item.content)
  }
  return parts.join('\n').toLowerCase()
}

export function computeAts(resume: EditorResume): AtsResult {
  const corpus = corpusOf(resume)
  const role = Object.keys(ROLE_KEYWORDS).find((key) => resume.targetRole.includes(key) || resume.headline.includes(key))
  const roleKeywords = (role ? ROLE_KEYWORDS[role] ?? [] : []).map<AtsKeyword>((label) => ({
    label,
    blockKey: 'skills',
  }))

  const keywords = [...COMMON_KEYWORDS, ...roleKeywords]
  const unique = new Map(keywords.map((keyword) => [keyword.label, keyword]))
  const all = [...unique.values()]

  const matched = all.filter((keyword) => corpus.includes(keyword.label.toLowerCase()))
  const missing = all.filter((keyword) => !corpus.includes(keyword.label.toLowerCase()))

  const breakdown = [
    { label: '姓名与联系方式', ok: Boolean(resume.name.trim() && resume.contact.trim()), points: 10 },
    {
      label: '个人简介 ≥ 40 字',
      ok: Array.from(resume.summary).length >= 40,
      points: 10,
    },
    { label: '至少一段工作经历', ok: resume.experiences.length > 0, points: 15 },
    { label: '两段以上工作经历', ok: resume.experiences.length >= 2, points: 5 },
    { label: '至少一个项目', ok: resume.projects.length > 0, points: 5 },
    { label: '技能标签 ≥ 3 个', ok: resume.skills.split('·').filter((s) => s.trim()).length >= 3, points: 10 },
    { label: '教育经历', ok: resume.education.length > 0, points: 5 },
    { label: '荣誉奖项', ok: resume.awards.length > 0, points: 5 },
  ]

  const structureScore = breakdown.reduce((sum, item) => sum + (item.ok ? item.points : 0), 0)
  const coverage = all.length ? matched.length / all.length : 0
  const score = Math.round(structureScore + coverage * 35)

  return {
    score: Math.min(100, score),
    matched,
    missing,
    total: all.length,
    breakdown,
  }
}

export function keywordTargetLabel(resume: EditorResume, keyword: AtsKeyword): string {
  return documentSectionLabel(resume, keyword.blockKey)
}
