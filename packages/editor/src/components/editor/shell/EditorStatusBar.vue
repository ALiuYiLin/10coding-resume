<script setup lang="ts">
import { computed } from 'vue'

import { sectionLabel } from '@10coding-resume/renderer'
import { useEditorUiStore, useResumeStore } from '../../../stores'

const store = useResumeStore()
const ui = useEditorUiStore()

const saveLabel = computed(() => {
  if (store.saveState === 'saving') return '保存中'
  if (store.saveState === 'dirty') return '未保存'
  if (store.saveState === 'error') return '保存失败'
  return '已保存'
})

const selectedLabel = computed(() =>
  ui.activeBlock ? `已选中 ${sectionLabel(store.resume, ui.activeBlock)}` : '未选中区块',
)
</script>

<template>
  <footer class="statusbar">
    <div class="statusbar__left">
      <span class="statusbar__dot" />
      <span>{{ saveLabel }}</span>
      <span class="statusbar__divider" />
      <span>{{ selectedLabel }} · Esc 取消</span>
    </div>

    <div class="statusbar__center">
      <span>第 {{ store.pageIndex + 1 }} / {{ store.pageCount }} 页</span>
      <span class="statusbar__divider" />
      <span>分页溢出 {{ store.hasOverflow ? 1 : 0 }} 处</span>
    </div>

    <div class="statusbar__right">
      <span>⌘S 保存</span>
      <span>⌘Z 撤销</span>
      <span>Space 预览</span>
    </div>
  </footer>
</template>

<style scoped>
.statusbar {
  display: flex;
  height: 30px;
  flex: none;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 0 14px;
  border-top: 1px solid var(--color-line);
  background: var(--color-panel);
  color: var(--color-ink-2);
  font-size: var(--text-2xs);
}

.statusbar__left,
.statusbar__center,
.statusbar__right {
  display: flex;
  gap: 10px;
  align-items: center;
}

.statusbar__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-accent);
}

.statusbar__divider {
  width: 1px;
  height: 10px;
  background: var(--color-line);
}

.statusbar__right {
  color: var(--color-ink-3);
}

@media (max-width: 1100px) {
  .statusbar__right {
    display: none;
  }
}
</style>
