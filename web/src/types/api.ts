export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

export type ResumeSectionKind = 'summary' | 'experience' | 'education' | 'project' | 'skill'

export interface ResumeSection {
  id: string
  kind: ResumeSectionKind
  title: string
  items: string[]
}

export interface ResumeSummary {
  id: string
  title: string
  updatedAt: string
  blockCount: number
  atsScore?: number
}

export interface ResumeDetail extends ResumeSummary {
  createdAt: string
  sections: ResumeSection[]
}
