<script setup lang="ts">
import { computed } from 'vue'

import { DialogShell } from '@10coding-resume/components'

import { cancelDialog, dialogState, resolveDialog } from '../composables/useDialog'

const current = computed(() => dialogState.current)
const title = computed(() => current.value?.config.dialogProps?.title ?? '请确认')
const description = computed(() => current.value?.config.dialogProps?.description)
const width = computed(() => current.value?.config.dialogProps?.width ?? '420px')

function handleOk(payload?: unknown): void {
  resolveDialog([true, payload])
}

function handleCancel(): void {
  cancelDialog()
}
</script>

<template>
  <DialogShell
    v-if="current"
    :key="current.id"
    :open="true"
    :title="title"
    :description="description"
    :width="width"
    @close="handleCancel"
  >
    <component
      :is="current.component"
      v-bind="current.props"
      @dialog-ok="handleOk"
      @dialog-cancel="handleCancel"
    />
  </DialogShell>
</template>
