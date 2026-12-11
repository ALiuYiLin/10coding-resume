<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { cn } from '../../../lib/utils'
import { alertVariants, type AlertVariants } from './variants'

interface Props {
  tone?: AlertVariants['tone']
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()
</script>

<template>
  <div :class="cn(alertVariants({ tone: props.tone }), props.class)">
    <slot />
  </div>
</template>
