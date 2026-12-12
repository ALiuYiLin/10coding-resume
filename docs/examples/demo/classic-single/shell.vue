<script setup lang="ts">
import { ref, watch } from 'vue'

import { Maximize2 } from '@lucide/vue'
import { Button } from '@10coding-resume/components'
import {
  ClassicSingleColumn,
  TemplateFullscreenPreview,
  type TemplateConfig,
} from '@10coding-resume/template'

import { demoResume } from '../sample-resume'

const props = withDefaults(
  defineProps<{
    config?: TemplateConfig
    title?: string
  }>(),
  {
    config: () => ({}),
    title: '模板 01 · 单栏经典',
  },
)

const page = ref(0)
const pageCount = ref(1)
const overflow = ref(false)
const fullscreenOpen = ref(false)

function onPagesChange(count: number, isOverflow: boolean): void {
  pageCount.value = count
  overflow.value = isOverflow
  if (page.value >= count) page.value = Math.max(0, count - 1)
}

watch(
  () => props.config,
  () => {
    page.value = 0
  },
  { deep: true },
)
</script>

<template>
  <div class="classic-demo">
    <ClassicSingleColumn
      v-model:page="page"
      :resume="demoResume"
      :config="props.config"
      @pages-change="onPagesChange"
    />
  </div>

  <div class="classic-demo-bar">
    <Button size="sm" variant="secondary" :disabled="page <= 0" @click="page -= 1">
      上一页
    </Button>
    <span class="classic-demo-page">第 {{ page + 1 }} / {{ pageCount }} 页</span>
    <Button size="sm" variant="secondary" :disabled="page >= pageCount - 1" @click="page += 1">
      下一页
    </Button>
    <Button size="sm" @click="fullscreenOpen = true">
      <Maximize2 :size="14" />
      全屏预览
    </Button>
  </div>

  <p v-if="overflow" class="classic-demo-warn">内容超过单页，已自动分页。</p>

  <TemplateFullscreenPreview
    :open="fullscreenOpen"
    :resume="demoResume"
    :page="page"
    :config="props.config"
    template-id="classic-single"
    :title="props.title"
    @update:page="page = $event"
    @pages-change="onPagesChange"
    @close="fullscreenOpen = false"
  />
</template>

<style scoped>
.classic-demo {
  display: flex;
  justify-content: center;
  overflow: auto;
  padding: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-alt);
}

.classic-demo-bar {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  margin-top: 12px;
}

.classic-demo-page {
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
}

.classic-demo-warn {
  margin: 8px 0 0;
  color: var(--vp-c-warning-text);
  font-size: 12px;
  text-align: center;
}
</style>
