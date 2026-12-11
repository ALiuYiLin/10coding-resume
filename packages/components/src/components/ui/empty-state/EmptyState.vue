<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <div
    class="flex w-full flex-col items-start gap-2 rounded-control border border-dashed border-border bg-card p-3"
  >
    <strong class="font-sans text-[11.5px] font-semibold text-foreground">{{ title }}</strong>
    <p v-if="description" class="m-0 font-sans text-[10.5px] leading-relaxed text-subtle">
      {{ description }}
    </p>
    <slot />
  </div>
</template>
