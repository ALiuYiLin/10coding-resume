<script setup lang="ts">
import { ref } from 'vue'

import { Chip } from '@10coding-resume/components'

const selected = ref(0)
const keywords = ['TypeScript', 'Vue', '性能优化']
</script>

<template>
  <div class="demo">
    <Chip
      v-for="(keyword, index) in keywords"
      :key="keyword"
      :variant="selected === index ? 'selected' : 'default'"
      @click="selected = index"
    >
      {{ keyword }}
    </Chip>
  </div>
</template>
