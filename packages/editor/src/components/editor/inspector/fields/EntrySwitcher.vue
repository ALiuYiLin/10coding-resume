<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { Chip } from '@10coding-resume/components'

import { useDragSort } from '../../../../composables/useDragSort'

interface SwitcherOption {
  key: string
  label: string
}

const props = defineProps<{
  modelValue: number
  options: SwitcherOption[]
  addLabel: string
}>()

const emit = defineEmits<{
  'update:modelValue': [index: number]
  add: []
  move: [from: number, to: number]
}>()

const { dragIndex, overIndex, onDragStart, onDragOver, onDrop, onDragEnd } = useDragSort(
  (from, to) => emit('move', from, to),
)
</script>

<template>
  <div class="switcher">
    <Chip
      v-for="(option, optionIndex) in props.options"
      :key="option.key"
      type="button"
      draggable="true"
      :variant="optionIndex === props.modelValue ? 'selected' : 'default'"
      :class="{
        'opacity-40': dragIndex === optionIndex,
        'ring-1 ring-brand': overIndex === optionIndex,
      }"
      @click="emit('update:modelValue', optionIndex)"
      @dragstart="onDragStart(optionIndex, $event)"
      @dragover="onDragOver(optionIndex, $event)"
      @drop="onDrop(optionIndex, $event)"
      @dragend="onDragEnd"
    >
      {{ option.label }}
    </Chip>
    <Chip type="button" variant="dashed" :aria-label="props.addLabel" @click="emit('add')">
      <Plus :size="11" />
    </Chip>
  </div>
</template>

<style scoped>
.switcher {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
}
</style>
