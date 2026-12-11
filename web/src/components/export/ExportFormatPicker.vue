<script setup lang="ts">
import { Check, FileText } from '@lucide/vue'
import { Button } from '@10coding-resume/components'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [format: string]
}>()

const formats = [
  { name: 'PDF', desc: '向量文本 · 推荐' },
  { name: 'DOCX', desc: '可继续编辑' },
  { name: '纯文本', desc: 'ATS 最稳' },
]
</script>

<template>
  <div class="flex gap-2">
    <Button
      v-for="item in formats"
      :key="item.name"
      variant="secondary"
      class="h-auto flex-1 flex-col items-start gap-1.5 p-3 text-left font-normal"
      :class="props.modelValue === item.name ? 'border-brand bg-accent' : ''"
      @click="emit('update:modelValue', item.name)"
    >
      <span class="flex w-full items-center justify-between text-muted-foreground">
        <FileText class="size-4" />
        <Check v-if="props.modelValue === item.name" class="size-3.5" />
      </span>
      <strong class="font-sans text-[12px] font-semibold text-foreground">{{ item.name }}</strong>
      <span class="font-sans text-[10px] text-subtle">{{ item.desc }}</span>
    </Button>
  </div>
</template>
