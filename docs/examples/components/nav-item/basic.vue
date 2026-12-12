<script setup lang="ts">
import { ref } from 'vue'

import { FileText, LayoutDashboard, Send, Sparkles } from '@lucide/vue'
import { NavItem } from '@10coding-resume/components'

const active = ref('工作台')

const items = [
  { label: '工作台', icon: LayoutDashboard },
  { label: '我的简历', icon: FileText },
  { label: '投递进度', icon: Send },
  { label: '模板库', icon: Sparkles },
]
</script>

<template>
  <div class="demo demo--sidebar">
    <div class="demo-nav">
      <NavItem
        v-for="item in items"
        :key="item.label"
        :label="item.label"
        :icon="item.icon"
        :active="active === item.label"
        @click="active = item.label"
      />
    </div>
  </div>
</template>
