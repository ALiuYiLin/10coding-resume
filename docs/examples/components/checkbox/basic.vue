<script setup lang="ts">
import { ref } from 'vue'

import { Checkbox } from '@10coding-resume/components'

const checked = ref(true)
</script>

<template>
  <div class="demo">
    <Checkbox v-model:checked="checked" aria-label="保留链接" />
    <span>{{ checked ? '已勾选' : '未勾选' }}</span>
  </div>
</template>
