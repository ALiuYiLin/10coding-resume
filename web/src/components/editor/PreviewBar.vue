<script setup lang="ts">
const emit = defineEmits<{
  exit: []
  print: []
}>()
</script>

<template>
  <div class="preview-bar">
    <span class="mono">只读预览</span>
    <button type="button" @click="emit('exit')">退出预览</button>
    <button type="button" class="preview-print" @click="emit('print')">打印 / 导出 PDF</button>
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

.preview-bar .mono {
  color: var(--color-ink-3);
  font-size: 9px;
}

.preview-bar button {
  padding: 4px 10px;
  border: 1px solid var(--color-line);
  border-radius: 999px;
  background: var(--color-panel-soft);
  color: var(--color-ink-2);
  font-size: 10.5px;
  cursor: pointer;
}

.preview-bar .preview-print {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: #fff;
}
</style>
