<script setup lang="ts">
import { Download } from '@lucide/vue'
import { Button } from '@10coding-resume/components'

defineProps<{
  busy: boolean
  progress: number
  stage: string
  format: string
  issuesCount: number
  pageCount: number
}>()

const emit = defineEmits<{
  cancel: []
  close: []
  confirm: []
}>()
</script>

<template>
  <div v-if="busy" class="progress">
    <div class="progress-head">
      <span>{{ stage || '正在导出…' }}</span>
      <button type="button" class="progress-cancel" @click="emit('cancel')">取消导出</button>
    </div>
    <div class="progress-track">
      <div class="progress-bar" :style="{ width: `${progress}%` }" />
    </div>
  </div>

  <footer class="dialog-foot">
    <span class="mono">A4 · 210 × 297 MM · {{ pageCount }} 页</span>
    <div class="foot-actions">
      <Button variant="secondary" :disabled="busy" @click="emit('close')">取消</Button>
      <Button :disabled="busy || issuesCount > 0" @click="emit('confirm')">
        <Download />
        导出 {{ format }}
      </Button>
    </div>
  </footer>
</template>

<style scoped>
.progress {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 11px;
  border-radius: 8px;
  background: var(--color-panel-soft);
}

.progress-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--color-ink-2);
  font-size: 10.5px;
}

.progress-cancel {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-danger);
  font-size: 10px;
  cursor: pointer;
}

.progress-track {
  height: 4px;
  overflow: hidden;
  border-radius: 2px;
  background: #e4e8e8;
}

.progress-bar {
  height: 100%;
  border-radius: 2px;
  background: var(--color-accent);
  transition: width 0.2s ease;
}

.dialog-foot {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding-top: 13px;
  border-top: 1px solid var(--color-line);
}

.dialog-foot .mono {
  color: var(--color-ink-3);
  font-size: 8.5px;
}

.foot-actions {
  display: flex;
  gap: 8px;
}
</style>
