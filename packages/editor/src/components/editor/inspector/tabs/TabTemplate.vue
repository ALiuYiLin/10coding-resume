<script setup lang="ts">
import { computed } from 'vue'

import { useResumeStore } from '../../../../stores'

const store = useResumeStore()

const templateNames: Record<string, string> = {
  single: '单栏经典',
  'two-col': '经典双栏',
  sidebar: '左侧栏',
  band: '页眉带',
  hero: '大图页眉',
  compact: '紧凑单栏',
}

const effectiveTheme = computed(() =>
  store.design.theme ?? (['two-col', 'band'].includes(store.design.layout) ? 'brick' : 'classic'),
)
</script>

<template>
  <section class="inspector-group">
    <div class="group-label">当前模板 · PRESET</div>
    <div class="readonly-row"><span>名称</span><strong>{{ templateNames[store.design.layout] ?? '单栏经典' }}</strong></div>
    <div class="readonly-row"><span>layout</span><span>{{ store.design.layout }}</span></div>
    <div class="readonly-row"><span>theme</span><span>{{ effectiveTheme }}</span></div>
    <p class="group-hint">模板是 layout + theme + section 配置的组合。</p>
  </section>
</template>
