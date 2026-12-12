<script setup lang="ts">
import { ref } from 'vue'

import { Field, Input } from '@10coding-resume/components'

const company = ref('字节跳动 · 增长团队')
</script>

<template>
  <div class="demo demo--stack" style="max-width: 320px">
    <Field label="公司" for="field-company">
      <Input id="field-company" v-model="company" placeholder="公司 · 团队" />
    </Field>
  </div>
</template>
