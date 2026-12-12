<script setup lang="ts">
import { ref } from 'vue'

import { ColorSwatch } from '@10coding-resume/components'

const accent = ref('#14584a')
const colors = [
  { value: '#14584a', label: '品牌绿' },
  { value: '#16191b', label: '墨黑' },
  { value: '#9a6512', label: '暖棕' },
]
</script>

<template>
  <div class="demo">
    <ColorSwatch
      v-for="color in colors"
      :key="color.value"
      :color="color.value"
      :label="color.label"
      :selected="accent === color.value"
      @click="accent = color.value"
    />
  </div>
</template>
