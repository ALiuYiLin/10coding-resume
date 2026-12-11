<script setup lang="ts">
import { computed, ref } from 'vue'

import { ChevronDown, FileUp, Search, SlidersHorizontal } from '@lucide/vue'
import { Button } from '@10coding-resume/components'
import { useRouter } from 'vue-router'

import CurrentTemplateCard from '@/components/templates/CurrentTemplateCard.vue'
import TemplateGridCard from '@/components/templates/TemplateGridCard.vue'
import { currentTemplate, moreTemplates, type TemplateMock } from '@/data/mock'

const router = useRouter()

const query = ref('')
const category = ref('全部')
const templateTotal = moreTemplates.length + 1
const selected = ref<TemplateMock>(currentTemplate)

const categories = [
  '全部',
  'ATS 友好',
  '技术岗',
  '管理岗',
  '学术 / 研究',
  '学生 / 应届',
  '创意',
  '双栏',
]

const categoryMatchers: Record<string, (template: TemplateMock) => boolean> = {
  '全部': () => true,
  'ATS 友好': () => true,
  技术岗: (template) => template.tag.includes('技术岗'),
  管理岗: (template) => template.tag.includes('管理岗'),
  '学术 / 研究': (template) => template.tag.includes('学术'),
  '学生 / 应届': (template) => template.tag.includes('应届'),
  创意: (template) => template.tag.includes('设计向'),
  双栏: (template) => template.tag.includes('双栏'),
}

const filteredTemplates = computed(() => {
  const matcher = categoryMatchers[category.value] ?? (() => true)
  const keyword = query.value.trim()

  return moreTemplates.filter((template) => {
    const matchesCategory = matcher(template)
    const matchesQuery =
      !keyword || template.name.includes(keyword) || template.tag.includes(keyword)
    return matchesCategory && matchesQuery
  })
})

const isCurrent = computed(() => selected.value.id === currentTemplate.id)

function select(template: TemplateMock): void {
  selected.value = template
}

function goEditor(): void {
  void router.push('/editor/resume-chen')
}
</script>

<template>
  <div class="page">
    <header class="page-head">
      <div>
        <h1 class="page-title">模板库</h1>
        <p class="page-sub">{{ templateTotal }} 套模板，全部通过 ATS 结构校验 · 可随时切换，内容不会丢失</p>
      </div>

      <div class="page-actions">
        <label class="search">
          <Search :size="14" />
          <input v-model="query" type="search" placeholder="搜索模板或风格" />
        </label>
        <Button variant="secondary">
          <FileUp />
          从 PDF 导入
        </Button>
      </div>
    </header>

    <div class="filters">
      <button
        v-for="item in categories"
        :key="item"
        type="button"
        class="chip chip--outline"
        :class="{ 'chip--active': category === item }"
        @click="category = item"
      >
        {{ item }}
      </button>
    </div>

    <CurrentTemplateCard
      :template="selected"
      :is-current="isCurrent"
      @edit="goEditor"
    />

    <section class="more">
      <div class="section-head">
        <div class="section-title-group">
          <h2 class="section-title">更多模板</h2>
          <span class="count">{{ filteredTemplates.length }}</span>
        </div>
        <div class="sort">
          <span>按使用量</span>
          <button type="button" class="icon-btn" aria-label="切换排序">
            <SlidersHorizontal :size="12" />
          </button>
          <ChevronDown :size="12" class="sort-icon" />
        </div>
      </div>

      <div class="template-grid">
        <TemplateGridCard
          v-for="template in filteredTemplates"
          :key="template.id"
          :template="template"
          :selected="selected.id === template.id"
          @select="select"
        />
      </div>

      <p v-if="filteredTemplates.length === 0" class="empty">没有匹配的模板。</p>
    </section>
  </div>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.sort {
  display: flex;
  gap: 5px;
  align-items: center;
  color: var(--color-ink-2);
  font-size: 11px;
}

.sort-icon {
  color: var(--color-ink-3);
}

.template-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-top: 14px;
}

.empty {
  margin: 16px 0 0;
  color: var(--color-ink-3);
  font-size: 12px;
}

@media (max-width: 1180px) {
  .template-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .template-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
