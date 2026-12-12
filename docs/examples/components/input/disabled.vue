<script setup lang="ts">
import { ref } from 'vue'

import { Input } from '@10coding-resume/components'

const company = ref('')
</script>

<template>
  <div class="demo demo--stack" style="max-width: 320px">
    <Input v-model="company" placeholder="公司 · 团队" />
    <Input model-value="不可编辑" disabled />
  </div>
</template>
