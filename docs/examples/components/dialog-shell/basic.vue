<script setup lang="ts">
import { ref } from 'vue'

import { Button, DialogShell, Field, Input } from '@10coding-resume/components'

const open = ref(false)
</script>

<template>
  <div class="demo">
    <Button @click="open = true">打开对话框</Button>
  </div>

  <DialogShell
    :open="open"
    title="导出简历"
    description="导出后仍可继续编辑。"
    width="420px"
    @close="open = false"
  >
    <Field label="文件名" for="dialog-demo-name">
      <Input id="dialog-demo-name" model-value="陈墨-高级前端工程师" />
    </Field>
    <div class="flex justify-end">
      <Button @click="open = false">完成</Button>
    </div>
  </DialogShell>
</template>
