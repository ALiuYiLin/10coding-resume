<script setup lang="ts">
import { computed, ref } from 'vue'

import {
  ArrowUpRight,
  FileUp,
  Plus,
  Search,
  SlidersHorizontal,
  TriangleAlert,
} from '@lucide/vue'
import { Badge, Button, ResumeCard } from '@10coding-resume/components'
import { useRouter } from 'vue-router'

import { dashboardResumes, type ResumeStatus } from '@/data/mock'

const router = useRouter()

const query = ref('')
const filter = ref<'all' | ResumeStatus>('all')

const filters: { key: 'all' | ResumeStatus; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'applied', label: '投递中' },
  { key: 'draft', label: '草稿' },
  { key: 'archived', label: '已归档' },
]

const resumes = computed(() =>
  dashboardResumes.filter((resume) => {
    const matchesFilter = filter.value === 'all' || resume.status === filter.value
    const keyword = query.value.trim()
    const matchesQuery = !keyword || resume.title.includes(keyword)
    return matchesFilter && matchesQuery
  }),
)

const metrics = [
  { label: 'ATS 匹配度', value: '92', unit: '/100', hint: '高于同岗位 78%' },
  { label: '关键词覆盖', value: '18', unit: '/21', hint: '缺 3 个高频词' },
  { label: '内容完整度', value: '6', unit: '/6', hint: '可以直接导出' },
]

function openEditor(): void {
  void router.push('/editor')
}

function openTemplates(): void {
  void router.push('/templates')
}
</script>

<template>
  <div class="page">
    <header class="page-head">
      <div>
        <h1 class="page-title">早上好，陈墨</h1>
        <p class="page-sub">2 份简历正在投递，1 份有新的 ATS 建议待处理。</p>
      </div>

      <div class="page-actions">
        <label class="search">
          <Search :size="14" />
          <input v-model="query" type="search" placeholder="搜索简历或模板" />
        </label>
        <Button variant="secondary" @click="openTemplates">
          <FileUp />
          导入 PDF
        </Button>
        <Button @click="openEditor">
          <Plus />
          新建简历
        </Button>
      </div>
    </header>

    <section class="continue-card">
      <div class="continue-preview">
        <div class="preview-paper">
          <span class="p-name" />
          <span class="p-role" />
          <span class="p-rule" />
          <template v-for="section in 4" :key="section">
            <span class="p-heading" />
            <span class="p-line" />
            <span class="p-line" />
            <span class="p-line p-line--short" />
          </template>
        </div>
      </div>

      <div class="continue-body">
        <div class="row-between">
          <Badge variant="accent">投递中 · 3 家公司</Badge>
          <span class="mono">2 天前编辑</span>
        </div>

        <div class="continue-title-group">
          <h2 class="continue-title">陈墨 · 高级前端工程师</h2>
          <p class="continue-sub">
            针对「高级前端工程师」岗位优化 · 投递字节跳动、小红书
          </p>
        </div>

        <div class="metrics">
          <div v-for="metric in metrics" :key="metric.label" class="metric">
            <span class="metric-label">{{ metric.label }}</span>
            <div class="metric-value-row">
              <strong>{{ metric.value }}</strong>
              <span class="metric-unit">{{ metric.unit }}</span>
            </div>
            <span class="metric-hint">{{ metric.hint }}</span>
          </div>
        </div>

        <div class="suggest">
          <TriangleAlert :size="14" />
          <span>「项目经历」缺少量化结果，补充 1 条指标可再提升 6 分。</span>
          <button type="button">查看</button>
        </div>

        <div class="continue-actions">
          <Button @click="openEditor">
            <ArrowUpRight />
            继续编辑
          </Button>
          <Button variant="secondary">预览</Button>
          <Button variant="secondary">分享链接</Button>
        </div>
      </div>
    </section>

    <section class="resumes">
      <div class="section-head">
        <div class="section-title-group">
          <h2 class="section-title">我的简历</h2>
          <span class="count">4</span>
        </div>

        <div class="filters">
          <button
            v-for="item in filters"
            :key="item.key"
            type="button"
            class="chip"
            :class="{ 'chip--active': filter === item.key }"
            @click="filter = item.key"
          >
            {{ item.label }}
          </button>
          <button type="button" class="icon-btn" aria-label="排序">
            <SlidersHorizontal :size="14" />
          </button>
        </div>
      </div>

      <div class="resume-grid">
        <ResumeCard
          v-for="resume in resumes"
          :key="resume.id"
          class="resume-card w-full"
          :title="resume.title"
          :score="resume.score"
          :note="resume.note"
          :progress="resume.progress"
          :score-tone="resume.scoreTone"
          @click="openEditor"
        />

        <button type="button" class="new-card" @click="openTemplates">
          <span class="new-plus"><Plus :size="15" /></span>
          <span class="new-title">从模板新建</span>
          <span class="new-sub">42 套 ATS 友好模板</span>
        </button>
      </div>

      <p v-if="resumes.length === 0" class="empty">没有匹配的简历。</p>
    </section>
  </div>
