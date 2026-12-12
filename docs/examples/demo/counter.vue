<script setup lang="ts">
import { ref } from 'vue'

import { Button } from '@10coding-resume/components'

const count = ref(0)
</script>

<template>
  <div class="counter-demo">
    <span class="counter-demo__value">当前计数：<strong>{{ count }}</strong></span>
    <Button size="sm" @click="count += 1">增加</Button>
    <Button size="sm" variant="secondary" @click="count = 0">重置</Button>
  </div>
</template>

<style scoped>
.counter-demo {
  display: flex;
  gap: 10px;
  align-items: center;
}

.counter-demo__value {
  color: var(--vp-c-text-2);
  font-size: 13px;
}

.counter-demo__value strong {
  color: var(--vp-c-text-1);
  font-size: 16px;
}
</style>
