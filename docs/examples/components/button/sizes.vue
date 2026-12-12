<script setup lang="ts">
import { Button } from '@10coding-resume/components'
</script>

<template>
  <div class="demo">
    <Button size="default">默认 36px</Button>
    <Button size="sm">小号 32px</Button>
    <Button size="icon" aria-label="更多操作">···</Button>
    <Button size="xs" variant="secondary">xs</Button>
    <Button size="icon-xs" variant="ghost" aria-label="上移">↑</Button>
  </div>
</template>
