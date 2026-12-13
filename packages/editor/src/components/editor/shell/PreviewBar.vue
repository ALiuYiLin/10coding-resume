<script setup lang="ts">
import { Button } from '@10coding-resume/components'

import { useEditorUiStore, useExportStore } from '../../../stores'

const ui = useEditorUiStore()
const exportStore = useExportStore()
</script>

<template>
  <div class="preview-bar">
    <span class="mono">只读预览</span>
    <Button variant="secondary" size="xs" @click="ui.setView('edit')">退出预览</Button>
    <Button size="xs" @click="exportStore.print()">打印 / 导出 PDF</Button>
  </div>
</template>

<style scoped>
.preview-bar {
  position: fixed;
  top: 14px;
  left: 50%;
  z-index: 30;
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 6px 8px 6px 14px;
  border: 1px solid var(--color-line);
  border-radius: 999px;
  background: var(--color-panel);
  box-shadow: 0 8px 24px rgb(20 23 26 / 10%);
  transform: translateX(-50%);
}
</style>
