<script setup lang="ts">
import { Button, EmptyState } from '@10coding-resume/components'
</script>

<template>
  <div class="demo demo--stack" style="max-width: 360px">
    <EmptyState title="还没有项目" description="先添加一个项目，再补充职责与量化结果。">
      <Button size="sm">添加项目</Button>
    </EmptyState>
  </div>
</template>
