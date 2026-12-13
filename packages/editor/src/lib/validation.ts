import type { EditorResume } from '../data/resume'

export interface ValidationIssue {
  id: string
  blockKey: string
  fieldKey?: string
  itemIndex?: number
  targetId?: string
  message: string
}

const MONTH = /^\d{4}-\d{2}$/

export function validateResume(resume: EditorResume): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const add = (issue: ValidationIssue) => issues.push(issue)

  if (!resume.name.trim()) {
    add({ id: 'name-required', blockKey: 'basic', fieldKey: 'name', targetId: 'basic-name', message: '请填写姓名' })
  } else if (Array.from(resume.name).length > 40) {
    add({ id: 'name-length', blockKey: 'basic', fieldKey: 'name', targetId: 'basic-name', message: '姓名不能超过 40 字' })
  }

  if (!resume.contact.trim()) {
    add({
      id: 'contact-required',
      blockKey: 'basic',
      fieldKey: 'contact',
      targetId: 'basic-contact',
      message: '请填写联系方式',
    })
  } else if (Array.from(resume.contact).length > 80) {
    add({
      id: 'contact-length',
      blockKey: 'basic',
      fieldKey: 'contact',
      targetId: 'basic-contact',
      message: '联系方式不能超过 80 字',
    })
  }

  if (Array.from(resume.summary).length > 300) {
    add({
      id: 'summary-length',
      blockKey: 'basic',
      fieldKey: 'summary',
      targetId: 'basic-summary',
      message: '个人简介不能超过 300 字',
    })
  }

  if (resume.experiences.length === 0) {
    add({
      id: 'experience-required',
      blockKey: 'experience',
      fieldKey: 'items',
      message: '至少添加一段工作经历',
    })
  }

  resume.experiences.forEach((item, index) => {
    if (!item.company.trim()) {
      add({
        id: `exp-company-${index}`,
        blockKey: 'experience',
        fieldKey: 'company',
        itemIndex: index,
        targetId: 'exp-company',
        message: `第 ${index + 1} 段经历：请填写公司`,
      })
    }
    if (!item.role.trim()) {
      add({
        id: `exp-role-${index}`,
        blockKey: 'experience',
        fieldKey: 'role',
        itemIndex: index,
        targetId: 'exp-role',
        message: `第 ${index + 1} 段经历：请填写职位`,
      })
    }
    if (!MONTH.test(item.start)) {
      add({
        id: `exp-start-${index}`,
        blockKey: 'experience',
        fieldKey: 'start',
        itemIndex: index,
        targetId: 'exp-start',
        message: `第 ${index + 1} 段经历：开始时间格式应为 YYYY-MM`,
      })
    }
    if (item.end !== '至今' && !MONTH.test(item.end)) {
      add({
        id: `exp-end-${index}`,
        blockKey: 'experience',
        fieldKey: 'end',
        itemIndex: index,
        targetId: 'exp-end',
        message: `第 ${index + 1} 段经历：结束时间格式应为 YYYY-MM`,
      })
    }
    if (MONTH.test(item.start) && MONTH.test(item.end) && item.start > item.end) {
      add({
        id: `exp-range-${index}`,
        blockKey: 'experience',
        fieldKey: 'end',
        itemIndex: index,
        targetId: 'exp-end',
        message: `第 ${index + 1} 段经历：开始时间不能晚于结束时间`,
      })
    }
  })

  resume.projects.forEach((item, index) => {
    if (!item.name.trim()) {
      add({
        id: `project-name-${index}`,
        blockKey: 'projects',
        fieldKey: 'name',
        itemIndex: index,
        targetId: 'project-name',
        message: `第 ${index + 1} 个项目：请填写项目名称`,
      })
    }
    if (Array.from(item.description).length > 800) {
      add({
        id: `project-desc-${index}`,
        blockKey: 'projects',
        fieldKey: 'description',
        itemIndex: index,
        targetId: 'project-desc',
        message: `第 ${index + 1} 个项目：描述不能超过 800 字`,
      })
    }
  })

  resume.education.forEach((item, index) => {
    if (!item.school.trim()) {
      add({
        id: `edu-school-${index}`,
        blockKey: 'education',
        fieldKey: 'school',
        itemIndex: index,
        targetId: 'edu-school',
        message: `第 ${index + 1} 段教育：请填写学校`,
      })
    }
  })

  resume.awards.forEach((item, index) => {
    if (!item.title.trim()) {
      add({
        id: `award-title-${index}`,
        blockKey: 'awards',
        fieldKey: 'title',
        itemIndex: index,
        targetId: 'award-title',
        message: `第 ${index + 1} 个奖项：请填写奖项名称`,
      })
    }
  })

  return issues
}
