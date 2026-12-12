<script setup lang="ts">
import { FileText } from '@lucide/vue'
import { NavItem } from '@10coding-resume/components'
</script>

<template>
  <div class="demo demo--sidebar">
    <NavItem as="a" href="/resumes" label="我的简历" :icon="FileText" />
  </div>
</template>
