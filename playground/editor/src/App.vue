<script setup lang="ts">
import { ref } from 'vue'

import { DialogHost, EditorApp, ToastHost, type EditorViewMode } from '@10coding-resume/editor'

const view = ref<EditorViewMode>('edit')
const message = ref('Playground · 编辑器调试')
</script>

<template>
  <div class="playground">
    <div class="playground__bar">
      <strong>{{ message }}</strong>
      <span>resume-chen · v2 编辑器</span>
      <div class="playground__actions">
        <button type="button" @click="view = view === 'edit' ? 'preview' : 'edit'">
          {{ view === 'edit' ? '预览' : '编辑' }}
        </button>
      </div>
    </div>

    <EditorApp
      resume-id="resume-chen"
      :initial-view="view"
      @back="message = 'Playground · 已触发返回'"
      @templates="message = 'Playground · 已触发模板库'"
    />

    <DialogHost />
    <ToastHost />
  </div>
</template>

<style scoped>
.playground {
  display: flex;
  height: 100vh;
  flex-direction: column;
  overflow: hidden;
}

.playground :deep(.editor) {
  flex: 1;
  height: auto;
  min-height: 0;
}

.playground__bar {
  display: flex;
  flex: none;
  gap: 10px;
  align-items: center;
  padding: 6px 12px;
  border-bottom: 1px solid var(--color-line);
  background: var(--color-panel);
  font-size: 11px;
}

.playground__bar span {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
}

.playground__actions {
  margin-left: auto;
}

.playground__actions button {
  padding: 4px 9px;
  border: 1px solid var(--color-line);
  border-radius: 5px;
  background: var(--color-panel-soft);
  color: var(--color-ink);
  font-size: 11px;
  cursor: pointer;
}
</style>
