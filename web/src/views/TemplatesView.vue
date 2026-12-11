<script setup lang="ts">
import { computed, ref } from 'vue'

import { ArrowUpRight, ChevronDown, FileUp, Search, SlidersHorizontal } from '@lucide/vue'
import { Badge, Button } from '@10coding-resume/components'
import { useRouter } from 'vue-router'

import PaperThumb from '@/components/PaperThumb.vue'
import {
  currentTemplate,
  moreTemplates,
  type TemplateMock,
} from '@/data/mock'

const router = useRouter()

const query = ref('')
const category = ref('全部 42')
const selected = ref<TemplateMock>(currentTemplate)

const categories = [
  '全部 42',
  'ATS 友好',
  '技术岗',
  '管理岗',
  '学术 / 研究',
  '学生 / 应届',
  '创意',
  '双栏',
]

const categoryMatchers: Record<string, (template: TemplateMock) => boolean> = {
  '全部 42': () => true,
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
    const matchesQuery = !keyword || template.name.includes(keyword) || template.tag.includes(keyword)
    return matchesCategory && matchesQuery
  })
})

const isCurrent = computed(() => selected.value.id === currentTemplate.id)
const usesLabel = computed(() => selected.value.uses.toLocaleString('en-US'))
const passLabel = computed(() => (selected.value.passRate ? `${selected.value.passRate}%` : '—'))
const pagesLabel = computed(() => (selected.value.pages ? `${selected.value.pages} 页` : '1 页'))

function select(template: TemplateMock): void {
  selected.value = template
}

function goEditor(): void {
  void router.push('/editor')
}
</script>

<template>
  <div class="page">
    <header class="page-head">
      <div>
        <h1 class="page-title">模板库</h1>
        <p class="page-sub">42 套模板，全部通过 ATS 结构校验 · 可随时切换，内容不会丢失</p>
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

    <section class="current">
      <div class="current-preview">
        <PaperThumb :layout="selected.layout" :accent="selected.accent" />
      </div>

      <div class="current-info">
        <div class="row-between">
          <div class="badges">
            <Badge v-if="isCurrent" variant="accent">当前使用</Badge>
            <Badge>ATS 98 / 100</Badge>
            <Badge>单页</Badge>
          </div>
          <span class="mono updated">更新于 2025.02</span>
        </div>

        <div class="title-group">
          <h2>{{ selected.name }}</h2>
          <p class="template-meta">{{ selected.meta }}</p>
          <p class="template-desc">{{ selected.description }}</p>
        </div>

        <div class="metrics">
          <div class="metric">
            <span>使用人数</span>
            <strong>{{ usesLabel }}</strong>
          </div>
          <div class="metric">
            <span>平均过筛</span>
            <strong>{{ passLabel }}</strong>
          </div>
          <div class="metric">
            <span>页面</span>
            <strong>{{ pagesLabel }}</strong>
          </div>
        </div>

        <div class="actions">
          <Button @click="goEditor">
            <ArrowUpRight />
            继续编辑
          </Button>
          <Button variant="secondary">复制为新简历</Button>
          <Button variant="ghost">与当前对比</Button>
        </div>
      </div>
    </section>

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
        <button
          v-for="template in filteredTemplates"
          :key="template.id"
          type="button"
          class="template-card"
          :class="{ 'template-card--selected': selected.id === template.id }"
          @click="select(template)"
        >
          <div class="template-preview">
            <PaperThumb :layout="template.layout" :accent="template.accent" />
          </div>
          <div class="template-foot">
            <div class="template-name-row">
              <strong>{{ template.name }}</strong>
              <span class="mono">{{ template.uses.toLocaleString('en-US') }}</span>
            </div>
            <span class="template-tag">{{ template.tag }}</span>
          </div>
        </button>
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

.current {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: 16px;
  background: var(--color-panel);
}

.current-preview {
  display: grid;
  min-height: 288px;
  place-items: center;
  background: var(--color-panel-soft);
}

.current-info {
  display: flex;
  flex-direction: column;
  gap: 11px;
  justify-content: space-between;
  padding: 24px;
}

.badges {
  display: flex;
  gap: 8px;
  align-items: center;
}

.updated {
  font-size: 9px;
}

.title-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.title-group h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.template-meta {
  margin: 0;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 9px;
}

.template-desc {
  max-width: 62ch;
  margin: 4px 0 0;
  color: var(--color-ink-2);
  font-size: 11.5px;
  line-height: 1.6;
}

.metrics {
  display: flex;
  gap: 28px;
}

.metric {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.metric span {
  color: var(--color-ink-3);
  font-size: 8.5px;
}

.metric strong {
  font-size: 13px;
  font-weight: 600;
}

.actions {
  display: flex;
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

.template-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--color-line);
  border-radius: 12px;
  background: var(--color-panel);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s ease;
}

.template-card:hover,
.template-card--selected {
  border-color: var(--color-accent);
}

.template-preview {
  display: grid;
  height: 238px;
  place-items: center;
  border-bottom: 1px solid var(--color-line);
  border-radius: 12px 12px 0 0;
  background: var(--color-panel-soft);
}

.template-foot {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
}

.template-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.template-name-row strong {
  font-size: 12px;
  font-weight: 600;
}

.template-name-row .mono {
  font-size: 9px;
}

.template-tag {
  color: var(--color-ink-3);
  font-size: 10px;
}

.empty {
  margin: 16px 0 0;
  color: var(--color-ink-3);
  font-size: 12px;
}

@media (max-width: 1180px) {
  .current {
    grid-template-columns: 260px minmax(0, 1fr);
  }

  .template-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .current {
    grid-template-columns: minmax(0, 1fr);
  }

  .template-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
