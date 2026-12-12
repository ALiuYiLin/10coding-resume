<script setup lang="ts">
import { SidebarLayout } from '@10coding-resume/template'

import { demoResume } from '../sample-resume'
</script>

<template>
  <div class="layout-demo">
    <SidebarLayout :resume="demoResume" />
  </div>
</template>

<style scoped>
.layout-demo {
  display: flex;
  justify-content: center;
  overflow: auto;
  padding: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-alt);
}
</style>
