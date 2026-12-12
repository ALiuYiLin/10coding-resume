<script setup lang="ts">
import { Badge } from '@10coding-resume/components'
</script>

<template>
  <div class="demo demo--stack" style="max-width: 320px">
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px">
      <span style="font-size: 12.5px; font-weight: 600">陈墨 · 高级前端工程师</span>
      <Badge variant="accent">ATS 92</Badge>
    </div>
    <div style="display: flex; gap: 6px; flex-wrap: wrap">
      <Badge>6 个区块</Badge>
      <Badge variant="warning">待完善</Badge>
    </div>
  </div>
</template>
