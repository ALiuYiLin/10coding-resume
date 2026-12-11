<script setup lang="ts">
import { computed, ref } from 'vue'

import { ChevronDown, ChevronUp, Eye, EyeOff, Plus, Trash2 } from '@lucide/vue'
import { Badge, Button } from '@10coding-resume/components'

import { confirm } from '@/composables/useConfirm'
import { defaultSectionOrder, sectionCount, sectionLabel } from '@/lib/resume-pagination'
import { useResumeStore } from '@/stores'

import EditorDesignPanel from './EditorDesignPanel.vue'
import VersionList from './VersionList.vue'

const props = defineProps<{
  activeBlock: string
}>()

const emit = defineEmits<{
  'update:activeBlock': [key: string]
}>()

const store = useResumeStore()

const items = computed(() => {
  const order = store.sectionOrder.length ? store.sectionOrder : defaultSectionOrder(store.resume)
  return order.map((key) => ({
    key,
    label: sectionLabel(store.resume, key),
    count: sectionCount(store.resume, key),
    errors: store.issues.filter((issue) => issue.blockKey === key).length,
    hidden: store.hiddenSections.includes(key),
    custom: key.startsWith('custom:'),
  }))
})

const dragKey = ref<string | null>(null)
const overKey = ref<string | null>(null)

function onSectionDragStart(key: string, event: DragEvent): void {
  dragKey.value = key
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', key)
  }
}

function onSectionDragOver(key: string, event: DragEvent): void {
  event.preventDefault()
  overKey.value = key
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'move'
}

function onSectionDrop(key: string, event: DragEvent): void {
  event.preventDefault()
  if (dragKey.value && dragKey.value !== key) store.moveSectionTo(dragKey.value, key)
  dragKey.value = null
  overKey.value = null
}

function select(key: string): void {
  emit('update:activeBlock', key)
}

function add(): void {
  const key = store.addCustomSection()
  emit('update:activeBlock', key)
}

function toggle(key: string): void {
  store.toggleSection(key)
}

function move(key: string, direction: -1 | 1): void {
  store.moveSection(key, direction)
}

async function remove(key: string): Promise<void> {
  const ok = await confirm({
    title: '删除这个区块？',
    description: '区块内容会一并删除。',
    confirmText: '删除',
    tone: 'danger',
  })
  if (!ok) return
  store.removeCustomSection(key)
  if (props.activeBlock === key) emit('update:activeBlock', 'basic')
}
</script>

<template>
  <aside class="left-panel">
    <div class="panel-head">
      <strong>简历区块</strong>
      <Button variant="ghost" size="icon-xs" aria-label="添加区块" @click="add">
        <Plus />
      </Button>
    </div>

    <div class="block-list">
      <div
        v-for="item in items"
        :key="item.key"
        class="block-row"
        draggable="true"
        :class="{
          'block-row--active': props.activeBlock === item.key,
          'block-row--hidden': item.hidden,
          'block-row--drag': dragKey === item.key,
          'block-row--over': overKey === item.key,
        }"
        @dragstart="onSectionDragStart(item.key, $event)"
        @dragover="onSectionDragOver(item.key, $event)"
        @drop="onSectionDrop(item.key, $event)"
        @dragend="dragKey = null; overKey = null"
      >
        <Button
          variant="ghost"
          size="xs"
          class="w-full justify-between px-2 font-normal"
          @click="select(item.key)"
        >
          <span>{{ item.label }}</span>
          <span class="block-meta">
            <Badge v-if="item.errors" variant="destructive" class="px-1 text-[8.5px]">
              {{ item.errors }}
            </Badge>
            <span v-if="item.count !== undefined" class="mono">{{ item.count }}</span>
          </span>
        </Button>
        <div class="row-actions">
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="上移"
            @click.stop="move(item.key, -1)"
          >
            <ChevronUp />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="下移"
            @click.stop="move(item.key, 1)"
          >
            <ChevronDown />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            :aria-label="item.hidden ? '显示区块' : '隐藏区块'"
            @click.stop="toggle(item.key)"
          >
            <EyeOff v-if="item.hidden" />
            <Eye v-else />
          </Button>
          <Button
            v-if="item.custom"
            variant="ghost"
            size="icon-xs"
            aria-label="删除区块"
            @click.stop="remove(item.key)"
          >
            <Trash2 />
          </Button>
        </div>
      </div>
    </div>

    <span class="divider-h" />

    <EditorDesignPanel />

    <div class="sidebar-spacer" />

    <VersionList />
  </aside>
</template>

<style scoped>
.left-panel {
  display: flex;
  width: 264px;
  flex: none;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  padding: 16px 14px;
  border-right: 1px solid var(--color-line);
  background: var(--color-panel);
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.panel-head strong {
  font-size: 11.5px;
  font-weight: 600;
}

.block-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.block-row {
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 2px 4px 2px 0;
  border-radius: 7px;
}

.block-row:hover,
.block-row--active {
  background: var(--color-panel-soft);
}

.block-row--drag {
  opacity: 0.5;
}

.block-row--over {
  box-shadow: inset 0 2px 0 var(--color-accent);
}

.block-row--hidden {
  opacity: 0.55;
}

.block-meta {
  display: flex;
  gap: 4px;
  align-items: center;
}

.row-actions {
  display: flex;
  gap: 1px;
  opacity: 0;
  transition: opacity 0.15s ease;
}

.block-row:hover .row-actions,
.block-row--active .row-actions {
  opacity: 1;
}

.divider-h {
  height: 1px;
  background: var(--color-line);
}

.sidebar-spacer {
  flex: 1;
}


</style>
