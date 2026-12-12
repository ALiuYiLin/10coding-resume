<script setup lang="ts">
withDefaults(
  defineProps<{
    primary?: string
    secondary?: string
    meta?: string
    lines?: string[]
    compact?: boolean
  }>(),
  { lines: () => [], compact: false },
)
</script>

<template>
  <div class="classic-entry" :class="{ 'classic-entry--compact': compact }">
    <div class="classic-entry-head">
      <div class="classic-entry-left">
        <strong>{{ primary }}</strong>
        <span v-if="secondary">{{ secondary }}</span>
      </div>
      <span v-if="meta" class="classic-entry-meta">{{ meta }}</span>
    </div>
    <p v-for="(line, index) in lines" :key="index" class="classic-bullet">
      <span>·</span>
      <span>{{ line }}</span>
    </p>
  </div>
</template>
