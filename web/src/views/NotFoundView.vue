<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="not-found">
    <p class="not-found__code">404</p>
    <h1 class="not-found__title">页面不存在</h1>
    <p class="not-found__lead">这条路径没有对应的路由，检查一下地址，或回到首页。</p>
    <RouterLink to="/" class="button button--primary">回到首页</RouterLink>
  </section>
</template>

<style scoped>
.not-found {
  display: grid;
  gap: 12px;
  justify-items: start;
  padding: 48px 0;
}

.not-found__code {
  margin: 0;
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.1em;
}

.not-found__title {
  margin: 0;
  font-size: 28px;
}

.not-found__lead {
  margin: 0 0 8px;
  color: var(--color-muted);
}
</style>
