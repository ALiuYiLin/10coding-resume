<script setup lang="ts">
import { ref } from 'vue'

import { GitCompare, RotateCcw, Trash2 } from '@lucide/vue'

import VersionDialog from '@/components/editor/VersionDialog.vue'
import { useResumeStore, type ResumeVersion } from '@/stores'

const store = useResumeStore()

const dialogOpen = ref(false)
const dialogMode = ref<'preview' | 'compare'>('preview')
const selected = ref<ResumeVersion | null>(null)

function relative(timestamp: number): string {
  const diff = Date.now() - timestamp
  if (diff < 60_000) return '刚刚'
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)} 分钟前`
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)} 小时前`
  return new Date(timestamp).toLocaleDateString('zh-CN')
}

function open(version: ResumeVersion, mode: 'preview' | 'compare'): void {
  selected.value = version
  dialogMode.value = mode
  dialogOpen.value = true
}

function restore(id: string): void {
  if (!window.confirm('恢复到这个版本？当前内容仍可撤销。')) return
  if (store.restoreVersion(id)) {
    dialogOpen.value = false
  }
}

function remove(id: string): void {
  if (!window.confirm('删除这个版本快照？')) return
  store.deleteVersion(id)
}
</script>

<template>
  <section class="versions">
    <div class="version-head">
      <span class="group-label">版本</span>
      <button type="button" class="save-version" @click="store.createVersion()">+ 保存版本</button>
    </div>

    <div v-if="store.lastRestore" class="restore-banner">
      <span>已恢复版本</span>
      <button type="button" @click="store.undoRestore()">撤销</button>
    </div>

    <p v-if="store.versions.length === 0" class="version-empty">还没有版本快照</p>

    <div v-for="version in store.versions" :key="version.id" class="version-row">
      <button type="button" class="version-main" @click="open(version, 'preview')">
        <span class="version-name">{{ version.name }}</span>
        <span class="mono">{{ relative(version.createdAt) }}</span>
      </button>
      <div class="version-actions">
        <button type="button" aria-label="对比" @click="open(version, 'compare')">
          <GitCompare :size="11" />
        </button>
        <button type="button" aria-label="恢复" @click="restore(version.id)">
          <RotateCcw :size="11" />
        </button>
        <button type="button" aria-label="删除" @click="remove(version.id)">
          <Trash2 :size="11" />
        </button>
      </div>
    </div>

    <VersionDialog
      :open="dialogOpen"
      :version="selected"
      :mode="dialogMode"
      @close="dialogOpen = false"
      @restore="restore"
    />
  </section>
</template>

<style scoped>
.versions {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.version-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.group-label {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 9.5px;
}

.save-version {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-accent);
  font-size: 9.5px;
  cursor: pointer;
}

.restore-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 7px;
  border-radius: 6px;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  font-size: 9.5px;
}

.restore-banner button {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-accent);
  font-size: 9.5px;
  text-decoration: underline;
  cursor: pointer;
}

.version-empty {
  margin: 0;
  color: var(--color-ink-3);
  font-size: 10px;
}

.version-row {
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 2px 3px 2px 0;
  border-radius: 6px;
}

.version-row:hover {
  background: var(--color-panel-soft);
}

.version-main {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: space-between;
  padding: 4px 5px 4px 7px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--color-ink-2);
  font-size: 10.5px;
  text-align: left;
  cursor: pointer;
}

.version-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.version-main .mono {
  flex: none;
  font-size: 8.5px;
}

.version-actions {
  display: flex;
  gap: 1px;
  opacity: 0;
}

.version-row:hover .version-actions {
  opacity: 1;
}

.version-actions button {
  display: grid;
  width: 17px;
  height: 17px;
  place-items: center;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--color-ink-3);
  cursor: pointer;
}

.version-actions button:hover {
  background: var(--color-panel);
  color: var(--color-ink);
}
</style>
