<script setup lang="ts">
import { Check } from '@lucide/vue'

interface ExportOption {
  id: string
  label: string
  note: string
  value: boolean
}

const props = defineProps<{
  options: ExportOption[]
}>()

const emit = defineEmits<{
  toggle: [id: string]
}>()
</script>

<template>
  <div class="options">
    <div v-for="option in props.options" :key="option.id" class="option">
      <button
        type="button"
        class="check"
        :class="{ 'check--on': option.value }"
        role="checkbox"
        :aria-checked="option.value"
        :aria-label="option.label"
        @click="emit('toggle', option.id)"
      >
        <Check v-if="option.value" :size="10" />
      </button>
      <span class="option-label">{{ option.label }}</span>
      <span class="option-note">{{ option.note }}</span>
    </div>
  </div>
</template>

<style scoped>
.options {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.option {
  display: flex;
  gap: 9px;
  align-items: center;
}

.check {
  display: grid;
  width: 15px;
  height: 15px;
  flex: none;
  place-items: center;
  border: 1px solid #c9cfcf;
  border-radius: 4px;
  background: var(--color-panel);
  color: var(--color-panel);
  cursor: pointer;
}

.check--on {
  border-color: var(--color-accent);
  background: var(--color-accent);
}

.option-label {
  font-size: 11.5px;
}

.option-note {
  margin-left: auto;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 9px;
}
</style>
