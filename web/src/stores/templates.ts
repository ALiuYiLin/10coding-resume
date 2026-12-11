import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import { currentTemplate, moreTemplates, type TemplateMock } from '@/data/mock'

export type TemplateCategory =
  | '全部'
  | 'ATS 友好'
  | '技术岗'
  | '管理岗'
  | '学术 / 研究'
  | '学生 / 应届'
  | '创意'
  | '双栏'

export type TemplateSort = 'uses' | 'name'

const categories: TemplateCategory[] = [
  '全部',
  'ATS 友好',
  '技术岗',
  '管理岗',
  '学术 / 研究',
  '学生 / 应届',
  '创意',
  '双栏',
]

const categoryMatchers: Record<TemplateCategory, (template: TemplateMock) => boolean> = {
  全部: () => true,
  'ATS 友好': () => true,
  技术岗: (template) => template.tag.includes('技术岗'),
  管理岗: (template) => template.tag.includes('管理岗'),
  '学术 / 研究': (template) => template.tag.includes('学术'),
  '学生 / 应届': (template) => template.tag.includes('应届'),
  创意: (template) => template.tag.includes('设计向'),
  双栏: (template) => template.tag.includes('双栏'),
}

const cloneTemplates = (): TemplateMock[] => moreTemplates.map((template) => ({ ...template }))

export const useTemplatesStore = defineStore('templates', () => {
  const templates = ref<TemplateMock[]>(cloneTemplates())
  const current = ref<TemplateMock>({ ...currentTemplate })
  const query = ref('')
  const category = ref<TemplateCategory>('全部')
  const selectedId = ref(current.value.id)
  const sort = ref<TemplateSort>('uses')

  const total = computed(() => templates.value.length + 1)

  const selected = computed(
    () =>
      [current.value, ...templates.value].find((template) => template.id === selectedId.value) ??
      current.value,
  )

  const filteredTemplates = computed(() => {
    const matcher = categoryMatchers[category.value]
    const keyword = query.value.trim()
    const list = templates.value.filter((template) => {
      const matchesCategory = matcher(template)
      const matchesQuery =
        !keyword || template.name.includes(keyword) || template.tag.includes(keyword)
      return matchesCategory && matchesQuery
    })

    return [...list].sort((a, b) =>
      sort.value === 'uses' ? b.uses - a.uses : a.name.localeCompare(b.name, 'zh-CN'),
    )
  })

  const isCurrent = computed(() => selected.value.id === current.value.id)

  function setQuery(value: string): void {
    query.value = value
  }

  function setCategory(value: TemplateCategory): void {
    category.value = value
  }

  function select(id: string): void {
    selectedId.value = id
  }

  function setSort(value: TemplateSort): void {
    sort.value = value
  }

  function toggleSort(): void {
    sort.value = sort.value === 'uses' ? 'name' : 'uses'
  }

  return {
    templates,
    current,
    query,
    category,
    selectedId,
    sort,
    categories,
    total,
    selected,
    filteredTemplates,
    isCurrent,
    setQuery,
    setCategory,
    select,
    setSort,
    toggleSort,
  }
})
