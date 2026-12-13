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
  <div class="classic-entry" :class="{ 'classic-entry--compact': compact }" data-resume-entry>
    <div class="classic-entry-head" data-resume-part="entry-head">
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

<style scoped>
.classic-entry {
  display: flex;
  flex-direction: column;
  gap: var(--classic-entry-gap, 2.4px);
  padding-top: var(--classic-entry-padding-top, 3px);
}

.classic-entry-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.classic-entry-left {
  display: flex;
  gap: 6px;
  align-items: center;
  min-width: 0;
}

.classic-entry-left strong {
  color: var(--color-ink);
  font-size: var(--classic-entry-primary-size, 10.1px);
  font-weight: 600;
  line-height: 1.4;
}

.classic-entry-left span {
  color: var(--color-ink-2);
  font-size: var(--classic-entry-secondary-size, 8.8px);
  line-height: 1.4;
}

.classic-entry-meta {
  flex: none;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: var(--classic-entry-meta-size, 8px);
  line-height: 1.5;
}

.classic-entry .classic-bullet {
  display: flex;
  gap: var(--classic-bullet-gap, 3px);
  margin: 0;
  color: var(--color-ink-2);
  font-size: var(--classic-bullet-size, 9px);
  line-height: var(--classic-bullet-line-height, 1.76);
}

.classic-bullet > span:first-child {
  color: var(--color-ink-3);
}

.classic-entry--compact .classic-entry-head {
  flex-direction: column;
  gap: 1px;
  align-items: flex-start;
}

.classic-entry--compact .classic-entry-left {
  flex-direction: column;
  gap: 1.5px;
  align-items: flex-start;
}

.classic-entry--compact .classic-entry-left strong {
  font-size: 9.4px;
}

.classic-entry--compact .classic-entry-left span {
  font-size: 8.2px;
}

.classic-entry--compact .classic-entry-meta {
  font-size: 7.6px;
}

</style>
