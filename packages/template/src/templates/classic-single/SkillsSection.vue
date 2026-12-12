<script setup lang="ts">
import { computed } from 'vue'

import type { SectionHeadVariant } from '../../types'
import SectionHead from './SectionHead.vue'

const props = withDefaults(
  defineProps<{
    skills: string
    variant?: SectionHeadVariant
    className?: string
    compact?: boolean
  }>(),
  { variant: 'normal', className: '', compact: false },
)

const items = computed(() =>
  props.skills
    .split('·')
    .map((item) => item.trim())
    .filter(Boolean),
)
</script>

<template>
  <section class="classic-section classic-section--skills">
    <SectionHead label="技能标签" :variant="variant" :class-name="className" />
    <div v-if="compact" class="classic-skill-list">
      <span v-for="item in items" :key="item">{{ item }}</span>
    </div>
    <p v-else class="classic-plain">{{ skills }}</p>
  </section>
</template>
