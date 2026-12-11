<script setup lang="ts">
import { ArrowLeft, Download, Redo2, Undo2 } from '@lucide/vue'
import { Button } from '@10coding-resume/components'
import { useRouter } from 'vue-router'

type EditorView = 'edit' | 'preview' | 'suggest'

defineProps<{
  view: EditorView
}>()

const emit = defineEmits<{
  'update:view': [view: EditorView]
  export: []
}>()

const router = useRouter()

const tabs: { key: EditorView; label: string }[] = [
  { key: 'edit', label: '编辑' },
  { key: 'preview', label: '预览' },
  { key: 'suggest', label: '建议' },
]
</script>

<template>
  <header class="topbar">
    <div class="topbar-left">
      <button type="button" class="icon-btn" aria-label="返回工作台" @click="router.push('/')">
        <ArrowLeft :size="15" />
      </button>
      <div class="doc-info">
        <div class="doc-name">陈墨 · 高级前端工程师</div>
        <div class="doc-status">已保存 · 2 分钟前</div>
      </div>
    </div>

    <div class="view-tabs" role="tablist" aria-label="编辑器视图">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        role="tab"
        class="view-tab"
        :class="{ 'view-tab--active': view === tab.key }"
        :aria-selected="view === tab.key"
        @click="emit('update:view', tab.key)"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="topbar-right">
      <button type="button" class="icon-btn" aria-label="撤销">
        <Undo2 :size="14" />
      </button>
      <button type="button" class="icon-btn" aria-label="重做">
        <Redo2 :size="14" />
      </button>
      <span class="divider-v" />
      <Button variant="secondary" size="sm">分享</Button>
      <Button variant="secondary" size="sm">预览</Button>
      <Button size="sm" @click="emit('export')">
        <Download />
        导出 PDF
      </Button>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  display: flex;
  height: 56px;
  flex: none;
  gap: 12px;
  align-items: center;
  padding: 0 14px;
  border-bottom: 1px solid var(--color-line);
  background: var(--color-panel);
}

.topbar-left {
  display: flex;
  flex: 1;
  gap: 10px;
  align-items: center;
}

.doc-info {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.doc-name {
  font-size: 12.5px;
  font-weight: 600;
}

.doc-status {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 8.5px;
}

.view-tabs {
  display: flex;
  gap: 2px;
  padding: 3px;
  border-radius: 8px;
  background: var(--color-panel-soft);
}

.view-tab {
  padding: 4px 13px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--color-ink-3);
  font-size: 11.5px;
  cursor: pointer;
}

.view-tab--active {
  border: 1px solid var(--color-line);
  background: var(--color-panel);
  color: var(--color-ink);
  font-weight: 600;
}

.topbar-right {
  display: flex;
  flex: 1;
  gap: 6px;
  align-items: center;
  justify-content: flex-end;
}
</style>
