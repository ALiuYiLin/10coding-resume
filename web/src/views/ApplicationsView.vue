<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { Button } from '@10coding-resume/components'

import KanbanColumn from '@/components/applications/KanbanColumn.vue'
import { useApplicationsStore } from '@/stores'

const store = useApplicationsStore()
</script>

<template>
  <div class="page">
    <header class="page-head">
      <div>
        <h1 class="page-title">投递进度</h1>
        <p class="page-sub">
          {{ store.totalCount }} 个岗位在跟进 · {{ store.countOf('talking') }} 个沟通中 ·
          {{ store.countOf('interview') }} 场面试
        </p>
      </div>

      <div class="page-actions">
        <Button @click="store.addJob('applied')">
          <Plus />
          记录投递
        </Button>
      </div>
    </header>

    <section class="stats">
      <div class="stat-group">
        <div v-for="item in store.stats" :key="item.label" class="stat">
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
        v-for="column in store.columns"
        :key="column.key"
        :column-key="column.key"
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
