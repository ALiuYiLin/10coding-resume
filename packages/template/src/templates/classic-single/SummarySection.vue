<script setup lang="ts">
defineProps<{
  text: string
}>()
</script>

<template>
  <section class="classic-section classic-section--summary">
    <p class="classic-summary">{{ text }}</p>
  </section>
</template>
