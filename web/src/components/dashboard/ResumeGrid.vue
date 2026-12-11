<script setup lang="ts">
import { computed } from 'vue'

import { ResumeCard } from '@10coding-resume/components'
import { useRouter } from 'vue-router'

import NewResumeCard from '@/components/dashboard/NewResumeCard.vue'
import { useResumesStore } from '@/stores'

const props = withDefaults(
  defineProps<{
    scope?: 'dashboard' | 'all'
  }>(),
  { scope: 'all' },
)

const store = useResumesStore()
const router = useRouter()

const resumes = computed(() =>
  props.scope === 'dashboard' ? store.dashboardResumes : store.filteredResumes,
)

function openEditor(resumeId: string): void {
  void router.push(`/editor/${resumeId}`)
}
</script>

<template>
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

    <NewResumeCard />
  </div>
</template>

<style scoped>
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

@media (max-width: 1180px) {
  .resume-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .resume-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
