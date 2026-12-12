<script setup lang="ts">
import { ref } from 'vue'

import { Maximize2 } from '@lucide/vue'
import { Button } from '@10coding-resume/components'
import { ClassicSingleColumn, TemplateFullscreenPreview } from '@10coding-resume/template'

import { demoResume } from './sample-resume'

const page = ref(0)
const pageCount = ref(1)
const overflow = ref(false)
const fullscreenOpen = ref(false)

function onPagesChange(count: number, isOverflow: boolean): void {
  pageCount.value = count
  overflow.value = isOverflow
}
</script>

<template>
  <ClassicSingleColumn
    v-model:page="page"
    :resume="demoResume"
    @pages-change="onPagesChange"
  />

  <div class="template-demo-bar">
    <Button size="sm" variant="secondary" :disabled="page <= 0" @click="page -= 1">
      上一页
    </Button>
    <span class="template-demo-page">第 {{ page + 1 }} / {{ pageCount }} 页</span>
    <Button size="sm" variant="secondary" :disabled="page >= pageCount - 1" @click="page += 1">
      下一页
    </Button>
    <Button size="sm" @click="fullscreenOpen = true">
      <Maximize2 :size="14" />
      全屏预览
    </Button>
  </div>

  <p v-if="overflow" class="template-demo-warn">内容超过单页，已自动分页。</p>

  <TemplateFullscreenPreview
    :open="fullscreenOpen"
    :resume="demoResume"
    :page="page"
    template-id="classic-single"
    title="模板 01 · 单栏经典"
    @update:page="page = $event"
    @pages-change="onPagesChange"
    @close="fullscreenOpen = false"
  />
</template>

<style scoped>
.template-demo {
  display: flex;
  justify-content: center;
  overflow: auto;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-alt);
}

.template-demo :deep(.ct-page) {
  flex: none;
}

.template-demo-bar {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  margin-top: 12px;
}

.template-demo-page {
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.template-demo-warn {
  margin: 8px 0 0;
  color: var(--vp-c-warning-text);
  font-size: 12px;
  text-align: center;
}
</style>