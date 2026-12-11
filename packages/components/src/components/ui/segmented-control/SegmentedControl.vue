<script setup lang="ts">
import { Button } from '../button'

interface SegmentOption {
  value: string
  label: string
}

defineProps<{
  modelValue: string
  options: SegmentOption[]
  ariaLabel?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="inline-flex items-center gap-0.5 rounded-control bg-muted p-0.5" role="group" :aria-label="ariaLabel">
    <Button
      v-for="option in options"
      :key="option.value"
      :variant="option.value === modelValue ? 'secondary' : 'ghost'"
      size="xs"
      class="px-2"
      :aria-pressed="option.value === modelValue"
      @click="emit('update:modelValue', option.value)"
    >
      {{ option.label }}
    </Button>
  </div>
</template>
