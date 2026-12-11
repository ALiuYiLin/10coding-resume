<script setup lang="ts">
import { Check, FileText } from '@lucide/vue'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [format: string]
}>()

const formats = [
  { name: 'PDF', desc: '向量文本 · 推荐' },
  { name: 'DOCX', desc: '可继续编辑' },
  { name: '纯文本', desc: 'ATS 最稳' },
]
</script>

<template>
  <div class="formats">
    <button
      v-for="item in formats"
      :key="item.name"
      type="button"
      class="format"
      :class="{ 'format--active': props.modelValue === item.name }"
      @click="emit('update:modelValue', item.name)"
    >
      <div class="format-top">
        <FileText :size="15" :class="props.modelValue === item.name ? 'format-icon--on' : ''" />
        <Check v-if="props.modelValue === item.name" :size="14" class="format-check" />
      </div>
      <strong>{{ item.name }}</strong>
      <span>{{ item.desc }}</span>
    </button>
  </div>
</template>

<style scoped>
.formats {
  display: flex;
  gap: 8px;
}

.format {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  padding: 11px;
  border: 1px solid var(--color-line);
  border-radius: 9px;
  background: var(--color-panel);
  color: var(--color-ink);
  text-align: left;
  cursor: pointer;
}

.format--active {
  border-color: var(--color-accent);
  background: #f3faf7;
}

.format-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--color-ink-2);
}

.format-icon--on,
.format-check {
  color: var(--color-accent);
}

.format strong {
  font-size: 12.5px;
  font-weight: 600;
}

.format span {
  color: var(--color-ink-3);
  font-size: 9.5px;
}
</style>
