<script setup lang="ts">
import { Checkbox } from '@10coding-resume/components'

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
  <div class="flex flex-col gap-2">
    <div v-for="option in props.options" :key="option.id" class="flex items-center gap-2">
      <Checkbox
        :checked="option.value"
        :aria-label="option.label"
        @update:checked="emit('toggle', option.id)"
      />
      <span class="font-sans text-[11.5px] text-foreground">{{ option.label }}</span>
      <span class="ml-auto font-mono text-[9px] text-subtle">{{ option.note }}</span>
    </div>
  </div>
</template>
