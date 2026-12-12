<script setup lang="ts">
defineProps<{
  targetRole: string
  targetCompanies: string
}>()
</script>

<template>
  <section class="classic-section classic-section--objective">
    <p class="classic-summary">求职意向：{{ targetRole }} · {{ targetCompanies }}</p>
  </section>
</template>
