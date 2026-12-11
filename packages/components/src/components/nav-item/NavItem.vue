<script setup lang="ts">
import type { Component, HTMLAttributes } from 'vue'
import { Primitive, type PrimitiveProps } from 'reka-ui'

import { cn } from '../../lib/utils'

interface Props extends PrimitiveProps {
  label?: string
  icon?: Component
  active?: boolean
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  as: 'button',
  active: false,
})
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :aria-current="props.as === 'a' && props.active ? 'page' : undefined"
    :class="
      cn(
        'flex w-full items-center gap-2.5 rounded-control px-2.5 py-[9px] font-sans text-[12.5px] font-medium transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-ring/40',
        props.active
          ? 'bg-accent text-accent-foreground'
          : 'text-muted-foreground hover:bg-muted hover:text-foreground',
        props.class,
      )
    "
  >
    <component :is="props.icon" v-if="props.icon" class="size-4 shrink-0" aria-hidden="true" />
    <slot>{{ props.label }}</slot>
  </Primitive>
</template>
