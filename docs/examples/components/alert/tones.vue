<script setup lang="ts">
import { Alert } from '@10coding-resume/components'
</script>

<template>
  <div class="demo demo--stack" style="max-width: 420px">
    <Alert tone="accent">已应用 AI 改写</Alert>
    <Alert tone="warning">压缩后仍超出单页，请精简内容</Alert>
    <Alert tone="danger">导出失败，请重试</Alert>
    <Alert tone="muted">草稿已自动保存</Alert>
  </div>
</template>
