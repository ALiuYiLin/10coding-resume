<script setup lang="ts">
import { ResumeCard } from '@10coding-resume/components'
</script>

<template>
  <div class="demo demo--center" style="gap: 16px; flex-wrap: wrap">
    <ResumeCard title="陈墨 · 高级前端工程师" score="ATS 92" note="6 个区块" :progress="72" />
    <ResumeCard
      title="林知夏 · 产品经理"
      score="ATS 78"
      note="5 个区块"
      :progress="63"
      score-tone="muted"
    />
    <ResumeCard
      title="Mo Chen · Senior FE"
      score="ATS 64"
      note="4 个区块"
      :progress="50"
      score-tone="warning"
    />
  </div>
</template>
