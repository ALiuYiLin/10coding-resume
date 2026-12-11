<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

import { ArrowLeft, Download, Redo2, Undo2 } from '@lucide/vue'
import { Button } from '@10coding-resume/components'
import { useRouter } from 'vue-router'

import { useResumeStore } from '@/stores'

type EditorView = 'edit' | 'preview' | 'suggest'

defineProps<{
  view: EditorView
}>()

const emit = defineEmits<{
  'update:view': [view: EditorView]
  export: []
  share: []
}>()

const store = useResumeStore()
const router = useRouter()

const tabs: { key: EditorView; label: string }[] = [
  { key: 'edit', label: '编辑' },
  { key: 'preview', label: '预览' },
  { key: 'suggest', label: '建议' },
]

const now = ref(Date.now())
let timer: ReturnType<typeof setInterval> | undefined

const docName = computed(() => {
  const role = store.resume.headline.split(' · ')[0] ?? store.resume.headline
  return `${store.resume.name} · ${role}`
})

function relativeTime(timestamp: number): string {
  const minutes = Math.max(0, Math.round((now.value - timestamp) / 60000))
  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes} 分钟前`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} 小时前`
  return `${Math.round(hours / 24)} 天前`
}

const statusLabel = computed(() => {
  if (store.saveState === 'saving') return '保存中…'
  if (store.saveState === 'dirty') return '未保存'
  if (store.saveState === 'error') return '保存失败，点击重试'
  return `已保存 · ${relativeTime(store.savedAt)}`
})

onMounted(() => {
  timer = setInterval(() => {
    now.value = Date.now()
  }, 30_000)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <header class="topbar">
    <div class="topbar-left">
      <button type="button" class="icon-btn" aria-label="返回工作台" @click="router.push('/')">
        <ArrowLeft :size="15" />
      </button>
      <div class="doc-info">
        <div class="doc-name">{{ docName }}</div>
        <button
          type="button"
          class="doc-status"
          role="status"
          aria-live="polite"
          aria-atomic="true"
          :class="`doc-status--${store.saveState}`"
          :title="store.saveState === 'error' ? '点击重试保存' : '点击保存（⌘S）'"
          @click="store.save()"
        >
          {{ statusLabel }}
        </button>
      </div>
    </div>

    <div class="view-tabs" role="tablist" aria-label="编辑器视图">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        role="tab"
        class="view-tab"
        :id="`tab-${tab.key}`"
        aria-controls="editor-panel"
        :class="{ 'view-tab--active': view === tab.key }"
        :aria-selected="view === tab.key"
        @click="emit('update:view', tab.key)"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="topbar-right">
      <button
        type="button"
        class="icon-btn"
        aria-label="撤销"
        :disabled="!store.canUndo"
        @click="store.undo()"
      >
        <Undo2 :size="14" />
      </button>
      <button
        type="button"
        class="icon-btn"
        aria-label="重做"
        :disabled="!store.canRedo"
        @click="store.redo()"
      >
        <Redo2 :size="14" />
      </button>
      <span class="divider-v" />
      <Button variant="secondary" size="sm" @click="emit('share')">分享</Button>
      <Button variant="secondary" size="sm" @click="emit('update:view', 'preview')">预览</Button>
      <Button size="sm" aria-label="导出 PDF" @click="emit('export')">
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
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 8.5px;
  text-align: left;
  cursor: pointer;
}

.doc-status--dirty {
  color: var(--color-warn);
}

.doc-status--error {
  color: var(--color-danger);
}

.doc-status--saving {
  color: var(--color-accent);
}

.icon-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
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
