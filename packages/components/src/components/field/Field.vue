<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { cn } from '../../lib/utils'
import { Label } from '../ui/label'

interface Props {
  label: string
  for?: string
  hint?: string
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()
</script>

<template>
  <div :class="cn('flex w-full flex-col gap-1.5', props.class)">
    <Label :for="props.for">{{ props.label }}</Label>
    <slot />
    <span v-if="props.hint" class="block font-sans text-[10.5px] leading-none text-subtle">
      {{ props.hint }}
    </span>
  </div>
</template>
