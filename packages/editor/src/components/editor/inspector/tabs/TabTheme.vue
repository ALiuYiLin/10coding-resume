<script setup lang="ts">
import { computed } from 'vue'

import { useResumeStore } from '../../../../stores'

const store = useResumeStore()

const effectiveTheme = computed(() =>
  store.design.theme ?? (['two-col', 'band'].includes(store.design.layout) ? 'brick' : 'classic'),
)

function setTheme(theme: 'classic' | 'brick'): void {
  store.setDesign({ theme })
}
</script>

<template>
  <section class="inspector-group">
    <div class="group-label">主题 · THEME</div>
    <div class="option-row">
      <button
        type="button"
        class="option"
        :class="{ 'option--active': effectiveTheme === 'classic' }"
        @click="setTheme('classic')"
      >
        classic
      </button>
      <button
        type="button"
        class="option"
        :class="{ 'option--active': effectiveTheme === 'brick' }"
        @click="setTheme('brick')"
      >
        brick
      </button>
    </div>
  </section>

  <section class="inspector-group">
    <label class="field-row">
      <span>accent</span>
      <input
        type="color"
        :value="store.design.accent"
        @input="store.setDesign({ theme: effectiveTheme, accent: ($event.target as HTMLInputElement).value })"
      />
    </label>
    <label class="field-row">
      <span>font</span>
      <select
        :value="store.design.font"
        @change="store.setDesign({ font: ($event.target as HTMLSelectElement).value as 'inter' | 'source' })"
      >
        <option value="inter">Inter</option>
        <option value="source">思源黑体</option>
      </select>
    </label>
  </section>
</template>
