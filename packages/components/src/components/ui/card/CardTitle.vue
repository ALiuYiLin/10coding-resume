<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { cn } from '../../../lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <h3 :class="cn('font-sans text-[12.5px] leading-none font-semibold text-foreground', props.class)">
    <slot />
  </h3>
</template>
