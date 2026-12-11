<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'
import { Button } from '@10coding-resume/components'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="page not-found">
    <p class="code mono">404</p>
    <h1 class="page-title">页面不存在</h1>
    <p class="page-sub">这条路径没有对应的页面，回到工作台继续。</p>
    <Button @click="router.push('/')">
      <ArrowLeft />
      回到工作台
    </Button>
  </div>
</template>

<style scoped>
.not-found {
  align-items: flex-start;
  justify-content: center;
  gap: 12px;
}

.code {
  margin: 0;
  font-size: 12px;
  letter-spacing: 0.1em;
}

.not-found .page-sub {
  margin-bottom: 8px;
}
</style>
