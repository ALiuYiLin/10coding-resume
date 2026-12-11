<script setup lang="ts">
import { computed } from 'vue'

import { Plus } from '@lucide/vue'

import { useResumeStore } from '@/stores'

import EditorDesignPanel from './EditorDesignPanel.vue'

const store = useResumeStore()

defineProps<{
  activeBlock: string
}>()

const emit = defineEmits<{
  'update:activeBlock': [block: string]
}>()

const blocks = computed(() => [
  { name: '基本信息' },
  { name: '求职意向' },
  { name: '教育经历', count: store.resume.education.length },
  { name: '工作经历', count: store.resume.experiences.length },
  { name: '项目经历', count: store.resume.projects.length },
  { name: '技能标签', count: skillCount.value },
  { name: '语言与证书', count: languageCount.value },
  { name: '荣誉与奖项', count: store.resume.awards.length },
])

const skillCount = computed(() =>
  store.resume.skills
    .split('·')
    .map((item) => item.trim())
    .filter(Boolean).length,
)

const languageCount = computed(() =>
  store.resume.languages
    .split('·')
    .map((item) => item.trim())
    .filter(Boolean).length,
)

const versions = [
  { name: 'v3 · 当前版本', time: '刚刚', active: true },
  { name: 'v2 · 导出前', time: '昨天 18:24', active: false },
  { name: 'v1 · 初稿', time: '3 天前', active: false },
]
</script>

<template>
  <aside class="left-panel">
    <div class="panel-head">
      <strong>简历区块</strong>
      <button type="button" class="icon-btn" aria-label="添加区块">
        <Plus :size="13" />
      </button>
    </div>

    <div class="block-list">
      <button
        v-for="block in blocks"
        :key="block.name"
        type="button"
        class="block-row"
        :class="{ 'block-row--active': activeBlock === block.name }"
        @click="emit('update:activeBlock', block.name)"
      >
        <span>{{ block.name }}</span>
        <span v-if="block.count !== undefined" class="mono">{{ block.count }}</span>
      </button>
    </div>

    <span class="divider-h" />

    <EditorDesignPanel />

    <div class="sidebar-spacer" />

    <section class="versions">
      <p class="group-label">版本</p>
      <div v-for="version in versions" :key="version.name" class="version-row">
        <span :class="{ 'version-current': version.active }">{{ version.name }}</span>
        <span class="mono">{{ version.time }}</span>
      </div>
    </section>
  </aside>
</template>

<style scoped>
.left-panel {
  display: flex;
  width: 264px;
  flex: none;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  padding: 16px 14px;
  border-right: 1px solid var(--color-line);
  background: var(--color-panel);
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.panel-head strong {
  font-size: 11.5px;
  font-weight: 600;
}

.block-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.block-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 9px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--color-ink);
  font-size: 12px;
  text-align: left;
  cursor: pointer;
}

.block-row:hover {
  background: var(--color-panel-soft);
}

.block-row--active {
  background: var(--color-panel-soft);
  font-weight: 600;
}

.block-row .mono {
  font-size: 9.5px;
}

.divider-h {
  height: 1px;
  background: var(--color-line);
}

.sidebar-spacer {
  flex: 1;
}

.versions {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.group-label {
  margin: 0;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 9.5px;
}

.version-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--color-ink-2);
  font-size: 10.5px;
}

.version-current {
  color: var(--color-ink);
}

.version-row .mono {
  font-size: 8.5px;
}

@media (max-width: 1200px) {
  .left-panel {
    display: none;
  }
}
</style>
