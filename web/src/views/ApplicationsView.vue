<script setup lang="ts">
import { reactive } from 'vue'

import { CalendarDays, MoreHorizontal, Plus } from '@lucide/vue'
import { Button } from '@10coding-resume/components'

import { applicationColumns, type ApplicationColumn } from '@/data/mock'

const columns = reactive<ApplicationColumn[]>(
  applicationColumns.map((column) => ({ ...column, items: [...column.items] })),
)

const stats = [
  { label: '已投递', value: '24', unit: '个岗位' },
  { label: '沟通中', value: '8', unit: '个' },
  { label: '面试', value: '4', unit: '场' },
  { label: 'Offer', value: '2', unit: '个' },
  { label: '平均回复率', value: '38', unit: '%' },
]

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
        <p class="page-sub">12 个岗位在跟进 · 本周新增 3 个 · 最近同步 09:41</p>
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
      <div v-for="column in columns" :key="column.key" class="column">
        <div class="column-head">
          <div class="column-title">
            <span>{{ column.label }}</span>
            <span class="mono">{{ column.count }}</span>
          </div>
          <button type="button" class="icon-btn" aria-label="添加岗位" @click="addJob(column)">
            <Plus :size="12" />
          </button>
        </div>

        <article
          v-for="card in column.items"
          :key="card.id"
          class="app-card"
          :class="{ 'app-card--highlight': card.highlight }"
        >
          <div class="app-head">
            <div class="company">
              <span class="initial">{{ card.initial }}</span>
              <strong>{{ card.company }}</strong>
            </div>
            <MoreHorizontal :size="13" class="more" />
          </div>

          <p class="app-role">{{ card.role }}</p>

          <div v-if="card.schedule" class="schedule">
            <strong>{{ card.schedule.title }}</strong>
            <span>{{ card.schedule.subtitle }}</span>
          </div>

          <div v-if="card.offer" class="schedule">
            <strong>{{ card.offer.salary }}</strong>
            <span>{{ card.offer.deadline }}</span>
          </div>

          <div class="app-source">
            <span>{{ card.source }}</span>
            <span :class="card.highlight ? 'ats ats--on' : 'ats'">{{ card.ats }}</span>
          </div>

          <div class="app-foot">
            <span class="mono time">{{ card.time }}</span>
            <span v-if="card.status" class="status">{{ card.status }}</span>
          </div>
        </article>

        <button type="button" class="add-row" @click="addJob(column)">
          <Plus :size="11" />
          添加岗位
        </button>
      </div>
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

.column {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.column-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--color-line);
}

.column-title {
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 11.5px;
  font-weight: 600;
}

.column-title .mono {
  font-size: 8.5px;
}

.app-card {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 11px;
  border: 1px solid var(--color-line);
  border-radius: 10px;
  background: var(--color-panel);
}

.app-card--highlight {
  border-color: var(--color-accent);
}

.app-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.company {
  display: flex;
  gap: 6px;
  align-items: center;
}

.initial {
  display: grid;
  width: 18px;
  height: 18px;
  place-items: center;
  border-radius: 50%;
  background: var(--color-panel-soft);
  color: var(--color-ink);
  font-size: 8.5px;
  font-weight: 600;
}

.company strong {
  font-size: 12px;
  font-weight: 600;
}

.more {
  color: var(--color-ink-3);
}

.app-role {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 10.5px;
}

.schedule {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 6px 8px;
  border-radius: 6px;
  background: var(--color-accent-soft);
}

.schedule strong {
  color: var(--color-accent);
  font-size: 10px;
  font-weight: 600;
}

.schedule span {
  color: var(--color-accent);
  font-size: 9px;
}

.app-source {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--color-ink-3);
  font-size: 8.5px;
}

.ats {
  font-family: var(--font-mono);
}

.ats--on {
  color: var(--color-accent);
}

.app-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.app-foot .time {
  font-size: 8.5px;
}

.status {
  color: var(--color-warn);
  font-size: 9px;
  font-weight: 500;
}

.add-row {
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: center;
  padding: 8px 0;
  border: 1px solid var(--color-line);
  border-radius: 8px;
  background: transparent;
  color: var(--color-ink-3);
  font-size: 10px;
  cursor: pointer;
}

.add-row:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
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
