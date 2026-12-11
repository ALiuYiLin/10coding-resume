<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { cn } from '../../../lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <p :class="cn('font-sans text-[10.5px] leading-none text-subtle', props.class)">
    <slot />
  </p>
</template>
