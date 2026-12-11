<script setup lang="ts">
import { computed } from 'vue'

import { Plus } from '@lucide/vue'
import { Button } from '@10coding-resume/components'
import { useRouter } from 'vue-router'

import ResumeFilter from '@/components/dashboard/ResumeFilter.vue'
import ResumeGrid from '@/components/dashboard/ResumeGrid.vue'
import SearchField from '@/components/SearchField.vue'
import { useResumesStore } from '@/stores'

const store = useResumesStore()
const router = useRouter()

const subtitle = computed(
  () =>
    `${store.statusCounts.all} 份简历 · ${store.statusCounts.applied} 份投递中 · ${store.statusCounts.draft} 份草稿 · ${store.statusCounts.archived} 份已归档`,
)

function newResume(): void {
  void router.push(`/editor/${store.featuredResume?.id ?? 'resume-chen'}`)
}
</script>

<template>
  <div class="page">
    <header class="page-head">
      <div>
        <h1 class="page-title">我的简历</h1>
        <p class="page-sub">{{ subtitle }}</p>
      </div>

      <div class="page-actions">
        <SearchField
          :model-value="store.query"
          placeholder="搜索简历"
          @update:model-value="store.setQuery"
        />
        <Button @click="newResume">
          <Plus />
          新建简历
        </Button>
      </div>
    </header>

    <section>
      <div class="section-head">
        <div class="section-title-group">
          <h2 class="section-title">全部简历</h2>
          <span class="count">{{ store.filteredResumes.length }}</span>
        </div>
        <ResumeFilter />
      </div>

      <ResumeGrid />

      <p v-if="store.filteredResumes.length === 0" class="empty">没有匹配的简历。</p>
    </section>
  </div>
</template>

<style scoped>
.empty {
  margin: 16px 0 0;
  color: var(--color-ink-3);
  font-size: 12px;
}
</style>
