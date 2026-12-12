<script setup lang="ts">
import { Field, Input } from '@10coding-resume/components'
</script>

<template>
  <div class="demo demo--stack" style="max-width: 320px">
    <Field label="项目名称" for="field-error" error="请填写项目名称">
      <Input id="field-error" model-value="" />
    </Field>
  </div>
</template>
