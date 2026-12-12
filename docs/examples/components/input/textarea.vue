<script setup lang="ts">
import { ref } from 'vue'

import { Label, Textarea } from '@10coding-resume/components'

const summary = ref('主导增长中台前端架构升级，将活动页搭建耗时从 3 天缩短至 4 小时。')
</script>

<template>
  <div class="demo demo--stack" style="max-width: 320px">
    <Label for="summary">工作描述</Label>
    <Textarea id="summary" v-model="summary" />
  </div>
</template>
