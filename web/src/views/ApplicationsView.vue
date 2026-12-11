<script setup lang="ts">
import { computed, reactive } from 'vue'

import { CalendarDays, Plus } from '@lucide/vue'
import { Button } from '@10coding-resume/components'

import KanbanColumn from '@/components/applications/KanbanColumn.vue'
import {
  applicationColumns,
  type ApplicationColumn,
  type ApplicationColumnKey,
} from '@/data/mock'

const columns = reactive<ApplicationColumn[]>(
  applicationColumns.map((column) => ({ ...column, items: [...column.items] })),
)

const totalCount = computed(() =>
  columns.reduce((total, column) => total + column.items.length, 0),
)

function countOf(key: ApplicationColumnKey): number {
  return columns.find((column) => column.key === key)?.items.length ?? 0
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

function addJob(column: ApplicationColumn): void {
  column.items.push({
    id: `${column.key}-new-${Date.now()}`,
    company: '新岗位',
    initial: '新',
    role: '待补充职位名称',
    source: '手动添加',
    ats: 'ATS —',
    time: '刚刚',
  })
}
</script>

<template>
  <div class="page">
    <header class="page-head">
      <div>
        <h1 class="page-title">投递进度</h1>
        <p class="page-sub">
          {{ totalCount }} 个岗位在跟进 · {{ countOf('talking') }} 个沟通中 ·
          {{ countOf('interview') }} 场面试
        </p>
      </div>

      <div class="page-actions">
        <Button variant="secondary">
          <CalendarDays />
          日历视图
        </Button>
        <Button>
          <Plus />
          记录投递
        </Button>
      </div>
    </header>

    <section class="stats">
      <div class="stat-group">
        <div v-for="item in stats" :key="item.label" class="stat">
          <span class="stat-label">{{ item.label }}</span>
          <div class="stat-value">
            <strong>{{ item.value }}</strong>
            <span>{{ item.unit }}</span>
          </div>
        </div>
      </div>
      <span class="mono stats-note">数据来自邮箱与招聘平台自动同步</span>
    </section>

    <section class="board">
      <KanbanColumn
        v-for="column in columns"
        :key="column.key"
        :column="column"
        @add="addJob"
      />
    </section>
  </div>
</template>

<style scoped>
.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 24px;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  border-top: 1px solid var(--color-line);
  border-bottom: 1px solid var(--color-line);
}

.stat-group {
  display: flex;
  flex-wrap: wrap;
  gap: 26px;
  align-items: center;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stat-label {
  color: var(--color-ink-3);
  font-size: 8.5px;
}

.stat-value {
  display: flex;
  gap: 2px;
  align-items: flex-end;
}

.stat-value strong {
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 700;
  line-height: 1;
}

.stat-value span {
  padding-bottom: 1px;
  color: var(--color-ink-3);
  font-size: 9.5px;
}

.stats-note {
  font-size: 8.5px;
}

.board {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  align-items: start;
}

@media (max-width: 1180px) {
  .board {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .board {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
