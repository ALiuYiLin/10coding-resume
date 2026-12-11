<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Primitive, type PrimitiveProps } from 'reka-ui'

import { cn } from '../../../lib/utils'
import { chipVariants, type ChipVariants } from './variants'

interface Props extends PrimitiveProps {
  variant?: ChipVariants['variant']
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  as: 'button',
})
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :class="cn(chipVariants({ variant: props.variant }), props.class)"
  >
    <slot />
  </Primitive>
</template>
