<script setup lang="ts">
import PaperThumb from '@/components/PaperThumb.vue'
import type { TemplateMock } from '@/data/mock'

const props = defineProps<{
  template: TemplateMock
  selected: boolean
}>()

const emit = defineEmits<{
  select: [template: TemplateMock]
}>()
</script>

<template>
  <button
    type="button"
    class="template-card"
    :class="{ 'template-card--selected': props.selected }"
    @click="emit('select', props.template)"
  >
    <div class="template-preview">
      <PaperThumb :layout="props.template.layout" :accent="props.template.accent" />
    </div>
    <div class="template-foot">
      <div class="template-name-row">
        <strong>{{ props.template.name }}</strong>
        <span class="mono">{{ props.template.uses.toLocaleString('en-US') }}</span>
      </div>
      <span class="template-tag">{{ props.template.tag }}</span>
    </div>
  </button>
</template>

<style scoped>
.template-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--color-line);
  border-radius: 12px;
  background: var(--color-panel);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s ease;
}

.template-card:hover,
.template-card--selected {
  border-color: var(--color-accent);
}

.template-preview {
  display: grid;
  height: 238px;
  place-items: center;
  border-bottom: 1px solid var(--color-line);
  border-radius: 12px 12px 0 0;
  background: var(--color-panel-soft);
}

.template-foot {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
}

.template-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.template-name-row strong {
  font-size: 12px;
  font-weight: 600;
}

.template-name-row .mono {
  font-size: 9px;
}

.template-tag {
  color: var(--color-ink-3);
  font-size: 10px;
}
</style>
