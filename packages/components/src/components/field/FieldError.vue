<script setup lang="ts">
defineProps<{
  text?: string
}>()
</script>

<template>
  <p
    v-if="text || $slots.default"
    class="m-0 mt-1 font-sans text-[10px] leading-none text-destructive-foreground"
  >
    <slot>{{ text }}</slot>
  </p>
</template>
