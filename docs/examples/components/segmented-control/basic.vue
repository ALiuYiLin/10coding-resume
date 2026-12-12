<script setup lang="ts">
import { ref } from 'vue'

import { SegmentedControl } from '@10coding-resume/components'

const value = ref('inter')
const options = [
  { value: 'inter', label: 'Inter' },
  { value: 'source', label: '思源黑体' },
]
</script>

<template>
  <div class="demo">
    <SegmentedControl v-model="value" :options="options" aria-label="字体" />
  </div>
</template>
