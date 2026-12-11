<script setup lang="ts">
import { X } from '@lucide/vue'

import AtsPanel from '@/components/editor/AtsPanel.vue'
import EditorBlockPanel from '@/components/editor/EditorBlockPanel.vue'
import EditorInspector from '@/components/editor/EditorInspector.vue'

const props = defineProps<{
  mediaLeft: boolean
  mediaRight: boolean
  showLeft: boolean
  showRight: boolean
  leftOpen: boolean
  rightOpen: boolean
  activeBlock: string
  view: string
}>()

const emit = defineEmits<{
  'update:leftOpen': [open: boolean]
  'update:rightOpen': [open: boolean]
  'update:activeBlock': [key: string]
  locate: [key: string]
}>()

function pick(key: string): void {
  emit('update:activeBlock', key)
  if (props.mediaLeft) emit('update:leftOpen', false)
}

function locate(key: string): void {
  emit('locate', key)
  emit('update:rightOpen', false)
}
</script>

<template>
  <div v-if="props.showLeft && (props.mediaLeft || props.mediaRight)" class="panel-toggles">
    <button v-if="props.mediaLeft" type="button" @click="emit('update:leftOpen', true)">区块</button>
    <button v-if="props.mediaRight" type="button" @click="emit('update:rightOpen', true)">
      属性
    </button>
  </div>

  <div
    v-if="props.showLeft && props.mediaLeft && props.leftOpen"
    class="drawer-backdrop drawer-backdrop--left"
    @click.self="emit('update:leftOpen', false)"
  >
    <div class="drawer drawer--left">
      <button
        type="button"
        class="drawer-close"
        aria-label="关闭区块面板"
        @click="emit('update:leftOpen', false)"
      >
        <X :size="14" />
      </button>
      <EditorBlockPanel :active-block="props.activeBlock" @update:active-block="pick" />
    </div>
  </div>

  <div
    v-if="props.showRight && props.mediaRight && props.rightOpen"
    class="drawer-backdrop drawer-backdrop--bottom"
    @click.self="emit('update:rightOpen', false)"
  >
    <div class="drawer drawer--bottom">
      <button
        type="button"
        class="drawer-close"
        aria-label="关闭属性面板"
        @click="emit('update:rightOpen', false)"
      >
        <X :size="14" />
      </button>
      <component
        :is="props.view === 'suggest' ? AtsPanel : EditorInspector"
        :active-block="props.activeBlock"
        @locate="locate"
      />
    </div>
  </div>
</template>

<style scoped>
.panel-toggles {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 40;
  display: flex;
  gap: 8px;
}

.panel-toggles button {
  padding: 8px 14px;
  border: 1px solid var(--color-line);
  border-radius: 999px;
  background: var(--color-panel);
  color: var(--color-ink-2);
  font-size: 11px;
  box-shadow: 0 8px 24px rgb(20 23 26 / 12%);
  cursor: pointer;
}

.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 55;
  display: flex;
  background: rgb(20 23 26 / 30%);
}

.drawer-backdrop--left {
  justify-content: flex-start;
}

.drawer-backdrop--bottom {
  align-items: flex-end;
}

.drawer {
  position: relative;
  background: var(--color-panel);
}

.drawer--left {
  height: 100%;
}

.drawer--left :deep(.left-panel) {
  height: 100%;
}

.drawer--bottom {
  width: 100%;
  max-height: 62vh;
  overflow: hidden;
  border-radius: 14px 14px 0 0;
}

.drawer--bottom :deep(.right-panel) {
  width: 100%;
  max-height: 62vh;
  border-left: 0;
  border-top: 1px solid var(--color-line);
}

.drawer-close {
  position: absolute;
  top: 8px;
  right: 10px;
  z-index: 2;
  display: grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: var(--color-panel);
  color: var(--color-ink-3);
  cursor: pointer;
}
</style>
