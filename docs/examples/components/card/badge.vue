<script setup lang="ts">
import {
  Badge,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@10coding-resume/components'
</script>

<template>
  <div class="demo demo--center">
    <Card style="width: 320px">
      <CardHeader>
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px">
          <CardTitle as="div">字节跳动 · 增长团队</CardTitle>
          <Badge variant="accent">进行中</Badge>
        </div>
        <CardDescription as="span">2021.06 — 至今</CardDescription>
      </CardHeader>
    </Card>
  </div>
</template>
