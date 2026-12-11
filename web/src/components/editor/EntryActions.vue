<script setup lang="ts">
import { ChevronDown, ChevronUp, Trash2 } from '@lucide/vue'
import { Button } from '@10coding-resume/components'

defineProps<{
  removeLabel: string
}>()

const emit = defineEmits<{
  up: []
  down: []
  remove: []
}>()
</script>

<template>
  <div class="actions">
    <Button variant="ghost" size="icon-xs" aria-label="上移" @click="emit('up')">
      <ChevronUp :size="12" />
    </Button>
    <Button variant="ghost" size="icon-xs" aria-label="下移" @click="emit('down')">
      <ChevronDown :size="12" />
    </Button>
    <Button variant="danger-ghost" size="xs" class="ml-auto" @click="emit('remove')">
      <Trash2 :size="12" />
      {{ removeLabel }}
    </Button>
  </div>
</template>

<style scoped>
.actions {
  display: flex;
  gap: 4px;
  align-items: center;
}
</style>
