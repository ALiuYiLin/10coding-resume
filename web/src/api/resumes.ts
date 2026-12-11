import type { Paginated, ResumeDetail, ResumeSummary } from '@/types/api'

import { http } from './client'

export interface ListResumesParams {
  page?: number
  pageSize?: number
  keyword?: string
}

/** 简历相关的接口集合；组件不要自己拼 URL。 */
export const resumeApi = {
  list(params: ListResumesParams = {}) {
    return http.get<Paginated<ResumeSummary>>('/resumes', {
      query: {
        page: params.page ?? 1,
        pageSize: params.pageSize ?? 20,
        keyword: params.keyword,
      },
    })
  },

  get(id: string) {
    return http.get<ResumeDetail>(`/resumes/${id}`)
  },

  create(title: string) {
    return http.post<ResumeDetail>('/resumes', { title })
  },

  update(id: string, payload: Partial<Pick<ResumeDetail, 'title' | 'sections'>>) {
    return http.patch<ResumeDetail>(`/resumes/${id}`, payload)
  },

  remove(id: string) {
    return http.delete<void>(`/resumes/${id}`)
  },
}
