import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import { resumes, type ResumeMock, type ResumeStatus } from '@/data/mock'

export type ResumeFilterStatus = 'all' | ResumeStatus
export type ResumeSort = 'default' | 'score'

const cloneResumes = (): ResumeMock[] => resumes.map((resume) => ({ ...resume }))

export const useResumesStore = defineStore('resumes', () => {
  const list = ref<ResumeMock[]>(cloneResumes())
  const query = ref('')
  const status = ref<ResumeFilterStatus>('all')
  const sort = ref<ResumeSort>('default')

  const featuredResume = computed(() => list.value[0])

  const ownerName = computed(() => featuredResume.value?.title.split(' · ')[0] ?? '陈墨')

  const statusCounts = computed(() => ({
    all: list.value.length,
    applied: list.value.filter((resume) => resume.status === 'applied').length,
    draft: list.value.filter((resume) => resume.status === 'draft').length,
    archived: list.value.filter((resume) => resume.status === 'archived').length,
  }))

  const applyingCount = computed(() => statusCounts.value.applied)

  const lowAtsCount = computed(
    () =>
      list.value.filter((resume) => Number(resume.score.replace(/\D/g, '')) < 80).length,
  )

  const filteredResumes = computed(() => {
    const keyword = query.value.trim()
    const result = list.value.filter((resume) => {
      const matchesStatus = status.value === 'all' || resume.status === status.value
      const matchesQuery = !keyword || resume.title.includes(keyword)
      return matchesStatus && matchesQuery
    })

    if (sort.value === 'score') {
      return [...result].sort(
        (a, b) =>
          Number(b.score.replace(/\D/g, '')) - Number(a.score.replace(/\D/g, '')),
      )
    }
    return result
  })

  const dashboardResumes = computed(() => filteredResumes.value.slice(0, 3))

  function setQuery(value: string): void {
    query.value = value
  }

  function setStatus(value: ResumeFilterStatus): void {
    status.value = value
  }

  function setSort(value: ResumeSort): void {
    sort.value = value
  }

  function toggleSort(): void {
    sort.value = sort.value === 'score' ? 'default' : 'score'
  }

  function reset(): void {
    query.value = ''
    status.value = 'all'
    sort.value = 'default'
  }

  return {
    list,
    query,
    status,
    sort,
    featuredResume,
    ownerName,
    statusCounts,
    applyingCount,
    lowAtsCount,
    filteredResumes,
    dashboardResumes,
    setQuery,
    setStatus,
    setSort,
    toggleSort,
    reset,
  }
})
