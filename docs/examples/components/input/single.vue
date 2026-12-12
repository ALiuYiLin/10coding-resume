<script setup lang="ts">
import { ref } from 'vue'

import { Input, Label } from '@10coding-resume/components'

const name = ref('陈墨')
</script>

<template>
  <div class="demo demo--stack" style="max-width: 320px">
    <Label for="name">姓名</Label>
    <Input id="name" v-model="name" placeholder="请输入姓名" />
  </div>
</template>
