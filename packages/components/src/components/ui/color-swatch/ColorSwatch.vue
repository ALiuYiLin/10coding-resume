<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { cn } from '../../../lib/utils'

interface Props {
  color: string
  label: string
  selected?: boolean
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  selected: false,
})
</script>

<template>
  <button
    type="button"
    :aria-label="props.label"
    :aria-pressed="props.selected"
    :class="
      cn(
        'size-3 rounded-full border border-border outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        props.selected && 'ring-2 ring-ring ring-offset-2 ring-offset-background',
        props.class,
      )
    "
    :style="{ backgroundColor: props.color }"
  />
</template>
