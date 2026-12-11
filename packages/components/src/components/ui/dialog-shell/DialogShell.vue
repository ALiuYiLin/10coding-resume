<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

import { Button } from '../button'

const props = withDefaults(
  defineProps<{
    open: boolean
    title: string
    description?: string
    width?: string
  }>(),
  { width: '520px' },
)

const emit = defineEmits<{
  close: []
}>()

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

const dialogEl = ref<HTMLElement>()
let previous: HTMLElement | null = null
let listening = false

function onKeydown(event: KeyboardEvent): void {
  if (!props.open) return
  if (event.key === 'Escape') {
    emit('close')
    return
  }
  if (event.key !== 'Tab') return
  const root = dialogEl.value
  if (!root) return
  const nodes = [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (node) => node.offsetParent !== null || node === document.activeElement,
  )
  const first = nodes[0]
  const last = nodes[nodes.length - 1]
  if (!first || !last) return
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(
  () => props.open,
  async (open) => {
    if (open) {
      previous = document.activeElement as HTMLElement | null
      await nextTick()
      const root = dialogEl.value
      const preferred = root?.querySelector<HTMLElement>('[data-autofocus]')
      const first = preferred ?? root?.querySelector<HTMLElement>(FOCUSABLE)
      first?.focus()
      if (!listening) {
        document.addEventListener('keydown', onKeydown)
        listening = true
      }
    } else {
      if (listening) {
        document.removeEventListener('keydown', onKeydown)
        listening = false
      }
      previous?.focus()
      previous = null
    }
  },
  { immediate: true, flush: 'post' },
)

onBeforeUnmount(() => {
  if (listening) document.removeEventListener('keydown', onKeydown)
  previous?.focus()
  previous = null
})
</script>
<template>
  <Teleport to="body">
    <div
      v-if="props.open"
      class="fixed inset-0 z-50 grid place-items-center bg-foreground/65 p-6"
      @click.self="emit('close')"
    >
      <div
        ref="dialogEl"
        class="flex max-h-[90vh] w-full max-w-[calc(100vw-32px)] flex-col gap-3.5 overflow-auto rounded-card bg-card p-[22px] shadow-2xl"
        role="dialog"
        aria-modal="true"
        :aria-label="props.title"
        :style="{ width: props.width }"
      >
        <header class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <p
              class="m-0 font-display text-[15px] leading-tight font-bold text-foreground"
              role="heading"
              aria-level="2"
            >
              {{ props.title }}
            </p>
            <p
              v-if="props.description"
              class="m-0 mt-1 font-sans text-[11px] leading-relaxed text-subtle"
            >
              {{ props.description }}
            </p>
          </div>
          <Button variant="ghost" size="icon-xs" aria-label="关闭" @click="emit('close')">×</Button>
        </header>
        <slot />
      </div>
    </div>
  </Teleport>
</template>
