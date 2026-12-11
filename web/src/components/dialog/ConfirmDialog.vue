<script setup lang="ts">
import { Button } from '@10coding-resume/components'

withDefaults(
  defineProps<{
    description?: string
    confirmText?: string
    cancelText?: string
    tone?: 'default' | 'danger'
  }>(),
  {
    confirmText: '确定',
    cancelText: '取消',
    tone: 'default',
  },
)

const emit = defineEmits<{
  'dialog-ok': [payload: boolean]
  'dialog-cancel': []
}>()
</script>

<template>
  <div class="flex flex-col gap-4">
    <p v-if="description" class="m-0 font-sans text-[11.5px] leading-relaxed text-muted-foreground">
      {{ description }}
    </p>
    <div class="flex justify-end gap-2">
      <Button variant="secondary" data-autofocus @click="emit('dialog-cancel')">
        {{ cancelText }}
      </Button>
      <Button
        :variant="tone === 'danger' ? 'destructive' : 'default'"
        @click="emit('dialog-ok', true)"
      >
        {{ confirmText }}
      </Button>
    </div>
  </div>
</template>
