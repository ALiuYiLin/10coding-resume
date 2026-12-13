<script setup lang="ts">
import { ref } from 'vue'

import { GitCompare, RotateCcw, Trash2 } from '@lucide/vue'
import { Alert, Button } from '@10coding-resume/components'

import VersionDialog from '@/components/editor/VersionDialog.vue'
import { confirm } from '@/composables/useConfirm'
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

async function restore(id: string): Promise<void> {
  const ok = await confirm({
    title: '恢复到这个版本？',
    description: '当前内容仍可撤销。',
    confirmText: '恢复',
  })
  if (!ok) return
  if (store.restoreVersion(id)) {
    dialogOpen.value = false
  }
}

async function remove(id: string): Promise<void> {
  const ok = await confirm({
    title: '删除这个版本快照？',
    description: '删除后不可恢复。',
    confirmText: '删除',
    tone: 'danger',
  })
  if (!ok) return
  store.deleteVersion(id)
}
</script>

<template>
  <section class="versions">
    <div class="version-head">
      <span class="mono">版本</span>
      <Button variant="link" size="xs" class="px-0" @click="store.createVersion()">
        + 保存版本
      </Button>
    </div>

    <Alert v-if="store.lastRestore" tone="accent">
      <span>已恢复版本</span>
      <Button variant="link" size="xs" class="px-0" @click="store.undoRestore()">撤销</Button>
    </Alert>

    <p v-if="store.versions.length === 0" class="empty">还没有版本快照</p>

    <div v-for="version in store.versions" :key="version.id" class="version-row">
      <Button
        variant="ghost"
        size="xs"
        class="w-full justify-between px-2 font-normal"
        @click="open(version, 'preview')"
      >
        <span class="truncate">{{ version.name }}</span>
        <span class="mono">{{ relative(version.createdAt) }}</span>
      </Button>
      <div class="version-actions">
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label="对比"
          @click="open(version, 'compare')"
        >
          <GitCompare :size="11" />
        </Button>
        <Button variant="ghost" size="icon-xs" aria-label="恢复" @click="restore(version.id)">
          <RotateCcw :size="11" />
        </Button>
        <Button variant="ghost" size="icon-xs" aria-label="删除" @click="remove(version.id)">
          <Trash2 :size="11" />
        </Button>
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

.empty {
  margin: 0;
  color: var(--color-ink-3);
  font-size: var(--text-xs);
}

.version-row {
  display: flex;
  gap: 4px;
  align-items: center;
  border-radius: 6px;
}

.version-row:hover {
  background: var(--color-panel-soft);
}

.version-actions {
  display: flex;
  gap: 1px;
  opacity: 0;
}

.version-row:hover .version-actions {
  opacity: 1;
}
</style>
