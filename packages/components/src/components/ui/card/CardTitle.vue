<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { cn } from '../../../lib/utils'

const props = withDefaults(
  defineProps<{
    /** 默认 h3；在文档站等已有排版样式的容器里可改成 div */
    as?: string
    class?: HTMLAttributes['class']
  }>(),
  { as: 'h3' },
)
</script>

<template>
  <component
    :is="props.as"
    :class="cn('font-sans text-[12.5px] leading-none font-semibold text-foreground', props.class)"
  >
    <slot />
  </component>
</template>
