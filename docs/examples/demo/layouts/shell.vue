<script setup lang="ts">
import { computed, ref, watch, type Component } from 'vue'

import { Maximize2 } from '@lucide/vue'
import { Button } from '@10coding-resume/components'
import {
  BandLayout,
  ClassicTwoColumn,
  HeroLayout,
  SidebarLayout,
  TemplateFullscreenPreview,
  type TemplateConfig,
  type TemplateResume,
} from '@10coding-resume/template'

import { demoResume } from '../sample-resume'

const props = withDefaults(
  defineProps<{
    component: Component
    config?: TemplateConfig
    title?: string
  }>(),
  {
    config: () => ({}),
    title: '模板示例',
  },
)

const photo =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="84" height="104" viewBox="0 0 84 104"><rect width="84" height="104" fill="#DCE8E4"/><circle cx="42" cy="38" r="18" fill="#8FB3A7"/><path d="M12 104c2-25 16-38 30-38s28 13 30 38" fill="#5F8C7E"/></svg>',
  )

const resume: TemplateResume = {
  ...demoResume,
  photo,
  photoAlt: '陈墨头像',
}

const page = ref(0)
const pageCount = ref(1)
const overflow = ref(false)
const fullscreenOpen = ref(false)

const templateId = computed(() => {
  if (props.component === ClassicTwoColumn) return 'classic-two-column'
  if (props.component === SidebarLayout) return 'classic-sidebar'
  if (props.component === BandLayout) return 'classic-band'
  if (props.component === HeroLayout) return 'classic-hero'
  return 'classic-single'
})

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
  <component
    :is="props.component"
    :resume="resume"
    :config="props.config"
    :page="page"
    @update:page="page = $event"
    @pages-change="onPagesChange"
  />

  <div class="layout-demo__bar">
    <Button size="sm" variant="secondary" :disabled="page <= 0" @click="page -= 1">
      上一页
    </Button>
    <span class="layout-demo__page">{{ props.title }} · 第 {{ page + 1 }} / {{ pageCount }} 页</span>
    <Button size="sm" variant="secondary" :disabled="page >= pageCount - 1" @click="page += 1">
      下一页
    </Button>
    <Button size="sm" @click="fullscreenOpen = true">
      <Maximize2 :size="14" />
      全屏预览
    </Button>
  </div>

  <p v-if="overflow" class="layout-demo__warn">内容超过单页，已自动分页。</p>

  <TemplateFullscreenPreview
    :open="fullscreenOpen"
    :resume="resume"
    :page="page"
    :config="props.config"
    :template-id="templateId"
    :title="props.title"
    @update:page="page = $event"
    @pages-change="onPagesChange"
    @close="fullscreenOpen = false"
  />
</template>

<style scoped>
.layout-demo__bar {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  margin-top: 10px;
}

.layout-demo__page {
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
}

.layout-demo__warn {
  margin: 8px 0 0;
  color: var(--vp-c-warning-text);
  font-size: 12px;
  text-align: center;
}
</style>