</template>

<style scoped>
.continue-card {
  display: grid;
  grid-template-columns: 400px minmax(0, 1fr);
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: 16px;
  background: var(--color-panel);
}

.continue-preview {
  display: grid;
  place-items: center;
  min-height: 320px;
  background: var(--color-inverse);
}

.preview-paper {
  display: flex;
  width: 206px;
  height: 286px;
  flex-direction: column;
  gap: 5px;
  padding: 17px;
  border-radius: 4px;
  background: var(--color-panel);
}

.preview-paper span {
  display: block;
  border-radius: 1px;
}

.p-name {
  width: 46px;
  height: 7px;
  background: var(--color-ink);
}

.p-role {
  width: 70px;
  height: 3.5px;
  background: #c6cccc;
}

.p-rule {
  height: 1px;
  background: var(--color-line);
}

.p-heading {
  width: 24px;
  height: 3.5px;
  background: var(--color-accent);
}

.p-line {
  width: 100%;
  height: 2.5px;
  background: #dfe4e4;
}

.p-line--short {
  width: 58%;
}

.continue-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
}

.continue-title-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.continue-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.continue-sub {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 12.5px;
}

.metrics {
  display: flex;
  gap: 26px;
}

.metric {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.metric-label {
  color: var(--color-ink-3);
  font-size: 9px;
}

.metric-value-row {
  display: flex;
  gap: 2px;
  align-items: flex-end;
}

.metric-value-row strong {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  line-height: 1;
}

.metric-unit {
  padding-bottom: 2px;
  color: var(--color-ink-3);
  font-size: 10px;
}

.metric-hint {
  color: var(--color-ink-2);
  font-size: 10.5px;
}

.suggest {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 9px 11px;
  border-radius: 8px;
  background: var(--color-warn-soft);
  color: var(--color-warn);
  font-size: 11.5px;
}

.suggest span {
  flex: 1;
}

.suggest button {
  border: 0;
  background: none;
  color: var(--color-warn);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.continue-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.filters {
  display: flex;
  gap: 14px;
  align-items: center;
}

.resume-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-top: 14px;
}

.resume-grid :deep(.resume-card) {
  cursor: pointer;
  transition: border-color 0.15s ease;
}

.resume-grid :deep(.resume-card:hover) {
  border-color: var(--color-accent);
}

.new-card {
  display: flex;
  min-height: 249px;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-line);
  border-radius: 12px;
  background: var(--color-panel);
  cursor: pointer;
  transition: border-color 0.15s ease;
}

.new-card:hover {
  border-color: var(--color-accent);
}

.new-plus {
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border-radius: 50%;
  background: var(--color-panel-soft);
  color: var(--color-ink-2);
}

.new-title {
  font-size: 12.5px;
  font-weight: 600;
}

.new-sub {
  color: var(--color-ink-3);
  font-size: 10.5px;
}

.empty {
  margin: 16px 0 0;
  color: var(--color-ink-3);
  font-size: 12px;
}

@media (max-width: 1180px) {
  .continue-card {
    grid-template-columns: 300px minmax(0, 1fr);
  }

  .resume-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .continue-card {
    grid-template-columns: minmax(0, 1fr);
  }

  .continue-preview {
    min-height: 240px;
  }

  .resume-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .filters {
    flex-wrap: wrap;
    gap: 6px;
  }
}
</style>
