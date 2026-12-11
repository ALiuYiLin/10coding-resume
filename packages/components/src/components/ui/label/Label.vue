<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Label, type LabelProps } from 'reka-ui'

import { cn } from '../../../lib/utils'

const props = defineProps<LabelProps & { class?: HTMLAttributes['class'] }>()
</script>

<template>
  <Label
    :for="props.for"
    :as="props.as"
    :as-child="props.asChild"
    :class="
      cn('font-sans text-[11.5px] leading-none font-medium text-muted-foreground', props.class)
    "
  >
    <slot />
  </Label>
</template>
