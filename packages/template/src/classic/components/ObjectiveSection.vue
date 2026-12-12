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

<style scoped>
.classic-section {
  padding-top: var(--classic-section-padding-top, 8px);
}

.classic-section .classic-summary {
  margin: 0;
  color: var(--color-ink-2);
  font-size: var(--classic-summary-size, 9px);
  line-height: var(--classic-summary-line-height, 1.74);
}

</style>
