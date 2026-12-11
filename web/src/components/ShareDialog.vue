<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import { Check, Copy, RefreshCw } from '@lucide/vue'
import { Button, DialogShell, Field, Input } from '@10coding-resume/components'

import { useResumeStore } from '@/stores'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const store = useResumeStore()
const url = ref('')
const expiresAt = ref(0)
const copied = ref(false)

const expiryText = computed(() =>
  expiresAt.value ? new Date(expiresAt.value).toLocaleString('zh-CN') : '',
)

function refresh(): void {
  const link = store.createShareLink()
  url.value = link.url
  expiresAt.value = link.expiresAt
  copied.value = false
}

async function copy(): Promise<void> {
  try {
    await navigator.clipboard.writeText(url.value)
  } catch {
    const input = document.getElementById('share-url') as HTMLInputElement | null
    input?.select()
    document.execCommand('copy')
  }
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}

function close(): void {
  emit('close')
}

watch(
  () => props.open,
  (open) => {
    if (open) refresh()
  },
  { immediate: true },
)
</script>

<template>
  <DialogShell
    :open="props.open"
    title="分享只读链接"
    description="拿到链接的人只能查看，不能编辑这份简历。"
    width="460px"
    @close="close"
  >
    <Field label="分享链接" for="share-url">
      <Input id="share-url" :model-value="url" readonly data-autofocus class="font-mono text-[10.5px]" />
    </Field>

    <div class="flex gap-2">
      <Button size="sm" @click="copy">
        <Check v-if="copied" />
        <Copy v-else />
        {{ copied ? '已复制' : '复制链接' }}
      </Button>
      <Button size="sm" variant="secondary" @click="refresh">
        <RefreshCw />
        重新生成
      </Button>
    </div>

    <ul
      class="m-0 flex list-none flex-col gap-1 rounded-control bg-muted p-3 font-sans text-[10.5px] leading-relaxed text-muted-foreground"
    >
      <li>权限：只读预览，无法修改内容或导出源文件</li>
      <li>有效期：7 天，{{ expiryText }} 失效</li>
      <li>失效策略：过期后打开会提示重新生成；重新生成会创建新链接</li>
    </ul>
  </DialogShell>
</template>
