<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { Button } from '@10coding-resume/components'
import { useRouter } from 'vue-router'

import { useApplicationsStore, useTemplatesStore } from '@/stores'

const router = useRouter()
const templates = useTemplatesStore()
const applications = useApplicationsStore()

const templateTotal = templates.total
const jobCount = applications.totalCount

function openTemplates(): void {
  void router.push('/templates')
}
</script>

<template>
  <Button
    variant="secondary"
    class="h-auto w-full flex-col items-center justify-center gap-1 border-dashed p-4 text-center"
    @click="openTemplates"
  >
    <span class="new-plus"><Plus :size="15" /></span>
    <span class="new-title">从模板新建</span>
    <span class="new-sub">{{ templateTotal }} 套 ATS 友好模板 · {{ jobCount }} 个岗位跟进中</span>
  </Button>
</template>

<style scoped>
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
</style>
