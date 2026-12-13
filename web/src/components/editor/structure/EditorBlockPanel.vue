<script setup lang="ts">
import { computed } from 'vue'

import { Plus } from '@lucide/vue'
import { Button } from '@10coding-resume/components'
import { defaultSectionOrder } from '@10coding-resume/template'
import { useEditorUiStore, useResumeStore } from '@/stores'

import EditorPageList from './EditorPageList.vue'
import EditorStructureList from './EditorStructureList.vue'
import VersionList from '../history/VersionList.vue'

const store = useResumeStore()
const ui = useEditorUiStore()

const blockCount = computed(
  () => (store.sectionOrder.length ? store.sectionOrder : defaultSectionOrder(store.resume)).length,
)

function add(): void {
  const key = store.addCustomSection()
  ui.setActiveBlock(key)
}
</script>

<template>
  <aside class="left-panel">
    <div class="panel-head">
      <div class="panel-title">
        <strong>结构</strong>
        <span class="panel-count">{{ blockCount }} 区块</span>
      </div>
      <Button variant="ghost" size="icon-xs" aria-label="添加区块" @click="add">
        <Plus />
      </Button>
    </div>

    <EditorStructureList />

    <span class="divider-h" />

    <EditorPageList />

    <div class="sidebar-spacer" />

    <VersionList />
  </aside>
</template>

<style scoped>
.left-panel {
  display: flex;
  width: 272px;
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

.panel-title {
  display: flex;
  gap: 7px;
  align-items: baseline;
}

.panel-title strong {
  font-size: var(--text-lg);
  font-weight: 600;
}

.panel-count {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
}

.divider-h {
  height: 1px;
  flex: none;
  background: var(--color-line);
}

.sidebar-spacer {
  flex: 1;
}
</style>
