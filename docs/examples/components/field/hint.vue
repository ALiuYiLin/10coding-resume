<script setup lang="ts">
import { ref } from 'vue'

import { Field, Textarea } from '@10coding-resume/components'

const description = ref('主导增长中台前端架构升级，将活动页搭建耗时从 3 天缩短至 4 小时。')
</script>

<template>
  <div class="demo demo--stack" style="max-width: 320px">
    <Field label="工作描述" for="field-desc" hint="建议 60 字以内，突出量化结果。">
      <Textarea id="field-desc" v-model="description" />
    </Field>
  </div>
</template>
