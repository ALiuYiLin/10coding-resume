<script setup lang="ts">
import { ResumeCard } from '@10coding-resume/components'
</script>

<template>
  <div class="demo demo--center" style="gap: 16px; flex-wrap: wrap">
    <ResumeCard title="陈墨 · 高级前端工程师" note="6 个区块" :progress="72" />
    <ResumeCard title="陈墨 · 产品经理版" note="4 个区块 · 草稿" :progress="38" />
  </div>
</template>
