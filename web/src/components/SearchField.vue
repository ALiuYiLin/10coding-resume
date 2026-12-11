<script setup lang="ts">
import { Search } from '@lucide/vue'
import { Input } from '@10coding-resume/components'

defineProps<{
  placeholder?: string
}>()

const model = defineModel<string>({ default: '' })
</script>

<template>
  <div class="search-field">
    <Search :size="14" class="search-icon" />
    <Input v-model="model" type="search" :placeholder="placeholder" />
  </div>
</template>

<style scoped>
.search-field {
  position: relative;
  width: 210px;
}

.search-field :deep(input) {
  box-sizing: border-box;
  padding-left: 32px;
}

.search-icon {
  position: absolute;
  top: 50%;
  left: 10px;
  color: var(--color-ink-3);
  transform: translateY(-50%);
}

@media (max-width: 860px) {
  .search-field {
    width: 100%;
  }
}
</style>
