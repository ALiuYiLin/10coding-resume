<script setup lang="ts">
import { Check } from '@lucide/vue'

import { useToastStore } from '../stores/toast'

const toast = useToastStore()
</script>

<template>
  <Transition name="toast">
    <div v-if="toast.message" class="toast" role="status" aria-live="polite">
      <Check :size="14" />
      {{ toast.message }}
    </div>
  </Transition>
</template>

<style scoped>
.toast {
  position: fixed;
  bottom: 28px;
  left: 50%;
  z-index: 80;
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 10px 16px;
  border-radius: 10px;
  background: var(--color-ink);
  color: var(--color-panel);
  font-size: 12px;
  transform: translateX(-50%);
  box-shadow: 0 12px 32px rgb(20 23 26 / 25%);
}

.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px);
}
</style>
