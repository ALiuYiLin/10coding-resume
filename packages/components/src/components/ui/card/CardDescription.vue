<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { cn } from '../../../lib/utils'

const props = withDefaults(
  defineProps<{
    /** 默认 p；在文档站等已有排版样式的容器里可改成 span */
    as?: string
    class?: HTMLAttributes['class']
  }>(),
  { as: 'p' },
)
</script>

<template>
  <component
    :is="props.as"
    :class="cn('block font-sans text-[10.5px] leading-none text-subtle', props.class)"
  >
    <slot />
  </component>
</template>
