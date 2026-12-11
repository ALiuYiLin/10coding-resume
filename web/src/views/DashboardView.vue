<script setup lang="ts">
import { computed } from 'vue'

import { Plus } from '@lucide/vue'
import { Button } from '@10coding-resume/components'
import { useRouter } from 'vue-router'

import ContinueCard from '@/components/dashboard/ContinueCard.vue'
import ResumeFilter from '@/components/dashboard/ResumeFilter.vue'
import ResumeGrid from '@/components/dashboard/ResumeGrid.vue'
import SearchField from '@/components/SearchField.vue'
import ShareDialogContent from '@/components/ShareDialogContent.vue'
import { useDialog } from '@/composables/useDialog'
import { useResumesStore } from '@/stores'

const store = useResumesStore()
const router = useRouter()

const shareDialog = useDialog(ShareDialogContent, {
  dialogProps: {
    title: '分享只读链接',
    description: '拿到链接的人只能查看，不能编辑这份简历。',
    width: '460px',
  },
})

const subtitle = computed(
  () =>
    `${store.applyingCount} 份简历正在投递，${store.lowAtsCount} 份有新的 ATS 建议待处理。`,
)

function openEditor(): void {
  void router.push(`/editor/${store.featuredResume?.id ?? 'resume-chen'}`)
}

function previewResume(): void {
  void router.push(`/editor/${store.featuredResume?.id ?? 'resume-chen'}?preview=1`)
}

function shareResume(): void {
  void shareDialog.open()
}
</script>

<template>
  <div class="page">
    <header class="page-head">
      <div>
        <h1 class="page-title">早上好，{{ store.ownerName }}</h1>
        <p class="page-sub">{{ subtitle }}</p>
      </div>

      <div class="page-actions">
        <SearchField
          :model-value="store.query"
          placeholder="搜索简历或模板"
          @update:model-value="store.setQuery"
        />
        <Button @click="openEditor">
          <Plus />
          新建简历
        </Button>
      </div>
    </header>

    <ContinueCard
      :resume="store.featuredResume"
      @edit="openEditor"
      @preview="previewResume"
      @share="shareResume"
    />

    <section class="resumes">
      <div class="section-head">
        <div class="section-title-group">
          <h2 class="section-title">我的简历</h2>
          <span class="count">{{ store.statusCounts.all }}</span>
        </div>

        <ResumeFilter />
      </div>

      <ResumeGrid scope="dashboard" />

      <p v-if="store.dashboardResumes.length === 0" class="empty">没有匹配的简历。</p>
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
