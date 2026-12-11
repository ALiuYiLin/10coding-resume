import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import {
  applicationColumns,
  type ApplicationCard,
  type ApplicationColumn,
  type ApplicationColumnKey,
} from '@/data/mock'

const cloneColumns = (): ApplicationColumn[] =>
  applicationColumns.map((column) => ({ ...column, items: [...column.items] }))

export const useApplicationsStore = defineStore('applications', () => {
  const columns = ref<ApplicationColumn[]>(cloneColumns())

  const totalCount = computed(() =>
    columns.value.reduce((total, column) => total + column.items.length, 0),
  )

  function countOf(key: ApplicationColumnKey): number {
    return columns.value.find((column) => column.key === key)?.items.length ?? 0
  }

  const stats = computed(() => {
    const talking = countOf('talking')
    const interview = countOf('interview')
    const offer = countOf('offer')
    const replied = talking + interview + offer
    return [
      { label: '已投递', value: String(countOf('applied')), unit: '个岗位' },
      { label: '沟通中', value: String(talking), unit: '个' },
      { label: '面试', value: String(interview), unit: '场' },
      { label: 'Offer', value: String(offer), unit: '个' },
      {
        label: '平均回复率',
        value: String(totalCount.value ? Math.round((replied / totalCount.value) * 100) : 0),
        unit: '%',
      },
    ]
  })

  function columnByKey(key: ApplicationColumnKey): ApplicationColumn | undefined {
    return columns.value.find((column) => column.key === key)
  }

  function addJob(key: ApplicationColumnKey): void {
    const column = columnByKey(key)
    if (!column) return
    const card: ApplicationCard = {
      id: `${key}-new-${Date.now()}`,
      company: '新岗位',
      initial: '新',
      role: '待补充职位名称',
      source: '手动添加',
      ats: 'ATS —',
      time: '刚刚',
    }
    column.items.push(card)
  }

  function reset(): void {
    columns.value = cloneColumns()
  }

  return { columns, totalCount, countOf, stats, columnByKey, addJob, reset }
})
