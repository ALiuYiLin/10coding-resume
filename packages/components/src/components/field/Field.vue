<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { cn } from '../../lib/utils'
import { Label } from '../ui/label'
import FieldError from './FieldError.vue'

interface Props {
  label: string
  for?: string
  hint?: string
  error?: string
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
    <FieldError v-if="props.error" :text="props.error" />
  </div>
</template>
