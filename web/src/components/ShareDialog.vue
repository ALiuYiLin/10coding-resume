<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import { Check, Copy, Link2, RefreshCw, X } from '@lucide/vue'
import { Button, Field, Input } from '@10coding-resume/components'

import { useFocusTrap } from '@/composables/useFocusTrap'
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
const dialogEl = ref<HTMLElement>()

useFocusTrap(
  computed(() => props.open),
  dialogEl,
)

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
  <Teleport to="body">
    <Transition name="dialog">
      <div v-if="open" class="overlay" @click.self="close">
        <div ref="dialogEl" class="dialog" role="dialog" aria-modal="true" aria-labelledby="share-title">
          <header class="dialog-head">
            <div>
              <h2 id="share-title">分享只读链接</h2>
              <p>拿到链接的人只能查看，不能编辑这份简历。</p>
            </div>
            <button type="button" class="close" aria-label="关闭" @click="close">
              <X :size="14" />
            </button>
          </header>

          <Field label="分享链接" for="share-url">
            <div class="link-row">
              <Link2 :size="14" class="link-icon" />
              <Input id="share-url" :model-value="url" readonly data-autofocus />
            </div>
          </Field>

          <div class="share-actions">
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

          <ul class="permissions">
            <li>权限：只读预览，无法修改内容或导出源文件</li>
            <li>有效期：7 天，{{ expiryText }} 失效</li>
            <li>失效策略：过期后打开会提示重新生成；重新生成会创建新链接</li>
          </ul>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: grid;
  place-items: center;
  background: rgb(20 23 26 / 35%);
  backdrop-filter: blur(2px);
}

.dialog {
  display: flex;
  width: 460px;
  max-width: calc(100vw - 32px);
  flex-direction: column;
  gap: 14px;
  padding: 18px;
  border-radius: 14px;
  background: var(--color-panel);
  box-shadow: 0 24px 80px rgb(20 23 26 / 25%);
}

.dialog-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.dialog-head h2 {
  margin: 0;
  font-size: 15px;
}

.dialog-head p {
  margin: 3px 0 0;
  color: var(--color-ink-3);
  font-size: 11px;
}

.close {
  display: grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: transparent;
  color: var(--color-ink-3);
  cursor: pointer;
}

.link-row {
  position: relative;
}

.link-icon {
  position: absolute;
  top: 50%;
  left: 10px;
  z-index: 1;
  color: var(--color-ink-3);
  transform: translateY(-50%);
}

.link-row :deep(input) {
  padding-left: 30px;
  font-family: var(--font-mono);
  font-size: 10.5px;
}

.share-actions {
  display: flex;
  gap: 8px;
}

.permissions {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--color-panel-soft);
  color: var(--color-ink-2);
  font-size: 10.5px;
  list-style: none;
}

.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 0.18s ease;
}

.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}
</style>
