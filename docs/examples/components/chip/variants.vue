<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { Chip } from '@10coding-resume/components'
</script>

<template>
  <div class="demo">
    <Chip>默认</Chip>
    <Chip variant="selected">选中</Chip>
    <Chip variant="dashed"><Plus /> 新增</Chip>
    <Chip variant="warning">缺失关键词</Chip>
    <Chip variant="accent">已命中</Chip>
  </div>
</template>
