<script setup lang="ts">
import { computed, ref } from 'vue'

import { FileUp, Plus, Search, SlidersHorizontal } from '@lucide/vue'
import { Button, ResumeCard } from '@10coding-resume/components'
import { useRouter } from 'vue-router'

import ContinueCard from '@/components/dashboard/ContinueCard.vue'
import {
  applicationColumns,
  dashboardResumes,
  moreTemplates,
  type ResumeStatus,
} from '@/data/mock'

const applyingCount = computed(
  () => dashboardResumes.filter((resume) => resume.status === 'applied').length,
)
const lowAtsCount = computed(
  () =>
    dashboardResumes.filter((resume) => Number(resume.score.replace(/\D/g, '')) < 80).length,
)
const templateTotal = moreTemplates.length + 1
const jobCount = applicationColumns.reduce((total, column) => total + column.items.length, 0)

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

function openEditor(resumeId = 'resume-chen'): void {
  void router.push(`/editor/${resumeId}`)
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
        <p class="page-sub">
          {{ applyingCount }} 份简历正在投递，{{ lowAtsCount }} 份有新的 ATS 建议待处理。
        </p>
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
        <Button @click="openEditor()">
          <Plus />
          新建简历
        </Button>
      </div>
    </header>

    <ContinueCard @edit="openEditor()" />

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
          @click="openEditor(resume.id)"
        />

        <button type="button" class="new-card" @click="openTemplates">
          <span class="new-plus"><Plus :size="15" /></span>
          <span class="new-title">从模板新建</span>
          <span class="new-sub">{{ templateTotal }} 套 ATS 友好模板 · {{ jobCount }} 个岗位跟进中</span>
        </button>
      </div>

      <p v-if="resumes.length === 0" class="empty">没有匹配的简历。</p>
    </section>
  </div>
</template>

<style scoped>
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
  .resume-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .resume-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .filters {
    flex-wrap: wrap;
    gap: 6px;
  }
}
</style>
