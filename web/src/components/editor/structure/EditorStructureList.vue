<script setup lang="ts">
import { computed, ref } from 'vue'

import { ChevronDown, ChevronUp, Eye, EyeOff, Trash2 } from '@lucide/vue'
import { Badge, Button } from '@10coding-resume/components'
import { defaultSectionOrder, sectionCount, sectionLabel } from '@10coding-resume/template'

import { confirm } from '@/composables/useConfirm'
import { useEditorUiStore, useResumeStore } from '@/stores'

const store = useResumeStore()
const ui = useEditorUiStore()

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

function sectionSummary(key: string): string {
  if (key === 'basic') return 'header · plain'
  const style = store.design.sectionStyles?.[key]
  const effectiveTheme = store.design.theme ?? (['two-col', 'band'].includes(store.design.layout) ? 'brick' : 'classic')
  const presentation = style?.presentation ?? (key === 'experience' || key === 'projects' ? 'standard' : 'compact')
  const head = style?.head ?? (effectiveTheme === 'brick' ? 'brick' : 'normal')
  const rule = style?.rule ?? (head !== 'plain' && head !== 'centered')
  return `${presentation} · ${head} · ${rule ? 'rule' : 'off'}`
}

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
  ui.setActiveBlock(key)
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
  if (ui.activeBlock === key) ui.setActiveBlock('basic')
}
</script>

<template>
  <div class="block-list">
    <div
      v-for="item in items"
      :key="item.key"
      class="block-row"
      draggable="true"
      :class="{
        'block-row--active': ui.activeBlock === item.key,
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
        <span class="block-copy">
          <span>{{ item.label }}</span>
          <span class="block-summary">{{ sectionSummary(item.key) }}</span>
        </span>
        <span class="block-meta">
          <Badge v-if="item.errors" variant="destructive" class="px-1 text-[8.5px]">
            {{ item.errors }}
          </Badge>
          <span v-if="item.count !== undefined" class="mono">{{ item.count }}</span>
        </span>
      </Button>
      <div class="row-actions">
        <Button variant="ghost" size="icon-xs" aria-label="上移" @click.stop="move(item.key, -1)">
          <ChevronUp />
        </Button>
        <Button variant="ghost" size="icon-xs" aria-label="下移" @click.stop="move(item.key, 1)">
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
</template>

<style scoped>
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

.block-copy > span:first-child {
  font-size: var(--text-sm);
}

.block-copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 1px;
  align-items: flex-start;
}

.block-summary {
  overflow: hidden;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  text-overflow: ellipsis;
  white-space: nowrap;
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
</style>
